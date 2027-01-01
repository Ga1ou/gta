// ---------- City buses and box trucks ----------
// Bodies and wheels are our own models (smooth panels with real gaps, shaded in Blender); seats, signs and lights inside come from code
KIND.bus={n:'港都公車',max:27,acc:5.4,mu:1.5,aero:0,fit:'van',cols:['#0e7c7b','#c0392b','#2f5d9b']};
KIND.truck={n:'廂型貨車',max:31,acc:6.6,mu:1.5,aero:0,fit:'van',cols:['#e6e3da','#2f5d9b','#d8a62c']};
const busL=new T.MeshBasicMaterial({color:'#3a3a36'}),ledM=new T.MeshBasicMaterial({color:'#fff'});
// The inside of a bus glows with its own ceiling lights after dark
const busU={value:0},busN=innerM.clone();busN.onBeforeCompile=q=>{q.uniforms.bk=busU;q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nuniform float bk;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor*vec3(1.,.93,.8)*bk;')};busN.customProgramCacheKey=()=>'businside';
const hvC={},hvFine={on:0};
// A part of a model: p paint, x fittings, g glass, h lamps, t tail lamps. The paint takes the colour c where the model says so
const hvGeo=(lv,k,n,c)=>{const id=lv+k+n+(n=='p'?c:'');if(hvC[id]!==undefined)return hvC[id];const S=lv?'heavy_hi':'heavy',J=AS.img[S+'.json'][k],e=J[n];if(!e)return hvC[id]=null;const B=AS.img[S+'.bin'],N1=e.v,u=new Uint16Array(B,e.o,N1*8),b=new Uint8Array(B,e.o,N1*16),q=new Int8Array(B,e.o,N1*16),P1=new Float32Array(N1*3),No=new Float32Array(N1*3),Co=new Float32Array(N1*3),Ma=new Float32Array(N1*2),K1=c?new T.Color(c).toArray():null;
  for(let i=0;i<N1;i++){const a=n=='g'||n=='h'?1:.16+.84*(b[i*16+11]/255)**.8;for(let j=0;j<3;j++){P1[i*3+j]=J.at[j]+u[i*8+j]/65535*J.sz[j];No[i*3+j]=q[i*16+8+j]/127;Co[i*3+j]=(K1&&b[i*16+15]?K1[j]:(b[i*16+12+j]/255)**2)*a}Ma[i*2]=b[i*16+6]/255;Ma[i*2+1]=b[i*16+7]/255}return hvC[id]=scGeo(P1,No,Co,Ma,new Uint16Array(B,e.i,e.t*3).slice())};
const hvLevel=(c,near1)=>{const lv=hvFine.on&&near1?1:0;if(lv!=c.hvl){c.hvl=lv;for(const[o,k,n]of c.hvp)o.geometry=hvGeo(lv,k,n,c.hvc)}};
async function fineHeavy(){if(mob||hvFine.on||hvFine.w)return;hvFine.w=1;try{const get=async(n,bin)=>{const q=await fetch(`assets/${n}?v=${VER}`);if(!q.ok)throw 0;return bin?q.arrayBuffer():q.json()},[J,D]=await Promise.all([get('heavy_hi.json'),get('heavy_hi.bin',1)]);AS.img['heavy_hi.json']=J;AS.img['heavy_hi.bin']=D;
  for(const c of cars)if(c.hvk)for(const n of'pxght'){hvGeo(1,c.hvk,n,c.hvc);await new Promise(r=>setTimeout(r,6))}hvGeo(1,'wf','x');hvGeo(1,'wr','x');hvFine.on=1}catch{hvFine.w=0}}
const heavyGeo=(()=>{
  const rb=(w,h,d,r,x,y,z,seg=2)=>{const s=new T.Shape,a=w/2-r,b=h/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.lineTo(-a,-b);return new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:seg}).translate(x,y,z-(d/2-r))},
   txt=(w,h,bg,f)=>new T.MeshStandardMaterial({map:tex(canv(w,h,g=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.textAlign='center';g.textBaseline='middle';f(g)})),transparent:!bg,roughness:.45,metalness:.1,polygonOffset:true,polygonOffsetFactor:-1}),F0='"Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif',C2={};
  return(k,c)=>{const id=k+c;if(C2[id])return C2[id];const I=[],N1=[],X=[],E1=[],ws=[],both=f=>{for(const s of[1,-1])f(s)},dk='#15181a';let o;
    if(k=='bus'){const L=11.2,W=2.5,w=W/2,z1=L/2;
      both(s=>E1.push([bx(.16,.03,L-1.4,s*.7,2.82,0),'#fff']));
      // Inside: floor, seats, poles
      N1.push([bx(W-.18,.06,L-.95,0,.45,-.1),'#4a4d50'],[bx(1.1,.9,.3,0,.98,z1-.42),'#24282b'],[bx(W-.24,.03,L-1.05,0,2.80,-.1),'#cfccc2'],[bx(.04,1.2,.9,.12,1.2,3.95),'#8d9498']);for(const[s,a,b]of[[1,-5.3,4.95],[-1,-5.3,-1.06],[-1,.36,4.04]])N1.push([bx(.02,.8,b-a,s*(w-.085),.88,(a+b)/2),'#b9b6ac']);const sc='#2b6f8f';const ST=[];for(let z=-4.6;z<3.1;z+=.86)both(s=>{if(s<0&&abs(z+.35)<1.05)return;N1.push([rb(.86,.11,.42,.04,s*.76,.9,z),sc],[rb(.86,.66,.09,.04,s*.76,1.26,z-.24),sc],[bx(.06,.4,.3,s*.76,.66,z),'#3c4245']);for(const e of[-.21,.21])ST.push([s*.76+e,.48,z+.02])});for(const z of[-4,-1.6,.9,2.8])both(s=>N1.push([new T.CylinderGeometry(.018,.018,2.3,6).translate(s*.3,1.65,z),'#d8b02a']));I.push([new T.TorusGeometry(.25,.018,8,22).rotateX(-1.05).translate(.72,1.28,z1-.62),dk],[rb(.5,.6,.1,.04,.72,1.22,z1-1.42),'#1f2326'],[rb(.5,.12,.46,.04,.72,.92,z1-1.18),'#1f2326']);
      const sg=ledM.clone();sg.map=tex(canv(512,80,g=>{g.fillStyle='#070706';g.fillRect(0,0,512,80);g.fillStyle='#ffb02e';g.font=`900 54px ${F0}`;g.textAlign='center';g.textBaseline='middle';g.fillText('12　觀景塔',256,43);g.fillStyle='#070706';for(let i=0;i<512;i+=4)g.fillRect(i,0,1.2,80);for(let i=0;i<80;i+=4)g.fillRect(0,i,512,1.2)}));X.push([new T.PlaneGeometry(1.6,.25).rotateX(-.31).translate(0,2.655,5.404),sg],[new T.PlaneGeometry(.8,.24).rotateY(PI).rotateX(.08).translate(0,2.58,-5.54),sg]);
      const nm=txt(1024,128,0,g=>{g.fillStyle='#fff7ea';g.font=`900 68px ${F0}`;g.fillText('港都客運　SALT BAY TRANSIT',512,68,1000)});X.push([new T.PlaneGeometry(4.1,.515).rotateY(PI/2).translate(w+.008,.98,.38),nm],[new T.PlaneGeometry(2.4,.3).rotateY(-PI/2).translate(-w-.008,.98,1.6),nm]);
      ws.push([3.45,1.07],[-2.75,1.07]);o={hl:5.6,hw:1.25,top:3.1,r:1.24,os:[4.3,2.15,0,-2.15,-4.3],wr:.48,ww:.3,seat:[.72,.98,z1-1.2,1],pose:'drive',seats:ST,cam:[5.6,1.35],turn:.62}}
    else{
      const bn=[['海風麵店','#c0392b','中央廚房'],['鹽灣茶室','#1f6b52','冷藏配送'],['月亮冰店','#1f5f9b','冰品專送']][KIND.truck.cols.indexOf(c)]||['老柯車行','#333','零件'],lg=txt(1024,440,0,g=>{g.fillStyle=bn[1];g.beginPath();g.arc(180,220,130,0,7);g.fill();g.fillStyle='#fff7ea';g.font=`900 150px ${F0}`;g.fillText(bn[0][0],180,228);g.fillStyle=bn[1];g.font=`900 142px ${F0}`;g.fillText(bn[0],660,170);g.font=`700 52px ${F0}`;g.fillText(bn[2]+'　0912-345-678',660,320,680)});both(s=>X.push([new T.PlaneGeometry(4.4,1.89).rotateY(s*PI/2).translate(s*1.169,2.25,-.98),lg]));
      ws.push([2.62,.90],[-2.2,.99]);o={hl:3.75,hw:1.17,top:3.4,r:1.14,os:[2.6,.9,-.8,-2.5],wr:.42,ww:.3,dual:1,seat:[.5,1.12,2.55,.98],pose:'drive',cam:[2.7,1.15],turn:.8}}
    Object.assign(o,{x:I.length?merge(I):null,X,e:E1.length?merge(E1):null,n:N1.length?merge(N1):null,ws});return C2[id]=o}})();
