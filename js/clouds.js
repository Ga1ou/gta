// ---------- Clouds ----------
// Real volumes: a ray runs through a layer of cloud between 1.1 and 2.6 km and collects light that the cloud itself has dimmed.
// That is far too much work for every picture, so the whole sky is painted into a panorama, one narrow strip per picture.
// Two panoramas are kept; the sky glides from the older to the newer one while the wind carries both. The same clouds throw shadows on the city.
const CLD=(()=>{const gpu=(()=>{const g=ren.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return e?String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)):''})(),soft=/swiftshader|llvmpipe|software|basic render/i.test(gpu),
  Q=soft?{n:32,w:768,h:256,st:14,it:44,ls:3,s:12}:mob?{n:48,w:1024,h:400,st:22,it:80,ls:4,s:32}:{n:112,w:2560,h:896,st:44,it:190,ls:5,s:40},B={on:0,Q,t:0},W0=[.034,.014],
  V0='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 // A block of noise that fits together at its borders: billows in red, finer and finer cells in green, blue and alpha
 const nM=new T.ShaderMaterial({uniforms:{z:{value:0}},depthTest:false,vertexShader:V0,fragmentShader:`varying vec2 u;uniform float z;
vec3 h3(vec3 p){uvec3 q=uvec3(ivec3(p))*uvec3(1597334673U,3812015801U,2798796415U);q=(q.x^q.y^q.z)*uvec3(1597334673U,3812015801U,2798796415U);return -1.+2.*vec3(q)*(1./4294967295.);}
float gn(vec3 x,float f){vec3 p=floor(x),w=fract(x),k=w*w*w*(w*(w*6.-15.)+10.);
#define G(o) dot(h3(mod(p+o,f)),w-o)
return mix(mix(mix(G(vec3(0,0,0)),G(vec3(1,0,0)),k.x),mix(G(vec3(0,1,0)),G(vec3(1,1,0)),k.x),k.y),mix(mix(G(vec3(0,0,1)),G(vec3(1,0,1)),k.x),mix(G(vec3(0,1,1)),G(vec3(1,1,1)),k.x),k.y),k.z);}
float wr(vec3 x,float f){vec3 i=floor(x),p=fract(x);float m=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 o=vec3(a,b,c),h=h3(mod(i+o,f))*.5+.5+o,d=p-h;m=min(m,dot(d,d));}return 1.-m;}
float wf(vec3 p,float f){return wr(p*f,f)*.625+wr(p*f*2.,f*2.)*.25+wr(p*f*4.,f*4.)*.125;}
void main(){vec3 p=vec3(u,z);float a=1.,f=4.,s=0.;for(int i=0;i<6;i++){s+=a*gn(p*f,f);f*=2.;a*=.54;}s=abs(mix(1.,s,.5)*2.-1.);float g=wf(p,4.);gl_FragColor=vec4(clamp((s-(g-1.))/(2.-g),0.,1.),g,wf(p,8.),wf(p,16.));}`});
 const n3=new T.WebGL3DRenderTarget(Q.n,Q.n,Q.n,{depthBuffer:false});Object.assign(n3.texture,{format:T.RGBAFormat,type:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,wrapR:T.RepeatWrapping,generateMipmaps:false});
 const U={N3:{value:n3.texture},sd:{value:new T.Vector3(0,1,0)},sc:{value:new T.Color},tp:{value:new T.Color},hr:{value:new T.Color},C:{value:.5},w:{value:new T.Vector2},dk:{value:0},nt:{value:0},jo:{value:0}},
  D=`precision highp sampler3D;varying vec2 u;uniform sampler3D N3;uniform vec3 sd,sc,tp,hr;uniform float C,dk,nt,jo;uniform vec2 w;const float RE=6360.,H0=1.1,H1=2.6;
float rm(float v,float a,float b){return clamp((v-a)/(b-a),0.,1.);}
// Cloud at a place (in km): where clouds may be, their shape over the height, and small bites out of the edge
float dn(vec3 p,bool fine){float h=(length(p+vec3(0.,RE,0.))-RE-H0)/(H1-H0);if(h<=0.||h>=1.)return 0.;vec3 q=vec3(p.x-w.x,p.y,p.z-w.y);float m=texture(N3,vec3(q.xz*.031,.13)).g*.55+texture(N3,vec3(q.zx*.083+.37,.61)).r*.45,c=clamp(C+(m-.62)*1.5,0.,1.);float top1=mix(.3,1.,c*c),pf=rm(h,0.,.09)*(1.-rm(h,top1*.42,top1));float b=texture(N3,q*vec3(.21,.3,.21)).r,d=rm(b*pf,1.-c,1.)*c;if(fine&&d>0.){vec4 e=texture(N3,q*.83+.2);float f=e.g*.5+e.b*.3+e.a*.2;d=rm(d,mix(1.-f,f,clamp(h*5.,0.,1.))*.44,1.);}return d;}`;
 const pM=new T.ShaderMaterial({uniforms:U,depthTest:false,vertexShader:V0,fragmentShader:D+`
float hg(float c,float g){return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0796;}
void main(){float az=(u.x-.5)*6.28318,el=pow(u.y,1.6667)*1.5708;vec3 d=vec3(sin(az)*cos(el),max(sin(el),.004),cos(az)*cos(el));float b=RE*d.y,t0=-b+sqrt(b*b+2.*RE*H0+H0*H0),t1=-b+sqrt(b*b+2.*RE*H1+H1*H1);t1=min(t1,t0+15.);float dt=(t1-t0)/${Q.st}.,fd=dt*.2,j=fract(52.9829*fract(dot(gl_FragCoord.xy+jo,vec2(.06711056,.00583715))));float T1=1.,cs=dot(d,sd),ph=max(hg(cs,.72)*.62+hg(cs,-.18)*.38,hg(cs,.97)*.05),far=0.,fw=0.,t=t0+j*dt;vec3 L=vec3(0.);int fi=0;
// Long strides through clear air; once something is there, a step back and short ones
for(int i=0;i<${Q.it};i++){if(t>t1)break;vec3 p=d*t;if(fi==0){if(dn(p,false)>0.){t-=dt*(.8+.2*j);fi=8;}else t+=dt;continue;}float q=dn(p,true);t+=fd;if(q<.003){fi--;continue;}fi=8;{float h=(length(p+vec3(0.,RE,0.))-RE-H0)/(H1-H0),od=0.,ls=.05;vec3 s=p;for(int k=0;k<${Q.ls};k++){s+=sd*ls;od+=dn(s,k<2)*ls;ls*=1.8;}
// Light that was scattered many times gets deeper into the cloud and has no direction left
float a=exp(-od*24.),a2=exp(-od*6.)*.5,a3=exp(-od*1.5)*.2;vec3 sun=sc*(a*ph*6.4+a2*(ph*.5+.05)*5.6+a3*.66)*(1.-.5*exp(-q*8.))*2.1,am=mix(hr*.55+sc*max(sd.y,0.)*.08,tp*.6+hr*.5,h)*(.5+.55*h)*(1.-dk*.5);float sg=q*34.,e=exp(-sg*fd);vec3 S=sun*(1.-dk*.8)+am;L+=T1*S*(1.-e);far+=t*T1*(1.-e);fw+=T1*(1.-e);T1*=e;if(T1<.012){T1=0.;break;}}}
// Distant clouds sink into the haze: they fade out, so the sky behind them keeps its own colour on every side
float f=fw>0.?far/fw:0.,hz=1.-exp(-f*f*.0016);gl_FragColor=vec4(L*(1.-hz),mix(T1,1.,hz));}`});
 const sM=new T.ShaderMaterial({uniforms:U,depthTest:false,vertexShader:V0,fragmentShader:D+`void main(){vec2 g=(u-.5)*1.6+vec2(.365,0.);vec3 d=normalize(vec3(sd.x,max(sd.y,.16),sd.z));float o=0.;for(int i=0;i<14;i++){float h=H0+(H1-H0)*(float(i)+.5)/14.,t=h/d.y;o+=dn(vec3(g.x,0.,g.y)+d*t,false);}o*=(H1-H0)/14./max(d.y,.3);gl_FragColor=vec4(exp(-o*9.),0.,0.,1.);}`});
 const P3=[0,1,2].map(()=>new T.WebGLRenderTarget(Q.w,Q.h,{type:T.HalfFloatType,depthBuffer:false,wrapS:T.RepeatWrapping,minFilter:T.LinearFilter,magFilter:T.LinearFilter})),tm3=[0,0,0];for(const p of P3)p.scissorTest=true;
 const q0=new T.Mesh(new T.PlaneGeometry(2,2),nM),S0=new T.Scene,o0=new T.OrthographicCamera(-1,1,1,-1,0,1);q0.frustumCulled=false;S0.add(q0);const go=(m,rt,l)=>{q0.material=m;const a=ren.autoClear;ren.autoClear=false;ren.setRenderTarget(rt,l);ren.render(S0,o0);ren.autoClear=a};
 // First the noise, slice by slice; then strips for ever: o is the older picture, n the newer one, c the one being painted
 let z=0,o=0,n=1,c=2,i=0,full=0;B.step=()=>{const now=B.t+=1/60;if(z<Q.n){for(let k=0;k<(soft?4:mob?2:5)&&z<Q.n;k++,z++){nM.uniforms.z.value=(z+.5)/Q.n;go(nM,n3,z)}ren.setRenderTarget(null);return}
  if(i==0){tm3[c]=now;U.sd.value.copy(sdir);U.sc.value.copy(skyU.sc.value);U.tp.value.copy(skyU.top.value);U.hr.value.copy(skyU.hor.value);U.w.value.set(W0[0]*now,W0[1]*now);U.dk.value=WX.rain;U.nt.value=night;U.jo.value=(full%8)*5.588238;const s=.5+.35*sin(hour*.9+1.1)+.15*sin(hour*2.3);U.C.value=B.C??lerp(lerp(.6,.8,s),1.08,smooth0(WX.rain*1.3))}
  const w=Q.w/Q.s;P3[c].scissor.set(i*w,0,w,Q.h);go(pM,P3[c]);if(i==(Q.s>>1))BNC.tile(sM,2,0);ren.setRenderTarget(null);
  if(++i>=Q.s){i=0;full++;const q=o;o=n;n=c;c=q;skyU.cA.value=P3[o].texture;skyU.cB.value=P3[n].texture}
  if(full>1){B.on=min(1,B.on+.012);skyU.cO.value=B.on;skyU.cK.value=(i+1)/Q.s;skyU.cW.value.set(W0[0]*(now-tm3[o]),W0[1]*(now-tm3[o]),W0[0]*(now-tm3[n]),W0[1]*(now-tm3[n]))}
  GLU.clK.value=B.on*(hour>6&&hour<19?1:0)*(1-WX.rain)*(SHOP.on?0:1)};
 B.x={pM,sM,U,go,n3};return B})();
