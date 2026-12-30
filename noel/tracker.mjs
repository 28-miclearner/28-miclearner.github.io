export async function createTracker(report) {
  report('加载识别程序');
  const {HandLandmarker, FilesetResolver} = await import('./vision/vision_bundle.mjs');
  const files = await FilesetResolver.forVisionTasks(new URL('./vision/wasm', import.meta.url).href);
  report('加载手势模型');
  const response = await fetch(new URL('./vision/hand.task', import.meta.url));
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const modelAssetBuffer = new Uint8Array(await response.arrayBuffer());
  if (modelAssetBuffer.length !== 7819105) throw new Error('模型下载不完整');
  report('初始化识别引擎');
  return HandLandmarker.createFromOptions(files, {
    baseOptions: {modelAssetBuffer, delegate:'CPU'}, runningMode:'VIDEO', numHands:2
  });
}
