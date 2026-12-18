// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
import {readFileSync,writeFileSync} from 'node:fs';
const url=new URL(process.argv[2]);
if(url.protocol!=='https:'||url.host!==url.hostname||!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(url.hostname)||url.username||url.password||url.pathname!=='/'||url.search||url.hash)throw Error('Ingresá la URL HTTPS de la raíz del radio');
for(const [file,pattern,prefix] of [['android/app/src/main/java/cr/roybrenes/orionradio/Main.java',/String HOST="[^"]+"/,'String HOST='],['ios/App/Orion.swift',/let host = "[^"]+"/,'let host = ']]){
 const path=new URL(file,import.meta.url);const data=readFileSync(path,'utf8');
 if(!pattern.test(data))throw Error(file);
 writeFileSync(path,data.replace(pattern,prefix+JSON.stringify(url.hostname)));
}
console.log('Dominio móvil configurado:',url.hostname);
