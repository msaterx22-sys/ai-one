(async ()=>{
  try{
    console.log('POST /api/generate-video');
    const r = await fetch('http://127.0.0.1:3000/api/generate-video',{
      method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({prompt:'Test cinematic scene for download', aspectRatio:'16:9', resolution:'720p'})
    });
    const j = await r.json();
    console.log('generate response', j);
    const op = j.operationName || j.operationId;
    if (!op) { console.log('No operation returned'); process.exit(0); }
    console.log('operation:', op);
    for (let i=0;i<8;i++){
      await new Promise(r=>setTimeout(r,1500));
      const s = await fetch('http://127.0.0.1:3000/api/video-status', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({operationName:op})});
      const sj = await s.json();
      console.log('poll', i, sj.done ? 'done' : 'pending');
      if (sj.done){
        const uri = sj.response?.generatedVideos?.[0]?.video?.uri;
        console.log('video uri:', uri);
        if (uri){
          console.log('Downloading to downloaded_video.mp4');
          const cp = await import('child_process');
          const res = cp.spawnSync('curl.exe', ['-L','-o','downloaded_video.mp4', uri], { stdio: 'inherit' });
          console.log('curl exit', res.status);
        }
        break;
      }
    }
  }catch(e){console.error(e)}
})();
