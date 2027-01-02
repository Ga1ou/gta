// ---------- The sea and the far mountains ----------
// Waves that roll in at the city beach, break and run up the sand. The same lines run here and on the graphics card
const SEA={R:{value:0}},SWG=`float swash(vec2 p,float t){float al=abs(p.x)>abs(p.y)?p.y:p.x;return .105+.075*sin(t*.92+al*.043)+.035*sin(t*.57-al*.029+1.7)+.02*sin(al*.31+t*.45);}`,
 RLG=`float roll(vec2 p,float t,out float fm){float sh=max(abs(p.x),abs(p.y))-${(SHORE+5.7).toFixed(1)};fm=0.;if(sh>56.||sh<-4.)return 0.;float al=abs(p.x)>abs(p.y)?p.y:p.x,ph=(sh+t*2.1)/12.5+.34*sin(al*.019+1.)+.13*sin(al*.071+.6),id=floor(ph),f=ph-id;float n=f<.5?id:id+1.,am=(.5+.5*fract(sin(n*12.989)*437.58))*(.78+.22*sin(al*.05+n*2.));
float c=f<.5?exp(-f*f*24.):exp(-(1.-f)*(1.-f)*100.),en=smoothstep(52.,17.,sh)*smoothstep(-2.5,7.,sh);fm=smoothstep(16.5,9.,sh+am*3.)*smoothstep(-3.,1.5,sh)*(c*c+(f<.5?exp(-f*4.6)*.8:0.));return am*en*c*.66;}`;
// Waves come from one tiling slope map used at four sizes; colour follows the real depth, so bays turn turquoise and the sand shines through at the edge
{const S=mob?256:512,wv=[];let s0=90210;const rq=()=>(s0=s0*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const k=1+floor(rq()**1.7*(mob?16:26)),a=rq()*6.283;const kx=round(cos(a)*k),kz=round(sin(a)*k),l=hypot(kx,kz)||1;if(!kx&&!kz)continue;wv.push([kx*2*PI/S,kz*2*PI/S,rq()*6.283,1/l**1.15])}
 const hgt=new Float32Array(S*S);for(const[a,b,p,m]of wv){for(let y=0;y<S;y++){let ph=y*b+p;const c0=2*cos(a);let s1=sin(ph-a),s2=sin(ph-2*a);for(let x=0;x<S;x++){const s=c0*s1-s2;s2=s1;s1=s;const u=1-abs(s);hgt[y*S+x]+=m*(.55*s+.75*u*u)}}}
 const d=new Uint8Array(S*S*4);let mx=0,mn=9;for(const v of hgt){mx=max(mx,v);mn=min(mn,v)}for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=y*S+x,k=S/128*1.1,gx=(hgt[y*S+(x+1)%S]-hgt[y*S+(x+S-1)%S])*k,gz=(hgt[((y+1)%S)*S+x]-hgt[((y+S-1)%S)*S+x])*k;d[i*4]=clamp(127.5+gx*60,0,255);d[i*4+1]=clamp(127.5+gz*60,0,255);d[i*4+2]=(hgt[i]-mn)/(mx-mn)*255;d[i*4+3]=255}
 const wT=new T.DataTexture(d,S,S);wT.wrapS=wT.wrapT=T.RepeatWrapping;wT.magFilter=T.LinearFilter;wT.minFilter=T.LinearMipmapLinearFilter;wT.generateMipmaps=true;wT.anisotropy=mob?2:8;wT.needsUpdate=true;
 // Depth of the water, 0 to 12 metres, over the whole map
 const Q=mob?256:512,X0=-760,Z0=-900,W=2200,dd=new Uint8Array(Q*Q*4);for(let j=0;j<Q;j++)for(let i=0;i<Q;i++){const x=X0+(i+.5)/Q*W,z=Z0+(j+.5)/Q*W,sh=max(abs(x),abs(z))-SHORE;let q=sh<26.7?sh*.1124-.64:2.36+(sh-26.7)*.11;if(x>TX0+4&&x<TX0+(TNX-2)*TCELL&&z>TZ0+4&&z<TZ0+(TNZ-2)*TCELL)q=min(q,-.7-tH(x,z));const v=clamp(q/12,0,1);const o=(j*Q+i)*4;dd[o]=dd[o+1]=dd[o+2]=Math.sqrt(v)*255;dd[o+3]=255}
 const dT=new T.DataTexture(dd,Q,Q);dT.magFilter=dT.minFilter=T.LinearFilter;dT.wrapS=dT.wrapT=T.ClampToEdgeWrapping;dT.needsUpdate=true;
 water.material.dispose();water.material=new T.ShaderMaterial({transparent:true,uniforms:{...skyU,cp:{value:new T.Vector3},wT:{value:wT},dT:{value:dT},nR:SEA.R,kT:HILL.kT,kO:HILL.kO},vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:NO+SWG+RLG+`varying vec3 w;uniform vec3 top,hor,hw,sun,sc,cp;uniform float t,n,ov,nR,cK,cO;uniform vec4 cW;uniform sampler2D wT,dT,cA,cB,kT;uniform float kO;
vec2 skU(vec3 v,vec2 w){vec2 q=v.xz/max(v.y,.02)*1.7-w;v=normalize(vec3(q.x,1.7,q.y));return vec2(atan(v.x,v.z)/6.28318+.5,pow(asin(clamp(v.y,0.,1.))/1.5708,.6));}
vec3 horC(vec3 v){float q=dot(normalize(v.xz+1e-4),normalize(sun.xz+1e-4))*.5+.5;return mix(hw,hor,q*q*(3.-2.*q));}
vec3 skyC(vec3 v){vec3 H=horC(v);if(cO>.5){float y=max(v.y,.012),s=max(dot(v,sun),0.);vec3 c=mix(H,top,pow(smoothstep(0.,.62,y),.62))+(1.-ov)*sc*(pow(s,9.)*.2+pow(s,90.)*.35);v.y=y;vec4 k=mix(textureLod(cA,skU(v,cW.xy),0.),textureLod(cB,skU(v,cW.zw),0.),cK);return c*k.a+k.rgb;}
float y=max(v.y,0.);vec3 c=mix(H,top,pow(smoothstep(0.,.62,y),.62));vec2 p=v.xz/(y+.12)*1.5+t*.006;float f=fb(p),k=smoothstep(.5-ov*.45,.78-ov*.4,f)*smoothstep(.015,.2,y);c=mix(c,mix(H*1.08+sc*.22,top*.75,smoothstep(.55,.95,f)*.6),k*.7);float s=max(dot(v,sun),0.);return c+(1.-ov)*sc*(pow(s,9.)*.2+pow(s,90.)*.35);}
void main(){vec3 V=cp-w;float dist=length(V);V/=dist;vec2 p=w.xz;vec3 a=texture2D(wT,p/93.+t*vec2(.0052,.0031)).rgb,b=texture2D(wT,p.yx/31.+t*vec2(-.011,.0083)).rgb,c=texture2D(wT,p/11.3+t*vec2(.021,-.027)).rgb,e=texture2D(wT,p.yx/3.7+t*vec2(-.05,.043)).rgb;
float dv=texture2D(dT,(p-vec2(${X0}.,${Z0}.))/${W}.).r,sq=max(abs(p.x),abs(p.y))-${SHORE.toFixed(1)},qd=sq<26.7?sq*.1124-.64:2.36+(sq-26.7)*.11;dv=dv*dv*12.;dv=p.x<392.?min(qd,12.):min(dv,max(qd,0.));
float rh0=0.,fm=0.;vec2 rg=vec2(0.);
#ifdef NEAR
{float q1;rh0=roll(p,t,fm);rg=vec2(roll(p+vec2(.16,0.),t,q1),roll(p+vec2(0.,.16),t,q1));rg=(rg-rh0)/.16;dv+=rh0+swash(p,t)*smoothstep(9.,-1.,sq-5.7);if(dv<.004)discard;}
#else
if(distance(p,cp.xz)<nR)discard;dv=max(dv,0.);
#endif
float calm=.35+.65*smoothstep(.2,3.5,dv);vec2 sl=((a.rg-.5)*.38+(b.gr-.5)*.5+(c.rg-.5)*.62+(e.gr-.5)*.6*exp(-dist*.014))*calm*mix(1.,.62,smoothstep(20.,260.,dist));vec3 N=normalize(vec3(-sl.x-rg.x,1.,-sl.y-rg.y));
// Facets that would face away are hidden behind the wave in front of them
float nv=dot(N,V);nv=max(nv,V.y*.45+.02);float F=.02+.98*pow(1.-nv,5.);vec3 r=reflect(-V,N);r.y=abs(r.y)+.01;r=normalize(r);vec3 sk=skyC(r);
// The mountains stand in the water upside down
if(kO>.5){vec2 rd=normalize(r.xz+1e-5);float rb=dot(p,rd),rs=-rb+sqrt(max(rb*rb-dot(p,p)+2.25e6,1.));vec2 rq=p+rd*rs;float mh=texture2D(kT,vec2(atan(rq.y,rq.x)/6.28318,.5)).r*400./rs;if(mh>.004){vec3 mc=(hor*.3+top*.25)*vec3(.2,.215,.14)+sc*vec3(.2,.17,.1)*max(sun.y+.1,0.)*(.5-.42*dot(rd,normalize(sun.xz+1e-4)));sk=mix(sk,mix(mc,horC(r),.45),smoothstep(mh*1.15+.02,mh*.7,r.y/length(r.xz+1e-4))*.72);}}
float day=mix(1.,.05,smoothstep(.1,.9,n));vec3 li=(hor*.42+top*.35+sc*.5*max(sun.y,0.))*mix(1.,.55,ov);float hh=(a.b*.45+b.b*.35+c.b*.2);
vec3 ex=exp(-dv*vec3(.62,.115,.085));vec3 body=mix(vec3(.004,.042,.075),vec3(.05,.42,.40),ex.y*.72+ex.x*.28)*li*2.1;body+=vec3(.0,.10,.085)*li*smoothstep(.52,.86,hh)*(1.-ex.x);body*=mix(1.,.6,1.-day);
#ifdef NEAR
body*=clamp(.82+.55*dot(N,sun)*step(0.,sun.y)-.12,.5,1.35);body+=vec3(.012,.15,.12)*li*smoothstep(.1,.6,rh0)*(.45+.9*pow(max(dot(normalize(V.xz+1e-4),-normalize(sun.xz+1e-4)),0.),2.));
#endif

vec3 col=mix(body,sk,clamp(F,0.,1.));float sp=max(dot(r,sun),0.);col+=(1.-ov)*sc*(pow(sp,420.)*9.+pow(sp,60.)*.35)*step(-.02,sun.y);
// Foam: lines rolling in at the beach and a few white caps outside
float wv=sin(dv*7.5+t*.85+(b.b+a.b)*5.),ln=smoothstep(1.15,.0,dv)*smoothstep(.45,1.,wv),ed=smoothstep(.3,.02,dv),br=smoothstep(.36,.7,c.b*.55+e.b*.55);
#ifdef NEAR
vec2 fp=p+vec2(a.b,b.b)*1.5;float b1=texture2D(wT,fp/2.3+t*vec2(.01,.02)).b,b2=texture2D(wT,fp.yx/.9).b,lc=smoothstep(.62,.34,b1*.6+b2*.4);ln=0.;ed=smoothstep(.10,.012,dv);br=clamp(mix(lc,1.,smoothstep(.35,.95,fm+ed*.4)),0.,1.);ln=smoothstep(.02,.55,fm*(.55+.9*lc));br=max(br,.25);
#endif
float fo=clamp((ln*.9+ed)*mix(.55,1.25,br)*br,0.,1.)+smoothstep(.8,.97,hh)*smoothstep(.62,.86,c.b*.6+e.b*.4)*smoothstep(2.,7.,dv)*.55*smoothstep(420.,60.,dist);vec3 fc=min(li*1.55,vec3(.95));fc=mix(vec3(.062,.074,.1)*mix(1.,.6,ov),fc,day);col=mix(col,fc,clamp(fo,0.,1.)*.85);
col=mix(col,horC(-V),(1.-exp(-max(dist-90.,0.)*mix(.00095,.00022,smoothstep(20.,120.,cp.y))))*.94);float al=smoothstep(.0,.55,dv);gl_FragColor=vec4(col,clamp(max(al,fo),0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});water.renderOrder=-.5;
 // Close to the camera the sea is a fine net that follows the waves
 {const K1=mob?60:112,S1=mob?96:168,RN=mob?90:150,ak=(RN/(.36*K1)-1)/K1,P1=[],X1=[];for(let k=0;k<=K1;k++){const r=.36*k*(1+k*ak);for(let i=0;i<S1;i++){const a=i/S1*2*PI;P1.push(cos(a)*r,0,sin(a)*r);if(k<K1){const q=k*S1+i,w=k*S1+(i+1)%S1;X1.push(q,w,q+S1,w,w+S1,q+S1)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setIndex(X1);const m=water.material.clone();m.uniforms={...water.material.uniforms,rc:{value:new T.Vector2}};m.defines={NEAR:1};m.side=2;m.forceSinglePass=true;
  m.vertexShader=SWG+RLG+`varying vec3 w;uniform vec2 rc;uniform float t;void main(){vec3 p=vec3(position.x+rc.x,${WL.toFixed(2)},position.z+rc.y);float q,sh=max(abs(p.x),abs(p.z))-${(SHORE+5.7).toFixed(1)};p.y+=(roll(p.xz,t,q)+swash(p.xz,t)*smoothstep(9.,-1.,sh))*smoothstep(${RN}.,${RN*.8}.,length(position.xz));w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
  const q=new T.Mesh(g,m);q.frustumCulled=false;q.renderOrder=-.49;q.visible=false;q.layers.set(1);scene.add(q);SEA.near=q;SEA.step=()=>{const c=cam.position,e=max(abs(c.x),abs(c.z)),on=e>SHORE-RN*.8&&e<SHORE+220&&c.y<55&&!SHOP.on&&c.x>-1400;q.visible=on;SEA.R.value=on?RN*.985:0;if(on)m.uniforms.rc.value.set(round(c.x*2)/2,round(c.z*2)/2)}}

 // Mountains: ridges instead of smooth curves, darker valleys, haze at the foot
 hills.forEach((m,l)=>{const n=mob?240:520,r=1500-l*260,fbm=a=>{let v=0,k=1,f=5+l*2;for(let i=0;i<7;i++){v+=k*(1-abs(sin(a*f*.5+i*2.7+l*1.9)))*.62;k*=.52;f=f*2+1}return v},base=q=>max(0,sin(q*3+l*2)*.5+sin(q*7+l)*.3+sin(q*17)*.12+.1),P1=[],U1=[],X1=[];for(let i=0;i<=n;i++){const q=i/n*2*PI,b=base(q),h=b*(170-l*70)*(.55+.42*fbm(q)),R2=r+sin(q*23)*18;for(let j=0;j<5;j++){const f=j/4;P1.push(cos(q)*(R2-f*0),-10+(h+10)*f,sin(q)*R2);U1.push(q*24,f*(h+10)*.05)}}for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j;X1.push(a,a+5,a+6,a,a+6,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setAttribute('uv',new T.Float32BufferAttribute(U1,2));g.setIndex(X1);m.geometry.dispose();m.geometry=g;
   m.material.onBeforeCompile=q=>{q.uniforms.hzC=skyU.hor;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 mU;varying float mY;').replace('#include <begin_vertex>','#include <begin_vertex>\nmU=uv;mY=position.y;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 mU;varying float mY;uniform vec3 hzC;'+NO).replace('#include <color_fragment>','#include <color_fragment>\n{float r=abs(fb(mU*vec2(1.6,.55)+vec2(mU.y*.5,0.))-.5)*2.,s=fb(mU*vec2(5.,2.2));diffuseColor.rgb*=(.6+.3*smoothstep(.05,.6,r)+.26*(s-.5))*vec3(.8,.95,.8);diffuseColor.rgb=mix(diffuseColor.rgb,hzC,smoothstep(80.,0.,mY)*.42);}')};m.material.customProgramCacheKey=()=>'hill';m.material.needsUpdate=true})}
