// ---------- Two hands on one thing ----------
// Puts both hands on a bat and swings it: chest turn, then two-bone arms to the handle, then the wrists
// Keys: time, handle x y z from the middle of the shoulders, bat direction x y z, chest turn, lean
const BATK={thr:[[0,-.25,-.55,.06,-.1,.3,.9,0,0],[.27,-.36,.12,-.17,-.1,.7,-.6,-.75,-.12],[.4,-.27,.33,.02,0,.95,.1,-.25,0],[.5,-.13,.3,.4,.05,.5,.85,.3,.16],[.66,.08,-.14,.42,.2,-.4,.9,.55,.28],[1,-.25,-.55,.06,-.1,.3,.9,0,0]],rest:[[0,-.27,-.16,.12,-.1,.62,-.78,0,0]],ready:[[0,-.2,-.09,.21,-.3,.86,-.4,-.42,.05]],guard:[[0,-.2,.06,.33,.9,.42,.1,-.08,-.04]],
 side:[[0,-.2,-.09,.21,-.3,.86,-.4,-.42,.05],[.26,-.32,-.02,.02,-.25,.5,-.83,-.85,.02],[.42,-.25,-.08,.32,-.93,.1,.36,-.32,.12],[.5,.02,-.06,.47,-.12,.2,.97,.2,.17],[.6,.3,-.02,.32,.86,.28,.42,.72,.14],[.72,.34,.05,.12,.72,.5,-.48,.9,.05],[1,-.2,-.09,.21,-.3,.86,-.4,-.42,.05]],
 back:[[0,-.2,-.09,.21,-.3,.86,-.4,-.42,.05],[.28,.34,.04,.1,.6,.5,-.62,.85,.03],[.43,.28,-.05,.34,.95,.08,.3,.4,.12],[.5,.02,-.06,.47,.14,.12,.98,-.05,.17],[.6,-.3,-.02,.34,-.88,.25,.4,-.55,.14],[.74,-.34,.02,.14,-.75,.5,-.42,-.72,.05],[1,-.2,-.09,.21,-.3,.86,-.4,-.42,.05]],
 over:[[0,-.2,-.09,.21,-.3,.86,-.4,-.42,.05],[.3,-.08,.3,.02,-.05,.25,-.97,-.3,-.2],[.4,-.04,.33,.2,-.02,.95,-.2,-.12,-.1],[.5,0,.02,.5,0,.18,.98,.06,.28],[.62,.02,-.32,.42,.05,-.62,.78,.12,.5],[.78,.02,-.34,.34,.05,-.6,.79,.08,.4],[1,-.2,-.09,.21,-.3,.86,-.4,-.42,.05]],
 low:[[0,-.2,-.09,.21,-.3,.86,-.4,-.42,.05],[.32,-.06,.36,.04,-.05,.35,-.93,-.25,-.22],[.42,-.02,.3,.3,0,.98,.1,-.1,.1],[.5,0,-.3,.46,0,-.42,.9,.05,.75],[.64,.02,-.42,.36,.05,-.62,.78,.08,.85],[.78,.02,-.36,.34,.05,-.5,.86,.05,.6],[1,-.2,-.09,.21,-.3,.86,-.4,-.42,.05]]};
