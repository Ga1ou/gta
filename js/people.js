// ---------- People ----------
// Poses are built here every frame (clip blending, aiming, hit reactions, ragdolls) and written to a
// texture that the vertex shader uses for skinning. One draw call per model and detail level.
const HM=AS.img['people.json'],HB=AS.img['people.bin'],CL=HM.clips,MV=AS.img['moves.json'],MVB=AS.img['moves.bin'],PAR=HM.par,NB=26,WND=8,BW=NB*3+WND,ROWS=mob?124:500;
// The second file of motions (swimming, talking, sitting, dancing...) is appended to the first
HM.people.forEach((p,i)=>p.ti=i);if(mob)HM.people.splice(12,8);const NCIV=HM.people.length-6,SWF=NCIV+4,SWM=NCIV+5; // passers-by; before them come the courier, the police and two gangs, after them a woman and a man in swimwear
for(const k in MV.clips){const c=CL[k]=MV.clips[k];for(const g of'mf')if(c[g])c[g]=[c[g][0]+HM.nf,c[g][1]]}
const CQ=(()=>{const a=new Int16Array(HB,...HM.q),b=new Int16Array(MVB,0,MV.nf*104),o=new Float32Array(a.length+b.length);for(let i=0;i<a.length;i++)o[i]=a[i]/32767;for(let i=0;i<b.length;i++)o[a.length+i]=b[i]/32767;return o})(),CP=(()=>{const a=new Float32Array(HB,...HM.pel),o=new Float32Array(a.length+MV.nf*3);o.set(a);o.set(new Float32Array(MVB,MV.nf*208,MV.nf*3),a.length);return o})();
const SUB=[...Array(NB)].map((_,i)=>{const o=[];for(let j=0;j<NB;j++){let k=j;while(k>=0&&k!=i)k=PAR[k];if(k==i)o.push(j)}return o});
const UPPER=SUB[1];
// Small quaternion helpers on flat arrays
const qmul=(a,i,b,j,o,k)=>{const ax=a[i],ay=a[i+1],az=a[i+2],aw=a[i+3],bx=b[j],by=b[j+1],bz=b[j+2],bw=b[j+3];o[k]=ax*bw+aw*bx+ay*bz-az*by;o[k+1]=ay*bw+aw*by+az*bx-ax*bz;o[k+2]=az*bw+aw*bz+ax*by-ay*bx;o[k+3]=aw*bw-ax*bx-ay*by-az*bz};
const qrot=(q,i,x,y,z,o,k)=>{const a=q[i],b=q[i+1],c=q[i+2],w=q[i+3],tx=2*(b*z-c*y),ty=2*(c*x-a*z),tz=2*(a*y-b*x);o[k]=x+w*tx+b*tz-c*ty;o[k+1]=y+w*ty+c*tx-a*tz;o[k+2]=z+w*tz+a*ty-b*tx};
const qlerp=(a,i,b,j,t,o,k)=>{const s=a[i]*b[j]+a[i+1]*b[j+1]+a[i+2]*b[j+2]+a[i+3]*b[j+3]<0?-t:t,u=1-t;let x=a[i]*u+b[j]*s,y=a[i+1]*u+b[j+1]*s,z=a[i+2]*u+b[j+2]*s,w=a[i+3]*u+b[j+3]*s;const l=1/Math.sqrt(x*x+y*y+z*z+w*w||1);o[k]=x*l;o[k+1]=y*l;o[k+2]=z*l;o[k+3]=w*l};
const BODY=HM.people.map(p=>{const R0=new Float32Array(p.R0),P0=new Float32Array(p.P0),off=new Float32Array(NB*3),c=new Float32Array(NB*4);for(let i=0;i<NB;i++){c[i*4]=-R0[i*4];c[i*4+1]=-R0[i*4+1];c[i*4+2]=-R0[i*4+2];c[i*4+3]=R0[i*4+3]}
  for(let i=1;i<NB;i++){const a=PAR[i];qrot(c,a*4,P0[i*3]-P0[a*3],P0[i*3+1]-P0[a*3+1],P0[i*3+2]-P0[a*3+2],off,i*3)}return{g:p.g,R0,P0,off,inv:c,hand:p.hand,h:p.h,gnd:{}}});
function fk(B,q,P){const o=B.off;for(let i=1;i<NB;i++){const a=PAR[i],j=a*3;qrot(q,a*4,o[i*3],o[i*3+1],o[i*3+2],P,i*3);P[i*3]+=P[j];P[i*3+1]+=P[j+1];P[i*3+2]+=P[j+2]}}
// Read one clip into q (104 floats) and p (pelvis). ph is 0..1 through the clip
function sample(B,clip,ph,q,p){const c=CL[clip],v=c[B.g]||c.m,g=c[B.g]?B.g:'m',n=v[1];let a=v[0],b=a,t=0;if(n>1){const f=c.l?((ph%1)+1)%1*n:clamp(ph,0,1)*(n-1),i=floor(f);t=f-i;a=v[0]+(c.l?i%n:min(i,n-1));b=v[0]+(c.l?(i+1)%n:min(i+1,n-1))}
  if(t<.001)for(let i=0;i<104;i++)q[i]=CQ[a*104+i];else for(let i=0;i<104;i+=4)qlerp(CQ,a*104+i,CQ,b*104+i,t,q,i);
  const k=B.P0[1]/HM.ref[g];for(let i=0;i<3;i++)p[i]=lerp(CP[a*3+i],CP[b*3+i],t)*k;p[1]-=ground0(B,clip)}
