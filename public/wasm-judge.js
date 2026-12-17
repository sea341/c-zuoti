// 浏览器内 WASM 判题器（主线程侧）+ Node 直跑共用判题辅助
// - BrowserWasmJudge：延迟加载 xcc 静态资源，Web Worker 内编译运行，4 秒超时 terminate 判 TLE
// - judgeWithEngine：Node 自测脚本直接用同一个 XccEngine + JudgeCore + Diagnose 判题
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../judge-core.js'), require('../diagnose.js'), root, true);
  } else {
    root.WasmJudge = factory(root.JudgeCore, root.CPracticeDiagnose, root, false);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (JudgeCore, Diagnose, root, isNode) {
  'use strict';

  const DEFAULT_RUN_TIMEOUT_MS = 4000;
  const DEFAULT_COMPILE_TIMEOUT_MS = 8000;

  class WorkerTimeoutError extends Error {
    constructor(timeoutMs) {
      super('操作超时（' + timeoutMs + ' ms）');
      this.name = 'WorkerTimeoutError';
      this.timeoutMs = timeoutMs;
    }
  }

  function compileFailure(code, message) {
    const msg = String(message == null ? '' : message) || '编译失败';
    const errors = JudgeCore.parseWccErrors(msg);
    if (!errors.length) {
      errors.push({ file: 'main.c', line: 1, col: 1, level: 'error', message: msg.split('\n')[0] || '编译失败' });
    }
    const result = { status: 'CE', message: msg, errors, results: [] };
    result.diagnosis = Diagnose.diagnoseCompile(errors, code);
    return result;
  }

  function evaluateAndDiagnose(code, test, index, run) {
    const r = JudgeCore.evaluateCase(test, index, run);
    if (!r.ok) {
      r.diagnosis = Diagnose.diagnoseWrong({
        code,
        expected: r.expected,
        actual: r.actual,
        input: r.input,
      });
    }
    return r;
  }

  // Node 自测：同步引擎执行全部用例（超时保护由浏览器 Worker 提供）
  async function judgeWithEngine(engine, code, tests) {
    const list = Array.isArray(tests) ? tests : [];
    const compiled = await engine.compile(code);
    if (!compiled.ok) return compileFailure(code, compiled.message);

    const program = engine.compileProgram(compiled.wasmBytes);
    const results = [];
    for (let i = 0; i < list.length; i++) {
      const run = engine.runCase(program, list[i]);
      results.push(evaluateAndDiagnose(code, list[i], i, run));
      if (run && run.timeout) break;
    }
    return {
      status: JudgeCore.summarizeResults(results),
      results,
      message: compiled.message || '',
      totalTests: list.length,
    };
  }

  function normalizeBase(base, fallback) {
    let s = String(base || fallback || './');
    if (!/\/$/.test(s)) s += '/';
    return s;
  }

  function joinUrl(base, rel) {
    return base + String(rel || '').replace(/^\/+/, '');
  }

  function bytesFromBuffer(buffer) {
    return buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  }

  class BrowserWasmJudge {
    constructor(options = {}) {
      this.xccBase = normalizeBase(options.xccBase, './xcc/');
      this.workerUrl = String(options.workerUrl || './wasm-judge-worker.js');
      this.compileTimeoutMs = Number(options.compileTimeoutMs) > 0
        ? Number(options.compileTimeoutMs) : DEFAULT_COMPILE_TIMEOUT_MS;
      this.runTimeoutMs = Number(options.runTimeoutMs) > 0
        ? Number(options.runTimeoutMs) : DEFAULT_RUN_TIMEOUT_MS;
      this._assets = null;
      this._assetsPromise = null;
      this._lastWasm = null;
      this._worker = null;
      this._pending = new Map();
      this._msgSeq = 0;
      this._queue = Promise.resolve();
    }

    hasLoadedAssets() {
      return Boolean(this._assets);
    }

    // 首次判题时才加载编译器（避免页面空载浪费时间）
    _ensureAssets() {
      if (this._assets) return Promise.resolve(this._assets);
      if (!this._assetsPromise) {
        this._assetsPromise = this._loadAssets()
          .then((assets) => {
            this._assets = assets;
            return assets;
          })
          .catch((err) => {
            this._assetsPromise = null;
            throw err;
          });
      }
      return this._assetsPromise;
    }

    async _fetchWithTimeout(url, timeoutMs = 15000) {
      if (typeof AbortController === 'undefined') return fetch(url);
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        return await fetch(url, { signal: ctrl.signal });
      } finally {
        clearTimeout(timer);
      }
    }

    async _fetchBuffer(url, kind) {
      let res;
      try {
        res = await this._fetchWithTimeout(url, 15000);
      } catch (err) {
        const msg = err && err.name === 'AbortError' ? '请求超时' : (err && err.message ? err.message : String(err));
        throw new Error('无法加载' + kind + '：' + url + '（' + msg + '）');
      }
      if (!res.ok) throw new Error('无法加载' + kind + '：HTTP ' + res.status + ' ' + url);
      return await res.arrayBuffer();
    }

    async _loadAssets() {
      const manifestUrl = joinUrl(this.xccBase, 'manifest.json');
      let manifestRes;
      try {
        manifestRes = await this._fetchWithTimeout(manifestUrl, 15000);
      } catch (err) {
        const msg = err && err.name === 'AbortError' ? '请求超时' : (err && err.message ? err.message : String(err));
        throw new Error('无法加载浏览器内编译器清单：' + manifestUrl + '（' + msg + '）');
      }
      if (!manifestRes.ok) throw new Error('无法加载浏览器内编译器清单：HTTP ' + manifestRes.status + ' ' + manifestUrl);
      let manifest;
      try {
        manifest = await manifestRes.json();
      } catch (err) {
        throw new Error('浏览器内编译器清单格式错误');
      }
      const compilerName = manifest && manifest.compiler ? manifest.compiler : 'wcc.wasm';
      const relFiles = manifest && Array.isArray(manifest.files) ? manifest.files : [];
      const [wccBuf, ...fileBufs] = await Promise.all([
        this._fetchBuffer(joinUrl(this.xccBase, compilerName), '编译器 ' + compilerName),
        ...relFiles.map((rel) => this._fetchBuffer(joinUrl(this.xccBase, 'sysroot/' + rel), '头文件/库 ' + rel)),
      ]);
      const files = relFiles.map((rel, i) => ({ path: rel, data: bytesFromBuffer(fileBufs[i]) }));
      return { wccBytes: bytesFromBuffer(wccBuf), files };
    }

    _spawnWorker() {
      const href = root && root.location && root.location.href ? root.location.href : undefined;
      let url = this.workerUrl;
      try {
        if (href) url = new URL(this.workerUrl, href).href;
      } catch (e) { /* 保留原地址 */ }
      let worker;
      try {
        worker = new Worker(url, { name: 'c-practice-wasm-judge' });
      } catch (err) {
        throw new Error('无法创建 Web Worker：' + (err && err.message ? err.message : String(err)));
      }
      worker.onmessage = (ev) => this._handleMessage(worker, ev.data || {});
      worker.onerror = (ev) => {
        const msg = ev && ev.message ? ev.message : 'Web Worker 运行错误';
        if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
        this._discardWorker(worker, new Error(msg));
      };
      this._worker = worker;
      return worker;
    }

    _handleMessage(worker, data) {
      const id = data.id;
      if (id == null) return;
      const entry = this._pending.get(id);
      if (!entry || entry.worker !== worker) return;
      this._pending.delete(id);
      if (entry.timer) clearTimeout(entry.timer);
      if (Object.prototype.hasOwnProperty.call(data, 'error') && data.error != null) {
        entry.reject(new Error(String(data.error)));
      } else {
        entry.resolve(data.result);
      }
    }

    _rejectPending(worker, err) {
      for (const [id, entry] of [...this._pending.entries()]) {
        if (entry.worker !== worker) continue;
        this._pending.delete(id);
        if (entry.timer) clearTimeout(entry.timer);
        entry.reject(err);
      }
    }

    _discardWorker(worker, err) {
      const w = worker || this._worker;
      if (!w) return;
      if (this._worker === w) this._worker = null;
      try { w.terminate(); } catch (e) { /* 忽略 */ }
      this._rejectPending(w, err || new Error('Web Worker 已终止'));
    }

    _call(message, timeoutMs) {
      const worker = this._worker;
      if (!worker) return Promise.reject(new Error('Web Worker 未启动'));
      const id = ++this._msgSeq;
      return new Promise((resolve, reject) => {
        const entry = { resolve, reject, worker, timer: null };
        if (timeoutMs > 0) {
          entry.timer = setTimeout(() => {
            if (!this._pending.has(id)) return;
            this._pending.delete(id);
            this._discardWorker(worker, new Error('Web Worker 已因超时终止'));
            reject(new WorkerTimeoutError(timeoutMs));
          }, timeoutMs);
        }
        this._pending.set(id, entry);
        try {
          worker.postMessage(Object.assign({}, message, { id }));
        } catch (err) {
          this._pending.delete(id);
          if (entry.timer) clearTimeout(entry.timer);
          reject(err);
        }
      });
    }

    async _ensureWorker(assets, wasmBytes) {
      if (this._worker) return this._worker;
      const worker = this._spawnWorker();
      try {
        await this._call({
          type: 'init',
          assets,
          wasmBytes: wasmBytes || null,
        }, this.compileTimeoutMs);
        return worker;
      } catch (err) {
        this._discardWorker(worker, err);
        throw err;
      }
    }

    // 串行执行判题请求，避免同一 Worker 上消息相互干扰
    judge(code, tests) {
      const src = String(code == null ? '' : code);
      const list = Array.isArray(tests) ? tests : [];
      const task = this._queue.then(() => this._judgeNow(src, list));
      this._queue = task.then(() => undefined, () => undefined);
      return task;
    }

    async _judgeNow(code, tests) {
      let assets;
      try {
        assets = await this._ensureAssets();
      } catch (err) {
        throw new Error(err && err.message ? err.message : String(err));
      }

      try {
        await this._ensureWorker(assets, null);
      } catch (err) {
        if (err instanceof WorkerTimeoutError) {
          return compileFailure(code, '加载浏览器内编译器超时（' + Math.round(this.compileTimeoutMs / 1000) + ' 秒）');
        }
        throw new Error('初始化浏览器内编译器失败：' + (err && err.message ? err.message : String(err)));
      }

      let compiled;
      try {
        compiled = await this._call({ type: 'compile', code }, this.compileTimeoutMs);
      } catch (err) {
        if (err instanceof WorkerTimeoutError) {
          return compileFailure(code, '编译超时（浏览器内编译器 ' + Math.round(this.compileTimeoutMs / 1000) + ' 秒未完成）');
        }
        throw new Error('浏览器内编译失败：' + (err && err.message ? err.message : String(err)));
      }
      if (!compiled || !compiled.ok) {
        return compileFailure(code, compiled && compiled.message ? compiled.message : '编译失败');
      }

      const wasmBytes = compiled.wasmBytes;
      this._lastWasm = wasmBytes;
      const results = [];

      for (let i = 0; i < tests.length; i++) {
        if (!this._worker) {
          try {
            await this._ensureWorker(assets, wasmBytes);
          } catch (err) {
            const run = {
              timeout: false,
              error: '恢复浏览器内运行时失败：' + (err && err.message ? err.message : String(err)),
              stdout: '', stderr: '',
            };
            results.push(evaluateAndDiagnose(code, tests[i], i, run));
            break;
          }
        }

        let run;
        try {
          run = await this._call({ type: 'run', test: tests[i] }, this.runTimeoutMs);
        } catch (err) {
          if (err instanceof WorkerTimeoutError) {
            // 4 秒未结束：_call 已 terminate Worker，判 TLE 并停止后续用例，避免题题等待 4 秒
            run = { timeout: true, stdout: '', stderr: '', truncated: true };
            results.push(evaluateAndDiagnose(code, tests[i], i, run));
            break;
          }
          this._discardWorker(this._worker, err);
          run = {
            timeout: false,
            error: 'Web Worker 执行失败：' + (err && err.message ? err.message : String(err)),
            stdout: '', stderr: '',
          };
        }
        const r = evaluateAndDiagnose(code, tests[i], i, run);
        results.push(r);
        if (run && run.timeout) break;
      }

      return {
        status: JudgeCore.summarizeResults(results),
        results,
        message: compiled.message || '',
        totalTests: tests.length,
      };
    }
  }

  return {
    BrowserWasmJudge,
    judgeWithEngine,
    compileFailure,
    WorkerTimeoutError,
    DEFAULT_RUN_TIMEOUT_MS,
    DEFAULT_COMPILE_TIMEOUT_MS,
  };
});
