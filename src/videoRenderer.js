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


function horse(c,x,y,s,t){
 c.save();c.translate(x,y+Math.sin(t*5)*4);c.scale(s,s);
 const leg=Math.sin(t*11)*13;
 c.fillStyle='#9b6548';c.beginPath();c.ellipse(0,0,55,28,-.08,0,Math.PI*2);c.fill();
 c.beginPath();c.moveTo(28,-12);c.quadraticCurveTo(43,-53,57,-65);c.lineTo(75,-57);c.quadraticCurveTo(55,-25,49,8);c.fill();
 c.beginPath();c.ellipse(72,-66,20,14,-.3,0,Math.PI*2);c.fill();
 c.fillStyle='#4a2c2d';c.beginPath();c.moveTo(56,-77);c.lineTo(51,-98);c.lineTo(68,-83);c.moveTo(74,-79);c.lineTo(86,-96);c.lineTo(87,-73);c.fill();
 c.strokeStyle='#4a2c2d';c.lineWidth=8;c.beginPath();c.moveTo(40,-48);c.quadraticCurveTo(16,-69,5,-45);c.stroke();
 c.strokeStyle='#65402f';c.lineWidth=10;c.lineCap='round';
 [[-34,15,-leg],[ -10,17,leg],[20,16,leg],[39,12,-leg]].forEach(([lx,ly,move])=>{c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+move*.35,ly+45);c.stroke()});
 c.strokeStyle='#4a2c2d';c.lineWidth=7;c.beginPath();c.moveTo(-48,-4);c.quadraticCurveTo(-78,8+Math.sin(t*8)*15,-75,35);c.stroke();
 c.fillStyle='#171d2a';c.beginPath();c.arc(78,-68,2.8,0,Math.PI*2);c.fill();
 c.restore();
}