const bK=new Float32Array(8),aJ=new Float32Array(78),aq=new Float32Array(4),av=new Float32Array(3),aQ=new T.Quaternion,aM=new T.Matrix4,aX=new T.Vector3,aY=new T.Vector3,aZ=new T.Vector3,aB=new T.Vector3,aF=new T.Vector3,aW=new T.Vector3,aS=new T.Vector3,aD=new T.Vector3,aP=new T.Vector3,aH=new T.Vector3,aR=new T.Quaternion,aT=new T.Quaternion;
function batKey(L,t){if(L.length<2){for(let i=0;i<8;i++)bK[i]=L[0][i+1];return}let k=0;while(k<L.length-2&&t>L[k+1][0])k++;const a=L[max(0,k-1)],b=L[k],c=L[k+1],d=L[min(L.length-1,k+2)],u=clamp((t-b[0])/(c[0]-b[0]),0,1),h=c[0]-b[0];for(let i=1;i<9;i++){const m0=k?(c[i]-a[i])/(c[0]-a[0])*h:0,m1=k<L.length-2?(d[i]-b[i])/(d[0]-b[0])*h:0,u2=u*u,u3=u2*u;bK[i-1]=(2*u3-3*u2+1)*b[i]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c[i]+(u3-u2)*m1}}
// Turn everything from bone b outwards by the quaternion in aq
const subQ=(s,b)=>{for(const j of SUB[b])qmul(aq,0,s,j*4,s,j*4)};
// Point bone b at a direction, along the line to its child
function pointBone(B,s,b,ch,dir){const o=B.off;qrot(s,b*4,o[ch*3],o[ch*3+1],o[ch*3+2],av,0);aQ.setFromUnitVectors(aW.set(av[0],av[1],av[2]).normalize(),dir);aq[0]=aQ.x;aq[1]=aQ.y;aq[2]=aQ.z;aq[3]=aQ.w;subQ(s,b)}
// Hand frames in the rest pose: fingers and thumb
const restHand=(B,side)=>{const k='rh'+side;if(B[k])return B[k];const h=B.hand,p=B.P0;let f,t;if(side){f=new T.Vector3(h[1],h[4],h[7]);t=new T.Vector3(h[2],h[5],h[8])}else{f=new T.Vector3(p[66]-p[27],p[67]-p[28],p[68]-p[29]);t=new T.Vector3(-h[2],h[5],h[8])}f.normalize();t.addScaledVector(f,-t.dot(f)).normalize();return B[k]={q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(f,t,new T.Vector3().crossVectors(f,t))).invert(),r:new T.Quaternion(B.R0[side?52:36],B.R0[side?53:37],B.R0[side?54:38],B.R0[side?55:39])}};
// One arm: wrist so that the grip sits on point H with the thumb side along A (tilt: angle between thumb and bat, rad: half thickness of what it holds, to: where the fingers point, else away from the shoulder)
function armGrip(B,s,side,H,A,tilt,rad=0,cl=rad?[.72,.95]:[1.15,1.45],to){const u=side?11:7,f=u+1,h=u+2,o=B.off,l1=hypot(o[f*3],o[f*3+1],o[f*3+2]),l2=hypot(o[h*3],o[h*3+1],o[h*3+2]),st=sin(tilt),ct=cos(tilt);aS.set(aJ[u*3],aJ[u*3+1],aJ[u*3+2]);aF.subVectors(H,aS).normalize();
  for(let n=0;n<3;n++){aB.copy(to||aF);aB.addScaledVector(A,-aB.dot(A));if(aB.lengthSq()<1e-4)aB.set(side?1:-1,0,0);aB.normalize();aY.copy(A).multiplyScalar(st).addScaledVector(aB,ct);aZ.copy(A).multiplyScalar(ct).addScaledVector(aB,-st);aP.copy(H).addScaledVector(aY,-.075).addScaledVector(aZ,-.012);if(rad)aP.addScaledVector(aX.crossVectors(aY,aZ),side?rad:-rad);aD.subVectors(aP,aS);let d=aD.length();aD.divideScalar(d||1);d=clamp(d,.12,l1+l2-.008);const ca=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),sa=Math.sqrt(1-ca*ca);aX.set(side?-.62:.55,-.8,side?-.12:.02);aX.addScaledVector(aD,-aX.dot(aD)).normalize();aW.copy(aD).multiplyScalar(ca*l1).addScaledVector(aX,sa*l1);aH.copy(aW).normalize();aF.copy(aD).multiplyScalar(d).sub(aW).normalize()}
  aP.copy(aF);pointBone(B,s,u,f,aH);pointBone(B,s,f,h,aP);const R=restHand(B,side);aM.makeBasis(aY,aZ,aX.crossVectors(aY,aZ));aR.setFromRotationMatrix(aM).multiply(R.q);aT.copy(aR);aR.multiply(R.r);aQ.set(-s[h*4],-s[h*4+1],-s[h*4+2],s[h*4+3]);aR.multiply(aQ);aq[0]=aR.x;aq[1]=aR.y;aq[2]=aR.z;aq[3]=aR.w;
  subQ(s,h);
  // Fingers close around the handle
  const g=side?24:22,a=side?1:-1;for(const j of[g,g+1]){aR.set(B.R0[j*4],B.R0[j*4+1],B.R0[j*4+2],B.R0[j*4+3]).premultiply(aT);s[j*4]=aR.x;s[j*4+1]=aR.y;s[j*4+2]=aR.z;s[j*4+3]=aR.w}for(const[j,w]of[[g,cl[0]],[g+1,cl[1]]]){const k=sin(a*w/2);aq[0]=aZ.x*k;aq[1]=aZ.y*k;aq[2]=aZ.z*k;aq[3]=cos(w/2);subQ(s,j)}}
