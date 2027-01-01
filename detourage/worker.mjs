// Détourage sur l'appareil : reçoit une image 320×320 (RGBA), renvoie un masque 320×320
import * as ort from './ort.wasm.min.mjs';
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
let session;
self.onmessage = async ({ data: { id, px } }) => {
  try {
    session ??= ort.InferenceSession.create(new URL('./silueta.onnx', import.meta.url).href, { executionProviders: ['wasm'] });
    const s = await session, N = 320 * 320, t = new Float32Array(3 * N), mean = [.485, .456, .406], std = [.229, .224, .225];
    let max = 1;
    for (let i = 0; i < px.length; i++) if (i % 4 < 3 && px[i] > max) max = px[i];
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) t[c * N + i] = (px[i * 4 + c] / max - mean[c]) / std[c];
    const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, 320, 320]) }, [s.outputNames[0]]);
    const d = out[s.outputNames[0]].data;
    let lo = Infinity, hi = -Infinity;
    for (const v of d) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const mask = new Uint8ClampedArray(N);
    for (let i = 0; i < N; i++) mask[i] = (((d[i] - lo) / (hi - lo || 1)) - .15) / .7 * 255;
    self.postMessage({ id, mask });
  } catch (e) { session = null; self.postMessage({ id, error: String(e?.message || e) }); }
};