function drawScene(c,w,h,scene,index,total,t,style,prompt){
 const text=(prompt+' '+(scene.desc||'')+' '+(scene.visual||'')+' '+style).toLowerCase();
 const night=/ليل|ليلية|فضاء|نجوم|night|space/.test(text);
 const forest=/غابة|حديقة|أشجار|عشب|forest|garden/.test(text);
 const beach=/بحر|شاطئ|موج|beach|sea/.test(text);
 const [a,b,accent]=palettes[(index+(forest?2:beach?3:0))%palettes.length];
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,night?'#10152f':a);bg.addColorStop(1,night?'#34305d':b);c.fillStyle=bg;c.fillRect(0,0,w,h);
 const sunX=night?w*.78:w*(.82-.04*t),sunY=h*.18;
 c.fillStyle=night?'#fff0b0':'#ffe7a1';c.beginPath();c.arc(sunX,sunY,Math.min(w,h)*.055,0,Math.PI*2);c.fill();
 if(!night){cloud(c,w*(.12+(t*.045)%1),h*.18,.72,.48);cloud(c,w*(.62-(t*.025)%1),h*.28,.55,.3)}
 for(let i=0;i<(night?18:7);i++)star(c,w*((i*.137+.04)%1),h*(.08+(i%4)*.085),Math.min(w,h)*(night?.009:.008),t*2+i);
 // Environment changes with the prompt.
 if(beach){
   c.fillStyle='#d2b67b';c.fillRect(0,h*.68,w,h*.32);
   c.fillStyle='#3b9db4';c.beginPath();c.moveTo(0,h*.61);for(let x=0;x<=w;x+=w/12)c.lineTo(x,h*.61+Math.sin(x/w*8+t*2)*h*.018);c.lineTo(w,h);c.lineTo(0,h);c.fill();
 }else{
   c.fillStyle=forest?'rgba(21,75,57,.75)':'rgba(13,37,51,.42)';
   c.beginPath();c.moveTo(0,h*.73);c.quadraticCurveTo(w*.25,h*.57,w*.48,h*.75);c.quadraticCurveTo(w*.77,h*.58,w,h*.72);c.lineTo(w,h);c.lineTo(0,h);c.fill();
   if(forest){for(let i=0;i<7;i++){const x=w*(i/6),th=h*(.12+(i%3)*.035);c.fillStyle='#244c42';c.fillRect(x-w*.009,h*.45,w*.018,h*.4);c.fillStyle=i%2?'#2d8260':'#34795b';c.beginPath();c.arc(x,h*.42,th,0,Math.PI*2);c.fill()}}
 }
 c.fillStyle='rgba(20,28,45,.42)';c.fillRect(0,h*.86,w,h*.14);
 for(let i=0;i<6;i++){const x=((i*.2+t*.08)%1.15-.08)*w,y=h*(.57+(i%2)*.08)+Math.sin(t*2+i)*h*.025;c.globalAlpha=.38;c.fillStyle=accent;c.beginPath();c.arc(x,y,Math.min(w,h)*.012,0,Math.PI*2);c.fill()}c.globalAlpha=1;
 const hasCat=/قط|cat/i.test(text),hasHorse=/حصان|خيل|horse|pony/i.test(text),isProduct=/هاتف|منتج|سيار|جهاز|phone|product/i.test(text);
 const isGirl=/فتاة|طفلة|بنت|girl|child/i.test(text);
 // Each storyboard beat has a distinct camera composition and action.
 const enter=ease(t),close=index===2,finale=index===total-1;
 const baseX=index===0?w*(.18+.28*enter):index===1?w*.43:index===2?w*.34:w*.5;
 const scale=Math.min(w,h)/720*(close?1.22:1);
 const cy=h*(close?.68:.67);
 if(hasHorse){horse(c,baseX+w*(close?.12:.08),cy,scale*.88,t)}
 if(!hasHorse){
   const action=index===0?'walk':index===1?'wave':index===2?'jump':'wave';
   character(c,baseX,cy,scale,t,action,isGirl?'#f18cae':index%2?'#70d6c5':'#ffad78',1);
 }
 if(hasCat){
   const catScale=Math.min(w,h)/900*(close?1.22:1);
   const catCount=close?3:2;
   for(let i=0;i<catCount;i++){
     const travel=(t*.24+i*.34)%1;
     const cx=baseX+w*(.13+travel*.18+(i%2)*.05);
     cat(c,cx,cy+Math.min(w,h)*(.07+(i%2)*.025),catScale*(i===1?.82:1),t+i*.7);
   }
   // A moving yarn ball gives the cats a clear action instead of a static pose.
   c.fillStyle='#ff7d9b';c.beginPath();c.arc(w*(.72-.22*t),h*.79,Math.min(w,h)*.018,0,Math.PI*2);c.fill();
   c.strokeStyle='#ffd3df';c.lineWidth=3;c.beginPath();c.arc(w*(.72-.22*t),h*.79,Math.min(w,h)*.024,t,t+Math.PI*1.5);c.stroke();
 }
 if(isProduct){const px=w*(close?.72:.78),py=h*.66+Math.sin(t*2)*Math.min(w,h)*.018;c.save();c.translate(px,py);c.rotate(Math.sin(t)*.08);rr(c,-Math.min(w,h)*.055,-Math.min(w,h)*.09,Math.min(w,h)*.11,Math.min(w,h)*.18,Math.min(w,h)*.018,'#18263d','#b9eaff');rr(c,-Math.min(w,h)*.044,-Math.min(w,h)*.07,Math.min(w,h)*.088,Math.min(w,h)*.14,Math.min(w,h)*.01,'#4ba5ba');c.restore()}
 // Large title cards are timed in/out, while the subject remains animated underneath.
 const fade=smooth(0,.16,t)*(1-smooth(.84,1,t));
 const title=scene.title||'مشهد جديد';
 c.globalAlpha=.94*fade;rr(c,w*.12,h*.19,w*.76,h*.13,Math.min(w,h)*.025,'rgba(8,13,26,.66)','rgba(255,255,255,.22)');
 c.fillStyle='#fff';c.textAlign='center';c.direction='rtl';c.font='700 '+Math.round(w*.031)+'px Arial';c.fillText(title,w*.5,h*.275);
 c.globalAlpha=1;
 if(finale){c.textAlign='center';c.fillStyle='#fff';c.font='700 '+Math.round(w*.036)+'px Arial';c.fillText('النهاية',w*.5,h*.88)}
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
