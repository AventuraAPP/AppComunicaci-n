// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
import assert from 'node:assert/strict';
process.env.ORION_TEST='1';process.env.RADIO_CODE='test-only-4f56ba12';
const {server}=await import('./server.mjs');
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
async function post(op,key,args={},expected=200){
 const r=await fetch(url+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,key,...args})});
 if(expected)assert.equal(r.status,expected,op);
 const value=await r.json();
 return Array.isArray(value)?value:{...value,status:r.status};
}
try{
 for(const path of ['/','/app.js','/audio.js','/manifest.webmanifest','/radio.svg','/sw.js','/health'])assert.equal((await fetch(url+path)).status,200);
 const host={name:'A',channel:'Familia',pin:process.env.RADIO_CODE};
 await post('join',null,{...host,pin:'wrong'},403);
 const a=(await post('join',null,host)).key,users=[a];
 const isolated=(await post('join',null,{...host,channel:'Amigos'})).key;
 for(let i=1;i<=5;i++){
  const {code}=await post('invite',a);
  const guest={name:'T'+i,code,channel:'Familia'};
  await post('join',null,{...guest,channel:'Amigos'},403);
  users.push((await post('join',null,guest)).key);
  await post('join',null,guest,403);
 }
 await post('invite',a,{},409);
 await post('invite',users[1],{},409);
 const {round}=await post('ask',a);
 const block={round,seq:0,data:'synthetic'};
 await post('voice',isolated,block,409);await post('voice',users[1],block,409);
 await post('voice',a,block);await post('voice',a,block,409);
 for(const k of users.slice(1))assert.equal((await post('poll',k)).filter(v=>v.type==='voice').length,1);
 assert.ok(!(await post('poll',isolated)).some(v=>v.type==='voice'));
 await post('free',a,{round});
 for(let i=0;i<30;i++){
  const results=await Promise.all(users.map(k=>post('ask',k,{},0)));
  assert.equal(results.filter(x=>x.status===200).length,1);
  const index=results.findIndex(x=>x.status===200);
  await post('free',users[index],{round},409);
  await post('free',users[index],{round:results[index].round});
 }
 await post('ask',users[2]);await new Promise(r=>setTimeout(r,6200));await post('ask',a);
 await post('exit',a);await post('poll',users[1],{},401);
 console.log('PASS: assets, PIN, one-use links, 6 clients, 5 recipients, channel isolation, denied sender, duplicate frames, 30 races, lease expiry, close');
}finally{server.close()}