const GT=[.12,.3,.01,.022],GT3=[.9,1.15],bH3=new T.Vector3,bA=new T.Vector3,bH=new T.Vector3,bH2=new T.Vector3;
/* bat: {k: name in BATK, t: 0..1, one: only the right hand} */
function batPose(B,s,st,b,dt){batKey(BATK[b.k],b.t||0);const c=st.bk||(st.bk=bK.slice()),r=1-exp(-(b.t?46:b.k=='guard'?20:11)*dt);for(let i=0;i<8;i++)c[i]=lerp(c[i],bK[i],r);const tw=c[6],ln=c[7];if(!b.one||abs(tw)>.01){rotSub(s,1,ln*.4,tw*.36,0);rotSub(s,2,ln*.35,tw*.34,0);rotSub(s,3,ln*.25,tw*.3,0);rotSub(s,5,-ln*.5,-tw*.86,0)}
  aJ[0]=st.p[0];aJ[1]=st.p[1];aJ[2]=st.p[2];fk(B,s,aJ);const k=B.P0[16]/BODY[0].P0[16];bH.set((aJ[21]+aJ[33])/2+c[0]*k,(aJ[22]+aJ[34])/2+c[1]*k,(aJ[23]+aJ[35])/2+c[2]*k);bA.set(c[3],c[4],c[5]).normalize();armGrip(B,s,1,bH,bA,.72);if(!b.one){bH2.copy(bH).addScaledVector(bA,-.098);armGrip(B,s,0,bH2,bA,.5)}}
// What the bat is doing: a swing, a block, ready, or resting on the shoulder
const thrO={k:'thr',t:0,one:1},batO={k:'rest',t:0,one:1},batState=(a,g,hot)=>{const m=a&&a.m;if(m&&m.bat){batO.k=m.bat;batO.t=min(1,a.t/a.d);batO.one=0}else{batO.k=g?'guard':hot?'ready':'rest';batO.t=0;batO.one=g||hot?0:1}return batO};
// ---------- A gun in first person ----------
// The gun hangs in front of the eyes (hip, sights, running, reloading, a wall ahead) and both hands go with it,
// exactly as far apart as in the recorded pose, so reloading still looks right
const VM={2:{h:[.098,-.136,.43],a:[0,-.0728,.42],k:1.1},3:{h:[.085,-.172,.27],a:[0,-.15,.18],k:.42},4:{h:[.088,-.135,.22],a:[0,-.0715,.18],k:2.1},6:{h:[.088,-.15,.26],a:[0,-.105,.2],k:2.6}},FG={k:0,v:0,y:0,p:0,sx:0,sy:0,run:0,wall:0,wT:0,up:1,w:-1,r:0,hot:0},gG=new T.Matrix4,gL=new T.Matrix4,gN=new T.Matrix4,gE=new T.Euler,gP=new T.Vector3,gS=new T.Vector3(1,1,1),gQ=new T.Quaternion,gQ4=new Float32Array(4),gK=new Float32Array(104),gR=new T.Vector3;
// Where the gun should be, in the space of the body (hm)
function fpGun(dt,hm){const v=VM[P.w],w=ARMS[P.w],q=FG;if(!v)return null;
  if(q.w!=P.w){q.w=P.w;q.up=0}q.up=min(1,q.up+dt*3.6);q.v+=(-260*q.k-21*q.v)*dt;q.k+=q.v*dt;q.hot=max(0,q.hot-dt);
  // It drags a little behind the eyes
  const dy=angd(q.y,yaw),dp=pit-q.p;q.y=yaw;q.p=pit;const e=1-exp(-11*dt);q.sx=lerp(q.sx,clamp(dy/max(dt,.004)*.011,-.05,.05),e);q.sy=lerp(q.sy,clamp(dp/max(dt,.004)*.011,-.04,.04),e);
  q.run=lerp(q.run,P.sp>6.2&&q.hot<=0&&!K.Aim?1:0,1-exp(-10*dt));if((q.wT-=dt)<=0){q.wT=.09;cam.getWorldDirection(gP);const o=[cam.position.x,cam.position.y,cam.position.z],h=ray(o,[gP.x,gP.y,gP.z],1.1);q.near=h.what&&h.what!='man'?clamp((.98-h.t)/.45,0,1):0}q.wall=lerp(q.wall,q.near||0,1-exp(-9*dt));
  const u=P.rel>0?1-P.rel/w.rel:0,rl=u>0?ss(0,.16,u)*(1-ss(.84,1,u)):0;q.r=lerp(q.r,rl,1-exp(-18*dt));
  const a=ez(aimK)*(1-q.r)*(1-q.wall),f=1-a*.86,b=min(1,P.sp/3.3)*f,ph=(P.ph0||0)*PI*2,r=q.run,up=1-ez(q.up),W=q.wall*(1-r);
  gP.set(lerp(v.h[0],v.a[0],a)+(q.sx*.7+sin(ph)*.011*b*(1+r))*f-.02*r+.01*W,lerp(v.h[1],v.a[1],a)+(q.sy*.6-abs(cos(ph))*.011*b*(1+r)+sn(tm*.05,2)*.0035)*f-.012*r-.3*up+.03*q.r+.02*W,-(lerp(v.h[2],v.a[2],a)-q.k*.05-.05*r-.06*q.r-.17*W));
  gE.set(-q.k*.11-(w.two?.1:.2)*q.r+.34*r-.72*W+.5*up+q.sy*1.1*f,(.022*(1-a)+.72*r-q.sx*1.5*f+.12*q.r),-.42*q.r*(w.two?1:.8)+.16*r+sin(ph)*.012*b+.1*W,'YXZ');
  gQ.setFromEuler(gE);gL.compose(gR.set(0,0,0),gQ,gS);gG.makeRotationY(PI).setPosition(gP).multiply(gL);cam.updateMatrixWorld();gG.premultiply(cam.matrixWorld);return gG.premultiply(gN.copy(hm).invert())}
