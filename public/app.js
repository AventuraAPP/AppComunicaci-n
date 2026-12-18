// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
"use strict";
const byId = id => document.getElementById(id);
const faces = [
  ["Órbita","Anillo orbital y dos notas ascendentes.","#08182e","#59e9ff","#9b94ff","#f3f8ff","#172944","#afc4df",[587,880,440],"sine"],
  ["Pulso","Dial deportivo, aguja de luz y golpe electrónico.","#230f18","#ff856f","#ffcb5e","#fff4ee","#49212d","#e8bbbe",[310,622,196],"triangle"],
  ["Píxel","Consola violeta con mascota y tonos de ocho bits.","#271442","#65ffcd","#ff94eb","#fff6ff","#492566","#d9b5fa",[660,990,523],"square"],
  ["Bosque","Curvas de relieve y percusión suave de madera.","#071f1b","#c4ed76","#5be3ab","#f3fff0","#163e32","#b1d8bd",[427,540,260],"sine"],
  ["Casete","Rejilla retro, aguja analógica y clic de cierre.","#f5e6c7","#af3a0a","#5d3926","#2c241d","#e5cfa8","#684c36",[285,412,167],"triangle"],
  ["Eclipse","Alto contraste y movimiento mínimo.","#030303","#fff16b","#fff","#fff","#272727","#eee",[523,523,349],"sine"],
 ["Ranger","Camuflaje digital verde oliva y radar.","#162216","#d3ef76","#88bb68","#fcffeb","#354632","#c2d2aa",[392,523,245],"triangle"],
 ["Duna","Arena, cobre y galones de expedición.","#372519","#ffd482","#ff9753","#fff5dc","#573e2a","#ecd0ab",[300,450,225],"sine"],
 ["Naval","Azul marino con sonar y brújula.","#041a35","#77e6ff","#fdb55e","#edfaff","#163957","#b6d3e9",[680,860,380],"sine"],
 ["Neón","Rayos eléctricos y grafiti violeta.","#220c37","#ff87e6","#39f5ff","#fff4fd","#48225c","#ebc6fd",[740,1108,494],"triangle"],
 ["Sakura","Pétalos de cerezo y destellos dorados.","#41172d","#ffbbce","#ffe295","#fff3f7","#67314b","#f0cad8",[784,988,659],"sine"],
 ["Skate","Cuadros de carrera y ondas urbanas.","#0e1d2e","#a6ff69","#ff8657","#f3fff8","#253a50","#c3d6ef",[440,660,330],"square"]
];
const radio=byId("radio");
let selected=0, friends=false, mode="idle", sound=true, ac=null, timer=0, tick=0, start=0;
const n=(i,f)=>Array.from({length:i},(_,j)=>f(j)).join("");
const polar=(a,r)=>[120+r*Math.cos(a*Math.PI/180),120+r*Math.sin(a*Math.PI/180)].map(x=>x.toFixed(2)).join(" ");
function art(i,mini){
  const [,,bg,fg,accent,,shade]=faces[i], view=mini?"0 0 240 118":"-23 0 286 240";
  const ring=(r,c,w=1,o=.7,d="")=>'<circle cx="120" cy="120" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'" stroke-dasharray="'+(d||"none")+'"/>';
  const marks=(count,r,sz,thick,palette)=>n(count,k=>'<path d="M'+polar(k*360/count,r)+' L'+polar(k*360/count,r+(k%5===0?sz:sz*.55))+'" stroke="'+palette(k)+'" stroke-width="'+thick+'"/>');
  let s="";
  if(i===0){
    s=ring(111,fg,1,.25)+ring(102,fg,1.4,.6,"2 5")+ring(83,fg,1,.55)+'<g class="rot"><ellipse cx="120" cy="120" rx="134" ry="81" transform="rotate(-23 120 120)" fill="none" stroke="'+accent+'" stroke-width="1.6"/><circle cx="243" cy="68" r="4" fill="'+accent+'"/><circle cx="38" cy="194" r="4" fill="'+fg+'"/></g><g class="pulse">'+ring(95,fg,2,.75,"116 25 80 78")+'</g>';
  } else if(i===1){
    s=ring(83,accent,1,.75)+marks(90,91,20,3,k=>k%7<4?fg:accent)+'<g class="rot">'+ring(115,fg,3,.7,"120 11 50 180")+'</g><path d="M178 56l29-22-20 30z" fill="'+accent+'"/>';
  } else if(i===2){
    s=n(8,k=>'<path d="M-22 '+(41+k*24)+'H262" stroke="'+accent+'" opacity=".12"/>')+'<path d="M44 60V42H60V27H180V42H196V60H210V180H196V196H180V213H60V196H44V180H30V60Z" stroke="'+accent+'" stroke-width="4" fill="none"/><g fill="'+fg+'">'+n(9,j=>'<rect x="'+(57+j*14)+'" y="186" width="9" height="8" opacity="'+(.4+.6*(j%2))+'"/>')+'</g><g fill="'+fg+'"><path d="M101 43h8v-7h4v7h14v-7h4v7h8v13h-7v-4h-24v4h-7z"/><path fill="'+bg+'" d="M110 45h4v4h-4zM126 45h4v4h-4z"/></g>';
  } else if(i===3){
    s=n(8,j=>'<path d="M-29 '+(30+j*24)+' q47 -38 90 0 t99 0 t120 0" fill="none" stroke="'+accent+'" stroke-width="1" opacity=".22"/>')+ring(86,fg,2)+ring(103,fg,.8,.8)+marks(32,97,9,1.7,k=>k%4?accent:fg)+'<g class="pulse">'+ring(110,fg,2,.4)+'</g><path fill="'+fg+'" d="M120 4l-7 20 7-5 7 5zM120 236l-7-20 7 5 7-5z"/>';
  } else if(i===4){
    s=n(23,j=>'<path d="M-25 '+(12+j*10)+'h295" stroke="'+accent+'" opacity=".19" stroke-width="2"/>')+'<circle cx="120" cy="120" r="104" fill="'+bg+'"/>'+ring(104,accent,3,1)+ring(94,accent,1,1)+marks(60,77,14,2,k=>k>42&&k<53?fg:accent)+'<path fill="'+fg+'" d="M180 76l-9-8 27-18z"/>';
  } else {
    s=ring(99,accent,3,1)+ring(87,fg,8,1,"182 90")+marks(4,104,14,5,()=>fg);
  }
  if(i>=6){
    const path=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
    if(i<=8){
      s=n(17,y=>n(20,x=>{
        const k=(x*7+y*17+x*y*13+y*y)%11;
        return '<rect x="'+(-27+x*15)+'" y="'+(y*15)+'" width="16" height="16" fill="'+(k<5?accent:fg)+'" opacity="'+(k%4*.054)+'"/>';
      }))+'<circle cx="120" cy="120" r="105" fill="'+bg+'"/>'+ring(103,fg,2)+marks(60,88,12,2,k=>k%5?fg:accent);
      if(i===6)s+='<g class="rot"><path fill="'+fg+'" opacity=".42" d="M120 120L120 18A102 102 0 0 1 208 69Z"/></g>'+ring(80,fg,2);
      if(i===7)s+=n(3,k=>path('M76 '+(27+k*9)+'l44 14 44-14',accent,5))+path('M36 78L72 42H168L204 78V162L168 198H72L36 162Z',fg,3);
      if(i===8)s+='<g class="pulse">'+ring(84,fg,4)+ring(111,accent,2)+'</g>'+n(4,k=>'<path transform="rotate('+k*90+' 120 120)" d="M120 4l-9 29 9-5 9 5z" fill="'+accent+'"/>');
    }else if(i===9){
      s=n(12,k=>'<path transform="rotate('+k*30+' 120 120)" d="M119 7l-18 27h16l-9 18 30-31h-17l8-14Z" fill="'+(k%2?fg:accent)+'"/>')+'<g class="pulse">'+ring(87,accent,4)+'</g>';
    }else if(i===10){
      s='<g class="rot">'+n(14,k=>'<ellipse transform="rotate('+k*360/14+' 120 120)" cx="120" cy="43" rx="20" ry="36" fill="'+(k%2?fg:accent)+'" opacity=".68"/>')+'</g>'+ring(81,accent,3);
    }else{
      s=n(2,j=>n(32,k=>'<path transform="rotate('+k*11.25+' 120 120)" d="M110 '+(8+j*13)+'h20v13h-20z" fill="'+((k+j)%2?fg:shade)+'"/>'))+ring(80,accent,5)+path('M0 70L36 48M206 192L240 170',accent,6);
    }
  }
  if(i!==5&&i!==4){
    s+='<g class="bars">'+n(5,j=>n(2,b=>{const h=[8,20,36,22,10][j];return '<rect x="'+(b?219+j*5: -3-j*5)+'" y="'+(120-h/2)+'" width="3" height="'+h+'" rx="1.5" fill="'+fg+'" style="animation-delay:-'+(j*.13)+'s"/>'} ))+'</g>';
  }
  if(mini) {
    s='<g transform="translate(61 0) scale(.49)">'+s+'<circle cx="120" cy="120" r="63" fill="'+shade+'" stroke="'+fg+'" stroke-width="4"/><path d="M85 112v16m17-31v46m18-60v74m18-56v38m17-29v20" stroke="'+fg+'" stroke-width="8" stroke-linecap="round"/></g>';
  }
  return '<svg viewBox="'+view+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+s+'</svg>';
}
function soundFX(which){
  if(!sound)return;
  try{
    if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state==="suspended")ac.resume().catch(()=>{});
    const f=faces[selected], tones=f[8], retro=selected===4;
    const seq=which==="in"?[0,1]:which==="out"?[2]:which==="rx"?[1,0]:[2,0,1];
    seq.forEach((j,k)=>{
      const osc=ac.createOscillator(), gain=ac.createGain(), t=ac.currentTime+.012+k*(retro?.057:.094);
      const len=retro?.065:selected===3?.145:.12;
      osc.type=f[9];osc.frequency.setValueAtTime(tones[j],t);
      if(retro||selected===1||selected===3)osc.frequency.exponentialRampToValueAtTime(tones[j]*(retro?.3:.75),t+len*.8);
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(selected===2?.034:.093,t+.007);
      gain.gain.exponentialRampToValueAtTime(.0001,t+len);
      osc.connect(gain);
      if(ac.createStereoPanner){
        const pan=ac.createStereoPanner();
        pan.pan.value=seq.length===1||selected===5?0:(k/(seq.length-1)-.5)*(which==="rx"?-1.2:1.2);
        gain.connect(pan);pan.connect(ac.destination);
      } else gain.connect(ac.destination);
      osc.start(t);osc.stop(t+len+.01);
    });
  }catch(_){byId("message").textContent="El navegador no pudo reproducir los tonos. La vista previa sigue disponible.";}
}
function changeFace(idx,preview=true){
  selected=idx;
  const f=faces[idx];
  radio.dataset.face=String(idx);
  ["bg","fg","extra","t","shade","weak"].forEach((key,k)=>radio.style.setProperty("--"+key,f[2+k]));
  byId("number").textContent=String(idx+1).padStart(2,"0")+" / 12";
  byId("art").innerHTML=art(idx,false);
  byId("desc").innerHTML="<strong>"+f[0]+".</strong> "+f[1];
  Array.from(byId("picks").children).forEach((b,k)=>b.setAttribute("aria-pressed",String(idx===k)));
  localStorage.setItem("skin",idx);
  if(preview)soundFX("in");
}
faces.forEach((f,i)=>{
  let btn=document.createElement("button");btn.className="pick";
  btn.innerHTML='<span class="thumb" style="background:'+f[2]+'">'+art(i,true)+'</span>'+f[0];
  btn.addEventListener("click",()=>changeFace(i));byId("picks").appendChild(btn);
});


