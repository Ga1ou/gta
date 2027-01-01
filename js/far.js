// ---------- Mountains on the other side of the bay ----------
// Ridges with slopes that take the light, scrub and bare rock, and houses whose windows light up at night
{for(const h of hills)scene.remove(h);hills.length=0;
 const A=mob?260:520,R9=mob?12:30,r0=1180,r1=2050,hs9=(x,y)=>{const q=sin(x*127.1+y*311.7)*43758.5453;return q-floor(q)},n9=(x,y)=>{const i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(hs9(i,j),hs9(i+1,j),a),lerp(hs9(i,j+1),hs9(i+1,j+1),a),b)},
  ridge=(x,y)=>{let s=0,a=.5,f=1,w=1;for(let i=0;i<5;i++){let n=1-abs(n9(x*f,y*f)*2-1);n*=n*w;w=clamp(n*1.9,0,1);s+=n*a;a*=.5;f*=2.07}return s},
  env=a=>max(0,(sin(a*3)*.5+sin(a*7)*.3+sin(a*17)*.1+.16)),hgt=(a,r)=>{const t=(r-r0)/(r1-r0),x=cos(a)*r,z=sin(a)*r,e=env(a);if(e<=0)return-12;return-9+e*(t<.62?smooth0(t/.62):1-.55*smooth0((t-.62)/.38))*(95+330*ridge(x*.0026+7,z*.0026+3))+e*14*n9(x*.03,z*.03)};
 const P1=[],N1=[],C1=[],X=[],c=new T.Color;for(let i=0;i<=A;i++)for(let j=0;j<=R9;j++){const a=i/A*2*PI,r=lerp(r0,r1,j/R9),y=hgt(a,r),e=12/r,dx=(hgt(a+e,r)-hgt(a-e,r))/24,dr=(hgt(a,r+12)-hgt(a,r-12))/24,l=hypot(dx,dr,1),S=sin(a),K0=cos(a),x=K0*r,z=S*r,q=n9(x*.011,z*.011),st=hypot(dx,dr);P1.push(x,y,z);N1.push((-dr*K0+dx*S)/l,1/l,(-dr*S-dx*K0)/l);
   c.setRGB(.085,.115,.045).lerp(col('#8d7d55'),clamp(q*1.5-.55+y*.0016,0,.75)).lerp(col('#8f8474'),clamp(st*1.5-.75,0,.8)).lerp(col('#c9b489'),clamp(1-(y+1)/5,0,1)*.8);C1.push(c.r,c.g,c.b)}
 for(let i=0;i<A;i++)for(let j=0;j<R9;j++){const a=i*(R9+1)+j,b=a+R9+1;if(max(P1[a*3+1],P1[b*3+1],P1[a*3+4],P1[b*3+4])<-3)continue;X.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setAttribute('normal',new T.Float32BufferAttribute(N1,3));g.setAttribute('color',new T.Float32BufferAttribute(C1,3));g.setIndex(X);
 const m=new T.MeshLambertMaterial({vertexColors:true,side:2,fog:false});m.onBeforeCompile=q=>{q.uniforms.hzC=skyU.hor;q.uniforms.tpC=skyU.top;q.uniforms.svK={value:0};q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP;').replace('#include <project_vertex>','#include <project_vertex>\nfP=position;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>\nuniform vec3 hzC,tpC;varying vec3 fP;float f1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float f2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(f1(i),f1(i+vec2(1,0)),f.x),mix(f1(i+vec2(0,1)),f1(i+vec2(1,1)),f.x),f.y);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
vec2 fq=fP.xz*.02;float fw1=f2(fP.xz*.05)*.5+f2(fP.xz*.16+fP.y*.1)*.3+f2(fP.xz*.45)*.2,wd=smoothstep(.45,.6,f2(fP.xz*.0075+4.)*.55+f2(fP.xz*.03)*.45);diffuseColor.rgb=mix(diffuseColor.rgb*1.25,vec3(.035,.06,.022),wd*.85*smoothstep(170.,90.,fP.y))*(.45+fw1*1.1);`)
   .replace('#include <normal_fragment_maps>',`{vec2 e=vec2(.35,0.);float h0=f2(fq)+.45*f2(fq*2.7+3.)+.22*f2(fq*6.1),hx=f2(fq+e)+.45*f2(fq*2.7+3.+e*2.7)+.22*f2(fq*6.1+e*6.1),hz=f2(fq+e.yx)+.45*f2(fq*2.7+3.+e.yx*2.7)+.22*f2(fq*6.1+e.yx*6.1);normal=normalize(normal-mat3(viewMatrix)*vec3(hx-h0,0.,hz-h0)*1.5);}`)
   .replace('#include <opaque_fragment>','{float d=length(fP.xz-cameraPosition.xz),k=1.-exp(-d*mix(.00052,.0003,smoothstep(0.,160.,fP.y)));outgoingLight=mix(outgoingLight,mix(hzC,tpC,.22+.1*smoothstep(0.,200.,fP.y))*.96,clamp(k,0.,.92));}\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'far';
 const M=new T.Mesh(g,m);M.frustumCulled=false;scene.add(M);
 // Lights on the slopes
 const L=[];let s=99;const rn=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<4000&&L.length<(mob?160:420);i++){const a=rn()*2*PI,r=lerp(r0+90,r0+430,rn()**1.4),y=hgt(a,r);if(y>6&&y<120&&n9(cos(a)*9+20,sin(a)*9+20)>.42)L.push([cos(a)*r,y+4,sin(a)*r])}
 const p=points(L,'#ffcf8a',13);p.material.sizeAttenuation=true;p.material.fog=false;const FAR9={m:M,p};window.FARL=p;M.onBeforeRender=()=>{p.material.opacity=night*.75}}