// Everybody who carries a gun holds it here. o.wp: which one, o.al: 1 when it points where the body looks, o.gun: an exact place (first person), o.rl: reloading
function gunPose(B,s,st,o,dt){const W=WPN[o.wp],two=W.l,al=st.al=lerp(st.al??(o.al||0),o.gun?1:o.al||0,1-exp(-13*dt)),rl=st.rl=lerp(st.rl||0,o.rl||0,1-exp(-15*dt)),g=gP;if(!two&&!o.gun)return;
  // Left shoulder forward, face to the front
  if(two&&al>.01){const a=-.46*al;rotSub(s,2,0,a*.5,0);rotSub(s,3,0,a*.5,0);rotSub(s,4,0,-a*.4,0);rotSub(s,5,o.gun?0:.13*al,-a*.6,o.gun?0:-.13*al)}
  aJ[0]=st.p[0];aJ[1]=st.p[1];aJ[2]=st.p[2];fk(B,s,aJ);const h=B.hand;qmul(s,52,B.inv,52,r4,0);qrot(r4,0,h[1],h[4],h[7],r3,0);aY.set(r3[0],r3[1],r3[2]).normalize();qrot(r4,0,h[2],h[5],h[8],r3,0);aZ.set(r3[0],r3[1],r3[2]).normalize();aX.crossVectors(aZ,aY).normalize();aZ.crossVectors(aY,aX).normalize();
  gL.makeBasis(aX,aZ,aY).setPosition(aJ[39]+aY.x*.075+aZ.x*.012,aJ[40]+aY.y*.075+aZ.y*.012,aJ[41]+aY.z*.075+aZ.z*.012);
  if(o.gun)gG.copy(o.gun);else{// Stock to the shoulder and the barrel where the eyes point, or carried low across the body
    const p=st.pitch,cp=cos(p),sp=-sin(p),k=.36;gR.set((aJ[21]+aJ[33])/2-.075,(aJ[22]+aJ[34])/2-.285,(aJ[23]+aJ[35])/2+.235);gQ.setFromEuler(gE.set(.5,.62,-.28,'YXZ'));g.set(lerp(aJ[33],aJ[21],k),lerp(aJ[34],aJ[22],k)+.008+sp*W.b,lerp(aJ[35],aJ[23],k)+.02+cp*W.b);gG.compose(gR.lerp(g,al),gQ.slerp(aQ.setFromEuler(gE.set(p,0,0,'YXZ')),al),gS)}
  gN.copy(gG);gL.invert().premultiply(gG);gQ.setFromRotationMatrix(gL);gQ4[0]=gQ.x;gQ4[1]=gQ.y;gQ4[2]=gQ.z;gQ4[3]=gQ.w;gK.set(s);const R=gP.set(aJ[39],aJ[40],aJ[41]).applyMatrix4(gL),L=gR.set(aJ[27],aJ[28],aJ[29]).applyMatrix4(gL);
  reach(B,s,st,1,R.x,R.y,R.z,1);for(const j of SUB[13])qmul(gQ4,0,gK,j*4,s,j*4);
  if(!two||rl>.01){reach(B,s,st,0,L.x,L.y,L.z,1);for(const j of SUB[9])qmul(gQ4,0,gK,j*4,s,j*4)}
  if(two&&rl<.99){// The left hand lies under the barrel; if the arm is too short it slides back along the gun
    gK.set(s);aJ[0]=st.p[0];aJ[1]=st.p[1];aJ[2]=st.p[2];fk(B,s,aJ);bA.setFromMatrixColumn(gN,2);const u=B.off,len=hypot(u[24],u[25],u[26])+hypot(u[27],u[28],u[29])+.05;let z=two[0]-(o.bk||0)*.075;for(let n=0;n<8;n++){bH.set(0,two[1],z).applyMatrix4(gN);if(hypot(bH.x-aJ[21],bH.y-aJ[22],bH.z-aJ[23])<len||z<.14)break;z-=.02}
    bH2.setFromMatrixColumn(gN,0).multiplyScalar(-1).addScaledVector(bH3.setFromMatrixColumn(gN,1),GT[0]);bH.addScaledVector(bH2,-GT[3]);armGrip(B,s,0,bH,bA,GT[1],two[2]+GT[2],GT3,bH2);if(rl>.01)for(const j of SUB[7])qlerp(s,j*4,gK,j*4,rl,s,j*4)}}
