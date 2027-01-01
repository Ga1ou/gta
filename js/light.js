// ---------- Light shared by every material ----------
// Three shadow maps (near, middle, far), how much sky each spot in the streets can see, and haze that glows towards the sun.
// The engine's own shader blocks are changed before the first material is made, so everything in the world follows the same rules.
const GLU={svT:{value:null},svK:{value:0},svS:{value:1},sdW:{value:new T.Vector3(0,1,0)},sunC:{value:new T.Color(0,0,0)},hz:{value:.0010},lmK:{value:0},lmC:{value:new T.Color("#ffc888")},inK:{value:0},inC:{value:new T.Color("#fff")},inL:{value:[...Array(6)].map(()=>new T.Vector3)}};
{const C=T.ShaderChunk,A=C.lights_fragment_begin,a=A.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),b=A.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )'),S=i=>`getShadow(directionalShadowMap[${i}],directionalLightShadows[${i}].shadowMapSize,directionalLightShadows[${i}].shadowBias,directionalLightShadows[${i}].shadowRadius,vDirectionalShadowCoord[${i}])`,Q=i=>`(1.-smoothstep(.84,.97,max(abs(vDirectionalShadowCoord[${i}].x*2.-1.),abs(vDirectionalShadowCoord[${i}].y*2.-1.))))`;
 // One sun, several shadow maps: the sharpest one that covers the spot is used, with a soft hand-over
 C.lights_fragment_begin=A.slice(0,a)+`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
{DirectionalLight dl0=directionalLights[0];getDirectionalLightInfo(dl0,directLight);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if(receiveShadow&&directLight.visible){float s=1.;
#if NUM_DIR_LIGHT_SHADOWS > 2
float e0=${Q(0)},e1=${Q(1)};if(e0>0.)s=${S(0)};if(e0<1.){float s1=1.;if(e1>0.)s1=${S(1)};if(e1<1.)s1=mix(${S(2)},s1,e1);s=mix(s1,s,e0);}
#elif NUM_DIR_LIGHT_SHADOWS > 1
float e0=${Q(0)};if(e0>0.)s=${S(0)};if(e0<1.)s=mix(${S(1)},s,e0);
#else
s=${S(0)};
#endif
directLight.color*=s;}
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#endif
`+A.slice(b);
 // Sky visibility: streets between tall buildings get less light from above and a little from the walls
 C.lights_pars_begin+=`
uniform sampler2D svT;uniform float svK,svS,lmK,inK;uniform vec3 lmC,inC,inL[6];
// Inside a shop: six lamps under the ceiling
float roomL(vec3 p,vec3 n){float e=0.;for(int i=0;i<6;i++){vec3 d=inL[i]-p;float r2=dot(d,d),r=sqrt(r2);e+=max(dot(n,d)/r*.82+.18,0.)*smoothstep(-.12,.35,d.y/r)/(r2+1.7);}return e;}
// The street lamps stand in the same places around every block, so each spot finds its eight nearest by arithmetic
float lampsAt(vec3 p,vec3 n){vec2 c=p.xz-72.*floor(p.xz/72.+.5),s=vec2(c.x<0.?-1.:1.,c.y<0.?-1.:1.);float e=0.;for(int i=0;i<8;i++){float q=(i&1)==0?13.:-13.,f=(i&2)==0?28.2:43.8;vec2 l=i<4?vec2(f*s.x,q):vec2(q,f*s.y);vec3 d=vec3(l.x-c.x,6.2-p.y,l.y-c.y);vec2 w=abs(p.xz+d.xz);if(max(w.x,w.y)>320.)continue;float r2=dot(d,d);if(r2>420.)continue;float r=sqrt(r2),k=1.-r2*r2/176400.;e+=k*k*max(dot(n,d)/r*.86+.14,0.)*smoothstep(-.02,.5,d.y/r)/(r2+12.);}return e;}
// Shop windows throw light on the pavement in front of them (inner blocks only, not the square or the parks)
float shH(float k,float x){return fract(sin(k*12.9898+x*4.1)*43758.5453);}
vec3 shopsAt(vec3 p,vec3 n){vec2 b=floor(p.xz/72.+.5);float h=length(b);if(h<.1||h>3.69||p.y>7.||b==vec2(-2.,2.)||b==vec2(2.,-2.)||b==vec2(-3.,-2.))return vec3(0.);vec2 c=p.xz-72.*b,t=abs(c)-21.9;bool x=t.x>t.y;float a=max(x?t.x:t.y,.15),o=x?t.y:t.x,l=x?c.y:c.x;if(a>11.)return vec3(0.);vec2 d=x?vec2(c.x<0.?1.:-1.,0.):vec2(0.,c.y<0.?1.:-1.);float q=l/5.2+b.x*3.+b.y*7.,k=floor(q),v=mix(shH(k,b.x),shH(k+1.,b.x),smoothstep(.1,.9,q-k));return mix(vec3(1.,.84,.6),vec3(.86,.95,1.),smoothstep(.5,.8,v))*(.55+.7*v)*exp(-a*.36)*smoothstep(3.,-1.5,o)*smoothstep(6.5,2.6,p.y)*(max(dot(n,normalize(vec3(d.x,.3,d.y))),0.)*.8+max(n.y,0.)*.42);}
float skyV(vec3 p,vec3 n){vec4 v=texture2D(svT,(p.xz+n.xz*2.6)/svS+.5);float h=p.y+n.y*n.y*sign(n.y)*7.;return h<9.?mix(v.r,v.g,clamp((h-1.)/8.,0.,1.)):h<28.?mix(v.g,v.b,(h-9.)/19.):mix(v.b,v.a,clamp((h-28.)/42.,0.,1.));}`;
 C.aomap_fragment+=`
#if defined( RE_IndirectDiffuse )
if(svK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);float sv=mix(1.,skyV(wq,wm),svK);reflectedLight.indirectDiffuse*=mix(vec3(.33,.31,.29),vec3(1.),sv);reflectedLight.indirectSpecular*=mix(.3,1.,sv);}
if(inK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);reflectedLight.directDiffuse+=inC*inK*roomL(wq,wm)*BRDF_Lambert(material.diffuseColor);}
if(lmK>0.){vec3 wq=cameraPosition-vViewPosition*mat3(viewMatrix),wm=normal*mat3(viewMatrix);if(wq.y<9.)reflectedLight.directDiffuse+=lmC*lmK*lampsAt(wq,wm)*BRDF_Lambert(material.diffuseColor);if(wq.y<7.)reflectedLight.directDiffuse+=shopsAt(wq,wm)*lmK*.016*BRDF_Lambert(material.diffuseColor);}
#endif
`;
 C.fog_pars_vertex=C.fog_pars_vertex.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFogV;');C.fog_vertex=C.fog_vertex.replace('vFogDepth = - mvPosition.z;','vFogDepth = - mvPosition.z;vFogV=mvPosition.xyz;');
 C.fog_pars_fragment=C.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFogV;uniform vec3 sdW,sunC;uniform float hz;');
 C.fog_fragment=C.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );','{vec3 fv=normalize(vFogV)*mat3(viewMatrix);float sa=max(dot(fv,sdW),0.),lf=length(vFogV),h1=(1.-exp(-lf*hz*exp(-max(cameraPosition.y+fv.y*lf*.5,0.)*.011)));fogFactor=max(fogFactor,h1);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*.92+sunC*(pow(sa,5.)*.1+pow(sa,28.)*.24),fogFactor);}');
 const base=q=>{Object.assign(q.uniforms,GLU)},P0=T.Material.prototype;
 Object.defineProperty(P0,'onBeforeCompile',{configurable:true,get(){const f=this._obc,m=this;return f?(q,r)=>{base(q);f.call(m,q,r)}:base},set(f){this._obc=f}});P0.customProgramCacheKey=function(){return this._obc?this._obc.toString():''}}