const tq=new Float32Array(104),tp=new Float32Array(3),uq=new Float32Array(104),up=new Float32Array(3),tJ=new Float32Array(78),r4=new Float32Array(4),r3=new Float32Array(3);
const NOGND=new Set(['ride','drive','getup','rise','swim','swimi','climb','jair','jst','jj']);
// How far a clip has to move down so the feet of this body touch the floor
function ground0(B,clip){if(clip in B.gnd)return B.gnd[clip];B.gnd[clip]=0;if(NOGND.has(clip))return 0;const c=CL[clip],v=c[B.g]||c.m,q=new Float32Array(104),p=[0,0,0],J=new Float32Array(78),toe=min(B.P0[17*3+1],B.P0[21*3+1]),heel=min(B.P0[16*3+1],B.P0[20*3+1]);let m=9;for(let k=0;k<6;k++){sample(B,clip,k/6,q,p);J.set(p);fk(B,q,J);m=min(m,J[52]-toe,J[64]-toe,J[49]-heel,J[61]-heel)}return B.gnd[clip]=m}
// Pose state of one person
const newState=()=>({q:new Float32Array(104),p:new Float32Array(3),oq:new Float32Array(104),op:new Float32Array(3),J:new Float32Array(78),c:null,b:1,bt:.18,act:null,hr:new Float32Array(15),hw:new Float32Array(15),hot:0,w:[],pitch:0,look:0,mat:new T.Matrix4,sq:new Float32Array(104)});
// Start a one-shot action (punch, hit, reload...). up: only the upper body plays it
const act=(st,c,o={})=>{freeze(st,o.fade??.09);const a=o.from||0,b=o.to||1;st.act={c,t:0,d:CL[c].d*(b-a)/(o.sp||1),up:!!o.up,hold:!!o.hold,from:a,to:b};return st.act};
const freeze=(st,t)=>{st.oq.set(st.q);st.op.set(st.p);st.b=0;st.bt=max(.02,t)};
// Push a body part: springs bring it back. ch: 0 pelvis 1 chest 2 head 3 left arm 4 right arm
const CH=[0,2,4,7,11],CHK=[120,95,120,60,60],CHD=[13,11,10,9,9],CLO=[-.4,-.6,-.45,-.36,-.6,-.45,-.5,-.75,-.5,-1.1,-1.1,-1.1,-1.1,-1.1,-1.1],CHI=[.5,.6,.45,1.05,.6,.45,.75,.75,.5,1.1,1.1,1.1,1.1,1.1,1.1];
const jolt=(st,ch,x,y,z)=>{st.hw[ch*3]+=x;st.hw[ch*3+1]+=y;st.hw[ch*3+2]+=z;st.hot=1.6};
const rotSub=(q,b,x,y,z)=>{const a=Math.sqrt(x*x+y*y+z*z);if(a<1e-4)return;const s=sin(a/2)/a;r4[0]=x*s;r4[1]=y*s;r4[2]=z*s;r4[3]=cos(a/2);for(const j of SUB[b])qmul(r4,0,q,j*4,q,j*4)};
/* o: {up:clip, uph:phase, uw:weight, legs:yaw of the lower body, pitch, look} */
const smooth3=x=>x*x*(3-2*x);
function pose(st,i,clip,ph,dt,o){const B=BODY[i],q=st.q;if(st.c!=clip){if(st.c)freeze(st,o?.fade??.2);st.c=clip}if(o?.fu&&st.u!==(o.up||null)){st.u=o.up||null;if(st.b>=1)freeze(st,.26)}
  let base=clip,bp=ph,A=st.act;if(A){A.t+=dt/A.d;if(A.t>=1&&A.nx){const m=A.nx,g=A.gu;A=act(st,m.c,m);A.gu=g}if(A.t>=1&&!A.hold){st.act=null;freeze(st,.16)}else if(!A.up){base=A.c;bp=lerp(A.from,A.to,min(1,A.t))}}
  sample(B,base,bp,tq,tp);
  if(o?.legs)for(const b of[0,14,18]){const h=o.legs/2;r4[0]=r4[2]=0;r4[1]=sin(h);r4[3]=cos(h);if(b)for(const j of SUB[b])qmul(r4,0,tq,j*4,tq,j*4);else qmul(r4,0,tq,0,tq,0)}
  const U=st.act?st.act.up?st.act.c:null:o?.up; // a full-body move also owns the arms
 if(U){const w=st.act?.up?1:o.uw??1,p2=st.act?.up?lerp(st.act.from,st.act.to,min(1,st.act.t)):o.uph||0;sample(B,U,p2,uq,up);for(const b of UPPER)qlerp(tq,b*4,uq,b*4,w,tq,b*4)}
  if(st.b<1){st.b=min(1,st.b+dt/st.bt);const t=st.b*st.b*(3-2*st.b);for(let k=0;k<104;k+=4)qlerp(st.oq,k,tq,k,t,q,k);for(let k=0;k<3;k++)st.p[k]=lerp(st.op[k],tp[k],t)}else{q.set(tq);st.p.set(tp)}
  // Layers on top are written to a copy so they never feed back into the blend
  const s=st.sq;s.set(q);const pt=o?.pitch||0;st.pitch=lerp(st.pitch,pt,1-exp(-16*dt));if(abs(st.pitch)>.003){rotSub(s,2,st.pitch*.45,0,0);rotSub(s,3,st.pitch*.45,0,0);rotSub(s,5,st.pitch*.1,0,0)}
  st.look=lerp(st.look,clamp(o?.look||0,-1.1,1.1),1-exp(-6*dt));if(abs(st.look)>.01){rotSub(s,4,0,st.look*.4,0);rotSub(s,5,0,st.look*.6,0)}
  // Men let their arms hang closer to the body than the recorded motion does, as long as the hands are free
  {const k=U||o?.wp||B.g!='m'?0:clip=='idle'?.09:clip=='walk'||clip=='look'?.04:0;st.rx=lerp(st.rx||0,k,1-exp(-7*dt));if(st.rx>.004){rotSub(s,7,0,0,-st.rx);rotSub(s,11,0,0,st.rx)}}
  if(st.smp!==undefined){// Stamping: knee up, then straight down
    const p=st.smp,u=p<.42?smooth3(p/.42):p<.52?1-(p-.42)/.1:0;rotSub(s,18,-1.3*u,0,0);rotSub(s,19,1.55*u,0,0);rotSub(s,2,.12+.3*(p>.42&&p<.75?1:0)*(1-u),0,0)}
  if(o?.rd)ridePose(B,s,st,o.rd);if(o?.bat)batPose(B,s,st,o.bat,dt);else st.bk=null;if(o?.fl)flailPose(B,s,st,o.fl);if(o?.hand)reach(B,s,st,...o.hand);if(o?.hands){for(const h of o.hands){reach(B,s,st,...h);for(const j of SUB[h[0]?13:9])qmul(CAB.turnQ,0,q,j*4,s,j*4)}}
  if(st.hot>0){st.hot-=dt;const n=max(1,Math.ceil(dt/.012)),h=dt/n;for(let c=0;c<5;c++){for(let k=c*3;k<c*3+3;k++)for(let u=0;u<n;u++){st.hw[k]+=(-CHK[c]*st.hr[k]-CHD[c]*st.hw[k])*h;st.hr[k]+=st.hw[k]*h;if(st.hr[k]<CLO[k]){st.hr[k]=CLO[k];if(st.hw[k]<0)st.hw[k]*=-.12}else if(st.hr[k]>CHI[k]){st.hr[k]=CHI[k];if(st.hw[k]>0)st.hw[k]*=-.12}}rotSub(s,CH[c],st.hr[c*3],st.hr[c*3+1],st.hr[c*3+2])}}
  if(o?.wp)gunPose(B,s,st,o,dt);tJ[0]=st.p[0];tJ[1]=st.p[1];tJ[2]=st.p[2];fk(B,s,tJ)}