// ---------- Riding ----------
// Scooters and jet skis: forward on the seat, feet on the floor board, both hands on the bars. A scooter that stands still needs a foot on the ground
const rdK=new Float32Array(8),rdH=new T.Vector3,rdC=[1.05,1.5];
function ridePose(B,s,st,r){const k0=r.k,L=r.l*k0;rotSub(s,1,L*.5,0,0);rotSub(s,2,L*.3,0,0);rotSub(s,3,L*.2,0,0);rotSub(s,5,-L*.8,0,0);st.p[0]+=.075*r.w;st.p[1]-=.012*r.w;st.p[2]+=r.z*k0;aJ[0]=st.p[0];aJ[1]=st.p[1];aJ[2]=st.p[2];fk(B,s,aJ);
  for(const[u,x]of[[14,1],[18,-1]]){const f=u+1,h=u+2,o=B.off,l1=hypot(o[f*3],o[f*3+1],o[f*3+2]),l2=hypot(o[h*3],o[h*3+1],o[h*3+2]),w=x>0?r.w:0;for(let i=0;i<8;i++)rdK[i]=s[h*4+i];aS.set(aJ[u*3],aJ[u*3+1],aJ[u*3+2]);aP.set(lerp(aJ[h*3],x*lerp(r.ft[0],.31,w),k0),lerp(aJ[h*3+1],lerp(r.ft[1],.118,w)+.1*sin(PI*w),k0),lerp(aJ[h*3+2],lerp(r.ft[2],-.17,w),k0));aD.subVectors(aP,aS);let d=aD.length();aD.divideScalar(d||1);d=clamp(d,.2,l1+l2-.006);const ca=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),sa=Math.sqrt(1-ca*ca);aX.set(x*lerp(.16,.5,w),.5,1);aX.addScaledVector(aD,-aX.dot(aD)).normalize();aW.copy(aD).multiplyScalar(ca*l1).addScaledVector(aX,sa*l1);aH.copy(aW).normalize();aF.copy(aD).multiplyScalar(d).sub(aW).normalize();aP.copy(aF);pointBone(B,s,u,f,aH);pointBone(B,s,f,h,aP);for(let i=0;i<8;i++)s[h*4+i]=rdK[i]}
  for(const i of[0,1]){const h=i?13:9;rdH.set(aJ[h*3],aJ[h*3+1],aJ[h*3+2]).lerp(r.g[i],k0);armGrip(B,s,i,rdH,r.a[i],.1,r.r,rdC)}}
