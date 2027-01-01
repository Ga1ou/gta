// ---------- The beach ----------
// Trampled sand from our own relief, grain and wind ripples from photos. Towards the sea it gets dark and wet, and shines where a wave has just run back
{const wr=(n,c)=>{const t=photo(n,c);t.anisotropy=mob?2:12;return t},sU={sC:{value:wr('sand_c.webp',1)},sN:{value:wr('sand_n.webp',0)},sR:{value:wr('sand_r.webp',0)},t:skyU.t};
 const m=new T.MeshStandardMaterial({roughness:.96,envMapIntensity:.5});m.onBeforeCompile=q=>{Object.assign(q.uniforms,sU);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 bP;').replace('#include <project_vertex>','#include <project_vertex>\nbP=(modelMatrix*vec4(transformed,1.)).xyz;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 bP;uniform sampler2D sC,sN,sR;uniform float t;float bW=0.,bF=0.;vec2 bN=vec2(0.);'+NO+SWG).replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=bP.xz;float sh=max(abs(p.x),abs(p.y))-${SHORE.toFixed(1)},d=length(vViewPosition),fd=smoothstep(90.,8.,d);float m1=ns(p*.05)*.6+ns(p*.21+7.)*.4,m2=ns(p*.7+3.);
vec3 a=texture2D(sN,p/4.).rgb,b=texture2D(sN,p.yx/9.7+vec2(.31,.77)).rgb,g=texture2D(sC,p/1.9).rgb*vec3(3.3,4.1,6.9),g2=texture2D(sC,p.yx/7.3+.2).rgb*vec3(3.3,4.1,6.9);vec2 w=vec2(p.x*.97+p.y*.24,-p.x*.24+p.y*.97)+ns(p*.11)*2.4;vec2 r=texture2D(sR,w/2.3).xy*2.-1.;
// Untouched strips keep their wind ripples, and the sea combs the wet sand smooth
float rp=smoothstep(.56,.68,ns(p*.043+31.)*.75+m2*.25);float wl=sh-5.7+swash(p,t)/.1124;bW=smoothstep(-2.5,-1.1,sh-5.7+(ns(p*.33)-.5)*1.3);float old=max(swash(p,t-1.3),swash(p,t-2.4))/.1124;bF=smoothstep(-.5,.35,sh-5.7+old)*smoothstep(.2,-.3,wl);
bN=mix((a.xy*2.-1.)*.95+(b.xy*2.-1.)*.6,r*.55,rp);float ao=mix(a.b*.65+b.b*.35,.66+.25*(texture2D(sN,p/1.3).b-.5),rp);bN*=(1.-bW*.86)*(.35+.65*fd);ao=mix(ao,.66,bW*.8);
vec3 c=vec3(.600,.497,.362)*(.52+.72*ao)*(.88+.24*m1)*mix(vec3(1.),mix(g2,g,smoothstep(40.,10.,d)),.42*(1.-bW*.4));c=mix(c,c*vec3(1.06,1.,.9),smoothstep(.4,.7,m2)*.5);
// What the last tide left: weed and bits in a broken line
float al=abs(p.x)>abs(p.y)?p.y:p.x,wk=exp(-pow((sh-2.5-(ns(vec2(al*.11,2.))-.5)*2.4)/.34,2.)),cl=smoothstep(.34,.66,ns(vec2(al*.9,sh*1.3)+5.)),s1=ns(vec2(al*4.+ns(p*3.)*3.,sh*17.+ns(p*5.)*4.)),s2=ns(vec2(al*15.+ns(p*4.+9.)*4.,sh*6.+ns(p*3.)*3.)+40.),wd=wk*cl*max(smoothstep(.66,.80,s1),smoothstep(.70,.84,s2)*.8);c=mix(c,mix(vec3(.13,.095,.045),vec3(.045,.04,.018),ns(p*9.)),clamp(wd*1.1,0.,.92));
c*=mix(1.,.40,bW);diffuseColor.rgb=c;}`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(normal.y>-2.){vec3 bU=normalize((viewMatrix*vec4(bN.x,0.,bN.y,0.)).xyz+normal*1.25);normal=bU;}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(.97,.42,bW),.07,bF);')
   .replace('#include <opaque_fragment>','{vec3 rv=normalize(vViewPosition);float nv=clamp(dot(rv,normal),0.,1.);}\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'beach';
 for(const g of sandG){g.material.dispose();g.material=m}}
