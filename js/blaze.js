// ---------- Fire: petrol bombs, rockets, burning puddles and burning people ----------
// The flames come from a flow simulation of a burning puddle (64 pictures, see assets/CREDITS.md) on upright cards that face the camera.
// A card is added again for every picture that is drawn, so nothing has to be cleaned up.
const FLM=(()=>{const N=mob?110:460,g=new T.InstancedBufferGeometry,p=[],I=[];for(let i=0;i<5;i++)p.push(-.5,i/4,0,.5,i/4,0);for(let i=0;i<4;i++){const a=i*2;I.push(a,a+1,a+3,a,a+3,a+2)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(I);const at={};for(const[k,n]of[['iP',4],['iS',4],['iL',4]]){const b=at[k]=new T.InstancedBufferAttribute(new Float32Array(N*n),n);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}g.instanceCount=0;
  const t=photo('flames.webp',0);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=2;const U={t:{value:t},gn:{value:1},fc:fogU,fd:fogD};
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:2,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
    vertexShader:`attribute vec4 iP,iS,iL;varying vec2 v;varying float z,al;flat varying vec2 fr;void main(){vec3 d=cameraPosition-iP.xyz,dn=normalize(d),r=normalize(vec3(d.z,0.,-d.x)+1e-5);float y=position.y,h=iS.x;
      vec3 up=normalize(mix(vec3(0.,1.,0.),vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),.6*smoothstep(.35,.95,abs(dn.y))));
      vec3 p=iP.xyz+dn*iL.z+r*position.x*iP.w+up*y*h;float q=pow(y,1.35);p.xz+=iL.xy*q*h;p.y-=min(.5,dot(iL.xy,iL.xy))*q*h*.6;
      vec4 e=viewMatrix*vec4(p,1.);z=-e.z;gl_Position=projectionMatrix*e;v=vec2(position.x*iS.w+.5,y);al=iS.z;fr=vec2(floor(iS.y),fract(iS.y));}`,
    fragmentShader:`uniform sampler2D t;uniform float gn;uniform vec3 fc;uniform vec2 fd;varying vec2 v;varying float z,al;flat varying vec2 fr;vec2 ce(float f){f=mod(f,64.);return vec2(mod(f,8.),floor(f/8.));}
      void main(){vec2 q=vec2(clamp(v.x,.012,.988),clamp(1.-v.y,.008,.992)),ca=ce(fr.x)+q,cb=ce(fr.x+1.)+q;float a=texture2D(t,vec2(ca.x,8.-ca.y)/8.).r,b=texture2D(t,vec2(cb.x,8.-cb.y)/8.).r,i=mix(a,b,fr.y);i=pow(i,3.4)*al*smoothstep(0.,.3,v.y+.13-abs(v.x-.5)*.5)*smoothstep(0.,.06,v.y)*smoothstep(.12,.45,z);if(i<.002)discard;
      // thin flames are deep orange, where many lie behind each other they turn yellow
      float k=i*2.3;vec3 c=vec3(1.-exp(-k*1.5),1.-exp(-k*.42),1.-exp(-k*.07))*vec3(1.75,1.08,.6)*gn;float o=(1.-exp(-k*1.3))*.88,f=smoothstep(fd.x,fd.y,z);gl_FragColor=vec4(mix(c,fc*o,f),o);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.renderOrder=4;scene.add(m);let n=0;
  return{m,U,begin(){n=0},get n(){return n},
    /* x,y,z: foot of the flame, w,h: size, s: 0..1 a number of its own, a: strength, lx,lz: where it leans to, pu: metres towards the camera */
    add(x,y,z,w,h,s,a,lx=0,lz=0,pu=0,rt=1){if(n>=N||a<.02)return;const P1=at.iP.array,S1=at.iS.array,L1=at.iL.array,i=n++*4;P1[i]=x;P1[i+1]=y;P1[i+2]=z;P1[i+3]=w*1.3;S1[i]=h*1.6;S1[i+1]=(tm*30*rt+s*640)%64;S1[i+2]=a;S1[i+3]=s*7%1<.5?-1:1;L1[i]=lx;L1[i+1]=lz;L1[i+2]=pu},
    end(){g.instanceCount=n;m.visible=n>0;U.gn.value=lerp(1,1.15,min(1,night*1.3));for(const k in at){const b=at[k];b.clearUpdateRanges();b.addUpdateRange(0,n*4);b.needsUpdate=n>0}}}})();
// The ball of fire of an explosion: one big card, 49 pictures of a simulated cloud of burning vapour. Red: fire, green: how much it hides, blue: daylight on the soot
const FBL=(()=>{if(mob)return{add(){},step(){},L:[]};const N=12,g=new T.InstancedBufferGeometry,at={},L=[];g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);for(const[k,n]of[['iP',4],['iS',4]]){const b=at[k]=new T.InstancedBufferAttribute(new Float32Array(N*n),n);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}g.instanceCount=0;const t=photo('blast.webp',0);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=2;
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:{value:t},lit:litU,fc:fogU,fd:fogD},transparent:true,depthWrite:false,side:2,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
    vertexShader:`attribute vec4 iP,iS;varying vec2 v;varying float z;flat varying vec3 k;void main(){vec3 d=cameraPosition-iP.xyz,dn=normalize(d),r=normalize(vec3(d.z,0.,-d.x)+1e-5),up=normalize(mix(vec3(0.,1.,0.),vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),.75*smoothstep(.2,.9,abs(dn.y))));float s=iP.w,a=(abs(iS.z)-1.2)*sign(iS.z);vec2 o=vec2(position.x,(position.y-.02)*1.5)*s;o=vec2(o.x*cos(a)+o.y*sin(a),o.y*cos(a)-o.x*sin(a));vec3 p=iP.xyz+dn*min(s*.17,length(d)*.4)+r*o.x+up*o.y;vec4 e=viewMatrix*vec4(p,1.);z=-e.z;gl_Position=projectionMatrix*e;v=vec2(position.x*sign(iS.z)+.5,1.-position.y);k=vec3(iS.x,iS.y,iS.w);}`,
    fragmentShader:`uniform sampler2D t;uniform vec3 lit,fc;uniform vec2 fd;varying vec2 v;varying float z;flat varying vec3 k;vec3 ce(float f){f=clamp(f,0.,48.);vec2 q=vec2(mod(f,7.),floor(f/7.))+clamp(v,vec2(.006),vec2(.994));return texture2D(t,vec2(q.x,7.-q.y)/7.).rgb;}
      void main(){float a=floor(k.x);vec3 q=mix(ce(a),ce(a+1.),k.x-a);q=max(q-.012,0.)*1.012;float o=q.g*k.y,h=pow(q.r,3.2)*k.z*3.6;if(o+h<.004)discard;vec3 c=vec3(1.-exp(-h*1.4),1.-exp(-h*.40),1.-exp(-h*.05))*vec3(1.95,1.2,.7)+lit*(q.b*.36*(1.-.75*min(1.,h*1.2))+.03*q.g)*vec3(1.,.96,.92)*k.y;float n=smoothstep(.4,2.6,z),f=smoothstep(fd.x,fd.y,z);gl_FragColor=vec4(mix(c,fc*o,f)*n,o*n);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.renderOrder=3.5;scene.add(m);
  return{L,m,add(x,y,z,s,T1=2.7,h=1){if(L.length>=N)L.shift();L.push({x,y,z,s,T:T1,t:0,f:(random()<.5?-1:1)*(1+random()*.4),h})},
    step(dt){for(let i=L.length-1;i>=0;i--){const q=L[i];q.t+=dt;if(q.t>=q.T)L.splice(i,1)}L.forEach((q,i)=>{const u=q.t/q.T;q.g=q.h*(1-ss(.30,.62,u));at.iP.setXYZW(i,q.x,q.y+u*u*q.s*.1,q.z,q.s);at.iS.setXYZW(i,48*u**.667,1-ss(.42,1,u),q.f,q.h)});g.instanceCount=L.length;m.visible=L.length>0;at.iP.needsUpdate=at.iS.needsUpdate=true}}})();
const BLZ={P:[],R:[],B:[],id:0,tip:0},cFl=new T.Color(3.4,1.3,.26),cSmk=col('#1d1b1a'),cTr=col('#c9c6c0');

// ----- A burning puddle. n: which way the wall faces when the bottle broke on one -----
function ignite(x,y,z,r=2.2,T1=9.5,n){if(!isFinite(x+y+z))return;const g0=groundY(x,z,y+.4);if(wetAt(x,z,y)>.05||inSea(x,z,g0)||deep(x,z)>.1&&g0<WL+.2){for(let i=0;i<10;i++)smoke(x+(random()-.5)*1.4,max(y,WL)+.1,z+(random()-.5)*1.4,(random()-.5),1.4+random(),(random()-.5),1.6,.3,{c:cW,a:.35});splash(x,z,.5);return}
  for(const p of BLZ.P)if(p.t>.4&&hypot(p.x-x,p.z-z)<r*.4&&abs(p.y-g0)<1){p.T=max(p.T,p.t+T1);p.r=max(p.r,r);return}
  if(BLZ.P.length>(mob?3:9))BLZ.P.shift();if(WX.rain>.3)T1*=.55;
  const p={x,y:g0,z,r,T:T1,t:0,f:[],id:'pf'+ ++BLZ.id,hq:0,sc:0},N1=round((mob?9:26)*min(1.5,(r/2.2)**1.5)),a0=random()*6;
  for(let i=0;i<N1;i++){const a=a0+i*2.39996+(random()-.5)*.5,d=Math.sqrt((i+.4)/N1)*(.9+random()*.2),X=x+cos(a)*d*r,Z=z+sin(a)*d*r;if(hit(X,Z,.03,g0))continue;const g=groundY(X,Z,g0+.5);if(abs(g-g0)>.9)continue;p.f.push({x:X,y:g-.03,z:Z,d:min(1,d),w:.75+random()*.5,h:(1.25+random()*.95)*(1.15-.5*min(1,d)),s:random(),e:random()*.3,rt:.85+random()*.35})}
  // Petrol runs down a wall: flames hang on it for a while
  if(n&&abs(n[1])<.5)for(let i=0;i<(mob?3:8);i++){const s=(random()-.5)*1.9,u=random();p.f.push({x:x-n[2]*s+n[0]*.1,y:max(g0,y-.9+u*1.1),z:z+n[0]*s+n[2]*.1,d:.2,w:.5+random()*.35,h:.7+random()*.5,s:random(),e:.45+u*.25,rt:1.2,nx:n[0]*.12,nz:n[2]*.12})}
  BLZ.P.push(p);p.dc=()=>{decal(x,g0,z,0,1,0,{cell:13,s:r*2.5});if(n&&abs(n[1])<.5)decal(x+n[0]*.02,y+.1,z+n[2]*.02,n[0],0,n[2],{cell:13,s:1.9})};return p}
// The bottle breaks: glass, a ball of fire, then the puddle
function smash(x,y,z,n,h){glassS(x,z,1);for(let i=0;i<(mob?8:26);i++)drops.add(x,y+.05,z,(random()-.5)*6+(n?n[0]*2:0),1+random()*3.4,(random()-.5)*6+(n?n[2]*2:0),1.8,.003+random()**2*.007,{c:cGl,g:9.8,hit:2});
  for(let i=0;i<(mob?7:16);i++){const a=random()*6.3,v=1+random()*3.4;fire.add(x+cos(a)*.15,y+.1+random()*.25,z+sin(a)*.15,cos(a)*v,.8+random()*2.4,sin(a)*v,.3+random()*.3,.34+random()*.4,{c:cFl,grow:1.7,dr:3,spin:3,a:.6})}
  for(let i=0;i<7;i++)smoke(x+(random()-.5),y+.6+random(),z+(random()-.5),(random()-.5)*1.4,2+random()*1.6,(random()-.5)*1.4,2.8,.42,{c:cSmk,a:.34,grow:4});
  if(AC){sfx('exf',{x,z,v:.5,r:1.75,far:120,lp:1500});sfx('swg',{x,z,v:.9,r:.42,far:50});thump(92,34,.32*near(x,z,40),.3)}
  flash.position.set(x,y+1,z);flash.intensity=max(flash.intensity,150);const d=hypot(x-P.x,z-P.z);shake=max(shake,clamp(.35-d/40,0,.35));
  FBL.add(x,max(groundY(x,z,y)-.05,y-1),z,3.2,1.15,.8);ignite(x,y,z,2.3,9.5,n);if(h?.what=='man'&&h.obj){const q=h.obj;if(alive(q)){shove(q,h.d[0],h.d[2],1.6);setFire(q,11,1)}}else if((h?.what=='car'||h?.what=='driver')&&h.obj?.b)carFire(h.obj,x,y,z);
  crime(1,0);scare(x,z,24)}
// Burning petrol on a car: it eats the paint, then the engine
function carFire(c,x,y,z){if(c.mode=='wreck'||c.heli&&!c.boat&&c.y>30)return;const q=toL(c,x,y,z),hl=(c.hl||2.2)-.3;const L=c.blz&&c.blz.t>0?c.blz.q:[];for(let i=0;i<5&&L.length<14;i++)L.push([clamp(q[0]+(random()-.5)*1.1,-c.r*.9,c.r*.9),clamp(q[1]-(i?random()*.35:0),.25,2.6),clamp(q[2]+(random()-.5)*1.4,-hl,hl),random()]);c.blz={t:9,q:L};if(c.mode=='ai')c.panic=9}

// ----- People on fire -----
// k: how many seconds of fuel there is on them, me: it was your doing
function setFire(p,k=9,me=1){if(p===P){if(P.dead||P.car||P.sw||SHOP.on)return;if(!(P.fir>0)){P.fiT=0;if(!BLZ.tip){BLZ.tip=1;tipS(touch?'你著火了！翻滾或跳進水裡':'你著火了！右鍵加空白鍵翻滾，或跳進水裡')}}P.fir=max(P.fir||0,min(k,3.2));return}
  if(p.shop||p.wt||p.X===undefined||p.X>8e3||p.st?.i===undefined)return;if(p.fir>0){p.fir=max(p.fir,k*.7);return}const was=p.fir>0;p.fir=k;if(p.down||p.hp<=0){p.fiT=p.fiT||1;return}
  if(!was){p.fiT=0;p.fiH=atan2(p.X-P.x,p.Z-P.z)+(random()-.5)*2;p.fiQ=.5;p.fiS=.1;p.fiM=me}p.hup=p.cow=p.wit=p.sur=0;p.idle=p.up=null;p.lie=0;p.cr=null;p.stun=0;p.wd=null;p.block=0;p.atk=null;if(p.st.act&&!p.st.act.gu)p.st.act=null;if(p.npc&&(p.gun||p.mel)){p.dg=p.gun;dropGun(p);p.gun=p.mel=0}if(me)crime(.6,0,p)}
// Out again: water, rain, or nothing left to burn
const fireOff=p=>{if(!(p.fir>0))return;p.fir=0;const J=p.st.J;if(J)for(let i=0;i<6;i++)smoke(J[9]+(random()-.5)*.4,J[10]+(random()-.5)*.8,J[11]+(random()-.5)*.4,(random()-.5)*.4,1+random()*.5,(random()-.5)*.4,1.8,.16,{c:cS,a:.4});if(!p.down&&p!==P&&!p.npc){p.rejoin=1;p.flee=9;p.hurtW=1}};
// Somebody who burns runs without knowing where to, slows down, sinks to the knees. True: this is all that happens to them
function burnRun(p,dt){const st=p.st;if(p.down)return false;p.fiH??=p.A||0;p.fiQ??=0;p.fiS??=0;p.fiT=(p.fiT||0)+dt;p.stun=0;p.flee=p.npc?0:1;let x=p.X,z=p.Z,a=p.A||0;const weak=p.hp<17;if((p.fiQ-=dt)<0){p.fiQ=.28+random()*.7;p.fiH+=(random()-.5)*2.7}
  const v=p.cv=p.pv=lerp(p.pv||0,weak?.75:p.fiT<.35?1:3.7+.5*sin(p.fiT*5),1-exp(-5*dt));a+=angd(a,p.fiH)*(1-exp(-6*dt));x+=sin(a)*v*dt;z+=cos(a)*v*dt;{const m=stumble(p,dt);if(m){x+=m[0];z+=m[1]}}
  const turn=(nx,nz)=>{p.fiH=atan2(nx,nz)+(random()-.5)*1.7;p.fiQ=.4+random()*.3},q=hit(x,z,.3);if(q){x+=q.nx*q.p;z+=q.nz*q.p;turn(q.nx,q.nz)}{const b=hypot(x-P.x,z-P.z)<60&&P.block2(x,z,.22);if(b){x+=b.nx*b.p;z+=b.nz*b.p;if(random()<.3)turn(b.nx,b.nz)}}
  for(const c of cars){const u=x-c.x,w=z-c.z,hl=(c.hl||2.2)-.6;if(abs(u)>hl+2.4||abs(w)>hl+2.4||c.y>1.4+(p.gy||0))continue;const S=sin(c.h),k=cos(c.h),f=clamp(u*S+w*k,-hl,hl),e=u-S*f,b=w-k*f,d=hypot(e,b)||.01,s=hypot(c.vx,c.vz);if(d<c.r+.22){if(s>4.5&&e*c.vx+b*c.vz>-1){p.X=x;p.Z=z;p.vx=p.vz=0;runOver(p,c,s);if(p.down)return true}else{x+=e/d*(c.r+.22-d);z+=b/d*(c.r+.22-d);if(random()<.2)turn(e,b);if(c.mode=='ai')c.panic=5}}}
  const m=max(abs(x),abs(z));if(x<SHORE-2&&m>SHORE-2){x*=(SHORE-2)/m;z*=(SHORE-2)/m;turn(-x,-z)}
  p.X=x;p.Z=z;p.A=a;p.vx=sin(a)*v;p.vz=cos(a)*v;p.ph+=v*dt/(v>2.4?3:1.62);if(p.npc){p.x=x;p.z=z;p.a=a}
  if((p.fiS-=dt)<0){p.fiS=.9+random()*1;cry(isF(st.i)?'scream':'yell',st,x,z,weak?.6:1)}if(!(p.fiK>tm)){p.fiK=tm+.7;scare(x,z,11)}
  // Whoever is touched catches fire too
  if(random()<dt*3)for(const o of peds)if(o!=p&&alive(o)&&!(o.fir>0)&&hypot(o.X-x,o.Z-z)<.75){setFire(o,7,p.fiM);break}
  p.hp-=dt*(weak?5.2:max(10.5,p.hp*.17));if(p.hp<=0){p.hp=0;const J=st.J;p.pv=.3;p.kx=p.kz=0;fell(p,{d:[sin(a),0,cos(a)],k:.45,p:[J[3],J[4],J[5]],type:'gun',part:'belly',b:1,slow:1},1);if(p.npc&&p.type=='gang')pay(40);if(p.fiM){crime(1.1,0,p);if(p.npc)onKill(p,{type:'fire'});else P.kills=(P.kills||0)+1}}return true}

// ----- The rocket -----
const finG=merge([0,1,2,3].map(k=>[new T.BoxGeometry(.0024,.072,.058).translate(0,.046,-.37).rotateZ(k*PI/2+PI/4),'#8b9196'])),finM=new T.MeshStandardMaterial({vertexColors:true,metalness:.8,roughness:.4});
function launch(o,d){const g=new T.Group,m=new T.Mesh(prG('rkt'),prM);m.castShadow=true;m.frustumCulled=false;const s=new T.Group,f=new T.Mesh(finG,finM);f.frustumCulled=false;s.add(m);s.add(f);g.add(s);g.sp=s;g.position.set(...o);g.lookAt(o[0]+d[0],o[1]+d[1],o[2]+d[2]);scene.add(g);
  // It follows a helicopter or a moving car that was close to the middle of the picture
  let tg=null,ba=.1;for(const c of cars){if(c==P.car||c.mode=='wreck'||c.mode=='parked'||!c.m.visible)continue;const u=[c.x-o[0],c.y+(c.heli?1.4:.7)-o[1],c.z-o[2]],l=hypot(...u);if(l<9||l>200)continue;const a=Math.acos(clamp((u[0]*d[0]+u[1]*d[1]+u[2]*d[2])/l,-1,1))*(c.heli?.5:1.5);if(a<ba){ba=a;tg=c}}
  BLZ.R.push({g,p:o.slice(),d:d.slice(),v:24,t:0,s:0,tg,id:'rk'+ ++BLZ.id});
  // Flame and dust out of the back: nobody should stand there
  const b=o.map((v,i)=>v-d[i]*1.15);for(let i=0;i<6;i++)fire.add(b[0]-d[0]*i*.2,b[1]-d[1]*i*.2,b[2]-d[2]*i*.2,-d[0]*(8+random()*6)+(random()-.5)*1.2,-d[1]*8+(random()-.5)*1.2,-d[2]*(8+random()*6)+(random()-.5)*1.2,.07+random()*.07,.1+i*.025,{c:cFl,grow:1.6,spin:6,a:.34});
  for(let i=0;i<(mob?7:15);i++){const v=5+random()*11;smoke(b[0]-d[0]*random()*1.5,b[1]-d[1]*random()*1.5,b[2]-d[2]*random()*1.5,-d[0]*v+(random()-.5)*3,-d[1]*v+random()*1.1,-d[2]*v+(random()-.5)*3,.9+random()*.9,.18+random()*.16,{c:cTr,a:.34,grow:5,dr:2.2})}for(let i=0;i<8;i++){const a=random()*6.3;smoke(o[0]+d[0]*.2,o[1],o[2]+d[2]*.2,cos(a)*1.4+d[0]*2,.5+random(),sin(a)*1.4+d[2]*2,1.5,.13,{c:cTr,a:.34,grow:5,dr:2.2})}
  if(AC){sfx('exn',{v:.62,r:1.55});sfx('g4',{v:.5,r:.6});sfx('swg',{v:.8,r:.45});thump(96,30,.7,.28)}flash.position.set(b[0],b[1]+.2,b[2]);flash.intensity=40*lerp(.3,1,min(1,night*1.4));
  for(const p of peds)if(alive(p)&&p.st.seen){const u=p.X-o[0],w=p.Z-o[2],f=-(u*d[0]+w*d[2]),l=abs(u*d[2]-w*d[0]);if(f>.8&&f<4.6&&l<.35+f*.22&&abs((p.gy||0)-P.y-P.gy)<1.5){strike(p,{dmg:30,d:[-d[0],.1,-d[2]],p:[p.X,1.1,p.Z],b:3,part:'chest',k:4,type:'boom',down:1,me:1});if(random()<.6)setFire(p,6)}}}
function rocketStep(r,dt){r.t+=dt;r.v=min(105,r.v+(r.t>.06?230:20)*dt);r.d[1]-=dt*.03;const T2=r.tg;if(T2&&T2.mode!='wreck'&&r.t>.08){const u=[T2.x-r.p[0],T2.y+(T2.heli?1.4:.7)-r.p[1],T2.z-r.p[2]],l0=hypot(...u)||1,tl=min(1.6,l0/r.v);u[0]+=(T2.vx||0)*tl;u[1]+=(T2.vy||0)*tl;u[2]+=(T2.vz||0)*tl;const l=hypot(...u)||1,c=(u[0]*r.d[0]+u[1]*r.d[1]+u[2]*r.d[2])/l;if(c<.2)r.tg=null;else{const a=Math.acos(min(1,c)),k=min(1,2.2*dt/max(a,.001));for(let i=0;i<3;i++)r.d[i]+=(u[i]/l-r.d[i])*k}}{const l=hypot(...r.d);for(let i=0;i<3;i++)r.d[i]/=l}const L=r.v*dt,h=ray(r.p,r.d,L+.2),q=h.what?max(0,h.t-.15):L;
  for(let s=0;s<q;s+=mob?2.4:.85){const a=r.p.map((v,i)=>v+r.d[i]*(s-.5));smoke(a[0],a[1],a[2],(random()-.5)*.7-r.d[0]*2,(random()-.3)*.6,(random()-.5)*.7-r.d[2]*2,1.5+random()*1.3,.11+random()*.05,{c:cTr,a:.5,grow:4.6,dr:1.6,fade:.03})}
  for(let i=0;i<2;i++)fire.add(r.p[0]-r.d[0]*(.5+i*.25),r.p[1]-r.d[1]*(.5+i*.25),r.p[2]-r.d[2]*(.5+i*.25),r.d[0]*r.v*.72,r.d[1]*r.v*.72,r.d[2]*r.v*.72,.05,.12-.04*i,{c:cY,spin:9,a:.6});
  for(let i=0;i<3;i++)r.p[i]+=r.d[i]*q;r.g.position.set(...r.p);r.g.lookAt(r.p[0]+r.d[0],r.p[1]+r.d[1],r.p[2]+r.d[2]);r.g.sp.rotation.z+=dt*14;
  if(!r.sc&&r.t>.05){r.sc=1;for(const p of peds)if(!p.npc&&alive(p)){const u=p.X-r.p[0],w=p.Z-r.p[2],f=u*r.d[0]+w*r.d[2];if(f>0&&f<60&&abs(u*r.d[2]-w*r.d[0])<5)p.flee=max(p.flee,7)}}
  if(h.what||r.t>3.2||r.p[1]<-8){const[x,y,z]=r.p;scene.remove(r.g);let c=(h.what=='car'||h.what=='driver')&&h.obj;if(c){const big2=c.big||c.cph;dent(c,big2?160:400);if(c.mode=='wreck')c=null;else if(c.gz?.p)dentMesh(c,x,y,z,r.d[0],r.d[2],30)}if(c!==null)blast(x,y+.1,z,{k:1.1,rk:1});return true}return false}

// ----- Once per step of the simulation -----
const BOT=BLZ.B;
function tossBottle(t){const g=new T.Group,m=new T.Mesh(prG('molo'),prM);m.castShadow=true;m.frustumCulled=false;g.add(m);g.position.set(...t.p);g.rotation.set(random(),yaw,0,'YXZ');scene.add(g);BOT.push({g,p:t.p.slice(),v:t.v.slice(),t:0,w:7+random()*4,s:random()})}
function blazeStep(dt){if(SHOP.on)return;FBL.step(dt);
  for(let i=BOT.length-1;i>=0;i--){const b=BOT[i];b.t+=dt;b.v[1]-=9.8*dt;const l=hypot(...b.v),d=b.v.map(v=>v/l),L=l*dt,h=ray(b.p,d,L+.06);if(h.what||b.t>6){const e=b.p.map((v,j)=>v+d[j]*max(0,(h.what?h.t:0)-.05));scene.remove(b.g);BOT.splice(i,1);h.d=d;smash(e[0],e[1],e[2],h.n,h);continue}for(let j=0;j<3;j++)b.p[j]+=b.v[j]*dt;b.g.position.set(...b.p);b.g.rotateX(-b.w*dt);if(random()<dt*30)smoke(b.p[0],b.p[1]+.1,b.p[2],0,.5,0,.7,.05,{c:cSmk,a:.35});if(random()<dt*40)hot.add(...b.p,(random()-.5),random(),(random()-.5),.35,.007,{c:cH,g:3})}
  for(let i=BLZ.R.length-1;i>=0;i--)if(rocketStep(BLZ.R[i],dt))BLZ.R.splice(i,1);
  for(let i=BLZ.P.length-1;i>=0;i--){const p=BLZ.P[i];p.t+=dt*(WX.rain>.3?1.5:1);const k=p.k=min(1,p.t/.4)*clamp((p.T-p.t)/(p.T*.3),0,1),R2=p.r*(.4+.6*min(1,p.t/.5))*(.55+.45*k);if(p.dc&&p.t>1){p.dc();p.dc=0}if(p.t>p.T){BLZ.P.splice(i,1);continue}
    if(random()<dt*(mob?4:11)*k){const a=random()*6.3,d=random()*p.r*.7;smoke(p.x+cos(a)*d,p.y+1.1+random()*.9,p.z+sin(a)*d,(random()-.5)*.5+.25,1.7+random()*1.1,(random()-.5)*.5,3.4+random(),.34,{c:cSmk,a:.3,grow:4.6})}
    if(!mob&&random()<dt*16*k){const a=random()*6.3,d=random()*p.r;hot.add(p.x+cos(a)*d,p.y+.4+random(),p.z+sin(a)*d,(random()-.5)*1.4,1.8+random()*2.4,(random()-.5)*1.4,.9+random()*.8,.0055+random()*.004,{c:cH,g:-.6,st:.03,dr:.6})}
    if((p.hq-=dt)<0&&k>.25){p.hq=.12;for(const q of peds)if(!q.shop&&(q.npc?q.on:q.X!==undefined)&&q.X<8e3&&abs((q.Y??1)-1-p.y)<1.3&&hypot(q.X-p.x,q.Z-p.z)<R2){if(q.down&&q.fir>0&&q.fir<3)q.fir=3;else if(!(q.fir>0))setFire(q,q.down?9:10)}if(!P.car&&!P.dead&&P.y<.7&&abs(P.gy-p.y)<1&&hypot(P.x-p.x,P.z-p.z)<R2*.92)setFire(P,2.6);
      for(const c of cars)if(c.mode!='wreck'&&abs(c.y-p.y)<1.5){const d=hypot(c.x-p.x,c.z-p.z);if(d<R2+.9){if(c.mode=='ai')c.panic=6;dent(c,c==P.car?1.3:2);if(!(c.blz?.t>0)&&d<R2+.3&&random()<.1)carFire(c,lerp(c.x,p.x,.5),c.y+.4,lerp(c.z,p.z,.5))}}}
    if((p.sc-=dt)<0&&p.t<7){p.sc=1.1;scare(p.x,p.z,p.r+6)}}
  for(const c of cars){const b=c.blz;if(!b||b.t<=0)continue;if(c.mode=='wreck'){b.t=0;continue}b.t-=dt*(WX.rain>.3?1.6:1);dent(c,(c==P.car?6:10.5)*dt);if(c.mode=='ai')c.panic=max(c.panic||0,3);if(random()<dt*7){const q=toW(c,...b.q[floor(random()*b.q.length)]);smoke(q[0],q[1]+.5,q[2],c.vx*.3,1.6,c.vz*.3,2.4,.26,{c:cSmk,a:.34,grow:4})}}
  // The bodies: fuel burns off, cloth turns black. Water and rain put it out
  for(const p of peds){if(!(p.fir>0))continue;const st=p.st;p.fir-=dt*(WX.rain>.3?2:1)*(p.down?1:0);st.ch=min(1,(st.ch||0)+dt*(p.down?.075:.062));st.gw=1;if(p.down)p.fiT+=dt;const J=st.J;if(J&&tm-(st.seen||-9)<.3&&random()<dt*6)smoke(J[9],J[10]+.5,J[11],(p.vx||0)*.15,1.5+random()*.6,(p.vz||0)*.15,2.4,.2,{c:cSmk,a:.3,grow:4.6});if(p.npc&&!p.on||p.X===undefined){p.fir=0;continue}if(wetAt(p.X,p.Z,(p.Y??1))>.45){fireOff(p);st.gw=0}else if(p.fir<=0){p.fir=.001;fireOff(p);st.gw=0;p.fiE=tm+14}}
  for(const p of peds)if(p.fiE>tm&&p.down&&p.st.J&&random()<dt*3)smoke(p.st.J[9]+(random()-.5)*.4,p.st.J[10]+.1,p.st.J[11]+(random()-.5)*.4,0,.9,0,2.4,.12,{c:cSmk,a:.24,grow:4});
  if(P.fir>0){P.fiT+=dt;P.fir-=dt*(P.rlT>0||P.dgT>0?6:1)*(WX.rain>.3?2:1);P.st.ch=min(.5,(P.st.ch||0)+dt*.06);P.st.gw=1;if((P.fiQ=(P.fiQ||0)-dt)<0){P.fiQ=.3;hurt(3,null,{burn:1})}if(P.dead||P.car||P.sw||wetAt(P.x,P.z,P.y+P.gy)>.35||P.fir<=0){P.fir=max(P.fir,.001);fireOff(P);P.st.gw=0}}else if(P.st.ch>0&&!P.dead&&P.hp>90){P.st.ch=max(0,P.st.ch-dt*.02);P.st.gw=0}}

// ----- Once per picture, after everybody has been posed -----
// bone, size, height above the floor at which the fire gets there later
const BFL=[[15,.22,.42],[19,.22,.42],[14,.27,.5],[18,.27,.5],[0,.34,.62],[1,.34,.66],[2,.38,.74],[3,.38,.8],[7,.2,.44],[11,.2,.44],[8,.19,.42],[12,.19,.42],[5,.26,.62],[2,.4,.9],[14,.24,.52],[18,.24,.52],[3,.34,.8],[9,.16,.36],[13,.16,.36]];
function bodyFire(st,T1,left,vx,vz,down,id,N1,cx,cz){const J=st.J,y0=min(J[46],J[58],J[1]-.2),k=min(1,left/3);for(let i=0;i<N1;i++){const[b,w,h]=BFL[i],x=J[b*3],y=J[b*3+1],z=J[b*3+2],a=clamp((T1-(down?0:max(0,y-y0)*.42))/.5,0,1)*(.35+.65*k);if(a<=0)continue;const s=(id*.137+i*.311)%1,q=.8+.35*sin(tm*(5+s*4)+i*2.1);FLM.add(x+(s-.5)*.1,y-(down?.1:.14),z+((s*7)%1-.5)*.1,w*(.9+.35*k),h*q*(.55+.45*k)*(down?.85:1),s,a*1.1,clamp(-vx*.13,-.75,.75),clamp(-vz*.13,-.75,.75),i%3==2?-.1:.17,1.45+s*.5)}}
const flG=new T.Vector3;
function blazeDraw(){const son=AC&&SND.ok&&AC.state=='running';FLM.begin();if(SHOP.on||RPL.on){FLM.end();return}const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z;let bI=0,bx=0,by=0,bz=0;const light=(x,y,z,I)=>{const v=I/(4+((x-P.x)**2+(z-P.z)**2)*.06);if(v>bI){bI=v;bx=x;by=y;bz=z;light.I=I}},wob=s=>.82+.12*sin(tm*17+s*9)+.1*sin(tm*29.3+s*5);light.I=0;
  for(const p of BLZ.P){const d=hypot(p.x-cx,p.z-cz);if(d>210)continue;const g=min(1,p.t/.4),st2=d>70?2:1,k=p.k||.01,boost=1+.7*exp(-p.t*3.2);for(let i=0;i<p.f.length;i+=st2){const f=p.f[i],e=clamp((p.T*(1-f.e)-p.t)/(p.T*.28),0,1),a=clamp((p.t-f.d*.38)/.22,0,1)*e;if(a<=0)continue;FLM.add(f.x,f.y,f.z,f.w*(.7+.3*e)*st2**.5,f.h*(.35+.65*e)*(.5+.5*a)*boost*(.9+.16*sin(tm*3.1+f.s*40)),f.s,a*1.05,.07+(f.nx||0),(f.nz||0),0,f.rt)}light(p.x,p.y+1.7,p.z,30*g*k*wob(p.r)*(p.r/2.2));if(son)hang(p.id,o=>loopSrc('L.fire',o),p.x,p.y+.5,p.z,1.15*k,48)}
  for(const q of FBL.L)if(q.g>.02)light(q.x,q.y+q.s*.35,q.z,34*q.s*q.g*wob(q.f));
  let id=0;const one=(p,X,Z,down)=>{const st=p.st,d=hypot(X-cx,Z-cz);if(tm-(st.seen||-9)>.2||d>130||!st.J)return;bodyFire(st,p.fiT||0,p.fir,p.vx||0,p.vz||0,down,id,d>45?6:mob?7:d>22?12:BFL.length,cx,cz);const l=hypot(cx-X,cz-Z)||1;light(X+(cx-X)/l*.9,st.J[10]+.45,Z+(cz-Z)/l*.9,18*min(1,(p.fiT||0)/.5)*min(1,p.fir/3)*wob(id));if(son&&d<40)hang('pb'+id,o=>loopSrc('L.fire',o),X,1,Z,.6*min(1,p.fir/3),30)};
  for(const p of peds){id++;if(p.fir>0&&(!p.npc||p.on)&&p.X<8e3)one(p,p.X,p.Z,!!p.down)}if(P.fir>0&&!P.car){const s=P.sp,o=P.st;P.vx=sin(P.md)*s;P.vz=cos(P.md)*s;id=777;one(P,P.x,P.z,0)}
  // Wrecks, and engines that are about to go
  for(const c of cars){const d=hypot(c.x-cx,c.z-cz);if(d>190||!c.b)continue;if(c.mode=='wreck'&&c.ft<16){const k=min(1,c.ft/.3)*(1-c.ft/16)**.7,hl=(c.hl||2.2)-.6;c.fs??=random();c.b.updateWorldMatrix(true,false);const n=mob?4:c.big?12:8;for(let i=0;i<n;i++){const s=(c.fs+i*.381)%1,q=toW(c,(i%2?.45:-.45)*(.5+s)*c.r,(i%3?.55:.75),lerp(-hl,hl,(i+.5)/n));FLM.add(q[0],q[1]-.15,q[2],(.8+s*.5)*(.6+.4*k),(1.15+s*.95)*(.35+.65*k),s,k*1.1,.06,0,i%2?.35:0,.95)}light(c.x,c.y+2.3,c.z,36*k*wob(c.fs));if(son)hang('wk'+round(c.fs*1e6),o=>loopSrc('L.fire',o),c.x,c.y+.8,c.z,1.1*k,60)}
    else if(c.mode!='wreck'&&!c.heli&&(c.hp??100)<13&&d<90){c.fs??=random();const z=engZ(c);for(let i=0;i<4;i++){const s=(c.fs+i*.27)%1,q=toW(c,(s-.5)*.95,.74*(FIT[c.d.fit]?.[1]||1),z+((s*5)%1-.5)*.6);FLM.add(q[0],q[1],q[2],.5,.75+s*.5,s,1,clamp(-c.vx*.05,-.8,.8),clamp(-c.vz*.05,-.8,.8),.1,1.3)}light(c.x+sin(c.h)*z,c.y+1.5,c.z+cos(c.h)*z,30)}
    if(c.blz?.t>0&&c.mode!='wreck'&&d<120){const k=min(1,c.blz.t/3);for(const[a,b,e,s]of c.blz.q){const q=toW(c,a,b,e);FLM.add(q[0],q[1]-.08,q[2],.55+s*.3,(.75+s*.5)*(.5+.5*k),s,k,clamp(-c.vx*.05,-.8,.8),clamp(-c.vz*.05,-.8,.8),.12,1.2)}light(c.x,c.y+1.9,c.z,40*k);if(son){c.fs??=random();hang('wk'+round(c.fs*1e6),o=>loopSrc('L.fire',o),c.x,c.y+.8,c.z,.8*k,45)}}}
  {let i=0;for(const l of loose)if(l.burn>0&&i<14&&abs(l.p.x-cx)+abs(l.p.z-cz)<130){i++;const s=(i*.377)%1,k=min(1,l.burn/2);FLM.add(l.p.x,l.p.y-.08,l.p.z,.34+s*.2,(.5+s*.4)*(.4+.6*k),s,k,clamp(-(l.vx||0)*.06,-.8,.8),clamp(-(l.vz||0)*.06,-.8,.8),.08,1.5)}}
  // The rag: in your hand, and on the way
  const G8=P.gun[8];if(G8.visible&&!(P.sw||P.car)){flG.set(.031,.2,0).applyMatrix4(G8.matrix);FLM.add(flG.x,flG.y-.02,flG.z,.13,.27,.4,1,clamp(-sin(P.md)*P.sp*.07,-.5,.5),clamp(-cos(P.md)*P.sp*.07,-.5,.5),0,2);light(flG.x,flG.y+.25,flG.z,3.2)}
  for(const b of BOT){flG.set(0,.2,0).applyQuaternion(b.g.quaternion);FLM.add(b.p[0]+flG.x,b.p[1]+flG.y-.05,b.p[2]+flG.z,.26,.5,b.s,1,clamp(-b.v[0]*.05,-.9,.9),clamp(-b.v[2]*.05,-.9,.9),0,2);light(...b.p,10)}for(const r of BLZ.R){light(...r.p.map((v,i)=>v-r.d[i]*.8),60);if(son){const h=hang(r.id,o=>loopSrc('L.fire',o),r.p[0],r.p[1],r.p[2],1.6,190,r.d[0]*r.v,r.d[2]*r.v);if(h)h.r=2.1}}
  const nk=lerp(.2,1,min(1,night*1.4)),I=light.I*nk;if(bI>0&&flash.intensity<I){flash.position.set(bx,by,bz);flash.intensity=I}FLM.end()}
