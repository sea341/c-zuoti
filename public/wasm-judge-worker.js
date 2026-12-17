// Web Worker：在浏览器后台线程内运行 xcc 编译器与编译产物的 WASI WASM
// 主线程负责在 4 秒超时后 worker.terminate()，避免死循环卡住页面
importScripts('wasm-engine.js');

let engine = null;
let programModule = null;

self.onmessage = async (event) => {
  const data = event.data || {};
  const id = data.id;
  try {
    switch (data.type) {
    case 'init': {
      const assets = data.assets || {};
      engine = new WasmEngine.XccEngine({ wccBytes: assets.wccBytes, files: assets.files || [] });
      await engine.init();
      programModule = null;
      if (data.wasmBytes) programModule = engine.compileProgram(data.wasmBytes);
      self.postMessage({ id, result: true });
      break;
    }
    case 'compile': {
      if (!engine) throw new Error('编译器尚未初始化');
      const r = await engine.compile(data.code);
      if (r.ok) programModule = engine.compileProgram(r.wasmBytes);
      self.postMessage({
        id,
        result: {
          ok: Boolean(r.ok),
          message: r.message || '',
          wasmBytes: r.ok ? r.wasmBytes.slice() : null,
        },
      });
      break;
    }
    case 'run': {
      if (!engine || !programModule) throw new Error('没有可运行的已编译程序');
      const run = engine.runCase(programModule, data.test || {});
      self.postMessage({ id, result: run });
      break;
    }
    default:
      throw new Error('未知 Worker 消息类型：' + String(data.type));
    }
  } catch (err) {
    self.postMessage({
      id,
      error: err && err.message ? err.message : String(err),
    });
  }
};
