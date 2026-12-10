// 마이크 소리를 16kHz 16bit PCM 100ms 단위로 잘라 보냄 (증폭 g 적용, 부드러운 클리핑)
class Cap extends AudioWorkletProcessor{
  constructor(){super();this.r=sampleRate/16000;this.t=0;this.buf=new Int16Array(1600);this.n=0;this.e=0;this.c=0;this.g=1;
    this.port.onmessage=e=>{if(e.data&&e.data.gain)this.g=e.data.gain;};}
  process(inputs){const x=inputs[0]&&inputs[0][0];if(!x)return true;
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
