// ---------- Film camera and photo mode ----------
// V while driving hands the picture to a camera crew: long lenses at the roadside, a camera at the wheel, one beside the car, one in the air.
// A new shot begins when the car is past or something stands in the way
const FILM=(()=>{const Q={on:false,shot:''};let s=null,t=0,bad=0,fv=40,m0=0,last='',n=0,hs=0,cut=false;const A=new T.Vector3,B=new T.Vector3,rnd=(a,b)=>a+random()*(b-a),pick=L=>L[floor(random()*L.length)];
 // Is the line of sight free? The car itself and people do not count
 const los=(x,y,z,X,Y,Z)=>{const a=X-x,b=Y-y,c=Z-z,l=hypot(a,b,c);return l<2.6||ray([x,y,z],[a/l,b/l,c/l],l-2.2,2).t>=l-2.21};
 // Where the car will be after d metres: along the circuit, otherwise straight on
 const ahead=(c,d)=>{const v=hypot(c.vx,c.vz),a=v>3?atan2(c.vx,c.vz):c.h,q=c.x>SHORE&&trk(c.x,c.z);if(q){const k=c.vx*TK.tx[q.i]+c.vz*TK.tz[q.i]<0?-1:1,j=((q.i+k*round(d/TK.ds))%TN+TN)%TN;return[TK.x[j],TK.z[j],atan2(TK.tx[j]*k,TK.tz[j]*k)]}return[c.x+sin(a)*d,c.z+cos(a)*d,a]};
 // A tripod beside the road. w: metres of road the picture shows, f: shortest and longest angle of the lens
 const stand=(c,d0,d1,o0,o1,h0,h1,w,f0,f1)=>{const v=hypot(c.vx,c.vz),trackK=c.x>SHORE?2:1;for(let i=0;i<16;i++){const[x0,z0,a]=ahead(c,clamp(v*rnd(d0,d1),10,95)),sd=random()<.5?-1:1,o=rnd(o0,o1)*trackK,x=x0+cos(a)*sd*o,z=z0-sin(a)*sd*o,g=groundY(x,z,c.y+1.5);
   if(abs(g-c.y)>4||deep(x,z)>.2||hit(x,z,.45,g)||P.block2&&P.block2(x,z,.4))continue;const y=g+rnd(h0,h1),m=.5;
   if(los(x,y,z,x0,c.y+.7,z0)&&los(x,y,z,lerp(c.x,x0,m),c.y+.7,lerp(c.z,z0,m))&&los(x,y,z,c.x,c.y+.9,c.z))return{p:[x,y,z],w,f0,f1}}return null};
 const make=(k,c)=>{const sd=random()<.5?-1:1,X=c.boat?1.7:c.heli?2.5:c.r<.7?.8:(c.hw||.95)/.95,Z=c.boat?1.6:c.heli?2.5:c.r<.7?.72:(c.hl||2.2)/2.2,up=c.boat?.8:c.heli?1.3:0;
  if(k=='road')return stand(c,1.1,2,4.3,8.6,.35,2.1,5,13,56);if(k=='tele')return stand(c,2.6,3.9,2.6,5.4,.8,1.7,3.6,6,26);if(k=='high')return stand(c,1,1.7,5.5,8,4.5,7.5,8,20,58);
  if(k=='low')return{o:[sd*rnd(.5,1.3)*X,.42+up,rnd(4.4,5.3)*Z],a:[0,.52+up*.7,0],f:rnd(36,46),d:rnd(3.4,5)};
  if(k=='wheel')return{o:[sd*1.5*X,.5+up,-2.7*Z],a:[sd*1.02*X,.36+up*.6,1.9*Z],f:50,d:rnd(2.6,4)};
  if(k=='side')return{o:[sd*rnd(4.8,6)*X,rnd(.6,1.15)+up,rnd(-1,1.8)*Z],a:[0,.58+up*.6,.15],f:rnd(30,38),d:rnd(3.4,5.5)};
  if(k=='orbit')return{r:rnd(5,6.3)*X,h:rnd(.55,1.5)+up,b:random()*6.28,v:sd*.17,f:rnd(34,42),d:rnd(6,9)};
  return{air:1,r:rnd(13,19),h:rnd(8,17)+(c.heli&&!c.boat?-5:0),b:atan2(-c.vx,-c.vz)+sd*rnd(.1,.8),v:sd*.1,f:rnd(34,42),d:rnd(5,7.5)}};
 const next=c=>{const v=hypot(c.vx,c.vz),L=c.heli?['air','side','orbit','air']:v<5?['orbit','orbit','side','air']:v<13?['road','road','high','side','low','air','wheel']:['road','road','road','tele','high','low','wheel','side','air'];for(let i=0;i<9;i++){const k=pick(L);if(k==last&&i<7)continue;const q=make(k,c);if(q){Q.shot=last=q.k=k;return q}}Q.shot=last='air';return make('air',c)};
 Q.set=v=>{if(v==Q.on)return;const c=P.car;if(v&&(!c||RACE.on&&RACE.st=='grid'))return;Q.on=v;s=null;if(v){m0=camMode;camMode=0}else camMode=m0;first=true;pvOK=0;document.body.classList.toggle('film',v);if(v)tipS(touch?'電影鏡頭：再按「鏡頭」關掉':'電影鏡頭：再按 V 關掉')};
 // Runs after the ordinary camera, which goes on working unseen
 Q.cam=rt=>{const c=P.car;if(!Q.on)return;if(!c||P.dead||P.dn||c.mode=='wreck'){Q.set(false);return}if(RACE.on&&RACE.st!='go'||CUT.on){s=null;return}
  const v=hypot(c.vx,c.vz),cy=c.y+(c.cy||0)+(c.boat?.5:0);hs+=angd(hs,c.h)*(1-exp(-(s?.k=='low'?7:12)*rt));t+=rt;n++;
  if(s){let end=false;const q=cam.position;if(s.p){const dx=c.x-s.p[0],dz=c.z-s.p[2],d=hypot(dx,dz,cy-s.p[1]);end=dx*c.vx+dz*c.vz>0&&d>max(13,v*.72)||t>11||d<1.9||v<2.5&&t>3.5||d>130}else end=t>s.d||!s.air&&!s.r&&v<2&&t>2.5;
   if(n%5==0&&t>.3){const o=s.air?cy+2:cy+.9;bad=los(q.x,q.y,q.z,c.x,o,c.z)&&(s.p||!hit(q.x,q.z,.2,q.y-.2))?0:bad+rt*5}if(s.air&&bad>.05)s.h+=rt*9;else if(bad>(s.p?.45:.16))end=true;if(end&&t>.25)s=null}
  if(!s){s=next(c);t=bad=0;cut=true;hs=c.h}
  const S1=sin(hs),K1=cos(hs),sh=.003+min(.02,v*.00035);let f,x,y,z;B.set(c.x+c.vx*.09,cy+.62,c.z+c.vz*.09);
  if(s.p){[x,y,z]=s.p;const d=hypot(c.x-x,cy-y,c.z-z),k=v>2?min(1.4,d*.035)/v:0;B.x+=c.vx*k;B.z+=c.vz*k;f=clamp(2*Math.atan(s.w/2/max(d,1))*180/PI,s.f0,s.f1)}
  else if(s.o){x=c.x+K1*s.o[0]+S1*s.o[2];z=c.z-S1*s.o[0]+K1*s.o[2];y=max(cy+s.o[1],groundY(x,z,cy+1.5)+.22);B.set(c.x+K1*s.a[0]+S1*s.a[2],cy+s.a[1],c.z-S1*s.a[0]+K1*s.a[2]);x+=sn(tm,1)*sh;y+=sn(tm,4)*sh;f=s.f}
  else{s.b+=s.v*rt;let r=s.r;if(s.air){x=c.x+sin(s.b)*r;z=c.z+cos(s.b)*r;y=max(cy+s.h,roofAt(x,z,900)+3.5);B.x+=c.vx*.12;B.z+=c.vz*.12}else{for(let d=1.8;d<r;d+=.3)if(hit(c.x+sin(s.b)*d,c.z+cos(s.b)*d,.3,cy+.6)){r=max(3,d-.4);break}x=c.x+sin(s.b)*r;z=c.z+cos(s.b)*r;y=max(cy+s.h,groundY(x,z,cy+1.5)+.3)}f=s.f}
  if(cut){A.copy(B);fv=f}else{A.lerp(B,1-exp(-(s.o?30:11)*rt));fv=lerp(fv,f,1-exp(-5*rt))}
  // The hand of whoever holds the camera
  const d=hypot(A.x-x,A.y-y,A.z-z),w=s.o?0:d*(s.air?.0015:.0032)*min(1,30/fv);cam.near=.1;cam.position.set(x,y,z);cam.up.set(0,1,0);cam.lookAt(A.x+w*(sin(t*1.7)*.6+sin(t*2.9+1)*.4),A.y+w*(sin(t*1.3+2)*.6+sin(t*3.1)*.3),A.z+w*(sin(t*1.5+4)*.6+sin(t*2.3)*.4));
  if(shake>.02)cam.rotateZ(sn(tm,2)*shake*.03);cam.fov=fv*(cam.aspect<1?1.5:1);cam.updateProjectionMatrix();fovV=58;ZF=clamp(fv/56,.3,1);if(cut){pvOK=0;first=true;cut=false}};
 Q.key=k=>{if(k=='KeyV'){if(P.car)Q.set(!Q.on);else tipS('上車之後按 V，看電影鏡頭');return true}if(k=='KeyC'&&P.car&&!P.car.heli){if(Q.on){Q.set(false);camMode=0;return true}if(camMode==(P.car.au?3:2)){Q.set(true);m0=0;return true}}return false};
 return Q})();

