// ---------- Light shared by every material ----------
// Three shadow maps (near, middle, far), how much sky each spot in the streets can see, and haze that glows towards the sun.
// The engine's own shader blocks are changed before the first material is made, so everything in the world follows the same rules.
const GLU={pcQ:{value:mob?0:1},svT:{value:null},svK:{value:0},svS:{value:1},bnC:{value:new T.Color(0,0,0)},clK:{value:0},sdW:{value:new T.Vector3(0,1,0)},sunC:{value:new T.Color(0,0,0)},hz:{value:.0010},lmK:{value:0},lmC:{value:new T.Color("#ffc888")},inK:{value:0},inC:{value:new T.Color("#fff")},inL:{value:[...Array(6)].map(()=>new T.Vector3)},inG:{value:new T.Vector4(0,0,1,0)},inN:{value:new T.Vector4(1,1,1,1)}};
{const C=T.ShaderChunk,A=C.lights_fragment_begin,a=A.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),b=A.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )'),S=i=>`getShadow(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize,directionalLightShadows[${i}].shadowBias,directionalLightShadows[${i}].shadowRadius,vDirectionalShadowCoord[${i}])`,F=(i,k)=>mob?S(i):`sunSoft(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize.x,directionalLightShadows[${i}].shadowBias,vDirectionalShadowCoord[${i}].xyz,${k})`,Q=i=>`(1.-smoothstep(.84,.97,max(abs(vDirectionalShadowCoord[${i}].x*2.-1.),abs(vDirectionalShadowCoord[${i}].y*2.-1.))))`;
 // One sun, several shadow maps: the sharpest one that covers the spot is used, with a soft hand-over
 C.lights_fragment_begin=A.slice(0,a)+`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
{DirectionalLight dl0=directionalLights[0];getDirectionalLightInfo(dl0,directLight);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if(receiveShadow&&directLight.visible){float s=1.;
#if NUM_DIR_LIGHT_SHADOWS > 2
float e0=${Q(0)},e1=${Q(1)};if(e0>0.)s=${F(0,'.02,419.,.3')};if(e0<1.){float s1=1.;if(e1>0.)s1=${F(1,'.00543478,419.,.42')};if(e1<1.)s1=mix(${S(2)},s1,e1);s=mix(s1,s,e0);}
#elif NUM_DIR_LIGHT_SHADOWS > 1
float e0=${Q(0)};if(e0>0.)s=${S(0)};if(e0<1.)s=mix(${S(1)},s,e0);
#else
s=${S(0)};
#endif
directLight.color*=s;sunVis=s;}
#endif
if(clK>.01){cldV=cldS(cameraPosition-vViewPosition*mat3(viewMatrix),(vec4(directLight.direction,0.)*viewMatrix).xyz);directLight.color*=cldV;sunVis*=cldV;}
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#endif
`+A.slice(b);
 // Sky visibility: streets between tall buildings get less light from above and a little from the walls
 C.lights_pars_begin+=`
uniform sampler2D svT;uniform float svK,svS,lmK,inK,clK;float sunVis=1.,cldV=1.;uniform vec3 lmC,inC,bnC,inL[6];uniform vec4 inG,inN;
// Inside a shop: six lamps under the ceiling
float roomL(vec3 p,vec3 n){float e=0.;for(int i=0;i<6;i++){vec3 d=inL[i]-p;float r2=dot(d,d),r=sqrt(r2);e+=max(dot(n,d)/r*.82+.18,0.)*smoothstep(-.12,.35,d.y/r)/(r2+1.7);}return e;}
// What a shop's own light grid says: light that comes back (rgb) and how much of the lamps is seen (a), by direction. The grid takes the place of svT
vec4 lgT(float t,vec2 q){float y=floor((t+.5)/12.);return texture2D(svT,(vec2(t-12.*y,y)*inN.xz+q)/(vec2(12.,ceil(inN.y*.5))*inN.xz));}
vec4 lgD(float d,vec3 g){float j=clamp(g.y-.5,0.,inN.y-1.001),k=floor(j);vec2 q=clamp(g.xz,vec2(.5),inN.xz-.5);return mix(lgT(d*inN.y+k,q),lgT(d*inN.y+k+1.,q),j-k);}
vec4 lgV(vec3 p,vec3 n){vec3 g=(p+n*inG.z*.8-vec3(inG.x-5.5,0.,inG.y-5.))/inG.z,a=n*n;vec4 v=a.x*lgD(n.x>0.?0.:1.,g)+a.y*lgD(n.y>0.?2.:3.,g)+a.z*lgD(n.z>0.?4.:5.,g);return vec4(v.rgb*v.rgb*inN.w,v.a);}
// The street lamps stand in the same places around every block, so each spot finds its eight nearest by arithmetic
float lampsAt(vec3 p,vec3 n){vec2 c=p.xz-72.*floor(p.xz/72.+.5),s=vec2(c.x<0.?-1.:1.,c.y<0.?-1.:1.);float e=0.;for(int i=0;i<8;i++){float q=(i&1)==0?13.:-13.,f=(i&2)==0?28.2:43.8;vec2 l=i<4?vec2(f*s.x,q):vec2(q,f*s.y);vec3 d=vec3(l.x-c.x,6.2-p.y,l.y-c.y);vec2 w=abs(p.xz+d.xz);if(max(w.x,w.y)>320.)continue;float r2=dot(d,d);if(r2>420.)continue;float r=sqrt(r2),k=1.-r2*r2/176400.;e+=k*k*max(dot(n,d)/r*.86+.14,0.)*smoothstep(-.02,.5,d.y/r)/(r2+12.);}return e;}
// Shop windows throw light on the pavement in front of them (inner blocks only, not the square or the parks)
float shH(float k,float x){return fract(sin(k*12.9898+x*4.1)*43758.5453);}
vec3 shopsAt(vec3 p,vec3 n){vec2 b=floor(p.xz/72.+.5);float h=length(b);if(h<.1||h>3.69||p.y>7.||b==vec2(-2.,2.)||b==vec2(2.,-2.)||b==vec2(-3.,-2.))return vec3(0.);vec2 c=p.xz-72.*b,t=abs(c)-21.9;bool x=t.x>t.y;float a=max(x?t.x:t.y,.15),o=x?t.y:t.x,l=x?c.y:c.x;if(a>11.)return vec3(0.);vec2 d=x?vec2(c.x<0.?1.:-1.,0.):vec2(0.,c.y<0.?1.:-1.);float q=l/5.2+b.x*3.+b.y*7.,k=floor(q),v=mix(shH(k,b.x),shH(k+1.,b.x),smoothstep(.1,.9,q-k));return mix(vec3(1.,.84,.6),vec3(.86,.95,1.),smoothstep(.5,.8,v))*(.55+.7*v)*exp(-a*.36)*smoothstep(3.,-1.5,o)*smoothstep(6.5,2.6,p.y)*(max(dot(n,normalize(vec3(d.x,.3,d.y))),0.)*.8+max(n.y,0.)*.42);}
vec2 svU(vec2 p){return clamp(p/svS+.5,.0015,.9985);}vec4 svA(vec2 q,float x,float y){return texture2D(svT,(q+vec2(x,y))/vec2(3.,2.));}
// Shadows of the clouds, in the fifth tile
float cldS(vec3 p,vec3 d){vec2 q=clamp((p.xz-d.xz/max(d.y,.16)*p.y-vec2(365.,0.))/1600.+.5,.002,.998);return mix(1.,.13+.87*smoothstep(.04,.85,svA(q,2.,0.).r),clK);}
float skyV(vec3 p,vec3 n){vec4 v=svA(svU(p.xz+n.xz*2.6),0.,0.);float h=p.y+n.y*n.y*sign(n.y)*7.;return h<9.?mix(v.r,v.g,clamp((h-1.)/8.,0.,1.)):h<28.?mix(v.g,v.b,(h-9.)/19.):mix(v.b,v.a,clamp((h-28.)/42.,0.,1.));}
// Sunlight that comes back from bright walls and bright ground, seen from the side the surface looks at
float bncV(vec3 p,vec3 n){vec2 q=svU(p.xz+n.xz*1.9);float k=clamp((p.y-1.7)/12.3,0.,1.);vec4 s=mix(svA(q,1.,0.),svA(q,0.,1.),k),v=svA(q,1.,1.);vec3 a=n*n;return (a.x*(n.x>0.?s.x:s.y)+a.z*(n.z>0.?s.z:s.w)+a.y*(n.y>0.?mix(v.x,v.y,k):mix(v.z,v.w,k)))*.5;}`;
 C.aomap_fragment+=`
#if defined( RE_IndirectDiffuse )
if(svK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);float sv=mix(1.,skyV(wq,wm),svK);reflectedLight.indirectDiffuse*=mix(vec3(.29,.285,.28),vec3(1.),sv);reflectedLight.indirectSpecular*=mix(.3,1.,sv);if(bnC.r>.001)reflectedLight.indirectDiffuse+=bnC*mix(.3,1.,cldV)*bncV(wq,wm)*BRDF_Lambert(material.diffuseColor);}
if(inK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);float rv=1.;if(inG.w>0.){vec4 q=lgV(wq,wm);rv=q.a;reflectedLight.indirectDiffuse=q.rgb*inC*inK*BRDF_Lambert(material.diffuseColor);reflectedLight.indirectSpecular*=clamp(dot(q.rgb,vec3(3.4))+q.a*.35,.12,1.15);}reflectedLight.directDiffuse+=inC*inK*rv*roomL(wq,wm)*BRDF_Lambert(material.diffuseColor);}
if(lmK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);if(wq.y<9.)reflectedLight.directDiffuse+=lmC*lmK*lampsAt(wq,wm)
#ifdef LMR
*LMR
#endif
*BRDF_Lambert(material.diffuseColor);if(wq.y<7.)reflectedLight.directDiffuse+=shopsAt(wq,wm)*lmK*.016*BRDF_Lambert(material.diffuseColor);}
#endif
`;
 C.fog_pars_vertex=C.fog_pars_vertex.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFogV;');C.fog_vertex=C.fog_vertex.replace('vFogDepth = - mvPosition.z;','vFogDepth = - mvPosition.z;vFogV=mvPosition.xyz;');
 C.fog_pars_fragment=C.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFogV;uniform vec3 sdW,sunC,hwC;uniform float hz;');
 C.fog_fragment=C.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );','{vec3 fv=normalize(vFogV)*mat3(viewMatrix);float sa=max(dot(fv,sdW),0.),lf=length(vFogV),h1=(1.-exp(-lf*hz*exp(-max(cameraPosition.y+fv.y*lf*.5,0.)*.011)));fogFactor=max(fogFactor,h1);float sh=dot(normalize(fv.xz+1e-4),normalize(sdW.xz+1e-4))*.5+.5;gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(hwC,fogColor,sh*sh*(3.-2.*sh))*.92+sunC*(pow(sa,5.)*.1+pow(sa,28.)*.24),fogFactor);}');
 // The sun is a disc, not a point: a shadow is sharp where it begins and grows softer with the distance to what casts it.
 // um: map units per metre, zm: metres per unit of depth, rs: widest blur in metres. First look how far away the thing is, then filter as wide as that calls for
 if(!mob)C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace('float texture2DCompare(',`uniform float pcQ;
float sunSoft(sampler2D m,float sz,float bias,vec3 c,float um,float zm,float rs){float z=c.z+bias;if(z>1.)return 1.;
float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,n=0.,b=0.,zb=z-rs*.2/zm,r=1.5/(sz*um),s=0.;vec2 v=vec2(cos(a),sin(a));int n1=int(pcQ*12.),n2=int(8.+pcQ*12.);
for(int i=0;i<n1;i++){v=vec2(-.7373688*v.x-.6754903*v.y,.6754903*v.x-.7373688*v.y);float d=unpackRGBAToDepth(texture2DLodEXT(m,c.xy+v*((float(i)+.5)/12.*rs*um),0.));if(d<zb){b+=d;n+=1.;}}
if(n1>0){if(n<.5)return 1.;r=clamp((z-b/n)*zm*.0085,.8/(sz*um),rs);if(n>11.5&&r>rs*.6)return 0.;}z-=r*.9/zm;
for(int i=0;i<n2;i++){v=vec2(-.7373688*v.x-.6754903*v.y,.6754903*v.x-.7373688*v.y);s+=step(z,unpackRGBAToDepth(texture2DLodEXT(m,c.xy+v*(sqrt((float(i)+.5)/float(n2))*r*um),0.)));}return s/float(n2);}
float texture2DCompare(`);
 const base=q=>{Object.assign(q.uniforms,GLU)},P0=T.Material.prototype;
 Object.defineProperty(P0,'onBeforeCompile',{configurable:true,get(){const f=this._obc,m=this;return f?(q,r)=>{base(q);f.call(m,q,r)}:base},set(f){this._obc=f}});P0.customProgramCacheKey=function(){return this._obc?this._obc.toString():''}}

