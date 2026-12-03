const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const ease=v=>1-Math.pow(1-v,3);
function wrapText(ctx,text,maxWidth){
  const words=String(text||'').split(/\s+/);
  const lines=[];let line='';
  for(const word of words){
    const test=line?line+' '+word:word;
    if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test;
  }
  if(line)lines.push(line);
  return lines;
}
function rounded(ctx,x,y,w,h,r){
  const rr=Math.min(r,w/2,h/2);
  ctx.beginPath();ctx.moveTo(x+rr,y);ctx.arcTo(x+w,y,x+w,y+h,rr);ctx.arcTo(x+w,y+h,x,y+h,rr);ctx.arcTo(x,y+h,x,y,rr);ctx.arcTo(x,y,x+w,y,rr);ctx.closePath();
}
function drawFrame(ctx,w,h,scene,index,total,progress,style,prompt){
  const palettes=[['#10162c','#503a82','#9e83ff'],['#0d2834','#176879','#54d8cb'],['#291b22','#865039','#ffbd83'],['#171c36','#414d82','#b8a5ff']];
  const [c1,c2,accent]=palettes[index%palettes.length];
  const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const t=progress;
  ctx.save();ctx.globalAlpha=.18;
  for(let i=0;i<7;i++){
    const x=(w*(.12+i*.14)+Math.sin(t*Math.PI*2+i)*w*.025);
    const y=h*(.25+(i%3)*.22)+Math.cos(t*Math.PI*2+i)*h*.035;
    ctx.beginPath();ctx.arc(x,y,Math.min(w,h)*(.035+(i%2)*.018),0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.72)';ctx.font=`600 ${Math.round(w*.018)}px Arial`;ctx.textAlign='left';ctx.direction='ltr';ctx.fillText('ULTRA AI STUDIO',w*.07,h*.09);
  ctx.textAlign='right';ctx.fillStyle='rgba(255,255,255,.65)';ctx.fillText(`SCENE 0${index+1} / 0${total}`,w*.93,h*.09);
  const cardW=w*.76,cardH=h*.55,cardX=(w-cardW)/2,cardY=h*.22;
  const scale=.94+.06*ease(clamp(t*2,0,1));
  ctx.save();ctx.translate(w/2,h/2);ctx.scale(scale,scale);ctx.translate(-w/2,-h/2);
  rounded(ctx,cardX,cardY,cardW,cardH,Math.min(w,h)*.035);ctx.fillStyle='rgba(4,8,18,.40)';ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.19)';ctx.lineWidth=2;ctx.stroke();
  const cx=w/2,cy=cardY+cardH*.34;
  ctx.beginPath();ctx.arc(cx,cy,Math.min(w,h)*.085,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();
  ctx.beginPath();ctx.arc(cx,cy,Math.min(w,h)*.06,-Math.PI/2,-Math.PI/2+Math.PI*2*ease(t));ctx.strokeStyle=accent;ctx.lineWidth=Math.max(5,w*.008);ctx.stroke();
  ctx.restore();
  ctx.direction='rtl';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=`700 ${Math.round(w*.047)}px Arial`;
  const titleLines=wrapText(ctx,scene.title||'مشهد جديد',w*.78).slice(0,2);
  titleLines.forEach((line,i)=>ctx.fillText(line,w/2,h*.68+i*h*.065));
  ctx.fillStyle='rgba(245,247,255,.78)';ctx.font=`400 ${Math.round(w*.022)}px Arial`;
  const detail=scene.desc||prompt||'مشهد إبداعي من ULTRA AI STUDIO';
  wrapText(ctx,detail,w*.72).slice(0,2).forEach((line,i)=>ctx.fillText(line,w/2,h*.84+i*h*.04));
  ctx.fillStyle='rgba(255,255,255,.22)';rounded(ctx,w*.07,h*.94,w*.86,h*.008,8);ctx.fill();
  ctx.fillStyle=accent;rounded(ctx,w*.07,h*.94,w*.86*clamp((index+progress)/total,0,1),h*.008,8);ctx.fill();
  ctx.direction='ltr';ctx.textAlign='left';ctx.fillStyle='rgba(255,255,255,.55)';ctx.font=`400 ${Math.round(w*.013)}px Arial`;ctx.fillText(style||'Creative',w*.07,h*.915);
}
export async function renderStoryboardVideo({scenes,prompt,style,ratio,duration,onProgress}){
  if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw new Error('متصفحك لا يدعم تسجيل الفيديو. جرّب Chrome محدثاً.');
  const dimensions=ratio==='9:16'?[720,1280]:ratio==='1:1'?[900,900]:[1280,720];
  const [w,h]=dimensions;const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('تعذر تشغيل لوحة الرسم في المتصفح.');
  const stream=canvas.captureStream(30);
  const types=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
  const mimeType=types.find(t=>MediaRecorder.isTypeSupported(t));
  if(!mimeType){stream.getTracks().forEach(t=>t.stop());throw new Error('صيغة WebM غير مدعومة في هذا المتصفح.');}
  const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:4500000});
  const chunks=[];const totalMs=Math.max(5,Number(duration)||20)*1000;const sceneDuration=totalMs/scenes.length;
  return await new Promise((resolve,reject)=>{
    recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    recorder.onerror=()=>{stream.getTracks().forEach(t=>t.stop());reject(new Error('حدث خطأ أثناء تسجيل الفيديو.'))};
    recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());resolve(new Blob(chunks,{type:mimeType}))};
    const start=performance.now();
    const frame=now=>{
      const elapsed=Math.min(now-start,totalMs);const index=Math.min(scenes.length-1,Math.floor(elapsed/sceneDuration));
      const sceneProgress=(elapsed-index*sceneDuration)/sceneDuration;
      drawFrame(ctx,w,h,scenes[index],index,scenes.length,sceneProgress,style,prompt);
      onProgress?.(Math.round(elapsed/totalMs*100));
      if(elapsed>=totalMs){if(recorder.state!=='inactive')recorder.stop();return;}
      requestAnimationFrame(frame);
    };
    recorder.start(250);requestAnimationFrame(frame);
  });
}
