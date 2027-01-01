// ---------- Voices ----------
// Every line is a recording, spoken beforehand by an open speech model (see assets/CREDITS.md), one voice for each character.
// voice.json: name of the line -> [start, bytes, seconds] in voice.bin
const VOICE=(()=>{const V={on:true,t:0,n:0,face:null},C1=new Map,BK={};let J=null,B=null,cur=null,tok=0,cool=0,hN={},scT=6,lastH=0;
  const est=(t,r=1.05)=>.5+t.replace(/[，。？！、…：]/g,'').length*.205/r+(t.match(/[，。？！…]/g)||[]).length*.17;
  V.load=async()=>{const j=await sndGet('voice.json');B=await sndGet('voice.bin');J=j;for(const k in J){const[c,n,g]=k.split('|');if(g=='m'||g=='f')((BK[c]||(BK[c]={m:[],f:[]}))[g]).push([+n,k])}V.n=1};
  const get=async k=>{const e=J?.[k];if(!e||!AC)return null;if(C1.has(k))return C1.get(k);const b=await(mob?new OfflineAudioContext(1,1,24000):AC).decodeAudioData(B.slice(e[0],e[0]+e[1]));C1.set(k,b);if(C1.size>48)C1.delete(C1.keys().next().value);return b};
  // A telephone or a police radio lets only the middle through and rasps a little
  let rasp=null;const narrow=(out,k)=>{if(!rasp){rasp=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;rasp[i]=Math.tanh(x*2.6)/Math.tanh(2.6)}}const g=gn(k==2?.8:.95,out),h=flt('highpass',k==2?520:380,.7),l=flt('lowpass',k==2?2700:3600,.8),w=AC.createWaveShaper();w.curve=rasp;h.connect(l);l.connect(w);w.connect(g);const q=gn(1.5,h);return q};
  const play=(b,out,v,cb)=>{const s=AC.createBufferSource(),g=gn(v,out);s.buffer=b;s.connect(g);s.start();const o={s,g,b,t0:AC.currentTime,v};s.onended=()=>{o.end=1;g.disconnect();cb?.()};return o};
  V.est=est;V.dur=(w,t)=>V.on&&J?.[w+'|'+t]?.[2]||est(t);V.has=(w,t)=>!!J?.[w+'|'+t];
  /* One sentence of the story. o.tel 1: on the phone, 2: on the police radio. Calls back shortly after the last word */
  V.say=(w,t,cb,vol=1,o={})=>{const k=w+'|'+t,d=V.dur(w,t);V.quiet();V.t=tm+d;if(!V.on||!AC||!J?.[k])return d;const me=++tok;get(k).then(b=>{if(!b||me!=tok)return;if(o.tel)nz(.05,.07,2400,.7,'bandpass',mas);cur=play(b,o.tel?narrow(vocB,o.tel):vocB,vol*1.15,()=>{if(me==tok){V.t=min(V.t,tm);if(cb)setTimeout(()=>me==tok&&cb(),210)}})}).catch(()=>{});return d};
  V.warm=L=>{if(V.on&&J&&AC)for(const q of L)if(q.w)get(q.w+'|'+q.t).catch(()=>{})};
  V.quiet=()=>{tok++;if(cur&&!cur.end){to(cur.g.gain,0,.03);const s=cur.s;setTimeout(()=>{try{s.stop()}catch{}},150)}cur=null;V.t=0;V.face=null};V.unlock=()=>{};V.pause=()=>{};
  V.busy=()=>V.t>tm;V.loud=()=>!!(cur&&!cur.end);
  // How far a mouth is open: taken from the recording itself
  const lev=o=>{if(!o||o.end)return 0;const x=o.b.getChannelData(0),i=floor((AC.currentTime-o.t0+.02)*o.b.sampleRate);let s=0,n=0;for(let k=max(0,i-300);k<min(x.length,i+500);k+=4){s+=x[k]*x[k];n++}return n?min(1,Math.sqrt(s/n)*4.6):0};
  let brk=null;V.mouth=st=>st&&st==V.face&&cur?lev(cur):st&&brk&&st==brk.st&&!brk.end?lev(brk):-1;
  // ----- People in the street -----
  const last={};V.bark=(k,st,x,z,i,far=16)=>{const A=BK[k];if(!V.on||!A||!AC||AC.state!='running'||tm<cool||V.busy()||CUT.on||paused)return 0;const d=hypot(x-P.x,z-P.z);if(d>far)return 0;let L=A[isF(i)?'f':'m'];if(!L.length)L=A.m;const s=st.fc?.m??random();let p=null;for(let q=0;q<5;q++){p=L[floor(random()*L.length)];if(p[0]!=last[k])break}last[k]=p[0];cool=tm+(k=='cop'||k=='gang'?4.5:k=='talk'?9:2.6)+random()*2.5;st.say=tm+J[p[1]][2];
    get(p[1]).then(b=>{if(!b)return;const dx=x-LS.x,dz=z-LS.z,e=hypot(dx,dz)||1,g=gn(1,fxB),pn=AC.createStereoPanner?.();if(pn){pn.pan.value=clamp((dx*LS.rx+dz*LS.rz)/e*.8*min(1,e/3),-1,1);pn.connect(g)}const f=flt('lowpass',(wallBetween(x,z)?1400:2e4*exp(-d/28)),.3,pn||g);brk=play(b,f,(k=='talk'||k=='hi'?.5:.95)*clamp(1.1-d/far,.1,1));brk.s.playbackRate.value=.96+s*.08;brk.st=st}).catch(()=>{});return 1};
  // ----- Police radio while they look for you, one call after heat is gone -----
  const call=i=>{const k='police|'+i;get(k).then(b=>{if(!b||V.busy())return;nz(.07,.09,2200,.8,'bandpass',mas);const o=play(b,narrow(vocB,2),.5,()=>nz(.06,.12,2600,.8,'bandpass',mas))}).catch(()=>{})};
  V.step=dt=>{if(!V.on||!J||CUT.on||P.dead){return}if(!heat&&lastH>0&&lose>=0)call(7);if(heat>0&&!(lastH>0))scT=1.2;lastH=heat;if(heat>0&&!RACE.on&&(scT-=dt)<0){scT=8+random()*9;const c=P.car,m=max(abs(P.x),abs(P.z)),vx=c?c.vx:0,vz=c?c.vz:0,out=(P.x*vx+P.z*vz)/(m||1),L=[];if(lose>2.5)L.push(6,6);if(c){L.push(heat<2?0:2);if(hypot(vx,vz)>9)L.push(out>0?3:4,out>0?3:4)}else L.push(8);if(P.w>1)L.push(10,1);if(heat>=3)L.push(11,2);if(air)L.push(5);call(L[floor(random()*L.length)])}};
  // ----- Radio hosts -----
  V.host=(s,cb)=>{const n=ST[s]?.n;if(!V.on||!J||!J[n+'|0'])return 0;let c=0;while(J[n+'|'+c])c++;const i=hN[n]=((hN[n]??floor(random()*c))+1)%c;get(n+'|'+i).then(b=>{if(!b){cb();return}const f=flt('highpass',140,.6,radioG);V.hs=play(b,f,1.25,()=>{V.hs=null;if(RA.s==s)cb()})}).catch(()=>cb());return 1};V.hush=()=>{if(V.hs){try{V.hs.s.onended=null;V.hs.s.stop()}catch{}V.hs=null}};
  return V})();