// How much of the sky is visible from every spot of the city, at four heights. Computed once on the graphics card
function bakeSky(){const N1=mob?256:512,W=SHORE*2,H1=new Float32Array(N1*N1),px=v=>clamp(floor((v/W+.5)*N1),0,N1-1);for(const r of rects)for(let j=px(r.z0);j<=px(r.z1);j++)for(let i=px(r.x0);i<=px(r.x1);i++)H1[j*N1+i]=max(H1[j*N1+i],r.h);
  const ht=new T.DataTexture(H1,N1,N1,T.RedFormat,T.FloatType);ht.needsUpdate=true;const rt=()=>new T.WebGLRenderTarget(N1,N1,{type:T.UnsignedByteType,depthBuffer:false}),a=rt(),b=rt(),V0='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',m1=new T.ShaderMaterial({uniforms:{h:{value:ht}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D h;varying vec2 u;void main(){vec4 o=vec4(0.),L=vec4(1.,9.,28.,70.);for(int a=0;a<20;a++){float n=(float(a)+.5)/20.*6.28318;vec2 d=vec2(cos(n),sin(n));vec4 m=vec4(0.);float r=1.6;for(int i=0;i<20;i++){float q=texture2D(h,u+d*r/${W.toFixed(1)}).r;m=max(m,(vec4(q)-L)/r);r*=1.26;}o+=1./(1.+m*m);}gl_FragColor=o/20.;}`}),
   // Spots inside a building take the value of the street next to it
   m2=new T.ShaderMaterial({uniforms:{h:{value:ht},t:{value:a.texture}},depthTest:false,vertexShader:V0,fragmentShader:`uniform sampler2D h,t;varying vec2 u;void main(){vec4 c=texture2D(t,u);float k=texture2D(h,u).r;if(k>1.){vec4 s=vec4(0.);float w=0.;for(int r=1;r<5&&w<.5;r++)for(int a=0;a<12;a++){float n=float(a)/12.*6.28318;vec2 q=u+vec2(cos(n),sin(n))*float(r)/${N1.toFixed(1)};if(texture2D(h,q).r<1.){s+=texture2D(t,q);w+=1.;}}if(w>0.){s/=w;c=vec4(k>1.?s.r:c.r,k>9.?s.g:c.g,k>28.?s.b:c.b,k>70.?s.a:c.a);}}gl_FragColor=c;}`}),
   q=new T.Mesh(new T.PlaneGeometry(2,2),m1),s=new T.Scene,o=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;s.add(q);ren.setRenderTarget(a);ren.render(s,o);q.material=m2;ren.setRenderTarget(b);ren.render(s,o);ren.setRenderTarget(null);a.dispose();ht.dispose();GLU.svT.value=b.texture;GLU.svS.value=W;GLU.svK.value=1}