const boneD=new Float32Array(BW*ROWS*4),boneT=new T.DataTexture(boneD,BW,ROWS,T.RGBAFormat,T.FloatType);boneT.needsUpdate=true;let rowN=0;
// Skin matrices of the pose in (q, tJ) go into the next row of the texture
function writeRow(B,q){const r=rowN<ROWS?rowN++:ROWS-1,D=boneD;let o=r*BW*4;for(let b=0;b<NB;b++){qmul(q,b*4,B.inv,b*4,r4,0);const x=r4[0],y=r4[1],z=r4[2],w=r4[3],a=1-2*(y*y+z*z),c=2*(x*y-z*w),d=2*(x*z+y*w),e=2*(x*y+z*w),f=1-2*(x*x+z*z),g=2*(y*z-x*w),h=2*(x*z-y*w),i=2*(y*z+x*w),j=1-2*(x*x+y*y),u=B.P0[b*3],v=B.P0[b*3+1],t=B.P0[b*3+2];
  D[o++]=a;D[o++]=c;D[o++]=d;D[o++]=tJ[b*3]-(a*u+c*v+d*t);D[o++]=e;D[o++]=f;D[o++]=g;D[o++]=tJ[b*3+1]-(e*u+f*v+g*t);D[o++]=h;D[o++]=i;D[o++]=j;D[o++]=tJ[b*3+2]-(h*u+i*v+j*t)}return r}
