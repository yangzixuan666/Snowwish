async function makeMovie(paint,canvas,progress,check,high=false){
 const yieldUI=()=>new Promise(r=>setTimeout(r,1));
 const fps=high?240:60,frames=24*fps,us=n=>Math.round(n*1e6/fps);
 function mux(w,h){
  const file=new Mp4Muxer.ArrayBufferTarget();
  const writer=new Mp4Muxer.Muxer({target:file,video:{codec:'avc',width:w,height:h,frameRate:fps},fastStart:'in-memory'});
  function finish(){
   writer.finalize();
   return new Blob([file.buffer],{type:'video/mp4'})
  }
  return {writer,finish}
 }
 async function native(){
  const config={codec:high?'avc1.42003e':'avc1.42002a',width:high?2160:1080,height:high?3840:1920,bitrate:high?56000000:17500000,framerate:fps,latencyMode:'realtime',avc:{format:'avc'}};
  if(!(await VideoEncoder.isConfigSupported(config)).supported)throw new Error('No native encoder');
  const {writer,finish}=mux(config.width,config.height);
  let failure=null,done=0,enc=new VideoEncoder({output:(chunk,meta)=>{try{writer.addVideoChunk(chunk,meta);done++}catch(e){failure=e}},error:e=>failure=e});
  try{
   enc.configure(config);
   for(let i=0;i<frames;i++){
    check();if(failure)throw failure;
    while(enc.encodeQueueSize>5){await yieldUI();check();if(failure)throw failure}
    const target=paint(i/fps,config.width,config.height);
    let image=new VideoFrame(target,{timestamp:us(i),duration:us(i+1)-us(i),alpha:'discard'});
    try{enc.encode(image,{keyFrame:i%(fps*2)===0})}finally{image.close()}
    if(i%3===0){progress(i/frames);await yieldUI()}
   }
   await enc.flush();if(failure||done!==frames)throw failure||new Error('Incomplete video');
   return finish()
  }finally{if(enc.state!=='closed')enc.close()}
 }
 return native();
}
