// ---------- Weapon models ----------
// CC0 models (see assets/CREDITS.md): the hand is at the origin, the barrel points along +z and up is +y
const GUNK=[0,'knife','pistol','rifle','shotgun','bat','sniper','grenade'],GJ=AS.img[mob?'guns_s.json':'guns.json'];
const gunM=(()=>{const s=mob?'_s':'',r=photo(`guns_r${s}.webp`,0);return new T.MeshStandardMaterial({map:photo(`guns_c${s}.webp`),normalMap:photo(`guns_n${s}.webp`,0),roughnessMap:r,metalnessMap:r,roughness:1,metalness:1,color:'#fff',envMapIntensity:1.5})})();
// Shape of weapon k: level a is the full model (computers only), b has fewer triangles. part: only that moving piece
const gunG=(()=>{const B=AS.img[mob?'guns_s.bin':'guns.bin'],C={};return(k,l='b',part='')=>{const e=GJ[GUNK[k]];if(!e[l])l='b';const id=k+l+part;if(C[id])return C[id];const q=e[l],g=new T.BufferGeometry,I=new Uint16Array(B,q.i,q.t*3);
  if(part){const r=e.g[part],b=gunG(k,l);for(const n of['position','normal','uv'])g.setAttribute(n,b.attributes[n]);g.setIndex(new T.BufferAttribute(I.slice(r[0]*3,(r[0]+r[1])*3),1));return C[id]=g}
  const n=q.v,u=new Uint16Array(B,q.o,n*8),s=new Int8Array(B,q.o,n*16),P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Uint16Array(n*2);for(let i=0;i<n;i++){for(let j=0;j<3;j++){P[i*3+j]=e.lo[j]+u[i*8+j]/65535*e.sz[j];N[i*3+j]=s[i*16+8+j]/127}U[i*2]=u[i*8+6];U[i*2+1]=65535-u[i*8+7]}
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2,true));g.setIndex(new T.BufferAttribute(I.slice(),1));return C[id]=g}})();
// The petrol bomb and the rocket launcher are our own models from the prop pack; the rocket in the launcher is a part of its own
const OWNM={8:['molo'],9:['rpg','rkt']},ownL={molo:[],rpg:[],rkt:[]},RKZ=.362,ownMesh=k=>{const g=new T.Group;g.pt={};for(const n of OWNM[k]){const m=new T.Mesh(prG(n),prM);m.castShadow=true;m.frustumCulled=false;g.add(m);g.pt[n]=m;ownL[n].push(m)}return g},gunFine=(k,g)=>{prC[k]=g;for(const m of ownL[k])m.geometry=g;ownL[k].length=0};
// Muzzle, and for the long ones where the left hand goes: metres ahead of the right hand, height of the middle, half thickness, how far back the stock ends, sh: it lies on the shoulder, sk: how far in from the shoulder joint
const WPN=[null,{mz:[0,0,.22]},{mz:[0,.0576,.15]},{mz:[0,.0815,.54],l:[.232,.0815,.03],b:.27},{mz:[0,.0502,.72],l:[.405,.0165,.0235],b:.29},{mz:[0,.3,.45]},{mz:[0,.06,.755],l:[.235,.028,.024],b:.28},{mz:[0,0,.03]},{mz:[0,0,.03]},{mz:[0,.112,.42],l:[.235,.112,.036],b:.2,sh:1,sk:.05}];
// The one you carry yourself, with a slide, a pump and a magazine that move
const gunMesh=(k,l='b')=>{if(OWNM[k])return ownMesh(k);const g=new T.Group,e=GJ[GUNK[k]],L=e.g&&e[l]?Object.keys(e.g):[''];g.pt={};for(const p of L){const m=new T.Mesh(gunG(k,l,p),gunM);m.castShadow=true;m.frustumCulled=false;g.add(m);g.pt[p]=m}return g};
P.gun=WPN.map((w,k)=>{if(!w)return null;const g=gunMesh(k,'a');g.matrixAutoUpdate=false;g.visible=false;if(k==8)g.pt.molo.position.x=.031;if(k==1){const b=g.children[0];g.blade=b.material=gunM.clone()}scene.add(g);return g});
// Slide, pump and magazine of the weapon in your hands. u: how far a reload is (0 when not reloading)
function gunParts(g,k,dt,u){const p=g.pt,empty=!P.clip[k]&&!ARMS[k].melee;g.sl=max(0,(g.sl||0)-dt*(k==6?0:11));if(p.slide)p.slide.position.z=-(k==2?(empty&&!u||u>0&&u<.86?.024:min(1,g.sl*2)*.026):k==3?min(1,g.sl*2)*.05:k==6?0:0);
  if(k==4||k==6){const t=g.pm>0?1-g.pm:0;g.pm=max(0,(g.pm||0)-dt/.42);const b=t>0?ez(t/.42)*(1-ez((t-.52)/.48)):0;g.bk=b;if(p.pump)p.pump.position.z=-b*.075;if(p.slide)p.slide.position.z=-b*(k==4?.06:.075)}
  if(k==9){const b=u>0?1-ss(.5,.78,u):0;g.rz=b*.34;p.rkt.position.set(0,.112,RKZ+g.rz);p.rkt.visible=P.clip[9]>0||u>.42;return}
  if(p.mag){const d=u>0?ss(.16,.3,u)*(1-ss(.52,.68,u)):0;p.mag.position.set(0,-d*.24,-d*.05);p.mag.visible=!(u>.3&&u<.5);if(!u)g.dm=0;else if(u>.3&&!g.dm){g.dm=1;if(!mob)dropMag(g,k)}}}
// The empty magazine falls to the ground
function dropMag(g,k){const q=gunG(k,'a','mag'),A=q.attributes.position,I=q.index;if(!q.bc){const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<I.count;i++)for(let j=0;j<3;j++){const v=A.array[I.getX(i)*3+j];lo[j]=min(lo[j],v);hi[j]=max(hi[j],v)}q.bc=lo.map((v,j)=>(v+hi[j])/2);q.be=lo.map((v,j)=>max(.006,(hi[j]-v)/2))}
  const m=new T.Mesh(q,gunM),G=new T.Group;m.keep=1;m.castShadow=true;m.position.set(-q.bc[0],-q.bc[1],-q.bc[2]);G.add(m);G.position.set(...q.bc).add(g.pt.mag.position).applyMatrix4(g.matrix);G.quaternion.setFromRotationMatrix(g.matrix);G.he=q.be;scene.add(G);toss(G,{vx:sin(P.md)*P.sp*.6+(random()-.5)*.5,vy:-.4,vz:cos(P.md)*P.sp*.6+(random()-.5)*.5,w:[(random()-.5)*5,(random()-.5)*5,(random()-.5)*5]})}