// What moves in a face: eyelids, jaw, mouth, brows and eyes, packed into one number per person (5+5+5+5+4 bits)
const FV=`
#ifdef FACE
attribute vec4 f0,f1,f2;
vec3 hFace(vec3 p){int f=int(iA.w);float bl=float(f&31)/31.*1.25-.25,jw=float((f>>5)&31)/31.,sm=float((f>>10)&31)/15.5-1.,gz=float((f>>15)&31)/15.5-1.,br=float((f>>20)&15)/7.5-1.;return p+.03*(bl*f0.xyz+jw*f1.xyz+mix(sm,gz,step(.5,f2.w))*f2.xyz+vec3(0.,br*f0.w,0.));}
#else
#define hFace(p) (p)
#endif
`;
const HV=`attribute vec4 sI,sW,iA;uniform highp sampler2D bT;varying vec3 vB;flat varying vec3 vI;flat varying ivec3 vC;varying float vHd;${FV}vec4 hR[3];void hSkin(){vHd=iA.y>2.5?1.:0.;if(iA.y>1.5)for(int j=0;j<4;j++)if(int(sI[j]+.5)==5)vHd+=sW[j];int cc=int(iA.z);vC=ivec3(cc&15,(cc>>4)&15,(cc>>8)&7);int r=int(iA.x+.5);for(int k=0;k<3;k++){vec4 s=vec4(0.);for(int j=0;j<4;j++){float w=sW[j];if(w<.004)continue;s+=w*texelFetch(bT,ivec2(int(sI[j]+.5)*3+k,r),0);}hR[k]=s;}vB=position;vI=vec3(iA.xy,float((cc>>11)&31)/15.);}`;
// Blood soaks through the clothes around each wound and runs down; it is wet, so it shines
// Clothes and hair in a person's own colours. 0 keeps what the picture shows
const PT=['#d4d2cb','#9fa2a6','#3a3d41','#1b1c1f','#1f2d4d','#2b4f8c','#86a8c6','#575c38','#234130','#571b23','#9a2822','#b08530','#b3a07e','#205a60','#84799c'],PB=['#1f2329','#2b3a55','#48637f','#7890a6','#6a5d47','#a09274','#3c3f43','#494c39','#151618',/* from here on skin, for people in swimwear */'#c9936f','#b27a55','#966041','#774a31','#593422','#40251a'],PHr=['#0d0b0a','#2b1d14','#4b3121','#74462a','#8f8c88','#a98453'];
const PSW=['#f4f1ea','#15161a','#b3121c','#e2465a','#ff7f50','#f28a1e','#f5c51d','#8fc31f','#12805c','#12a5a0','#35b6e6','#1f4fb0','#1b2452','#6f3aa0','#f27fb2'];
const palU=l=>({value:l.map(c=>{const q=col(c);return new T.Vector3(q.r,q.g,q.b)})}),ptU=palU(PT),swU=palU(PSW),pbU=palU(PB),phU=palU(PHr),mkT=photo('masks.webp');
// Hair of these bodies stays as it is: their picture does not tell it well enough from skin
const HKEEP=new Set([5,6,10,11,15]),HDARK=new Set([7,9,11,12,13,17,18]),dress=i=>{if(i<2)return 0;const r=random;if(i>=SWF){const s=r()<.45?0:10+floor(r()**1.3*6);return(i==SWF&&r()<.25||r()<.15?0:1+floor(r()*PT.length))+s*16+(s>12?1+floor(r()*2):r()<.35?0:1+floor(r()*PHr.length))*256}if(i<4)return(r()<.5?0:1+floor(r()*9))*16;const t=r()<.24&&!(i>12&&i<16)&&i!=19?0:1+floor(r()*PT.length),b=i==16||r()<.3?0:1+floor(r()*9),h=HKEEP.has(i)||r()<.42?0:1+floor(r()*(HDARK.has(i)?3:PHr.length));return t+b*16+h*256};
const HF2=`float hSk=0.,hHr=0.,hCl=0.;varying vec3 vHN,vHB;varying float vEy;varying float vHd;flat varying ivec3 vC;uniform sampler2D mkT;uniform vec4 mkO;uniform float bare;uniform vec3 mkA,pT[${PT.length}],pB[${PB.length}],pH[${PHr.length}];varying vec3 vB;flat varying vec3 vI;float hCh=0.,hEm=0.;uniform highp sampler2D bT;uniform float gore;uniform vec4 shC,jnC;float hash1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hB1=0.;void mkB(inout vec3 m,vec3 a,float u){if(bare>1.5&&u<.5){m.r=smoothstep(0.,.06,a.b-a.g);m.g=1.-m.r;}}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=vec4(0.,57.,113.,170.)+dot(i,vec3(1.,57.,113.));vec4 l=fract(sin(a)*43758.5453),h=fract(sin(a+1.)*43758.5453);vec4 m=mix(l,h,f.x);vec2 k=mix(m.xz,m.yw,f.y);return mix(k.x,k.y,f.z);}`;
const HF3=`if(vHd>.5)discard;
#include <color_fragment>
{vec3 m=texture2D(mkT,mkO.xy+vMapUv*mkO.zw).rgb,a=diffuseColor.rgb;mkB(m,a,vMapUv.x);hHr=m.b*(1.-smoothstep(-.055,-.08,vHB.y)*smoothstep(.115,.09,length(vHB.xz))*smoothstep(-.085,-.055,vHB.z));hCl=max(m.r,m.g*(1.-bare));hSk=(1.-max(hCl,hHr))*smoothstep(.1,.3,(a.r-a.b)/(a.r+.02))*(1.-vEy);}
if(vC.x+vC.y+vC.z>0){vec3 m=texture2D(mkT,mkO.xy+vMapUv*mkO.zw).rgb,a=diffuseColor.rgb;mkB(m,a,vMapUv.x);float l=dot(a,vec3(.3,.55,.15));if(vC.x>0)a=mix(a,pT[vC.x-1]*min(3.2,pow(l/mkA.x,.85)),m.r);if(vC.y>0)a=mix(a,pB[vC.y-1]*min(3.2,pow(l/mkA.y,.8)),m.g);if(vC.z>0)a=mix(a,pH[vC.z-1]*min(4.,pow(l/mkA.z,.75)),m.b);diffuseColor.rgb=a;}
if(shC.w>.5&&vMapUv.x<.5){vec3 a=diffuseColor.rgb;if(vMapUv.y>.444){float k=smoothstep(.012,.05,a.r-max(a.g,a.b)),l=a.r/.42,w=min(a.g,a.b);a=mix(a,shC.w>1.5?shC.rgb*(.5+.5*smoothstep(0.,1.1,l)):shC.rgb*l*1.15+w*.85,k);}if(vMapUv.y>.72&&(vMapUv.x<.158||vMapUv.x>.347))a=dot(a,vec3(.3,.5,.2))*jnC.rgb*1.7;diffuseColor.rgb=a;}
if(vI.y>.5&&gore>.5){float n1=n3(vB*46.),n2=n3(vB*vec3(120.,26.,120.)),k=0.,hole=0.;for(int i=0;i<${WND};i++){vec4 w=texelFetch(bT,ivec2(${NB*3}+i,int(vI.x+.5)),0);if(w.w<=0.)continue;vec3 d=vB-w.xyz;float r=w.w,l=length(d)+(n1-.5)*r*.8;k=max(k,1.-smoothstep(r*.45,r,l));float dn=-d.y,L=r*(3.+3.*n3(w.xyz*9.));if(dn>0.&&dn<L){float wd=r*(.62-.4*dn/L);k=max(k,(1.-smoothstep(wd*.55,wd,length(d.xz)+(n2-.45)*r*.75))*(1.-smoothstep(L*.6,L,dn)));}hole=max(hole,1.-smoothstep(.006,.013,length(d)));}
k=clamp(k,0.,1.);hB1=k;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.004,.003),diffuseColor.rgb*vec3(.4,.02,.015),.3+.35*n1),k*.94);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.001,.001),hole);}
// burnt: black patches that grow together, raw skin around them, glowing rims as long as the fire lasts
if(vI.z>0.){float gw=step(1.03,vI.z),ch=vI.z-gw*16./15.,n=n3(vB*17.)*.5+n3(vB*43.)*.32+n3(vB*118.)*.18,th=.92-ch*1.12,c=smoothstep(th,th+.14,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.03,.018)*(.7+.6*n),hSk*gore*.75*smoothstep(th-.2,th+.02,n));diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.45*ch),vec3(.014,.0125,.0115)*(.5+1.1*n3(vB*95.)),c);hCh=c;hEm=gw*smoothstep(th-.01,th+.025,n)*smoothstep(th+.07,th+.035,n)*smoothstep(.42,.72,n3(vB*27.+5.));hB1*=1.-c;}`;
// Skin lets red light through where it turns away from the sun; hair shines in a band across the strands and glows against the light
const HLT=`
#if NUM_DIR_LIGHTS > 0
if(hSk+hHr>.02){vec3 L=directionalLights[0].direction;float s2=sunVis;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if(receiveShadow&&vViewPosition.z<14.)s2=max(sunVis,getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias-.0008,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]));
#endif
float nl=dot(normal,L),w=clamp((nl+.45)/1.45,0.,1.);vec3 sc=directionalLights[0].color*max(s2*cldV,sunVis);w*=w;reflectedLight.directDiffuse+=hSk*BRDF_Lambert(diffuseColor.rgb)*sc*max(w-max(nl,0.)*sunVis,0.)*vec3(.95,.4,.24);
if(hHr>.02){vec3 V=normalize(vViewPosition),Hh=normalize(L+V),U1=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,T1=U1-normal*dot(U1,normal);T1=normalize(T1+1e-4);float gr=dot(diffuseColor.rgb,vec3(.33)),j=(hash1(floor(vMapUv*vec2(700.,90.)))-.5)*.07;vec3 Ta=normalize(T1+normal*(.06+j)),Tb=normalize(T1+normal*(-.2+j));float a=dot(Ta,Hh),b=dot(Tb,Hh),li=smoothstep(-.25,.45,nl);
reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,BRDF_Lambert(diffuseColor.rgb)*sc*max(w,0.)*1.05,hHr*.8);reflectedLight.directSpecular=mix(reflectedLight.directSpecular,sc*RECIPROCAL_PI*li*(pow(max(1.-a*a,0.),90.)*.032+pow(max(1.-b*b,0.),24.)*(diffuseColor.rgb*.75+.002))*(.35+.9*smoothstep(.02,.3,gr)*(1.-.75*smoothstep(.25,.6,gr))),hHr*.9);
reflectedLight.directDiffuse+=hHr*BRDF_Lambert(diffuseColor.rgb+.01)*sc*pow(max(dot(-V,L),0.),4.)*pow(1.-abs(dot(normal,V)),2.)*3.;}}
#endif
`;
const goreU={value:1},noC={value:new T.Vector4(0,0,0,0)};
const hPatch=(m,std)=>{m.onBeforeCompile=q=>{q.uniforms.bT={value:boneT};q.uniforms.gore=goreU;q.uniforms.shC=m.wear?shC:noC;q.uniforms.jnC=m.wear?jnC:noC;Object.assign(q.uniforms,{mkT:{value:mkT},mkO:{value:m.tile},mkA:{value:m.av},bare:{value:m.bare},pT:m.bare?swU:ptU,pB:pbU,pH:phU});if(m.face)q.defines.FACE=1;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\n'+HV).replace('#include <uv_vertex>','hSkin();\n#include <uv_vertex>').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(vec3(dot(hR[0].xyz,normal),dot(hR[1].xyz,normal),dot(hR[2].xyz,normal)));').replace('#include <begin_vertex>','vec4 hp=vec4(hFace(position),1.);vec3 transformed=vec3(dot(hR[0],hp),dot(hR[1],hp),dot(hR[2],hp));');
  if(!std)return;let f=q.fragmentShader.replace('#include <common>','#include <common>\n'+HF2).replace('#include <color_fragment>',HF3).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(mix(roughnessFactor,.86,hCl),.5-.14*smoothstep(.64,.5,diffuseColor.g/(diffuseColor.r+.01)),hSk),.66,hHr);roughnessFactor=mix(mix(roughnessFactor,.09,vEy),.2,hB1);roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.6),step(.5,bare)*hSk);roughnessFactor=mix(roughnessFactor,.94,hCh);`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.5,.27,.025)*hEm;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=mix(1.,.7,max(hSk,hHr));').replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin+HLT);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 hC;varying vec3 vHN,vHB;varying float vEy;').replace('#include <project_vertex>','#include <project_vertex>\n{vec3 hd=position-hC;vHB=hd;vHN=normalMatrix*(mat3(instanceMatrix)*vec3(dot(hR[0].xyz,hd),dot(hR[1].xyz,hd),dot(hR[2].xyz,hd)));}\n#ifdef FACE\nvEy=step(.5,f2.w);\n#else\nvEy=0.;\n#endif');q.uniforms.hC={value:m.hc};
  // The normal map keeps x in the top half and y in the bottom half, both grey, so compression does not smear them
  f=f.replace('#include <alphatest_fragment>','float hA=1.;{float w=max(fwidth(diffuseColor.a),.02);hA=clamp((diffuseColor.a-.35)/w+.5,0.,1.);if(hA<.02)discard;}').replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a=hA;');
  f=f.replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.split('texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0').join('vec3(texture2D(normalMap,vec2(vNormalMapUv.x,.5+vNormalMapUv.y*.5)).g,texture2D(normalMap,vec2(vNormalMapUv.x,vNormalMapUv.y*.5)).g,1.)*2.-1.'));
  // Hair is made of flat strips: they take the light of a rounded head. Cloth shows its threads close up
  f=f.replace('#include <lights_physical_fragment>',`if(hHr>.02)normal=normalize(mix(normal,normalize(vHN),.88*hHr));
