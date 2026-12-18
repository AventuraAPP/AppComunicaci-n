// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
import {spawn} from 'node:child_process';
process.env.ORION_TEST='1';
const {server}=await import('./server.mjs');
server.listen(0,'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+server.address().port+'/';
 console.log('Abrí el radio en',url,'y mantené esta ventana abierta.');
 if(process.platform==='win32')spawn('explorer.exe',[url],{windowsHide:true});
});
