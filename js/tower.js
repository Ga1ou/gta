// ---------- Towers ----------
// What turns the plain blocks into buildings: balconies with glass fronts, fins, pillars, ledges, rounded corners and plant on the roofs.
// All solid parts are one scaled cube drawn many times, all panes one scaled card. Nothing here uses the dice of the city plan
const TWR={B:[],G:[],R:[]},twB=(x,y,z,w,h,d,c)=>TWR.B.push([x,y,z,w,h,d,c]),twG=(x,y,z,w,h,a)=>TWR.G.push([x,y,z,w,h,a]);
const twMix=(c,d,k)=>'#'+new T.Color(c).lerp(new T.Color(d),k).getHexString();
// Footprint with rounded corners, one window wide per facet
const twRound=(W,D,r,e=0)=>{const o=[],n=3;for(const[sx,sz,a0]of[[1,1,0],[1,-1,PI/2],[-1,-1,PI],[-1,1,PI*1.5]])for(let i=0;i<=n;i++){const a=a0+i/n*PI/2;o.push([sx*(W/2-r)+sin(a)*(r+e),sz*(D/2-r)+cos(a)*(r+e)])}return o};
// Walls of one tier. Returns how it was built
function twBody(B,x,y,z,W,h,D,c,k,top){const fl=max(1,round(h/3.4)),fh=h/fl;
  if(mob){B.box(x,y,z,W,h,D,c,1,0);return}
  const u=hoR(),st=k==1?(u<.66?'b':'f'):'p',rd=k==1&&min(W,D)>13.8&&hoR()<.42;
  if(!rd)B.box(x,y,z,W,h,D,c,1,0);else{const o=floor(rnd()*8)/8,q=floor(rnd()*8)/8,C1=new T.Color(c),P2=twRound(W,D,6.3),v1=q+fl/8;for(let i=0;i<P2.length;i++){const a=P2[i],b=P2[(i+1)%P2.length],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);if(l<.2)continue;B.quad([[x+a[0],y,z+a[1]],[x+b[0],y,z+b[1]],[x+b[0],y+h,z+b[1]],[x+a[0],y+h,z+a[1]]],[-dz/l,0,dx/l],C1,[o,q,o+max(1,round(l/3.3))/8,v1])}}
  const wh=pick2(['#f4f2ec','#f7efe4','#eef1f0','#f3e6df']);
  if(st=='b'&&rd){TWR.R.push({x,y,z,W,D,fh,fl,c:wh});return rd}
  if(st=='b'){const s=hoR()<.45?0:hoR()<.55?1:2,dp=1.3;for(let f=1;f<fl;f++){const Y=y+f*fh;for(let e=0;e<4;e++){const ax=e<2,L=(ax?W:D)-1.5,off=(ax?D:W)/2,sg=e%2?-1:1,put=(m,w)=>{const px=ax?x+m:x+sg*(off+dp/2),pz=ax?z+sg*(off+dp/2):z+m,H1=1.02;twB(px,Y-.1,pz,ax?w:dp,.2,ax?dp:w,wh);const fx=ax?px:x+sg*(off+dp-.05),fz=ax?z+sg*(off+dp-.05):pz;twB(fx,Y+H1,fz,ax?w:.06,.05,ax?.06:w,'#cfd4d4');twG(fx,Y+.12+.44,fz,w-.06,.84,ax?0:PI/2);for(const t of[-1,1]){const qx=ax?px+t*(w/2-.04):px,qz=ax?pz:pz+t*(w/2-.04);twB(qx,Y+H1,qz,ax?.05:dp,.05,ax?dp:.05,'#cfd4d4');twG(qx,Y+.12+.44,qz,dp-.06,.84,ax?PI/2:0)}};
      if(s==0||s==1&&ax)put(0,L);else if(s==1)put((f%2?1:-1)*0,min(L,6.6));else put(((f+e)%2?-1:1)*L/4,L/2)}}return rd}
  // Offices: fins of metal on glass, pillars and ledges on plaster
  const nx=max(1,round(W/3.3)),nz=max(1,round(D/3.3)),t=st=='f'?[.09,.42,twMix('#c9d0d2','#ffffff',hoR()*.5)]:[.62,.34,twMix(c,'#ffffff',.55)],step=st=='f'?1:2;
  if(!rd){for(const s of[-1,1]){for(let i=0;i<=nx;i+=step)twB(x-W/2+i*W/nx,y+h/2,z+s*(D/2+t[1]/2-.02),t[0],h,t[1],t[2]);for(let i=0;i<=nz;i+=step)twB(x+s*(W/2+t[1]/2-.02),y+h/2,z-D/2+i*D/nz,t[1],h,t[0],t[2])}}
  for(let f=st=='f'?6:4;f<fl;f+=st=='f'?6:4)twB(x,y+f*fh,z,W+(rd?.1:t[1]*2+.12),st=='f'?.5:.34,D+(rd?.1:t[1]*2+.12),t[2]);return rd}