const msg=t=>byId('message').textContent=t,talk=byId('talk');
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const decode=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
let invitation=location.hash.slice(1).split('.');
if(invitation[1])history.replaceState(null,'',location.pathname);
let channel=invitation[0]==='Amigos'?'Amigos':'Familia';
let key='',id='',host=false,secret='',cipher,people=[],owner='',round='',intent=null,mic=null,capture,node,ready=false;
let generation=0,playAt=0,rxSeq=-1,connected=true,lock,received=0;
const playing=new Set(),aad=(r,i)=>new TextEncoder().encode(r+':'+i);
async function api(op,params={}){
 const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,key,...params}),signal:AbortSignal.timeout(op==='poll'?7500:4200)});
 if(!res.ok)throw Error(String(res.status));return res.json();
}
function view(){
 const rx=owner&&owner!==id;
 radio.dataset.mode=mode==='tx'?'tx':rx?'rx':'idle';
 byId('state').textContent=!key?'Sin conectar':!connected?'Reconectando':people.length<2?'Esperando compañía':mode==='tx'?'Al aire':rx?(people.find(x=>x[0]===owner)?.[1]||'Alguien')+' habla':intent?'Pidiendo turno':'Canal libre';
 byId('hint').textContent=mode==='tx'?'Soltá para escuchar':rx?'Esperá tu turno':people.length>1?'Mantené para hablar':key?'Esperá a los demás':'Entrá para hablar';
 byId('members').textContent=key?people.map(p=>p[1]).join(' · '):'Sin participantes';
 byId('ptt').textContent=mode==='tx'?Math.max(0,45-Math.floor((Date.now()-start)/1000))+' s':'PTT';
 byId('chid').textContent=channel.toUpperCase();
 byId('fam').setAttribute('aria-pressed',channel==='Familia');byId('pal').setAttribute('aria-pressed',channel==='Amigos');
 talk.setAttribute('aria-pressed',mode==='tx');
 byId('loginCode').hidden=!!invitation[1];
 byId('join').textContent=(invitation[1]?'Entrar a ':'Crear canal · ')+channel;
 byId('login').hidden=!!key;byId('online').hidden=!key;
 byId('invite').hidden=!host;byId('invite').disabled=people.length>=6;
 byId('rxlabel').textContent=ac?.state==='running'?'Audio activo':'Activar audio';
}
async function enable(){
 if(!ac)ac=new AudioContext({latencyHint:'interactive'});
 await ac.resume();if(!ready){await ac.audioWorklet.addModule('/audio.js');ready=true}view();
}
async function keepScreen(){
 try{if(key&&!document.hidden&&!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request('screen');lock.onrelease=()=>lock=null}}catch{}
}
function stop(){
 const old=intent;if(!old)return;intent=null;clearInterval(tick);clearTimeout(timer);
 mic?.getTracks().forEach(t=>t.stop());mic=null;
 capture?.disconnect();node?.disconnect();if(node)node.port.onmessage=null;capture=node=null;
 if(old.round)api('free',{round:old.round,key:old.key}).catch(()=>{});
 if(mode==='tx'){soundFX('out');msg('Micrófono cerrado.')}mode='idle';view();
}
function quiet(){for(const s of playing)s.stop();playing.clear();playAt=0}
function exit(){
 stop();quiet();if(key)api('exit').catch(()=>{});
 generation++;key=id=secret=owner=round='';host=false;cipher=null;people=[];lock?.release();byId('link').hidden=true;byId('link').value='';view();msg('Saliste del canal.');
}
async function hear(d){
 if(d.round!==round||owner===id||document.hidden||d.seq<=rxSeq)return;
 const bytes=decode(d.data);
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:aad(d.round,d.seq)},cipher,bytes.slice(12));
 if(!key||round!==d.round||document.hidden||ac.state!=='running'||raw.byteLength!==3840)return;
 rxSeq=d.seq;
 const buf=ac.createBuffer(1,1920,16000), pcm=new Int16Array(raw);
 buf.copyToChannel(Float32Array.from(pcm,x=>x/32768),0);
 if(playAt>ac.currentTime+.65)return;
 const s=ac.createBufferSource();s.buffer=buf;s.connect(ac.destination);
 playing.add(s);s.onended=()=>playing.delete(s);
 if(playAt<ac.currentTime)playAt=ac.currentTime+.075;
 s.start(playAt);playAt+=buf.duration;received++;
}
async function poll(g){
 while(g===generation&&key){
  try{
   const events=await api('poll');if(g!==generation)return;
   connected=true;
   for(const d of events){
    if(g!==generation)return;
    if(d.type==='exit'){exit();msg('La sala se cerró.');return}
    if(d.type==='state'){
     if(round!==d.round)rxSeq=-1;
     if(people.length<d.people.length&&people.length)byId('link').hidden=true;
     people=d.people;owner=d.owner;round=d.round;
     if(intent?.round&&intent.round!==round)stop();
     if(people.length===1)stop();
    }
    if(d.type==='voice')await hear(d).catch(()=>msg('No se pudo descifrar el audio.'));
    if(d.type==='ack')msg(d.name+' · '+(d.ack===1?'Recibido':'Repetí, por favor'));
   }
   view();
  }catch(e){
   if(g!==generation)return;
   if(e.message==='401'){exit();msg('Sala cerrada o sesión vencida.');return}
   connected=false;stop();quiet();view();await new Promise(r=>setTimeout(r,900));
  }
 }
}
byId('login').onsubmit=async e=>{
 e.preventDefault();byId('join').disabled=true;
 try{
  if(!window.isSecureContext||!navigator.mediaDevices){msg('Abrí el radio por HTTPS o localhost.');return}
  await enable();
  secret=invitation[2]||encode(crypto.getRandomValues(new Uint8Array(32)));
  cipher=await crypto.subtle.importKey('raw',decode(secret),'AES-GCM',false,['encrypt','decrypt']);
  const r=await api('join',{name:byId('who').value,channel,code:invitation[1],pin:byId('pin').value});
  key=r.key;id=r.id;host=r.host;connected=true;invitation=[];byId('pin').value='';
  view();poll(++generation);keepScreen();msg(host?'Generá un enlace para cada invitado.':'Esperá a ver «Canal libre» para hablar.');
 }catch(e){msg(e.message==='409'?'Ese apodo está ocupado.':e.message==='403'?'Revisá la clave o pedí un enlace nuevo.':'No se pudo entrar. Revisá internet y el navegador.')}
 finally{byId('join').disabled=false}
};
byId('invite').onclick=async()=>{
 try{
  const {code}=await api('invite'),link=byId('link');
  link.value=location.origin+'/#'+channel+'.'+code+'.'+secret;link.hidden=false;
  await navigator.clipboard.writeText(link.value);msg('Enlace copiado. Un uso, 10 minutos. Reemplaza el anterior.');
 }catch{msg('Seleccioná el enlace para copiarlo. Si no aparece, volvé a intentar.')}
};
byId('link').onclick=e=>e.target.select();
async function transmit(){
 if(intent||!connected||people.length<2||owner){msg('Esperá a que haya otra persona y el canal esté libre.');return}
 const t=intent={key,seq:0,pending:0};view();
 try{
  await enable();if(intent!==t)return;
  const granted=await api('ask');t.round=granted.round;
  if(intent!==t){api('free',{round:t.round,key:t.key}).catch(()=>{});return}
  start=Date.now();timer=setTimeout(stop,44600);
  tick=setInterval(()=>{view();api('renew',{round:t.round}).catch(()=>{if(t===intent)stop()})},1300);
  const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  if(t!==intent){stream.getTracks().forEach(track=>track.stop());return}
  mic=stream;const track=stream.getAudioTracks()[0];
  track.onended=track.onmute=()=>{if(intent===t)stop()};
  capture=ac.createMediaStreamSource(stream);node=new AudioWorkletNode(ac,'capture');
  node.port.onmessage=async e=>{
   if(intent!==t||t.pending>=4)return;
   const seq=t.seq++,iv=crypto.getRandomValues(new Uint8Array(12));t.pending++;
   try{
    const v=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(t.round,seq)},cipher,e.data);
    if(intent!==t)return;
    const bytes=new Uint8Array(12+v.byteLength);bytes.set(iv);bytes.set(new Uint8Array(v),12);
    await api('voice',{round:t.round,seq,data:encode(bytes)});
   }catch{if(intent===t){stop();msg('Se interrumpió la transmisión.')}}finally{t.pending--}
  };
  capture.connect(node);node.connect(ac.destination);mode='tx';view();navigator.vibrate?.(20);msg('Hablá ahora. Soltá para terminar.');
 }catch(e){if(t===intent){stop();msg(e.message==='409'?'Canal ocupado.':'Revisá el permiso de micrófono y la conexión.')}}
}
talk.onpointerdown=e=>{if(e.button===0&&e.isPrimary){e.preventDefault();talk.setPointerCapture(e.pointerId);transmit()}};
for(const event of ['pointerup','pointercancel','lostpointercapture'])talk.addEventListener(event,e=>{if(e.isPrimary)stop()});
talk.oncontextmenu=e=>e.preventDefault();
talk.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)transmit()}};
talk.onkeyup=e=>{if([' ','Enter'].includes(e.key))stop()};
talk.onblur=stop;window.addEventListener('blur',stop);
window.addEventListener('offline',()=>{stop();quiet();msg('Sin conexión.')});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();quiet()}else{keepScreen();view()}});
window.addEventListener('pagehide',()=>{stop();if(key)fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op:'exit',key}),keepalive:true}).catch(()=>{})});
for(const [btn,ch] of [['fam','Familia'],['pal','Amigos']])byId(btn).onclick=()=>{
 if(ch===channel)return;
 if((key||invitation[1])&&!confirm('¿Salir y crear un canal distinto? Si sos anfitrión se cerrará la sala.'))return;
 exit();invitation=[];channel=ch;view();
};
byId('exit').onclick=exit;byId('rx').onclick=async()=>{await enable();soundFX('in')};
byId('jump').onclick=()=>{byId('help').open=true;byId('help').scrollIntoView()};
for(const [btn,ack] of [['ack',1],['repeat',2]])byId(btn).onclick=async()=>{
 try{await api('ack',{ack});msg('Señal enviada.')}catch{msg('Esperá a que haya participantes y volvé a intentar.')}
};
byId('sound').onclick=()=>{sound=!sound;byId('sound').setAttribute('aria-pressed',sound);byId('waves').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6-6 6');soundFX('in')};
changeFace(Number(localStorage.getItem('skin')??3),false);view();
if(invitation[1])msg('Invitación a '+channel+'. Entrá solo si conocés al anfitrión.');
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
window.orionPause=()=>{stop();quiet()};
window.addEventListener('hashchange',()=>{if(location.hash)location.reload()});

