// ---------- Less work for the processor ----------
// The renderer looks a shader up again whenever one material draws single things, many copies at once and copies with their own colours in turn.
// Every way gets its own view of such a material here: it reads and writes the same values but keeps a shader slot of its own.
const TUNE={V:new WeakMap,D:{},I:new Set,F:[],n:0,id:1e6};
const tuKind=o=>o.isInstancedMesh?o.instanceColor?'c':'i':o.isPoints?'t':'p';
const tuView=(m,k)=>{let v=TUNE.V.get(m);if(!v)TUNE.V.set(m,v={});return v[k]??=(()=>{const d={id:{value:++TUNE.id},base:{value:m}};for(const p of Object.keys(m))if(p!='uuid'&&p!='_listeners'&&typeof m[p]!='function')d[p]={enumerable:true,configurable:true,get:()=>m[p],set:x=>{m[p]=x}};return Object.create(m,d)})()};
// The same for the shadows: one plain depth material for every way of drawing, and one for every picture with holes
const tuDepth=(m,k)=>{const t=m.alphaTest>0?m.alphaMap||m.map:null,q=k+(t?t.uuid:'');return TUNE.D[q]??=(()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});if(!t)for(const p of['map','alphaMap'])Object.defineProperty(d,p,{get:()=>null,set(){}});return d})()};
function tune(){const U=new Map;scene.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||!(o.isMesh||o.isPoints))return;const b=m.base||m;if(!U.has(b))U.set(b,new Set);U.get(b).add(tuKind(o))});
  scene.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||!(o.isMesh||o.isPoints))return;const b=m.base||m,k=tuKind(o),s=U.get(b);if(s.size>1&&k!=(s.has('p')?'p':[...s][0]))o.material=tuView(b,k);else if(m.base)o.material=b;
    // Glass and glow cards are drawn once, not back and front one after the other
    if(b.transparent&&b.side==2&&!b.depthWrite)b.forceSinglePass=true;if(o.isMesh&&o.castShadow&&!o.customDepthMaterial)o.customDepthMaterial=tuDepth(b,k);
    if(o.isInstancedMesh){if(!TUNE.I.has(o)){TUNE.I.add(o);const g=o.geometry;if(!g.boundingSphere&&g.attributes.position?.count)g.computeBoundingSphere();if(o.layers.mask==1&&(g.boundingSphere?.radius??9)<1.2)o.layers.set(1);o.tuL=o.layers.mask;if(!o.position.lengthSq()&&!o.rotation.x&&!o.rotation.y&&!o.rotation.z&&o.scale.x==1)o.matrixAutoUpdate=false}}else if(o.parent==scene&&o.isMesh&&o.frustumCulled&&!o.tuF&&o.geometry.attributes.position?.count){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius<40){o.tuF=1;if(g.boundingSphere.radius<1.5)o.layers.set(1);o.tuL=o.layers.mask;TUNE.F.push(o)}}
    if(o.parent==scene&&!o.children.length&&!o.tuS&&o.matrixAutoUpdate){o.tuS=new Float64Array(10);o.updateMatrixWorld=tuStill}})}
const tuP=new T.Vector3,tuUp=T.Object3D.prototype.updateMatrixWorld;
// Things that stand alone in the world are only placed again when they have moved
function tuStill(f){const p=this.position,q=this.quaternion,s=this.scale,L=this.tuS;if(!f&&!this.matrixWorldNeedsUpdate&&!this.children.length&&L[0]==p.x&&L[1]==p.y&&L[2]==p.z&&L[3]==q._x&&L[4]==q._y&&L[5]==q._z&&L[6]==q._w&&L[7]==s.x&&L[8]==s.y&&L[9]==s.z)return;L[0]=p.x;L[1]=p.y;L[2]=p.z;L[3]=q._x;L[4]=q._y;L[5]=q._z;L[6]=q._w;L[7]=s.x;L[8]=s.y;L[9]=s.z;tuUp.call(this,f)}
// Before every picture: empty groups and specks far away are skipped (not in the shops, whose rooms lie far outside the city), places in the world are worked out once for all views
function tuneStep(){for(const o of TUNE.I)o.layers.mask=o.count?o.tuL:0;for(const c of cars)c.m.matrixWorldAutoUpdate=c.m.visible||c==P.car;
  if(TUNE.n++%12==0){const c=cam.position,k=.0036*ZF;for(const o of TUNE.F){const s=o.geometry.boundingSphere,r=s.radius*max(o.scale.x,o.scale.y,o.scale.z);o.layers.mask=tuP.copy(s.center).applyMatrix4(o.matrixWorld).distanceTo(c)*k>r&&tuP.x>-1500?0:o.tuL}}
  scene.updateMatrixWorld();scene.matrixWorldAutoUpdate=false}
// Shaders of things that arrive during play are built in the background, a few at a time, for the picture they will be drawn into
async function tuPrepare(L){for(let i=0;i<L.length;i+=2){const A=L.slice(i,i+2),t=ren.getRenderTarget();ren.setRenderTarget(rtS);const p=ren.compileAsync?ren.compileAsync({traverse(f){A.forEach(f)},traverseVisible(){}},cam,scene):0;ren.setRenderTarget(t);await p;await new Promise(r=>setTimeout(r,16))}}