// Flat roof edge for rounded towers
const twSlab=(B,x,y,z,W,D,h,c)=>{rnd();rnd();const P2=twRound(W,D,6.3,.25),C1=new T.Color(c),n=P2.length;for(let i=0;i<n;i++){const a=P2[i],b=P2[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)||1;B.quad([[x+a[0],y,z+a[1]],[x+b[0],y,z+b[1]],[x+b[0],y+h,z+b[1]],[x+a[0],y+h,z+a[1]]],[-dz/l,0,dx/l],C1);B.tri([[x,y+h,z],[x+a[0],y+h,z+a[1]],[x+b[0],y+h,z+b[1]]],[0,1,0],C1);B.tri([[x,y,z],[x+b[0],y,z+b[1]],[x+a[0],y,z+a[1]]],[0,-1,0],C1)}};
// A line of neon round the edge of a roof
const twNeon=(x,y,z,w,d,c,rd)=>{rnd();rnd();const C1=new T.Color(c),P2=rd?twRound(w-.5,d-.5,6.3,.3):[[w/2,d/2],[w/2,-d/2],[-w/2,-d/2],[-w/2,d/2]],n=P2.length;for(let i=0;i<n;i++){const a=P2[i],b=P2[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)||1,nx=-dz/l,nz=dx/l,o=.16,v=(p,e,h)=>[x+p[0]+nx*e,y+h,z+p[1]+nz*e];neon.quad([v(a,.02,0),v(b,.02,0),v(b,.02,.2),v(a,.02,.2)],[nx,0,nz],C1);neon.quad([v(a,.02,.2),v(b,.02,.2),v(b,-o,.2),v(a,-o,.2)],[0,1,0],C1);neon.quad([v(b,-o,0),v(a,-o,0),v(a,-o,.2),v(b,-o,.2)],[-nx,0,-nz],C1)}};
const pick2=L=>L[floor(hoR()*L.length)];
// Lifts, coolers, pipes, rails and masts on a flat roof
function twRoof(x,y,z,W,D,c){if(mob||min(W,D)<5)return;const g='#aeb4b4',w=W-1.2,d=D-1.2;for(const s of[-1,1]){twB(x,y+.45,z+s*(D/2-.12),W,.9,.24,c);twB(x+s*(W/2-.12),y+.45,z,.24,.9,D-.48,c)}const hx=x+hoF(-w*.15,w*.15),hz=z+hoF(-d*.15,d*.15);twB(hx,y+1.5,hz,min(5,w*.42),3,min(4,d*.4),twMix(c,'#ffffff',.3));twB(hx,y+3.08,hz,min(5,w*.42)+.4,.16,min(4,d*.4)+.4,g);
  for(let i=0,n=2+floor(hoR()*4);i<n;i++){const a=hoF(-w*.4,w*.4),b=hoF(-d*.4,d*.4);if(abs(a-(hx-x))<min(5,w*.42)/2+1.3&&abs(b-(hz-z))<min(4,d*.4)/2+1.3)continue;const q=hoF(1.3,2.3),e=hoF(1.1,1.7);twB(x+a,y+.25,z+b,q*.9,.5,e*.9,'#6f7575');twB(x+a,y+.5+e*.42,z+b,q,e*.84,e,'#cfd2cf');twB(x+a,y+.5+e*.86,z+b,q*.72,.10,e*.72,'#3a3f40');twB(x+a+q*.5,y+.3,z+b,hoF(.8,2.4),.18,.18,g)}
  if(hoR()<.5)twB(x+hoF(-w*.4,w*.4),y+3.4,z+hoF(-d*.4,d*.4),.09,hoF(5,9),.09,'#dfe2e2')}
