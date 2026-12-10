// 마이크 소리를 16kHz 16bit PCM 100ms 단위로 잘라 보냄
// gain: 0 = 자동 증폭(소리 크기에 맞춰 1~10배), 그 외 = 고정 배수. 부드러운 클리핑 적용
class Cap extends AudioWorkletProcessor{
  constructor(){super();this.r=sampleRate/16000;this.t=0;this.buf=new Int16Array(1600);this.n=0;this.e=0;this.c=0;
    this.mode=1;this.g=1;
    this.port.onmessage=e=>{if(e.data&&typeof e.data.gain==='number'){this.mode=e.data.gain;this.g=e.data.gain||2;}};}
  process(inputs){const x=inputs[0]&&inputs[0][0];if(!x)return true;
    if(this.mode===0){let s2=0;for(let i=0;i<x.length;i++)s2+=x[i]*x[i];const rms=Math.sqrt(s2/x.length);
      if(rms>0.0015){const want=Math.min(10,Math.max(1,0.1/rms));this.g+=(want-this.g)*(want<this.g?0.05:0.01);}}
    while(this.t<x.length){const a=Math.floor(this.t),b=Math.min(x.length,Math.floor(this.t+this.r));
      let s=0,k=a;for(;k<b;k++)s+=x[k];let v=b>a?s/(b-a):x[a];
      if(this.g!==1)v=Math.tanh(v*this.g);
      this.e+=v*v;this.c++;
      this.buf[this.n++]=Math.max(-32768,Math.min(32767,Math.round(v*32767)));
      if(this.n===this.buf.length){this.port.postMessage({pcm:this.buf.buffer,lvl:Math.sqrt(this.e/Math.max(1,this.c))},[this.buf.buffer]);
        this.buf=new Int16Array(1600);this.n=0;this.e=0;this.c=0;}
      this.t+=this.r;}
    this.t-=x.length;return true;}}
registerProcessor('cap',Cap);
