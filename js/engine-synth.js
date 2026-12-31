// ---------- Engine sound: cylinder pulses through an exhaust, rendered to seamless loops ----------
/* rpm: speed of this loop, load: 0 coasting .. 1 full throttle, o: {cyl, uneven[], pipe metres, bright}
   Every loop holds a whole number of engine cycles, and the filters run twice around it so the seam is silent */
function engineLoop(rate,rpm,load,o){const cyc=120/rpm,nC=max(8,round(.75/cyc)),N=round(nC*cyc*rate),x=new Float32Array(N),deg=1/(6*rpm);let s=12345+round(rpm);const rn=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const t1=(load>.5?46:30)*deg,t0=5*deg,t2=(load>.5?26:14)*deg,nA=load>.5?.42:.16;
  for(let c=0;c<nC;c++)for(let k=0;k<o.cyl;k++){const A=(o.uneven[k%o.uneven.length])*(1+(rn()-.5)*(load>.5?.16:.4)),T0=((c+(k+(rn()-.5)*.05)/o.cyl)*cyc)*rate,L=ceil2(t1*7*rate);let nl=0;for(let i=0;i<L;i++){const t=i/rate,j=(floor(T0)+i)%N,w=rn()*2-1;nl+=(w-nl)*.45;x[j]+=A*(Math.exp(-t/t1)*(1-Math.exp(-t/t0))-.22*Math.exp(-t/(t1*3))+nl*nA*Math.exp(-t/t2))}}
  const loop2=f=>{for(let q=0;q<2;q++)for(let i=0;i<N;i++)x[i]=f(x[i],i,q)};
  // Exhaust: echo with a dull, inverted reflection, then a muffler
  {const d1=round(2*o.pipe/355*rate),d2=round(2*(o.pipe*.62)/355*rate),b=new Float32Array(N*1);let l1=0,l2=0;const src=x.slice();for(let q=0;q<3;q++)for(let i=0;i<N;i++){const e1=b[(i-d1+N*8)%N],e2=b[(i-d2+N*8)%N];l1+=(e1-l1)*.42;l2+=(e2-l2)*.5;b[i]=src[i]-l1*.46-l2*.2}for(let i=0;i<N;i++)x[i]=b[i]}
  const peak=(f,g,Q)=>{const A=10**(g/40),w=2*PI*f/rate,al=sin(w)/2/Q,c=cos(w),a0=1+al/A,b0=(1+al*A)/a0,b1=-2*c/a0,b2=(1-al*A)/a0,a1=-2*c/a0,a2=(1-al/A)/a0;let p1=0,p2=0,y1=0,y2=0;loop2((v,i,q)=>v);const src=x.slice();for(let q=0;q<2;q++)for(let i=0;i<N;i++){const v=src[i],y=b0*v+b1*p1+b2*p2-a1*y1-a2*y2;p2=p1;p1=v;y2=y1;y1=y;x[i]=y}};
  const low=(f,Q)=>{const w=2*PI*f/rate,al=sin(w)/2/Q,c=cos(w),a0=1+al,b0=(1-c)/2/a0,a1=-2*c/a0,a2=(1-al)/a0;let p1=0,p2=0,y1=0,y2=0;const src=x.slice();for(let q=0;q<2;q++)for(let i=0;i<N;i++){const v=src[i],y=b0*(v+2*p1+p2)-a1*y1-a2*y2;p2=p1;p1=v;y2=y1;y1=y;x[i]=y}};
  peak(o.res?.[0]||105,5,1.1);peak(o.res?.[1]||260,4,1.4);peak(o.res?.[2]||680,load>.5?5:1,1.2);peak(2100,load>.5?o.bright:-4,.9);low(load>.5?3200+rpm*.75:1500+rpm*.3,.7);
  // Remove DC, saturate gently, normalise
  let m=0;for(const v of x)m+=v/N;let p=0;for(let i=0;i<N;i++){x[i]-=m;p=max(p,abs(x[i]))}let r=0;for(let i=0;i<N;i++){x[i]=Math.tanh(x[i]/p*(load>.5?1.9:1.4));r+=x[i]*x[i]/N}r=Math.sqrt(r);for(let i=0;i<N;i++)x[i]*=.24/r;return x}
const ceil2=v=>Math.ceil(v);
const ENG={v8:{cyl:8,uneven:[1,.78,1.08,.9,.72,1.12,.86,.98],pipe:1.55,bright:5,res:[92,235,620]},v12:{cyl:12,uneven:[1,.94,1.04,.97,1.02,.95],pipe:.95,bright:7,res:[150,420,1150]},i4:{cyl:4,uneven:[1,.92,1.05,.95],pipe:1.9,bright:2,res:[118,300,760]}};