function twAfter(){if(!TWR.B.length&&!TWR.R.length)return;const q=new T.Quaternion,p=new T.Vector3,s=new T.Vector3,m=new T.Matrix4,Yx=new T.Vector3(0,1,0),cu=new T.BoxGeometry(1,1,1),cd=new T.PlaneGeometry(1,1),bm=detail(new T.MeshStandardMaterial({roughness:.78,envMapIntensity:.45}),'.42','2.6','.35'),gm=new T.MeshStandardMaterial({color:'#8fb4ba',roughness:.06,metalness:.25,transparent:true,opacity:.34,envMapIntensity:1.5,side:2,depthWrite:false});gm.forceSinglePass=true;
  const mk=(L,g,mt,f,cast)=>{for(const A of byArea(L,170,o=>o[0],o=>o[2])){const I=inst(g,mt,A.length,cast);A.forEach((o,i)=>{f(o);I.setMatrixAt(i,m);if(o[6])I.setColorAt(i,new T.Color(o[6]))});I.receiveShadow=true;cullable(I)}};
  mk(TWR.B,cu,bm,o=>m.compose(p.set(o[0],o[1],o[2]),q.identity(),s.set(o[3],o[4],o[5])),1);mk(TWR.G,cd,gm,o=>m.compose(p.set(o[0],o[1],o[2]),q.setFromAxisAngle(Yx,o[5]),s.set(o[3],o[4],1)),0);
  // Balconies that run all the way round a tower with rounded corners: one floor, repeated
  for(const r of TWR.R){const A=twRound(r.W,r.D,6.3,-.05),B=twRound(r.W,r.D,6.3,1.35),n=A.length,P1=[],N1=[],quad=(a,b,c,d,nn)=>{for(const k of[a,b,c,a,c,d]){P1.push(...k);N1.push(...nn)}},P2=[],N2=[];for(let i=0;i<n;i++){const j=(i+1)%n,a=A[i],b=A[j],c=B[i],d=B[j],dx=d[0]-c[0],dz=d[1]-c[1],l=hypot(dx,dz)||1,o=[-dz/l,0,dx/l],v=(t,y)=>[t[0],y,t[1]];quad(v(c,0),v(d,0),v(b,0),v(a,0),[0,1,0]);quad(v(a,-.2),v(b,-.2),v(d,-.2),v(c,-.2),[0,-1,0]);quad(v(c,-.2),v(d,-.2),v(d,0),v(c,0),o);quad(v(c,1.0),v(d,1.0),v(d,1.06),v(c,1.06),o);const e=[c[0]*.995,c[1]*.995],f=[d[0]*.995,d[1]*.995];quad(v(c,1.06),v(d,1.06),v(f,1.06),v(e,1.06),[0,1,0]);for(const k of[v(c,.1),v(d,.1),v(d,.98),v(c,.1),v(d,.98),v(c,.98)]){P2.push(...k);N2.push(...o)}}
    const G=(P1,N1)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setAttribute('normal',new T.Float32BufferAttribute(N1,3));return g};for(const[g,mt,cast]of[[G(P1,N1),bm,1],[G(P2,N2),gm,0]]){const I=inst(g,mt,r.fl-1,cast);for(let f=1;f<r.fl;f++){I.setMatrixAt(f-1,m.makeTranslation(r.x,r.y+f*r.fh,r.z));if(mt==bm)I.setColorAt(f-1,new T.Color(r.c))}I.receiveShadow=true;cullable(I)}}
  TWR.B=TWR.G=TWR.R=null}