${mob?'':'{float fw=length(fwidth(vB)),k=hCl*smoothstep(.0011,.0003,fw);if(k>.01){vec3 w=vB*1750.;float a=sin(w.x+w.y)+sin(w.z*1.1-w.y),b=sin(w.y*1.3+w.z*.4);normal=normalize(normal+vec3(a,b,0.)*.05*k);diffuseColor.rgb*=1.+.045*k*(a+b);}}'}
#include <lights_physical_fragment>`);
  // Light bleeds a little through skin and cloth edges
  f=f.replace('#include <opaque_fragment>','{float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(.5,.36,.3)*pow(1.-nv,3.)*.35;}\n#include <opaque_fragment>');// Through an open mouth you look at the inside of the head: dark and red, whatever the light outside
  if(m.face)f=f.replace('#include <opaque_fragment>','if(!gl_FrontFacing&&vHB.y>-.1&&length(vHB)<.15&&dot(normalize(vHN),normalize(vViewPosition))<-.25)outgoingLight=vec3(.02,.0045,.004);{float mi=smoothstep(.09,.077,vHB.z)*smoothstep(.028,.019,abs(vHB.x))*step(-.1,vHB.y)*step(vHB.y,-.045)*step(.03,vHB.z)*smoothstep(.3,.0,dot(normalize(vHN),normal));outgoingLight=mix(outgoingLight,outgoingLight*vec3(.36,.1,.085)+vec3(.006,.001,.001),mi);}\n#include <opaque_fragment>');q.fragmentShader=f};m.customProgramCacheKey=()=>'hum4'+m.type+(std?1:0)+(m.face?'f':'');return m};
