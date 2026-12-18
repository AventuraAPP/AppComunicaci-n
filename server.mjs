// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
import {createServer} from 'node:http';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
const rand=()=>randomBytes(24).toString('base64url');
const users=new Map(), invites=new Map(), rooms=new Set(), attempts=new Map();
const files=new Map(Object.entries({'index.html':'text/html','app.js':'text/javascript','audio.js':'text/javascript','radio.svg':'image/svg+xml','manifest.webmanifest':'application/manifest+json','sw.js':'text/javascript'}).map(([k,t])=>['/'+k,[t,readFileSync(new URL('public/'+k,import.meta.url))]]));
function say(c,obj){
 if(c.wait){const f=c.wait;c.wait=null;f([obj])}
 else {if(c.q.length>=24)c.q.shift();c.q.push(obj)}
}
function broadcast(r,obj,except){for(const c of r.members)if(c!==except)say(c,obj)}
function info(r){broadcast(r,{type:'state',people:[...r.members].map(x=>[x.id,x.name]),owner:r.turn?.user.id||'',round:r.turn?.round||''})}
function remove(c){
 const r=c.room;
 users.delete(c.key);r.members.delete(c);c.wait?.([{type:'exit'}]);
 if(c===r.host){
  invites.delete(r.invite);rooms.delete(r);
  for(const p of r.members){users.delete(p.key);p.wait?.([{type:'exit'}])}
 }else{
  if(r.turn?.user===c)r.turn=null;info(r);
 }
}
function sweep(){
 const now=Date.now();
 for(const c of users.values())if(now-c.last>18000||now-c.room.created>7200000)remove(c);
 for(const r of rooms){
  if(now>=r.expires)invites.delete(r.invite);
  if(r.turn&&now>=Math.min(r.turn.end,r.turn.lease)){r.turn=null;info(r)}
 }
 for(const [k,a] of attempts)if(now>a.end)attempts.delete(k);
}
setInterval(sweep,1000).unref();
const hostCode=process.env.RADIO_CODE||'';
function valid(pin){
 if(!hostCode)return true;
 const a=Buffer.from(String(pin)),b=Buffer.from(hostCode);
 return a.length===b.length&&timingSafeEqual(a,b);
}
export const server=createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'self'; base-uri 'none'");
 const send=(o={},s=200)=>{res.writeHead(s,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
 if(req.url==='/health')return send({ok:true});
 if(req.method==='GET'){
  const file=files.get(req.url==='/'||req.url==='/?entrada=1'?'/index.html':req.url);
  if(!file)return send({},404);
  res.setHeader('Content-Type',file[0]+'; charset=utf-8');return res.end(file[1]);
 }
 if(req.url!=='/api'||req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send({},403);
 try{
  let raw='';req.setEncoding('utf8');
  for await(const v of req){raw+=v;if(raw.length>8800)return send({},413)}
  const {op,key,name,pin,channel,code,round,seq,data,ack}=JSON.parse(raw);
  const now=Date.now();
  if(op==='join'){
   const ip=req.socket.remoteAddress;
   if(!attempts.has(ip))attempts.set(ip,{count:0,end:now+60000});
   if(++attempts.get(ip).count>50||users.size>=120)return send({},429);
   if(typeof name!=='string'||!name.trim()||name.length>18||!['Familia','Amigos'].includes(channel))return send({},400);
   let r=invites.get(code);
   if(code&&(!r||now>=r.expires||r.channel!==channel||r.members.size>=6))return send({},403);
   if(!code){
    if(!valid(pin))return send({},403);
    r={channel,members:new Set(),created:now};rooms.add(r);
   }
   if([...r.members].some(p=>p.name.toLowerCase()===name.trim().toLowerCase()))return send({},409);
   invites.delete(code);
   const c={key:rand(),id:rand(),name:name.trim(),room:r,q:[],last:now,wait:null};
   r.host??=c;r.members.add(c);users.set(c.key,c);info(r);
   return send({key:c.key,id:c.id,host:c===r.host});
  }
  const c=users.get(key);if(!c)return send({},401);
  const r=c.room;c.last=now;
  if(op==='exit'){remove(c);return send()}
  if(op==='poll'){
   if(c.wait)c.wait([]);
   if(c.q.length)return send(c.q.splice(0));
   const deliver=items=>{clearTimeout(timer);if(c.wait===deliver)c.wait=null;send(items)};
   const timer=setTimeout(()=>deliver([]),2200);c.wait=deliver;
   res.on('close',()=>{clearTimeout(timer);if(c.wait===deliver)c.wait=null});return;
  }
  if(op==='invite'&&c===r.host&&r.members.size<6){
   invites.delete(r.invite);r.invite=rand();r.expires=now+600000;invites.set(r.invite,r);return send({code:r.invite});
  }
  if(op==='ack'&&[1,2].includes(ack)&&now-(c.ack||0)>1000&&r.members.size>1){c.ack=now;broadcast(r,{type:'ack',name:c.name,ack},c);return send()}
  if(op==='ask'&&!r.turn&&r.members.size>1){
   r.turn={user:c,round:rand(),end:now+45000,lease:now+5000,start:now,count:0,seen:new Set()};info(r);return send({round:r.turn.round});
  }
  const t=r.turn;
  if(!t||t.user!==c||t.round!==round||now>=Math.min(t.end,t.lease))return send({},409);
  if(op==='free'){r.turn=null;info(r);return send()}
  if(op==='renew'){t.lease=now+5000;return send()}
  if(op==='voice'&&Number.isInteger(seq)&&seq>=0&&seq<470&&!t.seen.has(seq)&&typeof data==='string'&&data.length<8200&&t.count<12+(now-t.start)/85){
   t.count++;t.seen.add(seq);broadcast(r,{type:'voice',round,seq,data},c);return send();
  }
  return send({},409);
 }catch{return send({},400)}
});
if(!process.env.ORION_TEST){
 const host=process.env.HOST||'127.0.0.1';
 if(host!=='127.0.0.1'&&hostCode.length<16)throw Error('Configurá RADIO_CODE con al menos 16 caracteres');
 server.listen(Number(process.env.PORT||8787),host,()=>console.log('ORIÓN Radio',server.address().port));
}
