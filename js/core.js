const T=THREE,$=i=>document.getElementById(i),{sin,cos,abs,min,max,hypot,PI,floor,round,random,atan2,sign,exp}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,angd=(a,b)=>atan2(sin(b-a),cos(b-a));
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[floor(rnd()*a.length)];

// ---------- World constants ----------
const CZ=-36;// line of the causeway to the cape
const N=9,C=72,R=18,H=N/2*C+R/2,SAND=48,rc=i=>(i-N/2)*C,SHORE=H+SAND;
const ren=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'});
let pr=min(devicePixelRatio,1.75);ren.setPixelRatio(pr);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.2,2600);
scene.fog=new T.Fog('#fff',140,1000);
let onSize=null;
const size=()=>{const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();onSize?.()};addEventListener('resize',size);size();

// ---------- Canvas textures ----------
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=1)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;return t};
let ZF=1; // below 1 when looking through a scope: far things then get the detail of near ones
const photo=(n,srgb=1)=>{const t=new T.Texture(AS.img[n]);t.flipY=false;if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=mob?4:16;t.needsUpdate=true;return t},PH={};for(const n of QT){PH[n]={value:photo(n+'_c.webp')};PH[n+'N']={value:photo(n+'_n.webp',0)}}
const glowT=tex(canv(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'#ffffff66');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}));