const flatN=(()=>{const t=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1);t.needsUpdate=true;return t})();
const HTX=[];
const geoOf=(B,l,N)=>{const g=new T.BufferGeometry,P0=new Int16Array(B,...l.p),q=new Float32Array(P0.length);for(let j=0;j<q.length;j++)q[j]=P0[j]/32767*2;g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(B,...l.n),3,true));const U0=new Uint16Array(B,...l.u),uv=new Float32Array(U0.length);for(let j=0;j<uv.length;j+=2){uv[j]=U0[j]/65535;uv[j+1]=1-U0[j+1]/65535}g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('sI',new T.BufferAttribute(new Float32Array(new Uint8Array(B,...l.i)),4));g.setAttribute('sW',new T.BufferAttribute(new Uint8Array(B,...l.w),4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(B,...l.x),1));const a=new T.InstancedBufferAttribute(new Float32Array(N*4),4);a.setUsage(T.DynamicDrawUsage);g.setAttribute('iA',a);if(l.f){const k=new Uint16Array(B,...l.f),d=new Int8Array(B,...l.fd),n=q.length/3;for(let j=0;j<3;j++){const o=new Int8Array(n*4);for(let i=0;i<k.length;i++)for(let c=0;c<4;c++)o[k[i]*4+c]=d[i*12+j*4+c];g.setAttribute('f'+j,new T.BufferAttribute(o,4,true))}}return g};
const HU=HM.people.map((p,i)=>{const map=photo(p.tex+'.webp'),nm=mob?null:flatN.clone(),tile=new T.Vector4(p.ti%5/5,1-(floor(p.ti/5)+1)/5,1/5,1/5),av=new T.Vector3(...p.av.map(v=>max(v,.004))),skinM=face=>{const m=new T.MeshStandardMaterial({map,normalMap:nm,normalScale:new T.Vector2(1.15,1.15),roughness:.74,alphaTest:.35,side:2,envMapIntensity:.6});Object.assign(m,{tile,av,face,wear:!i,bare:i==SWF?2:i==SWM?1:0,hc:new T.Vector3(BODY[i].P0[15],BODY[i].P0[16]+.085,BODY[i].P0[17]+.01),alphaToCoverage:!mob});return hPatch(m,1)},mt=skinM(0),mf=mob?null:skinM(1),dm=hPatch(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map,alphaTest:.35,side:2}));if(nm)nm.needsUpdate=true;HTX.push({p,map,mt,mf,nm});
  const mk=(g,k,N)=>{const m=new T.InstancedMesh(g,k?mt:mf,N);m.customDepthMaterial=dm;m.castShadow=k<2||!mob;m.receiveShadow=true;m.frustumCulled=false;m.count=0;m.N=N;scene.add(m);return m};
  const N1=i?40:3,o=[null,mk(geoOf(HB,p.lod[1],N1),1,N1),mk(geoOf(HB,p.lod[2],i?90:3),2,i?90:3)];o.hi=B=>{const N=i?14:3;o[0]=mk(geoOf(B,p.lod[0],N),0,N)};return o});