// How much of the sky is visible from every spot of the city, at four heights. Computed once on the graphics card
function bakeSky(){const N1=mob?256:512,W=SHORE*2,H1=new Float32Array(N1*N1),px=v=>clamp(floor((v/W+.5)*N1),0,N1-1);for(const r of rects)for(let j=px(r.z0);j<=px(r.z1);j++)for(let i=px(r.x0);i<=px(r.x1);i++)H1[j*N1+i]=max(H1[j*N1+i],r.h);
  const ht=new T.DataTexture(H1,N1,N1,T.RedFormat,T.FloatType);ht.needsUpdate=true;const rt=()=>new T.WebGLRenderTarget(N1,N1,{type:T.UnsignedByteType,depthBuffer:false}),a=rt(),b=rt(),V0='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',m1=new T.ShaderMaterial({uniforms:{h:{value:ht}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D h;varying vec2 u;void main(){vec4 o=vec4(0.),L=vec4(1.,9.,28.,70.);for(int a=0;a<20;a++){float n=(float(a)+.5)/20.*6.28318;vec2 d=vec2(cos(n),sin(n));vec4 m=vec4(0.);float r=1.6;for(int i=0;i<20;i++){float q=texture2D(h,u+d*r/${W.toFixed(1)}).r;m=max(m,(vec4(q)-L)/r);r*=1.26;}o+=1./(1.+m*m);}gl_FragColor=o/20.;}`}),
   // Spots inside a building take the value of the street next to it
   m2=new T.ShaderMaterial({uniforms:{h:{value:ht},t:{value:a.texture}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D h,t;varying vec2 u;void main(){vec4 c=texture2D(t,u);float k=texture2D(h,u).r;if(k>1.){vec4 s=vec4(0.);float w=0.;for(int r=1;r<5&&w<.5;r++)for(int a=0;a<12;a++){float n=float(a)/12.*6.28318;vec2 q=u+vec2(cos(n),sin(n))*float(r)/${N1.toFixed(1)};if(texture2D(h,q).r<1.){s+=texture2D(t,q);w+=1.;}}if(w>0.){s/=w;c=vec4(k>1.?s.r:c.r,k>9.?s.g:c.g,k>28.?s.b:c.b,k>70.?s.a:c.a);}}gl_FragColor=c;}`}),
   q=new T.Mesh(new T.PlaneGeometry(2,2),m1),s=new T.Scene,o=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;s.add(q);ren.setRenderTarget(a);ren.render(s,o);q.material=m2;ren.setRenderTarget(b);ren.render(s,o);ren.setRenderTarget(null);a.dispose();BNC.init(ht,b,N1,W,s,o,q);GLU.svS.value=W;GLU.svK.value=1}

// ---------- Light that comes back from sunlit walls and sunlit ground ----------
// One picture with four tiles: how much sky a spot sees, and how much sunlight reaches it from the walls and the ground around it:
// from the four sides at 1.7 m and at 14 m, from above and from below. Follows the sun in strips, a few rows for every picture.
const BNC=(()=>{const B={k:0,n:0};let at=null,rs=null,S0=null,o0=null,q0=null,ms=null,mb=null,N1=0,W=1,job=-1;const sd=new T.Vector3(0,-9,0),V0='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const draw=(m,x,y,y0,h)=>{at.viewport.set(x*N1,y*N1,N1,N1);at.scissor.set(x*N1,y*N1+y0,N1,h);q0.material=m;ren.setRenderTarget(at);const a=ren.autoClear;ren.autoClear=false;ren.render(S0,o0);ren.autoClear=a};
 B.init=(h,sky,n,w,s,o,q)=>{N1=n;W=w;S0=s;o0=o;q0=q;at=new T.WebGLRenderTarget(n*3,n*2,{depthBuffer:false});at.scissorTest=true;rs=new T.WebGLRenderTarget(n,n,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  const cp=new T.ShaderMaterial({uniforms:{t:{value:sky.texture}},depthTest:false,vertexShader:V0,fragmentShader:'uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=texture2D(t,u);}'});
  // From which height upwards a spot sees the sun
  ms=new T.ShaderMaterial({uniforms:{h:{value:h},sd:{value:new T.Vector3}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D h;uniform vec3 sd;varying vec2 u;void main(){float l=max(length(sd.xz),.02),m=0.,r=1.6;vec2 d=sd.xz/l/${w.toFixed(1)};l=sd.y/l;for(int i=0;i<36;i++){m=max(m,texture2D(h,u+d*r).r-r*l);r=r*1.085+.9;}gl_FragColor=vec4(m,texture2D(h,u).r,0.,1.);}`});
  mb=new T.ShaderMaterial({uniforms:{s:{value:rs.texture},sd:{value:new T.Vector3},k:{value:0}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D s;uniform vec3 sd;uniform float k;varying vec2 u;
float G(float a){return .5*(a+sin(a)*cos(a));}float grd(vec2 p){vec2 b=max(abs(p)-${H.toFixed(1)},0.);if(b.x+b.y>0.)return .46;vec2 r=abs(mod(p+${(N/2*C+C/2).toFixed(1)},${C.toFixed(1)})-${(C/2).toFixed(1)});return min(r.x,r.y)<${(R/2).toFixed(1)}?.17:.4;}
// Two heights: light for a wall that looks along the ray, and for a surface that looks up or down
void march(float y,out vec4 sid,out vec2 ud){sid=vec4(0.);ud=vec2(0.);float ch=length(sd.xz);vec2 u0=u;if(texture2D(s,u).g>y){float f=0.;for(int j=1;j<4&&f<.5;j++)for(int a=0;a<8;a++){float n=float(a)*.785398;vec2 q=u+vec2(cos(n),sin(n))*float(j)/${n.toFixed(1)};if(f<.5&&texture2D(s,q).g<y){u0=q;f=1.;}}}
for(int a=0;a<16;a++){float n=(float(a)+.5)*.392699;vec2 d=vec2(cos(n),sin(n)),o=texture2D(s,u0).rg;float r=.7,pa=1.5708,g=0.,gd=0.,w=0.,wu=0.;for(int i=0;i<14;i++){float r1=r*1.34+.55;vec2 p=u0+d*(r+r1)*.5/${w.toFixed(1)},q=texture2D(s,p).rg;
 if(q.g>y){float e=(abs(d.x)*max(-sign(d.x)*sd.x,0.)+abs(d.y)*max(-sign(d.y)*sd.z,0.))*.5,t=atan((q.g-y)/r),b=max(atan((max(o.r,0.)-y)/r),-pa);if(b<t){w=e*(G(t)-G(b));b=max(b,0.);wu=e*.5*(sin(t)*sin(t)-sin(b)*sin(b));}break;}
 float pb=atan(y/r1),f=step(q.r,q.g+.4)*sd.y*grd((p-.5)*${w.toFixed(1)});g+=f*(G(pa)-G(pb));gd+=f*.5*(sin(pa)*sin(pa)-sin(pb)*sin(pb));pa=pb;r=r1;o=q;}
 sid+=vec4(max(d.x,0.),max(-d.x,0.),max(d.y,0.),max(-d.y,0.))*(g+w);ud+=vec2(wu,gd);}sid*=.25;ud*=.25;}
void main(){vec4 a;vec2 b,c;if(k<.5){march(1.7,a,b);gl_FragColor=a;}else if(k<1.5){march(14.,a,b);gl_FragColor=a;}else{march(1.7,a,b);march(14.,a,c);gl_FragColor=vec4(b.x,c.x,b.y,c.y);}}`});
  draw(cp,0,0,0,n);ren.setRenderTarget(null);cp.dispose();B.tile=(m,x,y)=>draw(m,x,y,0,N1);sky.dispose();GLU.svT.value=at.texture;B.step(1)};
 const T0=[[1,0],[0,1],[1,1]],strip=(i,n)=>{const[x,y]=T0[floor(i/n)];mb.uniforms.k.value=floor(i/n);draw(mb,x,y,i%n*N1/n,N1/n)};
 // all: everything at once (start, or the clock jumped)
 B.step=all=>{if(!at)return;const day=hour>6&&hour<19&&!SHOP.on;B.k=day?1:0;GLU.bnC.value.copy(sun.color).multiplyScalar(day?sun.intensity*1.25:0);if(!day&&!all)return;const mv=sd.distanceTo(sdir);if(job<0&&(all||mv>.008)||mv>.12){sd.copy(sdir);ms.uniforms.sd.value.copy(sd);mb.uniforms.sd.value.copy(sd);q0.material=ms;ren.setRenderTarget(rs);ren.render(S0,o0);job=0;if(all||mv>.12)for(;job<24;job++)strip(job,8)}if(job>=0&&job<24){strip(job++,8)}if(job>=24)job=-1;ren.setRenderTarget(null)};
 return B})();