const glassV=glassM.clone();glassV.onBeforeCompile=glassM.onBeforeCompile;glassV.opacity=.34;glassV.customProgramCacheKey=()=>'shinyheavy';
class Heavy extends Car{
  build(k,c){this.kc=new T.Color(c).toArray();const q=heavyGeo(k,c),b=this.b;this.big=1;this.hg=q;this.gz=null;this.seat=q.seat;this.r=q.r;this.o=q.os[0];this.os=q.os;this.hl=q.hl;this.hw=q.hw;this.topY=q.top;this.ps=null;this.hvk=k;this.hvc=c;this.hvp=[];this.hvl=0;const G0=k=='bus'?glassV:glassM;
    for(const[n,m]of[['p',carM],['x',scM],['g',G0],['h',headM],['t',tailM]]){const o=new T.Mesh(hvGeo(0,k,n,c),m);o.castShadow=n=='p'||n=='x';o.receiveShadow=true;b.add(o);this.hvp.push([o,k,n]);if(n=='t')this.tail=o}
    for(const[a,m]of[[q.x,innerM],[q.e,busL],[q.n,busN],...q.X]){if(!a)continue;const o=new T.Mesh(a,m);o.castShadow=m==innerM;o.receiveShadow=true;b.add(o)}
    this.wh=[];const z9=q.wr/.45;for(const[z,x]of q.ws)for(const s of[1,-1]){const kw=z>0?'wf':'wr',h=new T.Group,o=new T.Mesh(hvGeo(0,kw,'x'),scM);o.castShadow=true;o.scale.set(s*z9,z9,z9);h.position.set(s*x,q.wr,z);h.add(o);this.m.add(h);this.wh.push([h,o]);this.hvp.push([o,kw,'x'])}this.wr=q.wr;this.wg=null}
  // Every screw nearby, the simple model further away
  draw(dt,px,pz){super.draw(dt,px,pz);if(!this.m.visible)return;hvLevel(this,hypot(this.x-px,this.z-pz)*ZF<36)}
  // The longer the slower they turn in
  drive(th,st,hb,nos,dt){super.drive(th,st*this.hg.turn,hb,0,dt)}}
for(let i=0;i<(mob?3:7);i++){const k=['bus','truck','truck','bus','truck','bus','truck'][i],c=new Heavy(k,KIND[k].cols[i%KIND[k].cols.length]);if(!place(c,0,0,0,400))c.x=9e3}
// People on the bus
const busStep=()=>{busU.value=smooth01((night-.2)/.4)*.62;busL.color.setScalar(.22+smooth01((night-.2)/.4)*1.5);ledM.color.setScalar(1)};