// Sharper bodies, faces and cloth arrive in the background on computers
async function sharpPeople(){if(mob||HU[0][0])return;HU[0][0]=null;const get=async(n,bin)=>{const q=await fetch(`assets/${n}?v=${VER}`);if(!q.ok)throw 0;return bin?q.arrayBuffer():createImageBitmap(await q.blob(),{imageOrientation:'flipY'})},swap=(t,img)=>{t.dispose();t.image=img;t.isDataTexture=false;t.flipY=false;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=8;t.unpackAlignment=4;t.needsUpdate=true};
  try{const b=await get('people_hi.bin',1);await tuPrepare([Object.assign(Object.create(HU[1][1]),{material:HTX[1].mf})]);HU.forEach(o=>o.hi(b));for(const h of HTX){const[c,n]=await Promise.all([get(h.p.tex+'_h.webp'),get(h.p.tex+'_n.webp')]);swap(h.map,c);ren.initTexture(h.map);await new Promise(r=>setTimeout(r,90));const t=new T.Texture(n);t.flipY=false;t.anisotropy=4;t.needsUpdate=true;ren.initTexture(t);h.mt.normalMap=h.mf.normalMap=t;await new Promise(r=>setTimeout(r,60))}}catch{}}
const hT=new T.Vector3,hm=new T.Matrix4,hq=new T.Quaternion,he=new T.Euler,hv=new T.Vector3,hs=new T.Vector3(1,1,1),fwd=new T.Vector3;
// ----- Faces -----
// A mood follows from what the body does; people blink, look around and at you, and talk
const FACES=(()=>{const M={};for(const[m,l]of[[1,'cheer cheer2 clap win lg dn1 dn2 dn3 dn4 hi wave'],[2,'guard jab cross hook hookr kick round side stab slash slashr slash2 slash2r block ang mad'],[3,'cower hup sprint'],[4,'hitc hith knock hurt limp dazed'],[5,'aim aimr pist pfire rifi riff'],[6,'phone tk1 tk2 tk3 tk4 sing']])for(const k of l.split(' '))M[k]=m;
  const q=(v,n)=>round(clamp(v,0,1)*n),fresh=()=>({bl:0,jw:0,sm:0,br:0,gz:0,nb:tm+random()*4,bt:-9,ng:0,tg:0,at:0,s:random()*40,m:random(),f:0|8<<20|16<<15|16<<10|6});
  const step=(st,clip,o,dt)=>{const f=st.fc||(st.fc=fresh()),a=st.act?.c,md=o?.mood??st.mood??(st.rag?st.dead?7:4:M[a]??M[clip]??0),e=st.mat.elements;let sm=(f.m-.4)*.4,br=(f.m*7%1-.5)*.3,jw=0,bl=0;
    if(md==1){sm=.95;br=.25;jw=.12+.14*abs(sin(tm*7+f.s))}else if(md==2){sm=-.55;br=-1;jw=.07}else if(md==3){sm=-.5;br=1;jw=.5;bl=-.2}else if(md==4){sm=-.9;br=-.7;jw=.45;bl=.8}else if(md==5){sm=-.25;br=-.65}else if(md==7){bl=.5;jw=.22;br=0;sm=-.1}
    // Speech: syllables with pauses between sentences
    const say=st.say>tm?1:md==6?sin(tm*.43+f.s*3)>-.1?.8:0:0,mth=say==1?VOICE.mouth(st):-1;if(mth>=0){jw=max(jw,mth*.72);sm+=.25*sin(tm*2.3+f.s);br+=.3*sin(tm*1.3+f.s)}else if(say){const t=tm+f.s;jw=max(jw,say*(.05+.55*abs(sin(t*8.7))*abs(sin(t*3.3+1))*(sin(t*1.9)>-.75?1:0)));sm+=.25*sin(t*2.3);br+=.35*sin(t*1.3)}
    if(md!=7){if(tm>f.nb){f.bt=tm;f.nb=tm+(random()<.15?.3:1.6+random()*4)}const x=(tm-f.bt)/.17;if(x<1)bl=max(bl,sin(PI*x)**.5)}
    // Eyes: a glance around, or at whoever stands in front of them
    if(tm>f.ng){f.ng=tm+.5+random()*2.4;f.at=random()<.62;f.tg=(random()-.5)*1.1}let gz=md==7?0:f.tg;if(f.at&&md!=7){const r=angd(atan2(e[8],e[10])+(st.look||0),atan2(cam.position.x-e[12],cam.position.z-e[14]));if(abs(r)<.75)gz=clamp(r/.42,-1,1)}
    const k=1-exp(-11*dt);f.sm=lerp(f.sm,sm,k);f.br=lerp(f.br,br,k);f.jw=lerp(f.jw,jw,1-exp(-26*dt));f.bl=lerp(f.bl,bl,1-exp(-40*dt));f.gz=lerp(f.gz,gz,1-exp(-20*dt));
    f.f=q((f.bl+.25)/1.25,31)|q(f.jw,31)<<5|q(f.sm*.5+.5,31)<<10|q(f.gz*.5+.5,31)<<15|q(f.br*.5+.5,15)<<20};return{step,fresh}})();
