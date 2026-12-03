const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const smooth=(a,b,x)=>ease((x-a)/(b-a));
const palettes=[['#10213d','#345b83','#a9e6ff'],['#241b45','#7253a6','#f6c7ff'],['#143b3a','#2c8176','#b9f3cf'],['#492d25','#a85e43','#ffd19b']];
function rr(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
function cloud(c,x,y,s,a){c.save();c.globalAlpha=a;c.fillStyle='#fff';c.beginPath();c.arc(x,y,22*s,0,Math.PI*2);c.arc(x+23*s,y-13*s,27*s,0,Math.PI*2);c.arc(x+49*s,y,20*s,0,Math.PI*2);c.fill();c.restore()}
function star(c,x,y,r,a){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#fff3b0';c.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5,rad=i%2?r*.38:r;c.lineTo(Math.cos(q)*rad,Math.sin(q)*rad)}c.closePath();c.fill();c.restore()}
function character(c,x,y,s,t,action,color='#ffb36b',flip=1){
 c.save();c.translate(x,y);c.scale(s*flip,s);
 const bob=Math.sin(t*7)*3,walk=Math.sin(t*10);
 // shadow
 c.globalAlpha=.2;c.fillStyle='#071322';c.beginPath();c.ellipse(0,5,43,11,0,0,Math.PI*2);c.fill();c.globalAlpha=1;
 c.translate(0,bob);
 const arm=action==='wave'?Math.sin(t*8)*.35:Math.sin(t*9)*.55;
 const jump=action==='jump'?Math.sin(t*Math.PI*2)*-13:0;
 // legs
 c.strokeStyle='#26354d';c.lineWidth=12;c.lineCap='round';
 c.beginPath();c.moveTo(-13,54);c.lineTo(-17+walk*12,87+jump);c.stroke();
 c.beginPath();c.moveTo(13,54);c.lineTo(17-walk*12,87+jump);c.stroke();
 // shoes
 c.fillStyle='#f7f7ff';rr(c,-33+walk*12,79+jump,26,12,6,c.fillStyle);rr(c,9-walk*12,79+jump,26,12,6,c.fillStyle);
 // body
 rr(c,-31,4+jump,62,60,22,color,'rgba(30,35,60,.3)');
 // arms
 c.strokeStyle=color;c.lineWidth=13;c.beginPath();c.moveTo(-27,17+jump);c.lineTo(-49,42+jump+Math.sin(t*8)*5);c.stroke();
 c.beginPath();c.moveTo(27,17+jump);c.lineTo(49,40+jump+(action==='wave'?-Math.abs(Math.sin(t*8))*30:Math.sin(t*8)*5));c.stroke();
 // head
 c.fillStyle='#ffd4ad';c.beginPath();c.arc(0,-24+jump,36,0,Math.PI*2);c.fill();
 // hair
 c.fillStyle='#3a2941';c.beginPath();c.arc(0,-35+jump,36,Math.PI,Math.PI*2);c.lineTo(34,-17+jump);c.quadraticCurveTo(20,-25+jump,12,-12+jump);c.quadraticCurveTo(-4,-30+jump,-15,-12+jump);c.lineTo(-35,-16+jump);c.closePath();c.fill();
 // face
 c.fillStyle='#253047';c.beginPath();c.arc(-12,-23+jump,3.4,0,Math.PI*2);c.arc(12,-23+jump,3.4,0,Math.PI*2);c.fill();
 c.strokeStyle='#a94f52';c.lineWidth=2.5;c.beginPath();c.arc(0,-13+jump,9,.15,Math.PI-.15);c.stroke();
 c.restore();
}
function cat(c,x,y,s,t){
 c.save();c.translate(x,y+Math.sin(t*7)*5);c.scale(s,s);
 c.fillStyle='#f3b95e';c.beginPath();c.ellipse(0,0,33,22,0,0,Math.PI*2);c.fill();
 c.beginPath();c.moveTo(-22,-12);c.lineTo(-28,-43);c.lineTo(-5,-24);c.fill();c.beginPath();c.moveTo(12,-23);c.lineTo(32,-43);c.lineTo(28,-8);c.fill();
 c.fillStyle='#fff0cf';c.beginPath();c.arc(16,-7,17,0,Math.PI*2);c.fill();
 c.fillStyle='#263047';c.beginPath();c.arc(10,-10,2.5,0,Math.PI*2);c.arc(23,-10,2.5,0,Math.PI*2);c.fill();
 c.strokeStyle='#f3b95e';c.lineWidth=7;c.beginPath();c.moveTo(-28,5);c.quadraticCurveTo(-57,-22,-45,-42);c.stroke();
 c.restore();
}
function drawScene(c,w,h,scene,index,total,t,style,prompt){
 const [a,b,accent]=palettes[index%palettes.length],bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,a);bg.addColorStop(1,b);c.fillStyle=bg;c.fillRect(0,0,w,h);
 // soft light, moving clouds and stars
 const night=/ليل|ليلية|فضاء|نجوم/.test(prompt+' '+style);
 c.fillStyle=night?'#fff0a8':'#ffe7a1';c.beginPath();c.arc(w*.82,h*.19,Math.min(w,h)*.055,0,Math.PI*2);c.fill();
 cloud(c,w*(.15+(t*.025)%1),h*.18,.72,.5);cloud(c,w*(.6-(t*.018)%1),h*.28,.55,.32);
 for(let i=0;i<8;i++)star(c,w*(.08+i*.12),h*(.12+(i%3)*.09),Math.min(w,h)*.012,t*2+i);
 // hills / floor
 c.fillStyle='rgba(13,37,51,.42)';c.beginPath();c.moveTo(0,h*.73);c.quadraticCurveTo(w*.25,h*.57,w*.48,h*.75);c.quadraticCurveTo(w*.77,h*.58,w,h*.72);c.lineTo(w,h);c.lineTo(0,h);c.fill();
 c.fillStyle='rgba(20,28,45,.55)';c.fillRect(0,h*.84,w,h*.16);
 // decorative moving orbs
 for(let i=0;i<5;i++){const x=((i*.22+t*.06)%1.2-.1)*w,y=h*(.56+(i%2)*.08)+Math.sin(t*2+i)*h*.025;c.globalAlpha=.45;c.fillStyle=accent;c.beginPath();c.arc(x,y,Math.min(w,h)*.012,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 const hasCat=/قط|cat/i.test(prompt),isProduct=/هاتف|منتج|سيار|جهاز|phone|product/i.test(prompt);
 const action=['wave','walk','jump','wave'][index%4];
 const cx=w*(.5+Math.sin(t*1.5)*.12),cy=h*.66;
 character(c,cx,cy,Math.min(w,h)/720,t,action,index%2?'#70d6c5':'#ffad78',1);
 if(hasCat)cat(c,cx+w*.19,cy+Math.min(w,h)*.06,Math.min(w,h)/900,t);
 if(isProduct){const px=w*.77,py=h*.65+Math.sin(t*2)*10; c.save();c.translate(px,py);c.rotate(Math.sin(t)*.08);rr(c,-Math.min(w,h)*.055,-Math.min(w,h)*.09,Math.min(w,h)*.11,Math.min(w,h)*.18,Math.min(w,h)*.018,'#18263d','#b9eaff');rr(c,-Math.min(w,h)*.044,-Math.min(w,h)*.07,Math.min(w,h)*.088,Math.min(w,h)*.14,Math.min(w,h)*.01,'#4ba5ba');c.restore()}
 // speech bubble / narrative cue
 const bubbleX=w*.5,bubbleY=h*.27,fade=smooth(0,.2,t)*(1-smooth(.82,1,t));
 c.globalAlpha=.9*fade;rr(c,bubbleX-w*.25,bubbleY-h*.055,w*.5,h*.105,Math.min(w,h)*.025,'rgba(255,255,255,.93)');
 c.fillStyle='#27314a';c.textAlign='center';c.direction='rtl';c.font='700 '+Math.round(w*.024)+'px Arial';c.fillText(scene.title||'مشهد جديد',bubbleX,bubbleY+h*.012);c.globalAlpha=1;
 // progress / scene labels
 c.direction='ltr';c.textAlign='left';c.fillStyle='rgba(255,255,255,.85)';c.font='600 '+Math.round(w*.018)+'px Arial';c.fillText('ULTRA AI STUDIO',w*.055,h*.075);
 c.textAlign='right';c.fillText('SCENE '+String(index+1).padStart(2,'0')+' / '+String(total).padStart(2,'0'),w*.945,h*.075);
 c.fillStyle='rgba(255,255,255,.28)';rr(c,w*.055,h*.94,w*.89,h*.009,8,'rgba(255,255,255,.28)');
 rr(c,w*.055,h*.94,w*.89*clamp((index+t)/total,0,1),h*.009,8,accent);
}
export async function renderStoryboardVideo({scenes,prompt,style,ratio,duration,onProgress}){
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw new Error('متصفحك لا يدعم تسجيل الفيديو. جرّب Chrome محدثاً.');
 if(!scenes?.length)throw new Error('لا توجد مشاهد لتحريكها.');
 const [w,h]=ratio==='9:16'?[720,1280]:ratio==='1:1'?[900,900]:[1280,720];
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');if(!c)throw new Error('تعذر تشغيل لوحة الرسم.');
 const stream=canvas.captureStream(30),types=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'],mimeType=types.find(x=>MediaRecorder.isTypeSupported(x));
 if(!mimeType){stream.getTracks().forEach(x=>x.stop());throw new Error('صيغة WebM غير مدعومة في هذا المتصفح.');}
 const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:5000000}),chunks=[];
 const totalMs=Math.max(5,Number(duration)||20)*1000,sceneMs=totalMs/scenes.length;
 return await new Promise((resolve,reject)=>{
  recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
  recorder.onerror=()=>{stream.getTracks().forEach(x=>x.stop());reject(new Error('حدث خطأ أثناء تسجيل الفيديو.'))};
  recorder.onstop=()=>{stream.getTracks().forEach(x=>x.stop());resolve(new Blob(chunks,{type:mimeType}))};
  const start=performance.now();
  const tick=now=>{const elapsed=Math.min(now-start,totalMs),index=Math.min(scenes.length-1,Math.floor(elapsed/sceneMs)),local=(elapsed-index*sceneMs)/sceneMs;drawScene(c,w,h,scenes[index],index,scenes.length,local,style,prompt);onProgress?.(Math.round(elapsed/totalMs*100));if(elapsed>=totalMs){if(recorder.state!=='inactive')recorder.stop();return}requestAnimationFrame(tick)};
  recorder.start(250);requestAnimationFrame(tick);
 });
}
