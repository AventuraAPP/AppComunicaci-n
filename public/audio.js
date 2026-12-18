// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
class Capture extends AudioWorkletProcessor{
 constructor(){super();this.buffer=new Int16Array(1920);this.i=0;this.phase=0;this.sum=0;this.count=0}
 process(inputs){
  const input=inputs[0][0];if(!input)return true;
  for(const x of input){
   this.sum+=x;this.count++;this.phase+=16000;
   if(this.phase>=sampleRate){
    this.phase-=sampleRate;
    this.buffer[this.i++]=Math.max(-1,Math.min(1,this.sum/this.count))*32767;
    this.sum=this.count=0;
    if(this.i===1920){this.port.postMessage(this.buffer);this.i=0}
   }
  }return true;
 }
}
registerProcessor('capture',Capture);
