// 浏览器 / Node 共用的 xcc (wcc.wasm) 编译运行引擎
// - 内存虚拟文件系统（VirtualFS）：承载 /usr 下的头文件与 libc、/tmp、/home/wasm 工作目录
// - WASI preview1 最小完整实现（WasiProcess）：标准输入输出、文件读写、fseek/ftell/fstat 等
// - XccEngine：编译 C 源码为 WASI wasm，并在隔离虚拟文件系统中执行单个用例
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WasmEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder('utf-8');
  const OUTPUT_LIMIT = 256 * 1024; // 与 runner.js 的单次运行输出上限一致
  const WORK_DIR = '/home/wasm';

  // WASI preview1 errno
  const ERRNO = {
    SUCCESS: 0,
    BADF: 8,
    EXIST: 20,
    FAULT: 21,
    INTR: 27,
    INVAL: 28,
    IO: 29,
    ISDIR: 31,
    NAMETOOLONG: 37,
    NOENT: 44,
    NOSYS: 52,
    NOTDIR: 54,
    NOTEMPTY: 55,
    PERM: 63,
    PIPE: 70,
    NOTCAPABLE: 76,
  };

  const OFLAGS_CREAT = 1;
  const OFLAGS_DIRECTORY = 2;
  const OFLAGS_EXCL = 4;
  const OFLAGS_TRUNC = 8;
  const FDFLAGS_APPEND = 1;
  const RIGHTS_FD_READ = 2n;
  const RIGHTS_FD_WRITE = 64n;

  const FILETYPE_CHARACTER_DEVICE = 2;
  const FILETYPE_DIRECTORY = 3;
  const FILETYPE_REGULAR_FILE = 4;

  class WasiExit extends Error {
    constructor(code) {
      super('WASI exit ' + code);
      this.name = 'WasiExit';
      this.code = code >>> 0;
    }
  }

  function toBytes(value) {
    if (value instanceof Uint8Array) return value;
    if (value instanceof ArrayBuffer) return new Uint8Array(value);
    if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
    if (typeof value === 'string') return textEncoder.encode(value);
    return new Uint8Array(0);
  }

  function encode(text) {
    return textEncoder.encode(String(text == null ? '' : text));
  }

  function decode(bytes) {
    return textDecoder.decode(bytes);
  }

  // 词法规范化虚拟路径（不访问真实文件系统）
  function normalizePath(path) {
    const s = String(path == null ? '' : path).replace(/\\/g, '/');
    const parts = [];
    for (const part of s.split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') {
        if (parts.length) parts.pop();
        continue;
      }
      parts.push(part);
    }
    return '/' + parts.join('/');
  }

  function dirnameOf(path) {
    const p = normalizePath(path);
    const idx = p.lastIndexOf('/');
    return idx <= 0 ? '/' : p.slice(0, idx);
  }

  // -------------------------------------------------------------------------
  // 内存虚拟文件系统
  // -------------------------------------------------------------------------
  class VirtualFS {
    constructor() {
      this.files = new Map(); // path -> { data: Uint8Array }
      this.dirs = new Set(['/']);
    }

    addDir(path) {
      const p = normalizePath(path);
      if (p === '/') return;
      const parts = p.slice(1).split('/');
      let cur = '';
      for (const part of parts) {
        cur += '/' + part;
        this.dirs.add(cur);
      }
    }

    mkdir(path) {
      const p = normalizePath(path);
      if (this.files.has(p)) return false;
      this.addDir(p);
      return true;
    }

    isDir(path) {
      const p = normalizePath(path);
      if (p === '/') return true;
      if (this.dirs.has(p)) return true;
      const prefix = p + '/';
      for (const key of this.files.keys()) {
        if (key.startsWith(prefix)) return true;
      }
      return false;
    }

    hasFile(path) {
      return this.files.has(normalizePath(path));
    }

    ensureParent(path) {
      const parent = dirnameOf(path);
      if (!this.isDir(parent)) return false;
      this.addDir(parent);
      return true;
    }

    seedFile(path, content) {
      const p = normalizePath(path);
      if (!this.ensureParent(p)) this.addDir(dirnameOf(p));
      const data = toBytes(content);
      this.files.set(p, { data: new Uint8Array(data) });
      return p;
    }

    writeFile(path, content) {
      return this.seedFile(path, content);
    }

    readFile(path) {
      const node = this.files.get(normalizePath(path));
      return node ? node.data : null;
    }

    readText(path) {
      const data = this.readFile(path);
      return data == null ? null : decode(data);
    }

    removeFile(path) {
      return this.files.delete(normalizePath(path));
    }

    rename(oldPath, newPath) {
      const a = normalizePath(oldPath);
      const b = normalizePath(newPath);
      const node = this.files.get(a);
      if (!node) return false;
      if (!this.isDir(dirnameOf(b))) return false;
      this.files.delete(a);
      this.files.set(b, node);
      this.addDir(dirnameOf(b));
      return true;
    }

    removeDir(path) {
      const p = normalizePath(path);
      if (!this.isDir(p) || p === '/') return false;
      const prefix = p + '/';
      for (const key of this.files.keys()) {
        if (key.startsWith(prefix)) return false;
      }
      for (const d of [...this.dirs]) {
        if (d === p || d.startsWith(prefix)) this.dirs.delete(d);
      }
      return true;
    }

    stat(path) {
      const p = normalizePath(path);
      if (this.files.has(p)) {
        const node = this.files.get(p);
        return { type: 'file', size: node.data.length, node };
      }
      if (this.isDir(p)) return { type: 'dir', size: 0 };
      return null;
    }
  }

  // -------------------------------------------------------------------------
  // WASI preview1（面向 xcc wcc.wasm 与其编译产物）
  // -------------------------------------------------------------------------
  class WasiProcess {
    constructor(vfs, options = {}) {
      this.vfs = vfs;
      this.args = Array.isArray(options.args) ? options.args.map(String) : [];
      const env = options.env || {};
      this.envEntries = Object.keys(env).map((k) => k + '=' + env[k]);
      this.stdinData = toBytes(options.stdin == null ? '' : options.stdin);
      this.stdinPos = 0;

      this.memory = null;
      this.fds = new Map();
      this.nextFd = 5;
      this.fds.set(0, { type: 'stdin' });
      this.fds.set(1, { type: 'stdout' });
      this.fds.set(2, { type: 'stderr' });
      // 预打开目录：fd 3 对应 "."（工作目录），fd 4 对应 "/"（sysroot 根）
      this.fds.set(3, { type: 'dir', root: WORK_DIR, preopenName: '.' });
      this.fds.set(4, { type: 'dir', root: '/', preopenName: '/' });

      this.stdoutChunks = [];
      this.stderrChunks = [];
      this.stdoutBytes = 0;
      this.stderrBytes = 0;
      this.truncated = false;

      this.imports = this._createImports();
    }

    attach(instance) {
      if (!instance || !instance.exports || !instance.exports.memory) {
        throw new Error('WASM 模块未导出 memory');
      }
      this.memory = instance.exports.memory;
    }

    get stdout() {
      return decode(concatChunks(this.stdoutChunks, this.stdoutBytes));
    }

    get stderr() {
      return decode(concatChunks(this.stderrChunks, this.stderrBytes));
    }

    _view() {
      if (!this.memory) throw new Error('WASI memory 尚未初始化');
      return new DataView(this.memory.buffer);
    }

    _bytes(ptr, len) {
      return new Uint8Array(this.memory.buffer, ptr >>> 0, len >>> 0);
    }

    _readString(ptr, len) {
      return decode(this._bytes(ptr, len).slice());
    }

    _writeU32(ptr, value) {
      this._view().setUint32(ptr >>> 0, value >>> 0, true);
    }

    _writeU64(ptr, value) {
      this._view().setBigUint64(ptr >>> 0, BigInt.asUintN(64, BigInt(value)), true);
    }

    _writeFilestat(ptr, info) {
      const view = this._view();
      const base = ptr >>> 0;
      view.setBigUint64(base + 0, 1n, true); // dev
      view.setBigUint64(base + 8, BigInt(info.ino || 1), true); // ino
      view.setUint8(base + 16, info.filetype || 0); // filetype
      for (let i = 17; i < 24; i++) view.setUint8(base + i, 0);
      view.setBigUint64(base + 24, 1n, true); // nlink
      view.setBigUint64(base + 32, BigInt(info.size || 0), true); // size
      const now = BigInt(Date.now()) * 1000000n;
      view.setBigUint64(base + 40, now, true); // atim
      view.setBigUint64(base + 48, now, true); // mtim
      view.setBigUint64(base + 56, now, true); // ctim
    }

    _resolve(dirfd, guestPath) {
      const desc = this.fds.get(dirfd);
      if (!desc) return { error: ERRNO.BADF };
      if (desc.type !== 'dir') return { error: ERRNO.NOTDIR };
      const root = normalizePath(desc.root || '/');
      const raw = String(guestPath == null ? '' : guestPath).replace(/\\/g, '/');
      if (!raw) return { error: ERRNO.NOENT };
      let full;
      if (raw.startsWith('/')) {
        full = normalizePath(raw);
      } else {
        full = normalizePath((root === '/' ? '' : root) + '/' + raw);
      }
      // 限定在对应 preopen 根目录内，防止逃逸
      if (root !== '/' && full !== root && !full.startsWith(root + '/')) {
        return { error: ERRNO.NOTCAPABLE };
      }
      return { path: full, root };
    }

    _allocFd() {
      let fd = 5;
      while (this.fds.has(fd)) fd++;
      this.nextFd = fd + 1;
      return fd;
    }

    _appendOutput(which, bytes) {
      let arr;
      let used;
      if (which === 'stdout') {
        arr = this.stdoutChunks;
        used = this.stdoutBytes;
      } else {
        arr = this.stderrChunks;
        used = this.stderrBytes;
      }
      const remaining = OUTPUT_LIMIT - used;
      if (remaining <= 0) {
        this.truncated = true;
        return;
      }
      if (bytes.length > remaining) {
        this.truncated = true;
        arr.push(bytes.subarray(0, remaining).slice());
        used += remaining;
      } else {
        arr.push(bytes.slice());
        used += bytes.length;
      }
      if (which === 'stdout') this.stdoutBytes = used;
      else this.stderrBytes = used;
    }

    _writeFile(desc, bytes) {
      const node = desc.node;
      if (desc.append) desc.pos = node.data.length;
      const end = desc.pos + bytes.length;
      if (end > node.data.length) {
        const next = new Uint8Array(end);
        next.set(node.data, 0);
        node.data = next;
      }
      node.data.set(bytes, desc.pos);
      desc.pos = end;
    }

    _createImports() {
      const self = this;
      return {
        wasi_snapshot_preview1: {
          args_sizes_get(argcPtr, bufSizePtr) {
            try {
              const encoded = self.args.map(encode);
              let total = 0;
              for (const a of encoded) total += a.length + 1;
              self._writeU32(argcPtr, encoded.length);
              self._writeU32(bufSizePtr, total);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          args_get(argvPtr, bufPtr) {
            try {
              const view = self._view();
              let strPtr = bufPtr >>> 0;
              let argPtr = argvPtr >>> 0;
              for (const arg of self.args) {
                const bytes = encode(arg);
                view.setUint32(argPtr, strPtr, true);
                argPtr += 4;
                const dst = self._bytes(strPtr, bytes.length + 1);
                dst.set(bytes, 0);
                dst[bytes.length] = 0;
                strPtr += bytes.length + 1;
              }
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          environ_sizes_get(countPtr, bufSizePtr) {
            try {
              const encoded = self.envEntries.map(encode);
              let total = 0;
              for (const e of encoded) total += e.length + 1;
              self._writeU32(countPtr, encoded.length);
              self._writeU32(bufSizePtr, total);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          environ_get(argvPtr, bufPtr) {
            try {
              const view = self._view();
              let strPtr = bufPtr >>> 0;
              let envPtr = argvPtr >>> 0;
              for (const entry of self.envEntries) {
                const bytes = encode(entry);
                view.setUint32(envPtr, strPtr, true);
                envPtr += 4;
                const dst = self._bytes(strPtr, bytes.length + 1);
                dst.set(bytes, 0);
                dst[bytes.length] = 0;
                strPtr += bytes.length + 1;
              }
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          proc_exit(code) {
            throw new WasiExit(code);
          },
          fd_prestat_get(fd, ptr) {
            const desc = self.fds.get(fd);
            if (!desc || desc.type !== 'dir' || desc.preopenName == null) return ERRNO.BADF;
            try {
              const nameBytes = encode(desc.preopenName);
              const view = self._view();
              const base = ptr >>> 0;
              view.setUint8(base, 0); // PREOPENTYPE_DIR
              view.setUint8(base + 1, 0);
              view.setUint8(base + 2, 0);
              view.setUint8(base + 3, 0);
              view.setUint32(base + 4, nameBytes.length, true);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          fd_prestat_dir_name(fd, ptr, len) {
            const desc = self.fds.get(fd);
            if (!desc || desc.type !== 'dir' || desc.preopenName == null) return ERRNO.BADF;
            try {
              const nameBytes = encode(desc.preopenName);
              if (len < nameBytes.length) return ERRNO.NAMETOOLONG;
              self._bytes(ptr, nameBytes.length).set(nameBytes);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          fd_fdstat_get(fd, ptr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            try {
              const view = self._view();
              const base = ptr >>> 0;
              let filetype = FILETYPE_REGULAR_FILE;
              let rightsBase = 0xffffffffffffffffn;
              if (desc.type === 'stdin' || desc.type === 'stdout' || desc.type === 'stderr') filetype = FILETYPE_CHARACTER_DEVICE;
              else if (desc.type === 'dir') filetype = FILETYPE_DIRECTORY;
              view.setUint8(base, filetype);
              view.setUint8(base + 1, 0);
              view.setUint16(base + 2, 0, true);
              view.setBigUint64(base + 8, rightsBase, true);
              view.setBigUint64(base + 16, rightsBase, true);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_open(dirfd, dirflags, pathPtr, pathLen, oflags, fsRightsBase, fsRightsInheriting, fdflags, openedPtr) {
            try {
              const guestPath = self._readString(pathPtr, pathLen);
              const resolved = self._resolve(dirfd, guestPath);
              if (resolved.error != null) return resolved.error;
              const target = resolved.path;
              let rightsBase = 0n;
              try { rightsBase = BigInt.asUintN(64, BigInt(fsRightsBase)); } catch (e) { rightsBase = 0n; }
              const readable = (rightsBase & RIGHTS_FD_READ) !== 0n || rightsBase === 0n;
              const writable = (rightsBase & RIGHTS_FD_WRITE) !== 0n || (oflags & (OFLAGS_CREAT | OFLAGS_TRUNC)) !== 0;
              const append = (fdflags & FDFLAGS_APPEND) !== 0;
              const stat = self.vfs.stat(target);
              if (stat && stat.type === 'dir') {
                if ((oflags & OFLAGS_CREAT) && (oflags & OFLAGS_EXCL)) return ERRNO.EXIST;
                if (!(oflags & OFLAGS_DIRECTORY)) return ERRNO.ISDIR;
                const fd = self._allocFd();
                self.fds.set(fd, { type: 'dir', root: target, preopenName: null });
                self._writeU32(openedPtr, fd);
                return ERRNO.SUCCESS;
              }
              if (stat && (oflags & OFLAGS_DIRECTORY)) return ERRNO.NOTDIR;
              if (stat && (oflags & OFLAGS_CREAT) && (oflags & OFLAGS_EXCL)) return ERRNO.EXIST;
              let node;
              if (!stat) {
                if (!(oflags & OFLAGS_CREAT)) return ERRNO.NOENT;
                if (!self.vfs.isDir(dirnameOf(target))) return ERRNO.NOENT;
                self.vfs.addDir(dirnameOf(target));
                node = { data: new Uint8Array(0) };
                self.vfs.files.set(target, node);
              } else {
                node = stat.node;
                if ((oflags & OFLAGS_TRUNC) && writable) node.data = new Uint8Array(0);
              }
              const fd = self._allocFd();
              self.fds.set(fd, {
                type: 'file', node, pos: append ? node.data.length : 0,
                readable, writable, append, path: target,
              });
              self._writeU32(openedPtr, fd);
              return ERRNO.SUCCESS;
            } catch (e) {
              return ERRNO.FAULT;
            }
          },
          fd_read(fd, iovsPtr, iovsLen, nreadPtr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            if (desc.type === 'dir') return ERRNO.ISDIR;
            try {
              const view = self._view();
              let total = 0;
              for (let i = 0; i < iovsLen; i++) {
                const base = (iovsPtr >>> 0) + i * 8;
                const ptr = view.getUint32(base, true);
                const len = view.getUint32(base + 4, true);
                if (len === 0) continue;
                let payload;
                if (desc.type === 'stdin') {
                  const avail = self.stdinData.length - self.stdinPos;
                  const n = Math.max(0, Math.min(len, avail));
                  payload = self.stdinData.subarray(self.stdinPos, self.stdinPos + n);
                  self.stdinPos += n;
                } else if (desc.type === 'file') {
                  if (!desc.readable) return ERRNO.BADF;
                  const data = desc.node.data;
                  const avail = data.length - desc.pos;
                  const n = Math.max(0, Math.min(len, avail));
                  payload = data.subarray(desc.pos, desc.pos + n);
                  desc.pos += n;
                } else {
                  return ERRNO.BADF;
                }
                if (payload.length) self._bytes(ptr, payload.length).set(payload);
                total += payload.length;
                if (payload.length < len) break; // EOF / 无更多输入
              }
              self._writeU32(nreadPtr, total);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          fd_write(fd, iovsPtr, iovsLen, nwrittenPtr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            if (desc.type === 'stdin' || desc.type === 'dir') return ERRNO.BADF;
            try {
              const view = self._view();
              let total = 0;
              for (let i = 0; i < iovsLen; i++) {
                const base = (iovsPtr >>> 0) + i * 8;
                const ptr = view.getUint32(base, true);
                const len = view.getUint32(base + 4, true);
                if (len === 0) continue;
                const bytes = self._bytes(ptr, len).slice();
                if (desc.type === 'stdout') self._appendOutput('stdout', bytes);
                else if (desc.type === 'stderr') self._appendOutput('stderr', bytes);
                else if (desc.type === 'file') {
                  if (!desc.writable) return ERRNO.BADF;
                  self._writeFile(desc, bytes);
                } else return ERRNO.BADF;
                total += len;
              }
              self._writeU32(nwrittenPtr, total);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          fd_close(fd) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            if (fd <= 2) return ERRNO.SUCCESS;
            if (desc.type === 'dir' && desc.preopenName != null) return ERRNO.SUCCESS;
            self.fds.delete(fd);
            return ERRNO.SUCCESS;
          },
          fd_seek(fd, offset, whence, newoffsetPtr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            if (desc.type !== 'file') return ERRNO.PIPE;
            try {
              const off = Number(offset);
              const view = self._view();
              let base = 0;
              if (whence === 0) base = 0;
              else if (whence === 1) base = desc.pos;
              else if (whence === 2) base = desc.node.data.length;
              else return ERRNO.INVAL;
              const next = base + off;
              if (!Number.isFinite(next) || next < 0) return ERRNO.INVAL;
              desc.pos = next;
              view.setBigUint64(newoffsetPtr >>> 0, BigInt(next), true);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          fd_tell(fd, offsetPtr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            if (desc.type !== 'file') return ERRNO.PIPE;
            try { self._writeU64(offsetPtr, desc.pos); return ERRNO.SUCCESS; }
            catch (e) { return ERRNO.FAULT; }
          },
          fd_filestat_get(fd, ptr) {
            const desc = self.fds.get(fd);
            if (!desc) return ERRNO.BADF;
            try {
              if (desc.type === 'file') {
                self._writeFilestat(ptr, {
                  filetype: FILETYPE_REGULAR_FILE, size: desc.node.data.length, ino: 2,
                });
              } else if (desc.type === 'dir') {
                self._writeFilestat(ptr, { filetype: FILETYPE_DIRECTORY, size: 0, ino: 3 });
              } else {
                self._writeFilestat(ptr, { filetype: FILETYPE_CHARACTER_DEVICE, size: 0, ino: fd + 1 });
              }
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_filestat_get(dirfd, flags, pathPtr, pathLen, outPtr) {
            try {
              const guestPath = self._readString(pathPtr, pathLen);
              const resolved = self._resolve(dirfd, guestPath);
              if (resolved.error != null) return resolved.error;
              const stat = self.vfs.stat(resolved.path);
              if (!stat) return ERRNO.NOENT;
              self._writeFilestat(outPtr, {
                filetype: stat.type === 'dir' ? FILETYPE_DIRECTORY : FILETYPE_REGULAR_FILE,
                size: stat.type === 'file' ? stat.size : 0,
                ino: stat.type === 'dir' ? 3 : 2,
              });
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_unlink_file(dirfd, pathPtr, pathLen) {
            try {
              const guestPath = self._readString(pathPtr, pathLen);
              const resolved = self._resolve(dirfd, guestPath);
              if (resolved.error != null) return resolved.error;
              if (!self.vfs.hasFile(resolved.path)) {
                return self.vfs.isDir(resolved.path) ? ERRNO.ISDIR : ERRNO.NOENT;
              }
              self.vfs.removeFile(resolved.path);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_create_directory(dirfd, pathPtr, pathLen) {
            try {
              const guestPath = self._readString(pathPtr, pathLen);
              const resolved = self._resolve(dirfd, guestPath);
              if (resolved.error != null) return resolved.error;
              if (self.vfs.stat(resolved.path)) return ERRNO.EXIST;
              if (!self.vfs.isDir(dirnameOf(resolved.path))) return ERRNO.NOENT;
              self.vfs.addDir(resolved.path);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_remove_directory(dirfd, pathPtr, pathLen) {
            try {
              const guestPath = self._readString(pathPtr, pathLen);
              const resolved = self._resolve(dirfd, guestPath);
              if (resolved.error != null) return resolved.error;
              const ok = self.vfs.removeDir(resolved.path);
              return ok ? ERRNO.SUCCESS : ERRNO.NOTEMPTY;
            } catch (e) { return ERRNO.FAULT; }
          },
          path_rename(oldFd, oldPathPtr, oldPathLen, newFd, newPathPtr, newPathLen) {
            try {
              const oldGuest = self._readString(oldPathPtr, oldPathLen);
              const newGuest = self._readString(newPathPtr, newPathLen);
              const a = self._resolve(oldFd, oldGuest);
              if (a.error != null) return a.error;
              const b = self._resolve(newFd, newGuest);
              if (b.error != null) return b.error;
              return self.vfs.rename(a.path, b.path) ? ERRNO.SUCCESS : ERRNO.NOENT;
            } catch (e) { return ERRNO.FAULT; }
          },
          clock_time_get(clockId, precision, outPtr) {
            try {
              let ns;
              if (clockId === 0) ns = BigInt(Date.now()) * 1000000n;
              else ns = BigInt(Math.floor((typeof performance !== 'undefined' ? performance.now() : Date.now()) * 1e6));
              self._writeU64(outPtr, ns);
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
          random_get(bufPtr, bufLen) {
            try {
              const dst = self._bytes(bufPtr, bufLen);
              const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
              if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
                for (let off = 0; off < dst.length; off += 65536) {
                  cryptoObj.getRandomValues(dst.subarray(off, Math.min(dst.length, off + 65536)));
                }
              } else {
                for (let i = 0; i < dst.length; i++) dst[i] = Math.floor(Math.random() * 256);
              }
              return ERRNO.SUCCESS;
            } catch (e) { return ERRNO.FAULT; }
          },
        },
      };
    }
  }

  function concatChunks(chunks, total) {
    if (total <= 0) return new Uint8Array(0);
    const out = new Uint8Array(total);
    let off = 0;
    for (const c of chunks) {
      const n = Math.min(c.length, total - off);
      if (n <= 0) break;
      out.set(c.subarray(0, n), off);
      off += n;
    }
    return off === total ? out : out.subarray(0, off);
  }

  function formatRuntimeError(err) {
    if (!err) return '未知运行错误';
    if (err instanceof WebAssembly.RuntimeError) return 'RuntimeError: ' + (err.message || String(err));
    if (err && err.name && err.name !== 'Error') return err.name + ': ' + (err.message || String(err));
    return 'RuntimeError: ' + (err && err.message ? err.message : String(err));
  }

  // -------------------------------------------------------------------------
  // xcc 引擎：编译 + 单用例运行
  // -------------------------------------------------------------------------
  class XccEngine {
    constructor(assets) {
      this.assets = assets || {};
      this.wccModule = null;
      this.sysrootFiles = [];
      this._initPromise = null;
    }

    init() {
      if (!this._initPromise) {
        this._initPromise = (async () => {
          if (!this.assets.wccBytes) throw new Error('缺少编译器 wcc.wasm');
          const files = Array.isArray(this.assets.files) ? this.assets.files : [];
          this.sysrootFiles = files.map((f) => ({ path: normalizePath('/' + String(f.path)), data: toBytes(f.data) }));
          const wccBytes = toBytes(this.assets.wccBytes);
          this.wccModule = await WebAssembly.compile(wccBytes);
          return this;
        })();
      }
      return this._initPromise;
    }

    _seedSysroot(vfs) {
      vfs.mkdir('/tmp');
      vfs.mkdir('/usr');
      vfs.mkdir('/usr/include');
      vfs.mkdir('/usr/lib');
      vfs.mkdir('/usr/bin');
      vfs.mkdir(WORK_DIR);
      for (const f of this.sysrootFiles) vfs.seedFile(f.path, f.data);
    }

    _runInstance(module, vfs, options) {
      const proc = new WasiProcess(vfs, options);
      let instance;
      try {
        instance = new WebAssembly.Instance(module, proc.imports);
      } catch (err) {
        return { exitCode: 1, runtimeError: formatRuntimeError(err), proc, instance: null };
      }
      proc.attach(instance);
      let exitCode = 0;
      let runtimeError = null;
      try {
        if (!instance.exports._start || typeof instance.exports._start !== 'function') {
          throw new Error('WASM 模块没有 _start 入口');
        }
        instance.exports._start();
      } catch (err) {
        if (err instanceof WasiExit) {
          exitCode = err.code;
        } else {
          exitCode = 1;
          runtimeError = formatRuntimeError(err);
        }
      }
      return { exitCode, runtimeError, proc, instance };
    }

    // 编译源码为独立 WASI wasm
    async compile(source) {
      await this.init();
      const vfs = new VirtualFS();
      this._seedSysroot(vfs);
      vfs.seedFile(WORK_DIR + '/main.c', encode(source));
      const run = this._runInstance(this.wccModule, vfs, {
        args: ['cc', 'main.c'],
        env: {},
        stdin: '',
      });
      const stderr = run.proc.stderr;
      const stdout = run.proc.stdout;
      const message = stderr || stdout || (run.runtimeError || '');
      if (run.runtimeError) {
        return {
          ok: false,
          message: (message ? message + '\n' : '') + run.runtimeError,
          errors: [],
        };
      }
      if (run.exitCode !== 0) {
        return { ok: false, message: message || '编译失败', errors: [] };
      }
      const wasm = vfs.readFile(WORK_DIR + '/a.wasm');
      if (!wasm || wasm.length === 0) {
        return { ok: false, message: message || '编译失败（未产生可执行文件）', errors: [] };
      }
      return {
        ok: true,
        wasmBytes: wasm.slice(),
        message,
      };
    }

    compileProgram(wasmBytes) {
      return new WebAssembly.Module(toBytes(wasmBytes));
    }

    // 在全新隔离虚拟文件系统中运行单个用例
    runCase(program, test) {
      const module = program instanceof WebAssembly.Module ? program : this.compileProgram(program);
      const t = test || {};
      const vfs = new VirtualFS();
      vfs.mkdir('/tmp');
      vfs.mkdir(WORK_DIR);
      const inputFiles = t.files && typeof t.files === 'object' ? t.files : {};
      for (const [name, content] of Object.entries(inputFiles)) {
        const bytes = typeof content === 'string' ? encode(content) : toBytes(content);
        // 文件名应是相对工作目录的简单路径；保留 a.txt / out.txt 等原名
        const rel = String(name).replace(/^\/+/, '');
        vfs.seedFile(WORK_DIR + '/' + rel, bytes);
      }
      const run = this._runInstance(module, vfs, {
        args: ['a.wasm'],
        env: {},
        stdin: t.in == null ? '' : String(t.in),
      });
      const proc = run.proc;
      const files = {};
      if (t.checkFiles && typeof t.checkFiles === 'object') {
        for (const name of Object.keys(t.checkFiles)) {
          const rel = String(name).replace(/^\/+/, '');
          const data = vfs.readFile(WORK_DIR + '/' + rel);
          files[name] = data == null ? '' : decode(data);
        }
      }
      let error = null;
      let code = run.exitCode;
      if (run.runtimeError) {
        error = run.runtimeError;
        code = code === 0 ? 1 : code;
      }
      return {
        timeout: false,
        error,
        code: error ? 1 : code,
        stdout: proc.stdout,
        stderr: proc.stderr,
        truncated: proc.truncated,
        files,
      };
    }
  }

  // Node.js 侧从 pages-vendor/xcc 读取静态编译器资源（浏览器由主线程 fetch 后传入）
  async function loadXccAssetsFromDir(baseDir) {
    const fs = require('fs');
    const path = require('path');
    const manifestPath = path.join(baseDir, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, ''));
    const wccBytes = new Uint8Array(fs.readFileSync(path.join(baseDir, manifest.compiler || 'wcc.wasm')));
    const sysrootDir = path.join(baseDir, 'sysroot');
    const files = [];
    for (const rel of manifest.files || []) {
      files.push({ path: rel, data: new Uint8Array(fs.readFileSync(path.join(sysrootDir, rel))) });
    }
    return { wccBytes, files };
  }

  return {
    VirtualFS,
    WasiProcess,
    XccEngine,
    WasiExit,
    loadXccAssetsFromDir,
    normalizePath,
    OUTPUT_LIMIT,
  };
});