// Queue one person for drawing with the pose now in (q, tJ)
function emit(i,mat,row,wounds,d,st){const o=HU[i],a=mob?13:9,b=mob?13:30;let m=d<a&&o[0]||d<b?(d<a&&o[0])||o[1]:o[2];if(m.count>=m.N){m=o[2];if(m.count>=m.N)return}m.setMatrixAt(m.count,mat);m.geometry.attributes.iA.setXYZW(m.count,row,wounds,st.ch>.03?st.col+(round(st.ch*15)+(st.gw?16:0))*2048:st.col,m==o[0]?st.fc.f:0);m.count++}
// Pose and draw. Keeps the world position of every joint for hit tests
function human(i,mat,st,clip,ph,dt,d,o){const B=BODY[i];if(st.col===undefined||st.ci!==i){st.col=dress(i);st.ci=i;st.tall=i<4?1:.955+random()*.09}if(st.rag){ragPose(st,B);mat=st.mat}else{pose(st,i,clip,ph,dt,o);st.mat.copy(mat);if(st.tall!=1)mat=st.mat.scale(hT.set(st.tall*.5+.5,st.tall,st.tall*.5+.5))}if(d<10)FACES.step(st,clip,o,dt);else st.fc||=FACES.fresh();
  const e=mat.elements,J=st.J;if(d<60){(st.Jp||(st.Jp=new Float32Array(78))).set(J);st.Jd=dt}for(let b=0;b<78;b+=3){const x=tJ[b],y=tJ[b+1],z=tJ[b+2];J[b]=e[0]*x+e[4]*y+e[8]*z+e[12];J[b+1]=e[1]*x+e[5]*y+e[9]*z+e[13];J[b+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
  if(d<UND.far&&!st.rag&&!UND.no.has(clip))UND.feet(J,e[13],d);st.i=i;st.seen=tm;const r=writeRow(B,st.sq);if(st.w.length){let k=(r*BW+NB*3)*4;for(let j=0;j<WND;j++){const w=st.w[j];boneD[k++]=w?w[0]:0;boneD[k++]=w?w[1]:0;boneD[k++]=w?w[2]:0;boneD[k++]=w?w[3]:0}}emit(i,mat,r,o?.hide?o.hide>5?3:2:st.w.length?1:0,d,st);return r}
// World matrix of a hand: z along the fingers, y along the thumb, so a weapon can sit in it
const hY=new T.Vector3,hZ=new T.Vector3,hX=new T.Vector3,hQ=new T.Quaternion;
function handAt(st,out){const B=BODY[st.i],h=B.hand,q=st.sq,b=13;qmul(q,b*4,B.inv,b*4,r4,0);qrot(r4,0,h[1],h[4],h[7],r3,0);hY.set(r3[0],r3[1],r3[2]).transformDirection(st.mat);qrot(r4,0,h[2],h[5],h[8],r3,0);hZ.set(r3[0],r3[1],r3[2]).transformDirection(st.mat);hX.crossVectors(hZ,hY).normalize();hZ.crossVectors(hY,hX).normalize();const J=st.J;return out.makeBasis(hX,hZ,hY).setPosition(J[39]+hY.x*.075+hZ.x*.012,J[40]+hY.y*.075+hZ.y*.012,J[41]+hY.z*.075+hZ.z*.012)}
// Rest-pose position of a world point on bone b, so a wound stays on the skin or cloth it hit
function toBind(st,b,x,y,z){const B=BODY[st.i],J=st.J,m=hm.copy(st.mat).invert().elements,q=st.sq,dx=x-J[b*3],dy=y-J[b*3+1],dz=z-J[b*3+2],lx=m[0]*dx+m[4]*dy+m[8]*dz,ly=m[1]*dx+m[5]*dy+m[9]*dz,lz=m[2]*dx+m[6]*dy+m[10]*dz;qmul(B.R0,b*4,[-q[b*4],-q[b*4+1],-q[b*4+2],q[b*4+3]],0,r4,0);qrot(r4,0,lx,ly,lz,r3,0);return[r3[0]+B.P0[b*3],r3[1]+B.P0[b*3+1],r3[2]+B.P0[b*3+2]]}
const wound=(st,b,x,y,z,r)=>{if(st.i===undefined)return;const p=toBind(st,b,x,y,z);st.w.push([...p,r*.35,r]);if(st.w.length>WND)st.w.shift()};
const bleed=(st,dt)=>{for(const w of st.w)w[3]+=(w[4]-w[3])*(1-exp(-dt*.9))};
// Capsules used for hit tests: bone, from joint, to joint (or an offset up), radius, part
const CAPS=[[5,5,-1,.115,'head'],[3,2,4,.165,'chest'],[1,0,2,.155,'belly'],[7,7,8,.06,'armL'],[8,8,9,.05,'armL'],[11,11,12,.06,'armR'],[12,12,13,.05,'armR'],[14,14,15,.088,'legL'],[15,15,16,.066,'legL'],[18,18,19,.088,'legR'],[19,19,20,.066,'legR']];
// Closest hit of a ray on a person: {t,b,part,p} or null
function hitBody(st,o,d,len){if(st.i===undefined||tm-st.seen>.3)return null;const J=st.J;let best=null;for(const[b,a,c,r,part]of CAPS){let ax=J[a*3],ay=J[a*3+1],az=J[a*3+2],bx,by,bz;if(c<0){const nx=ax-J[12],ny=ay-J[13],nz=az-J[14],l=.16/(hypot(nx,ny,nz)||1);bx=ax+nx*l;by=ay+ny*l;bz=az+nz*l}else{bx=J[c*3];by=J[c*3+1];bz=J[c*3+2]}
    // closest approach of the ray and the bone segment
    const ux=bx-ax,uy=by-ay,uz=bz-az,wx=o[0]-ax,wy=o[1]-ay,wz=o[2]-az,A=ux*ux+uy*uy+uz*uz,Bq=ux*d[0]+uy*d[1]+uz*d[2],D=ux*wx+uy*wy+uz*wz,Eq=d[0]*wx+d[1]*wy+d[2]*wz,den=A-Bq*Bq;let s=den>1e-6?clamp((D-Bq*Eq)/den,0,1):.5,t=Bq*s-Eq;if(!(t>=0&&t<=len+r))continue;const px=o[0]+d[0]*t-ax-ux*s,py=o[1]+d[1]*t-ay-uy*s,pz=o[2]+d[2]*t-az-uz*s,l2=px*px+py*py+pz*pz;if(l2>r*r)continue;t-=Math.sqrt(r*r-l2);if(t>len||best&&t>best.t)continue;best={t,b,part,p:[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t]}}return best}
