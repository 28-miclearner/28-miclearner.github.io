let model;
onmessage = async ({data}) => {
  try {
    if (!model) {
      const {createTracker} = await import('./tracker.mjs');
      model = await createTracker(stage => postMessage({stage}));
      postMessage({ready:true});
      return;
    }
    postMessage({hands:model.detectForVideo(data.bitmap,data.time).landmarks});
  } catch (error) {
    postMessage({error:String(error)});
  } finally {
    data.bitmap?.close();
  }
};