// ----- Photo mode: the world stands still, the camera flies -----
const PHOTO=(()=>{const Q={on:false,pose:null,pt:0,blur:0,foc:6,rt:0,ui:true,sat:null};let x=0,y=0,z=0,a=0,e=0,f=50,ro=0,bl=0,h0=0,wx=null,m0=0,ip=0,il=0,vx=0,vy=0,vz=0,el=null,saved=0;const d3=new T.Vector3,F=new Map;
 // Name, motion, moment of the motion (seconds), mood
 const POSE=[['自然'],['抱胸','fold',1,0],['揮手','wave',.9,1],['歡呼','cheer',.8,1],['拿手機拍','film',.6,1],['講電話','phone',.6,0],['跳舞','dn1',1.1,1],['跳舞二','dn3',.9,1],['生氣','mad',.9,2],['坐下','sitg',1,0],['伏地挺身','push',.5,0]].filter(p=>!p[1]||CL[p[1]]);
 // Name, brightness, warmth, fade, colour
 const LOOK=[['原色',1,0,0,1],['暖色',1.02,.8,.1,1.05],['冷色',1,-.8,.1,.95],['黑白',1.05,0,.12,0],['底片',1.04,.4,.6,.8],['鮮豔',1.02,.1,0,1.4]];
 const css=document.createElement('style');css.textContent='body.film #stat,body.film #speed,body.film #cross{visibility:hidden}body.film::before,body.film::after{content:"";position:fixed;left:0;right:0;height:7.5vh;background:#000;z-index:1;pointer-events:none;top:0}body.film::after{top:auto;bottom:0}body.film #hud,body.film #touch{z-index:2}body.photo #hud,body.photo #touch{display:none}#photo{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:5;background:#0b0f11d9;border-radius:12px;padding:12px 16px;width:min(880px,calc(100vw - 24px));box-sizing:border-box;font-size:15px}#photo .r{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:center}#photo .r+.r{margin-top:10px}#photo label{display:flex;align-items:center;gap:8px;font-weight:700}#photo input{width:118px;accent-color:#f4c634;height:26px;margin:0}#photo button{background:#fff7ea22;border-radius:8px;padding:8px 14px;font-weight:900;min-height:42px}#photo button.pri{background:var(--coral);color:#2b0d06}#photo small{opacity:.75}#photoF{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:6}@media(max-height:460px){#photo{bottom:6px;padding:6px 10px;font-size:13px}#photo .r{gap:4px 12px}#photo .r+.r{margin-top:4px}#photo input{width:84px}#photo small{display:none}#photo button{min-height:38px;padding:4px 10px}}';document.head.append(css);
 const mk=(t,p,h='')=>{const q=document.createElement(t);q.innerHTML=h;p.append(q);return q},B={};
 const ui=()=>{el=mk('div',document.body);el.id='photo';const r1=mk('div',el),r2=mk('div',el),fl=mk('div',document.body);r1.className=r2.className='r';fl.id='photoF';B.fl=fl;
  const sl=(k,n,a0,a1,st,fn)=>{const l=mk('label',r1,n),i=mk('input',l);i.type='range';i.min=a0;i.max=a1;i.step=st;i.oninput=()=>fn(+i.value);i.onpointerup=()=>i.blur();B[k]=i},bt=(k,n,fn,c)=>{const b=mk('button',r2,n);if(c)b.className=c;b.onclick=()=>{b.blur();fn()};B[k]=b};
  sl('h','時間',0,23.9,.1,v=>{hour=v;envH=-9});sl('f','鏡頭',12,85,1,v=>f=v);sl('bl','景深',0,1,.05,v=>bl=v);sl('ro','傾斜',-25,25,1,v=>ro=v);sl('ev','亮度',-1,1,.05,()=>tone());
  bt('po','',()=>{ip=(ip+1)%POSE.length;txt()});bt('lo','',()=>{il=(il+1)%LOOK.length;txt()});bt('wx','',()=>{const r=WX.rain>.5?0:1;Object.assign(WX,{rain:r,want:r,wet:r});envH=-9;txt()});bt('sv','存檔',snap,'pri');bt('qt','離開',()=>Q.set(false));if(!touch)mk('small',r2,'W A S D 移動，Q E 升降，拖曳轉鏡頭，滾輪縮放，Enter 存檔，H 藏面板，L 離開');else mk('small',r2,'一指轉鏡頭，兩指移動和前進')};
 const tone=()=>{const l=LOOK[il];coM.uniforms.flt.value.set(Q.on?l[1]*2**(+B.ev.value):1,Q.on?l[2]:0,Q.on?l[3]:0);Q.sat=Q.on?l[4]:null};
 const txt=()=>{const p=POSE[ip],own1=!P.car&&!P.sw&&!P.dead&&!P.st.rag&&!P.y;B.po.hidden=!own1;B.po.textContent='姿勢：'+p[0];{const w=Q.pose;Q.pose=own1&&p[1]?p:null;if(w!=Q.pose)Q.pt=.8}B.lo.textContent='濾鏡：'+LOOK[il][0];B.wx.textContent='天氣：'+(WX.rain>.5?'雨':'晴');B.wx.hidden=!!SHOP.on;B.h.parentNode.hidden=!!SHOP.on;tone()};
 Q.set=v=>{if(v==Q.on)return;if(v){if(!started||CUT.on||P.dead||paused||P.ent||P.dn||RACE.on&&RACE.st!='go')return;if(!el)ui();if(FILM.on)FILM.set(false);cam.getWorldDirection(d3);a=atan2(d3.x,d3.z);e=Math.asin(clamp(d3.y,-1,1));x=cam.position.x;y=cam.position.y;z=cam.position.z;if(P.fpv||CAB.on||camMode>1&&P.car){x-=d3.x*4;z-=d3.z*4;y+=.5}f=clamp(cam.fov,20,70);h0=hour;wx={rain:WX.rain,want:WX.want,wet:WX.wet,t:WX.t};m0=camMode;camMode=0;ro=0;vx=vy=vz=0;B.h.value=hour;B.f.value=f;B.ro.value=0;B.ev.value=0;B.bl.value=bl;document.exitPointerLock?.();Q.ui=true;for(const q in K)K[q]=0}
  else{hour=h0;Object.assign(WX,wx);envH=-9;camMode=m0;Q.pose=null;first=true;for(const q in K)K[q]=0;P.clear?.()}
  Q.on=v;el.hidden=!v;document.body.classList.toggle('photo',v);sndPause(v);VOICE.pause(v);pvOK=0;if(v)txt();else tone();last=performance.now()};
 Q.look=(dx,dy,s)=>{if(F.size>1)return;const k=s*f/55;a-=dx*k;e=clamp(e-dy*k,-1.5,1.5)};Q.zoom=d=>{f=clamp(f*(d>0?1.07:.935),12,85);B.f.value=f};
 // Two fingers: apart is forwards, together is back, side by side moves the camera
 vw.addEventListener('pointerdown',ev=>{if(Q.on&&ev.pointerType!='mouse')F.set(ev.pointerId,[ev.clientX,ev.clientY])});addEventListener('pointerup',ev=>F.delete(ev.pointerId));addEventListener('pointercancel',ev=>F.delete(ev.pointerId));
 addEventListener('pointermove',ev=>{const q=F.get(ev.pointerId);if(!Q.on||!q)return;if(F.size>1){const o=[...F.entries()].find(([i])=>i!=ev.pointerId)[1],d0=hypot(q[0]-o[0],q[1]-o[1]),d1=hypot(ev.clientX-o[0],ev.clientY-o[1]);go((ev.clientX-q[0])*-.006,(ev.clientY-q[1])*.006,(d1-d0)*.014)}q[0]=ev.clientX;q[1]=ev.clientY});
 const go=(r,u,w)=>{const S=sin(a),K1=cos(a),c=cos(e);let X=x+S*c*w-K1*r,Y=y+sin(e)*w+u,Z=z+K1*c*w+S*r;const l=hypot(X-P.x,Z-P.z),L=SHOP.on?12:55;if(l>L){X=P.x+(X-P.x)/l*L;Z=P.z+(Z-P.z)/l*L}Y=clamp(Y,groundY(X,Z,Y+1)+.12,SHOP.on?3:(P.car?P.car.y:P.gy)+70);if(!hit(X,Z,.18,Y-.1)||hit(x,z,.18,y-.1)){x=X;z=Z}y=Y};
 Q.cam=rt=>{Q.rt=rt;QL.wait(700);P.fpv=P.scp=false;const s=(K.ShiftLeft?9:3)*rt,g=(A1,B1)=>(K[A1]?1:0)-(K[B1]?1:0),k=1-exp(-9*rt);vx=lerp(vx,g('KeyD','KeyA')+g('ArrowRight','ArrowLeft'),k);vy=lerp(vy,g('KeyE','KeyQ'),k);vz=lerp(vz,g('KeyW','KeyS')+g('ArrowUp','ArrowDown'),k);if(abs(vx)+abs(vy)+abs(vz)>.002)go(vx*s,vy*s,vz*s);
  cam.near=.08;cam.position.set(x,y,z);cam.up.set(0,1,0);d3.set(x+sin(a)*cos(e),y+sin(e),z+cos(a)*cos(e));cam.lookAt(d3);cam.rotateZ(ro*PI/180);cam.fov=f;cam.updateProjectionMatrix();ZF=clamp(f/56,.3,1);Q.blur=bl;
  // Sharp is whatever stands in the middle of the picture
  if(bl>.03&&fr%4==0){const r=ray([x,y,z],[sin(a)*cos(e),sin(e),cos(a)*cos(e)],120),me=hypot(P.x-x,P.z-z);let t=r.t;const c=(P.x-x)*sin(a)+(P.z-z)*cos(a);if(!P.car&&c>0&&abs((P.x-x)*cos(a)-(P.z-z)*sin(a))<.45&&me<t)t=me;Q.foc=lerp(Q.foc,clamp(t,.4,120),.5)}
  if(saved>0){saved-=rt;B.fl.style.opacity=clamp(saved*2.4,0,.9)}if(Q.pt>0)Q.pt-=rt};
 // The picture is drawn once more, as large as the card can take, and goes to the downloads or to the share sheet of the phone
 const snap=async()=>{const p0=pr,hi=!mob&&QL.lv<=2?clamp(3840/innerWidth,pr,2.5):pr;if(hi>p0+.05)setPr(hi);pvOK=0;for(let i=0;i<2;i++)present(.016);const got=new Promise(r=>ren.domElement.toBlob(r,'image/jpeg',.94));if(hi>p0+.05)setPr(p0);saved=.5;const b=await got;if(!b)return;const D=new Date,two=v=>String(v).padStart(2,'0'),n=`SaltBay-${D.getFullYear()}${two(D.getMonth()+1)}${two(D.getDate())}-${two(D.getHours())}${two(D.getMinutes())}${two(D.getSeconds())}.jpg`,file=new File([b],n,{type:'image/jpeg'});Q.last=[n,b.size];
  if(touch&&navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]});return}catch{}const u=document.createElement('a');u.href=URL.createObjectURL(b);u.download=n;document.body.append(u);u.click();u.remove();setTimeout(()=>URL.revokeObjectURL(u.href),2e4);B.sv.textContent='已存檔';setTimeout(()=>{B.sv.textContent='存檔'},1600)};Q.snap=snap;
 Q.key=k=>{if(k=='KeyL'){Q.set(!Q.on);return true}if(!Q.on)return false;if(k=='Escape')Q.set(false);if(k=='Enter')snap();if(k=='KeyH'){Q.ui=!Q.ui;el.hidden=!Q.ui}return true};
 return Q})();
