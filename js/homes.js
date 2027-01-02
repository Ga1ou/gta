// ---------- Houses and the dress of the fronts ----------
// The walls are boxes with photographed brick and plaster. Around them come tiled roofs with eaves and gutters, cornices, doors, window frames,
// porches, balconies, fire escapes, shutters, air conditioners and gardens. They have random numbers of their own, so the streets stay as they were.
const hoR=(()=>{let s=77551;return()=>(s=s*16807%2147483647)/2147483647})(),hoF=(a,b)=>a+hoR()*(b-a),hoP=a=>a[floor(hoR()*a.length)],HOM={st:[],gap:[],fence:[],L:[],pv:[],X:[]};
// Wall colours that lead the shader to the wanted wall: brick, white brick or plaster
const hoWall=(hex,a,b)=>{const c=new T.Color(hex);for(let k=0;k<80;k++){const v=[c.r,c.g,c.b].map(q=>floor(q*255+.5)),p=(v[0]*.3371+v[1]*.7213+v[2]*.4547)%1;if(p>a+.02&&p<b-.02)break;c.b=min(.99,(v[2]+1.01)/255)}return c},
 hoWalls=[...['#a9725f','#9a6450','#b0806a'].map(c=>[hoWall(c,0,.42),0]),...['#efe4d8','#dcd8cf'].map(c=>[hoWall(c,.42,.68),1]),...['#ebe7dd','#e6dac6','#d5dbd5','#c8d3d8','#e4d0c4','#d8d2c6','#bcc6b8','#dcbfa4','#c99a80'].map(c=>[hoWall(c,.68,1),2])],
 hoPaint=['#1b2120','#c9c3b4','#dedace','#4d3122','#22362d','#6f2c21','#2a3c50','#8b8f8c'].map(c=>new T.Color(c)),hoDoor=['#7a2a1e','#1f4a46','#24405e','#5b3a24','#d8b25a','#20262a','#e6e1d4','#3f5b3c'].map(c=>new T.Color(c)),hoWhite=new T.Color('#fff'),hoTrim='#dedad0';
// One side of a box: u to the right as seen from the street, v away from the wall
const hoFace=(x,z,nx,nz,D)=>{const H=atan2(nx,nz),K0=round(cos(H)),S0=round(sin(H));return{H,nx,nz,at:(u,v)=>[x+u*K0+(D+v)*S0,z-u*S0+(D+v)*K0],n:(a,b,c)=>[a*K0+c*S0,b,-a*S0+c*K0]}},
 hoQ=(B,F,p,n,c,uv)=>B.quad(p.map(([u,y,v])=>{const[X,Z]=F.at(u,v);return[X,y,Z]}),F.n(...n),c,uv),
 hoB=(B,F,u,y,v,su,sy,sv,c,top=1)=>{const[X,Z]=F.at(u,v+sv/2);F.nx?B.box(X,y,Z,sv,sy,su,c,0,top):B.box(X,y,Z,su,sy,sv,c,0,top)},
 // wall without windows, in the same brick or plaster
 hoUV=[.001,.001,.001,.001],hoWQ=(F,p,n,c)=>hoQ(fb[0],F,p,n,c,hoUV),hoWB=(F,u,y,v,su,sy,sv,c)=>{const a=u-su/2,b=u+su/2,e=v+sv,t=y+sy;hoWQ(F,[[a,y,e],[b,y,e],[b,t,e],[a,t,e]],[0,0,1],c);hoWQ(F,[[b,y,e],[b,y,v],[b,t,v],[b,t,e]],[1,0,0],c);hoWQ(F,[[a,y,v],[a,y,e],[a,t,e],[a,t,v]],[-1,0,0],c);hoWQ(F,[[a,t,e],[b,t,e],[b,t,v],[a,t,v]],[0,1,0],c)};
// Frame, cage or rain cover over the window that the wall shader draws in a cell
const hoG=[-.815,.568,.815,2.027],hoWin=(k,F,u,y,cw,fh,c)=>{const sx=(.56*cw-.05)/(hoG[2]-hoG[0]),sy=(.59*fh-.05)/(hoG[3]-hoG[1]),[X,Z]=F.at(u,0);pxAt(k,X,y+.22*fh+.025-hoG[1]*sy,Z,F.H,sx,sy,1,c)},
 hoPut=(k,F,u,y,v,s=1,c,h=0,sy=s,sz=s)=>{const[X,Z]=F.at(u,v);pxAt(k,X,y,Z,F.H+h,s,sy,sz,c)};
const hoSides=[[0,1],[1,0],[0,-1],[-1,0]];
// Cornice along some sides of a flat roof: corner pieces where two sides meet, ends where they stop
function hoCrown(x,z,w,d,y,N1,c){const has=(a,b)=>N1.some(q=>q[0]==a&&q[1]==b);for(const[nx,nz]of N1){const L=nx?d:w,F=hoFace(x,z,nx,nz,(nx?w:d)/2),lf=F.n(-1,0,0),rt=F.n(1,0,0),cl=has(round(lf[0]),round(lf[2])),cr=has(round(rt[0]),round(rt[2]));let a=-L/2+.1,b=L/2-.1;if(cl){hoPut('crc',F,-L/2+2,y,0,1,c);a=-L/2+2}else hoPut('cre1',F,a,y,0,1,c);if(cr)b=L/2-2;else hoPut('cre2',F,b,y,0,1,c);const n=max(1,round((b-a)/3)),q=(b-a)/n;for(let i=0;i<n;i++)hoPut('crn',F,a+(i+1)*q,y,0,q/3,c,0,1,1);
  // the same outline in plain, for the distance and for phones
  const C0=c.clone().multiplyScalar(.62);hoB(pb,F,0,y+.02,0,L+.04,.2,.045,C0);hoB(pb,F,0,y+.22,0,L+.1,.3,.11,C0);hoB(pb,F,0,y+.52,0,L+.36,.2,.27,C0)}}
// Tiled hoSlope over one side; the ends can lean in (hip) or stand straight (gable)
const hoTile=1.8,hoSlope=(rk,F,hl,hr1,run,y0,y1,t)=>{const l=hypot(run,y1-y0),n=[0,run/l,(y1-y0)/l],o=hoR();rfB[rk].quad([[-hl,y0+t,run],[hl,y0+t,run],[hr1,y1+t,0],[-hr1,y1+t,0]].map(([u,y,v])=>{const[X,Z]=F.at(u,v);return[X,y,Z]}),F.n(...n),hoWhite,[0,0,1,1]);const U1=rfB[rk].u,k=U1.length-12,P4=[[-hl,0],[hl,0],[hr1,l],[-hl,0],[hr1,l],[-hr1,l]];P4.forEach(([a,b],i)=>{U1[k+i*2]=a/hoTile+o;U1[k+i*2+1]=b/hoTile})};
function house(x,z,ox,oz,qa,qb){const w=rr(9,11.5),d=rr(9,12),h=rr(4.5,7.5);pick(wallW);addRect(x,z,w,d,h+3);for(let i=0;i<6;i++)rnd();const keep=seed,R1=BM.off?{}:rects[rects.length-1];
  const fl=h<5.1?1:2,hw=fl>1?max(h,5.9):3.4,fh=hw/fl,yt=.15+hw,W=oz?w:d,D=oz?d:w,t=hoR(),form=fl>1&&t<.3?'flat':t<.58?'side':t<.8?'front':'hip',[c,ty]=form=='flat'&&hoR()<.6?hoP(hoWalls.filter(q=>!q[1])):hoP(hoWalls),rk=ty==0?(hoR()<.35?0:1):hoR()<.62?0:1,pt=hoP(ty==0?[hoPaint[1],hoPaint[2],hoPaint[0],hoPaint[4]]:[hoPaint[0],hoPaint[2],hoPaint[3],hoPaint[4],hoPaint[6],hoPaint[7]]),tr=form=='flat'?'#8d867a':hoTrim;
  fb[0].box(x,.15,z,w,hw,d,c,1,0,15);const F0=hoFace(x,z,ox,oz,D/2),Fs=hoSides.map(([a,b])=>hoFace(x,z,a,b,(a?w:d)/2));
  // plinth and a band between the floors
  pb.box(x,.15,z,w+.1,.34,d+.1,'#8a857b');if(fl>1)pb.box(x,.15+fh-.07,z,w+.07,.13,d+.07,ty==0?'#b9ae9c':tr);
  // ---- roof ----
  if(form=='flat'){pb.box(x,yt-.5,z,w-.02,.52,d-.02,'#5b5955');hoCrown(x,z,w,d,yt-.52,hoSides.filter(q=>q[0]!=-ox||q[1]!=-oz),pt);const Fb=hoFace(x,z,-ox,-oz,D/2);hoB(pb,Fb,0,yt-.02,-.2,W,.28,.22,tr);R1.h=yt+.05;
    if(hoR()<.8){const[X,Z]=F0.at(hoF(-2.5,2.5),-D*.62);pxAt('tank',X,yt+.02,Z,hoR()*6,1)}if(!mob)for(let i=0;i<2;i++)if(hoR()<.6){const[X,Z]=F0.at(-3+i*2,-D*.4);pxAt('ac',X,yt+.5,Z,hoR()<.5?0:PI/2,1.1)}}
  else{const ov=.52,T1=.11,ds=C=>new T.Color(C);
    if(form=='hip'){const A=w/2+ov,B=d/2+ov,m=min(A,B),rise=m*.5,y0=yt-.06;for(const F of[hoFace(x,z,0,1,0),hoFace(x,z,0,-1,0)])hoSlope(rk,F,A,max(0,A-B),B,y0,y0+rise*(B<=A?1:1),T1);for(const F of[hoFace(x,z,1,0,0),hoFace(x,z,-1,0,0)])hoSlope(rk,F,B,max(0,B-A),A,y0,y0+rise,T1);
      pb.box(x,y0-.14,z,A*2,.24,B*2,tr,0,0);pb.quad([[x-A,y0-.14,z-B],[x+A,y0-.14,z-B],[x+A,y0-.14,z+B],[x-A,y0-.14,z+B]],[0,-1,0],ds('#c9c4b8'));
      // caps on the hips and the ridge
      const yr=y0+rise+T1+.05,e=[max(0,A-B),max(0,B-A)];for(const a of[-1,1])for(const b of[-1,1]){const p=[x+a*A,y0+T1+.04,z+b*B],q=[x+a*e[0],yr,z+b*e[1]],l=hypot(q[0]-p[0],q[2]-p[2]),s=[-(q[2]-p[2])/l*.13,0,(q[0]-p[0])/l*.13],f=a*b>0?1:-1;rfB[rk].quad([[p[0]-s[0]*f,p[1]-.06,p[2]-s[2]*f],[p[0],p[1]+.03,p[2]],[q[0],q[1]+.03,q[2]],[q[0]-s[0]*f,q[1]-.06,q[2]-s[2]*f]],[-s[0]*f*4,.8,-s[2]*f*4],hoWhite,[.1,0,.2,1]);rfB[rk].quad([[p[0],p[1]+.03,p[2]],[p[0]+s[0]*f,p[1]-.06,p[2]+s[2]*f],[q[0]+s[0]*f,q[1]-.06,q[2]+s[2]*f],[q[0],q[1]+.03,q[2]]],[s[0]*f*4,.8,s[2]*f*4],hoWhite,[.1,0,.2,1])}
      R1.h=y0+rise*.8;for(const F of Fs){const L=F.nx?d:w,n=round((L+ov*2)/1.5);for(let i=0;i<n;i++)hoPut('gut',F,-L/2-ov+(i+.5)*(L+ov*2)/n,y0-.44,ov+.13,(L+ov*2)/n/1.51,null,0,.8,.42)}}
    else{// two slopes; the ridge runs along the street or towards it
      const F=form=='side'?F0:hoFace(x,z,oz,ox,W/2),L=form=='side'?W:D,S1=form=='side'?D:W,rise=S1/2*hoF(.5,.66),e=.42,hl=L/2+e,y0=yt-ov*rise/(S1/2),run=S1/2+ov;
      for(const s of[1,-1]){const G=hoFace(x,z,F.nx*s,F.nz*s,0),l=hypot(S1/2,rise),sn=rise/l,cs=S1/2/l;hoSlope(rk,G,hl,hl,run,y0,yt+rise,T1);
        hoQ(pb,G,[[-hl,y0-.13,run],[hl,y0-.13,run],[hl,y0+T1,run],[-hl,y0+T1,run]],[0,0,1],ds(tr));// eaves board and the boards below
        hoQ(pb,G,[[-hl,yt-.05,S1/2],[hl,yt-.05,S1/2],[hl,y0-.13,run],[-hl,y0-.13,run]],[0,-cs,-sn],ds('#c4bfb3'));
        for(const k of[-1,1]){const q=[[k*hl,y0-.17,run],[k*hl,yt+rise-.17,0],[k*hl,yt+rise+T1+.03,0],[k*hl,y0+T1+.03,run]];hoQ(pb,G,k>0?q:[q[1],q[0],q[3],q[2]],[k,0,0],ds(tr));const i=k*(hl-.05),p=[[i,y0-.17,run],[i,yt+rise-.17,0],[i,yt+rise+T1,0],[i,y0+T1,run]];hoQ(pb,G,k<0?p:[p[1],p[0],p[3],p[2]],[-k,0,0],ds('#b5b0a4'));
          const a=k*L/2,u1=min(a,k*hl),u2=max(a,k*hl);hoQ(pb,G,[[u1,yt+rise-.03,0],[u2,yt+rise-.03,0],[u2,y0-.03,run],[u1,y0-.03,run]],[0,-cs,-sn],ds('#bdb8ac'));
          const g=[[a,yt-.02,S1/2],[a,yt-.02,0],[a,yt+rise-.02,0]].map(([u,y,v])=>{const[X,Z]=G.at(u,v);return[X,y,Z]});fb[0].tri(k>0?g:[g[1],g[0],g[2]],G.n(k,0,0),c)}
        const n=round(hl*2/1.5);for(let i=0;i<n;i++)hoPut('gut',G,-hl+(i+.5)*hl*2/n,y0-.43,run+.07,hl*2/n/1.51,null,0,.8,.42);
        rfB[rk].quad([[-hl-.02,yt+rise+T1-.05,.17],[hl+.02,yt+rise+T1-.05,.17],[hl+.02,yt+rise+T1+.07,0],[-hl-.02,yt+rise+T1+.07,0]].map(([u,y,v])=>{const[X,Z]=G.at(u,v);return[X,y,Z]}),G.n(0,.9,.43),hoWhite,[0,.1,hl/.9,.2])}
      // vent in each gable end
      for(const s of[1,-1]){const q=F.n(s,0,0),G=hoFace(x,z,round(q[0]),round(q[2]),L/2);hoB(pb,G,0,yt+rise*.3,0,.86,1.02,.05,tr);hoB(pb,G,0,yt+rise*.3+.08,.03,.68,.84,.03,'#4b4842');for(let i=0;i<7;i++)hoB(pb,G,0,yt+rise*.3+.11+i*.115,.05,.66,.06,.03,tr)}
      R1.h=yt+rise*.85}
    // chimney
    if(hoR()<.55){const[X,Z]=F0.at(hoP([-1,1])*W*.27,-D*hoF(.55,.72)),Fc=hoFace(X,Z,0,1,-.36),cb=ty==2&&hoR()<.4?c:hoWalls[0][0],top=max(R1.h+1.1,yt+2.6);hoWB(Fc,0,yt-.2,0,.84,top-yt,.72,cb);pb.box(X,top-.2,Z,.98,.12,.86,'#9a958a');pb.box(X,top-.02,Z,.74,.1,.62,'#8d877c');for(const a of[-.18,.18])pb.box(X+a,top+.06,Z,.22,.42,.22,'#8a4a2f')}
    for(const s of[-1,1]){const n=round(hw/1.15);for(let i=0;i<n;i++)hoPut('pip',F0,s*(W/2-.14),.15+i*hw/n*.97,.1,.6,null,0,hw/n*.97,.6)}}
  // ---- openings ----
  const cage=!mob&&hoR()<.24,cover=!cage&&hoR()<.3,wk=form=='flat'?hoP(['win1','win2']):ty==0?hoP(['win2','win4']):hoP(['win4','win4','win2']),covC=hoP(['#5c7f76','#8a9196','#9a4a34','#b8b2a2'].map(q=>new T.Color(q))),n0=max(1,round(W/3.3)),dq=n0%2?(n0-1)/2:1+floor(hoR()*2),du=-W/2+(dq+.5)*W/n0,porch=mob||hoR()<(form=='flat'?.28:.5);
  for(const F of Fs){const L=F.nx?d:w,n=max(1,round(L/3.3)),cw=L/n,fr=F.nx==ox&&F.nz==oz;for(let f=0;f<fl;f++)for(let q=0;q<n;q++){if(fr&&!f&&q==dq)continue;const u=-L/2+(q+.5)*cw,y=.15+f*fh;hoWin(f&&wk=='win1'?'win2':wk,F,u,y,cw,fh,pt);if(cage&&(fr||hoR()<.5))hoWin('grl',F,u,y,cw,fh,hoP([hoPaint[2],hoPaint[7]]));else if(cover&&(form=='flat'||f<fl-1||fl<2&&0)&&(fr||hoR()<.5))hoWin('awn',F,u,y,cw,fh,covC);
      if(!fr&&hoR()<.13||fr&&f&&hoR()<.1)hoPut(hoR()<.4?'acr':'ac',F,u+(fr?0:cw*.5)*(q<n-1?1:0),y+(fr?.22*fh-.42:.22*fh+.5),0)}}
  // wall behind the door, then the door itself
  {let tall=0;const cw=W/n0,a=.28*cw+.07;hoWQ(F0,[[du-a,.15,.018],[du+a,.15,.018],[du+a,.15+.84*fh,.018],[du-a,.15+.84*fh,.018]],[0,0,1],c);const dc=hoP(hoDoor);
   if(porch){const k=form=='flat'||hoR()<.35?'porchb':'porcha';if(k=='porcha'||fh<3.1)tall=1;hoPut(k,F0,du,.15,0,1,dc)}else{const k=hoP(['dor1','dor2']);hoB(pb,F0,du,.15,0,k=='dor1'?2.5:2,.17,1.15,'#a7a196');hoB(pb,F0,du,.15,1.15,k=='dor1'?1.9:1.5,.085,.34,'#a7a196');hoPut(k,F0,du,.32,.018,1,hoR()<.5?dc:pt,0,1.02,1);hoPut('lit',F0,du+(k=='dor1'?1.35:1.05),2.5,.02,.8)}
   if(fl>1&&!tall&&form!='flat'&&hoR()<.5)hoPut('balc',F0,du,.15+fh+.1,0,min(1.1,cw/3.1),hoP([hoPaint[0],hoPaint[2],hoPaint[7]]),0,1,1)}
  // ---- garden ----
  const ed=23-15.5-D/2,Fq=(k,u,v,s,y=.17)=>hoPut(k,F0,u,y,v,s,null,hoR()*6.3);{const[A,B]=[F0.at(du-.75,1.3),F0.at(du+.75,ed+.05)],x0=min(A[0],B[0]),x1=max(A[0],B[0]),z0=min(A[1],B[1]),z1=max(A[1],B[1]);pave.quad([[x0,.178,z1],[x1,.178,z1],[x1,.178,z0],[x0,.178,z0]],[0,1,0],new T.Color('#e9e2d4'),[x0/2.2,z1/2.2,x1/2.2,z0/2.2]);HOM.pv.push([x0-.03,z0-.03,x1+.03,z1+.03]);const s1=porch?1.52:1.3,[a0,b0]=F0.at(du-s1,-.1),[a1,b1]=F0.at(du+s1,porch?1.28:1.2);HOM.pv.push([min(a0,a1),min(b0,b1),max(a0,a1),max(b0,b1)])}
  if(!mob){for(const s of[-1,1]){const m=hoR();for(let u=1.75;u<W/2-.3;u+=hoF(.32,.6)){const q=hoR(),v=hoF(.28,.62);if(m<.4)Fq(q<.6?hoP(['gaz1','gaz2','gaz3']):'urs1',s*u,v,hoF(1.3,1.9));else if(m<.75)Fq(q<.55?hoP(['per1','per2']):q<.8?'roo2':'urs1',s*u,v,hoF(1.1,1.7))}}
   for(const s of[-1,1])if(hoR()<.5){const[X,Z]=F0.at(du+s*(porch?1.02:.92),porch?.95:.8);HOM.st.push([hoP(['pp1','pp2','pp2','pp4']),X,Z,hoR()*6,porch?.32:.32])}
   if(hoR()<.5){const[X,Z]=F0.at((hoR()<.5?-1:1)*(W/2+.55),-hoF(.8,2.6));HOM.st.push([hoR()<.6?'can':'canr',X,Z,F0.H+hoF(-.5,.5),.17])}
   for(const F of Fs){const L=F.nx?d:w;for(let u=-L/2;u<L/2;u+=hoF(.5,1.9)){if(F==F0||F.nx==ox&&F.nz==oz&&abs(u-du)<1.7)continue;hoPut('gr1',F,u,.165,hoF(.1,.22),hoF(.8,1.7),null,hoR()*6.3)}}
   const Fl=Fs[(hoSides.findIndex(q=>q[0]==ox&&q[1]==oz)+1)%4];if(hoR()<.4)hoPut('hose',Fl,-(Fl.nx?d:w)/2+.55,1.15,0);}
  // a picket fence instead of the hedge, and a drive with a covered car
  if(hoR()<.42)for(const s of[-1,1])for(let i=0;i<3;i++){const[X,Z]=F0.at(s*(2.75+i*2.02),ed-.25);HOM.fence.push([X,Z,F0.H]);HOM.gap.push({x:X,z:Z});if(!mob)for(let q=0;q<3;q++){const[A,B]=F0.at(s*(2.75+i*2.02)+hoF(-1,1),ed-.25+hoF(-.1,.12));pxAt('gr1',A,.165,B,hoR()*6.3,hoF(.9,1.8))}}
  // a drive next to the house, sometimes with a car under a cover
  if(!mob&&(ox?-ox*qb:oz*qa)<1&&hoR()<.3){const u=7.75,[A,B]=F0.at(u,ed-.02),[E2,G]=F0.at(u,-D+1),x0=min(A,E2)-abs(oz)*1.5,x1=max(A,E2)+abs(oz)*1.5,z0=min(B,G)-abs(ox)*1.5,z1=max(B,G)+abs(ox)*1.5;pave.quad([[x0,.179,z1],[x1,.179,z1],[x1,.179,z0],[x0,.179,z0]],[0,1,0],new T.Color('#b9b2a6'),[x0/9,z1/9,x1/9,z0/9]);HOM.pv.push([x0,z0,x1,z1]);for(const q of[6.4,7.75,9.1]){const[X,Z]=F0.at(q,ed-.45);HOM.gap.push({x:X,z:Z})}if(hoR()<.62){const v=-hoF(2.6,4.6),[X,Z]=F0.at(u,v);pxAt('car',X,.18,Z,F0.H+(hoR()<.5?PI:0),1);for(const q of[-1.5,0,1.5]){const[a,b]=F0.at(u,v+q);addCirc(a,b,.92)}}}
  HOM.L.push({x,z,ox,oz,yt,W,D,form,ty,porch,wk,cage,cover,fl});seed=keep}
// Upper floors of a shop: frames, cornice, fire escape; below, closed shutters and rubbish next to them
function dressShop(x,z,w,d,h,k,a,b,c,bal){if(mob)return;const fl=max(1,round((h-4)/3.4)),fh=(h-4)/fl,N1=[];if(b)N1.push([0,b]);if(a)N1.push([a,0]);const br=(()=>{const q=new T.Color(c),v=[q.r,q.g,q.b].map(q=>floor(q*255+.5));return(v[0]*.3371+v[1]*.7213+v[2]*.4547)%1<.42})(),pt=hoP(br?[hoPaint[0],hoPaint[0],hoPaint[1],hoPaint[4]]:[hoPaint[0],hoPaint[2],hoPaint[3],hoPaint[6],hoPaint[5]]),wk=hoP(['win2','win2','win1','win4']);
  N1.forEach(([nx,nz],i)=>{const L=nx?d:w,F=hoFace(x,z,nx,nz,(nx?w:d)/2),n=max(1,round(L/3.3)),cw=L/n,m=max(1,round(L/5)),bw=L/m;
    if(k==0){const esc=!(bal&&!i)&&fl>1&&hoR()<(br?.42:.16)?floor(hoR()*max(1,n-2)):-9;for(let f=0;f<fl;f++)for(let q=0;q<n;q++){const u=-L/2+(q+.5)*cw,y=4+f*fh;hoWin(wk,F,u,y,cw,fh,pt);if(q==esc||q==esc+1)continue;if(hoR()<.07)hoWin('grl',F,u,y,cw,fh,hoPaint[7])}
      if(esc>=0){const u=-L/2+(esc+1)*cw;HOM.X.push(['esc',...F.at(u,0),F.H]);const s=(cw+1.9)/4.8;for(let f=0;f<fl;f++){const y=4+f*fh+.16*fh;hoPut('fep',F,u,y-.77,.02,s,null,0,1,1);hoPut('fer',F,u,y,.02,s,null,0,1,1);if(f<fl-1)hoPut('fes',F,u+(f%2?.35:-.35),y,.02,f%2?1:1,null,0,fh/4,1)}hoPut('fel',F,u+1.5,2.75,1.2,1,null,0,.52,1)}}
    for(let q=0;q<m;q++){if(hoR()>.2)continue;const u=-L/2+q*bw,g=hoR();HOM.X.push(['shut',...F.at(u+bw/2,0),F.H]);hoPut(g<.42?'sh1':g<.8?'sh1g':'sh2g',F,u+.336*bw,.47,.02,g<.8?(.548*bw+.16)/2.1:(.548*bw+.16)/1.6,null,0,g<.8?2.55/1.85:2.55/1.56,.8);hoPut(g<.5?'shd':'shdg',F,u+.805*bw,.16,.02,(.25*bw+.14)/1.08,null,0,1.15,.7);
      for(let e=floor(hoR()*4);e>0;e--){const[X,Z]=F.at(u+bw*hoF(.1,.6),hoF(.45,.9));HOM.st.push([hoP(['bag','bag','bag','box','box','canr']),X,Z,hoR()*6,.15])}}});
  hoCrown(x,z,w,d,h-.14,N1,br?pt:hoP([hoPaint[0],hoPaint[1],hoPaint[3],hoPaint[7]]))}
function dressTower(x,z,w,d,qa,qb){for(const[nx,nz]of[[0,qb],[qa,0]]){const L=nx?d:w,F=hoFace(x,z,nx,nz,(nx?w:d)/2),m=max(1,round(L/5)),bw=L/m,C4=['#b8392b','#0e6b66','#d8902f','#28507f','#5a2f3c','#3f5b3c','#2b3033'];for(let q=0;q<m;q++){const u=-L/2+(q+.5)*bw,t=hoR();if(t<.42){const a=hoP(C4),[X,Z]=F.at(u,0);awning(hoFace(X,Z,nx,nz,0),bw*.95,a,hoR()<.55?'#eee5d3':a,1.14)}
    if(mob)continue;if(t>.9){const u0=-L/2+q*bw,g=hoR();HOM.X.push(['shut',...F.at(u,0),F.H]);hoPut(g<.5?'sh1':'sh1g',F,u0+.336*bw,.52,.02,(.548*bw+.16)/2.1,null,0,2.9/1.85,.8);hoPut(g<.6?'shd':'shdg',F,u0+.805*bw,.16,.02,(.25*bw+.14)/1.08,null,0,1.33,.7)}else if(t>.8){const[X,Z]=F.at(u-bw*.44,.42);HOM.st.push(['vend',X,Z,F.H,.15,new T.Color(hoP(['#8e2a1f','#d9d6cc','#1e3358','#1d4a3b'])).toArray()])}else if(t>.66)for(const s of[-1,1]){const[X,Z]=F.at(u-bw*.5+bw*.805+s*.95,.4);HOM.st.push([hoP(['pp1','pp2','pp1']),X,Z,hoR()*6,.15])}}}}
// Cloth awning with stripes: hoSlope, front flap and sides
function awning(F,L,a,b,hs2=1){const C1=new T.Color(a),C2=new T.Color(b),n=max(4,round(L/.55)),y0=3.14*hs2,y1=2.68*hs2,v1=1.42,l=hypot(v1,y0-y1);for(let i=0;i<n;i++){const u=-L/2+i*L/n,e=u+L/n,c=i%2?C1:C2;hoQ(pb,F,[[u,y1,v1],[e,y1,v1],[e,y0,.03],[u,y0,.03]],[0,v1/l,(y0-y1)/l],c);hoQ(pb,F,[[u,y0-.02,.03],[e,y0-.02,.03],[e,y1-.02,v1],[u,y1-.02,v1]],[0,-v1/l,-(y0-y1)/l],c.clone().multiplyScalar(.7));hoQ(pb,F,[[u,y1-.24,v1+.01],[e,y1-.24,v1+.01],[e,y1,v1],[u,y1,v1]],[0,0,1],c);hoQ(pb,F,[[e,y1-.24,v1],[u,y1-.24,v1],[u,y1,v1-.01],[e,y1,v1-.01]],[0,0,-1],c.clone().multiplyScalar(.7))}
  for(const s of[-1,1]){const p=[[s*L/2,y1,v1],[s*L/2,y1-.02,.03],[s*L/2,y0,.03]].map(([u,y,v])=>{const[X,Z]=F.at(u,v);return[X,y,Z]});pb.tri(s>0?p:[p[1],p[0],p[2]],F.n(s,0,0),C1);pb.tri(s>0?[p[1],p[0],p[2]]:p,F.n(-s,0,0),C1)}}

// After the blocks are built: utility poles with their wires, flower beds and picnic tables in the parks
function hoAfter(){const keep=seed;const K9=new Map,WR=[],up=[['pol1',.3],['pol2',.75],['pol3',1]],PS=1.46,tp=[[-.5,5.66],[0,5.66],[.5,5.66],[-.27,4.56],[.27,4.56]];
  // one row per street, on the side where houses or shops stand
  const row=(ax,i)=>{const s=(i+ax)%2?1:-1,c0=rc(i)+s*(R/2+.75);for(let j=0;j<N;j++)for(const q of[-18,18]){const a=s>0?i:i-1,k=a<0||a>=N||(ax?DECO(j,a):DECO(a,j))?'':ax?kind(j,a):kind(a,j);if(k!='res'&&k!='mid'&&k!='park')continue;let x,z;for(const e of[0,1.5,-1.5,2.6,-2.6]){const m=rc(j)+C/2+q+e;x=ax?m:c0;z=ax?c0:m;if(!trees.some(q=>hypot(q.x-x,q.z-z)<1.25)&&!lamps.some(q=>hypot(q.x-x,q.z-z)<1.3))break}K9.set(ax+','+i+','+(j*2+(q>0?1:0)),{x,z,ax,k})}};for(let i=0;i<=N;i++){if(i%2==0)row(0,i);else row(1,i)}
  for(const[k,p]of K9){const t=hoR(),h=(p.ax?PI/2:0)+(hoR()<.5?PI:0);p.h=p.ax?PI/2:0;pxAt(up.find(q=>t<q[1])[0],p.x,.12,p.z,h,PS);addCirc(p.x,p.z,.16)}
  const pt=(p,[u,y])=>[p.x+u*PS*cos(p.h),.12+y*PS,p.z-u*PS*sin(p.h)];
  for(const[k,p]of K9){const[ax,i,j]=k.split(',').map(Number),q=K9.get(ax+','+i+','+(j+1));if(q)for(const t of tp)WR.push([pt(p,t),pt(q,t),t[1]>5?.55:.8]);
    // a line to the houses nearby
    if(p.k=='res'){const near=HOM.L.map(b=>{const F=hoFace(b.x,b.z,b.ox,b.oz,b.D/2),e=[-1,1].map(s=>F.at(s*(b.W/2-.4),.05)),c=e.sort((a,b)=>hypot(a[0]-p.x,a[1]-p.z)-hypot(b[0]-p.x,b[1]-p.z))[0];return[hypot(c[0]-p.x,c[1]-p.z),c,b.yt]}).filter(q=>q[0]<24).sort((a,b)=>a[0]-b[0]).slice(0,2);for(const[,c,y]of near)WR.push([pt(p,[hoF(-.2,.2),4.1]),[c[0],y-.35,c[1]],.35])}}
  {const P1=[],N1=[],X=[],n=mob?7:10,m=3;for(const[a,b,sag]of WR){const o=P1.length/3,dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)||1,sx=dz/l,sz=-dx/l;for(let i=0;i<=n;i++){const t=i/n,x=a[0]+dx*t,y=a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),z=a[2]+dz*t;for(let k=0;k<m;k++){const e=k/m*2*PI,r=.011,c=cos(e),s=sin(e);P1.push(x+sx*c*r,y+s*r,z+sz*c*r);N1.push(sx*c,s,sz*c)}}for(let i=0;i<n;i++)for(let k=0;k<m;k++){const A=o+i*m+k,B=o+i*m+(k+1)%m;X.push(A,B,B+m,A,B+m,A+m)}}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P1,3));g.setAttribute('normal',new T.Float32BufferAttribute(N1,3));g.setIndex(X);const w=new T.Mesh(g,new T.MeshStandardMaterial({color:'#15171a',roughness:.7}));w.frustumCulled=false;scene.add(w);HOM.wires=WR.length;if(mob)for(const p of K9.values()){pb.box(p.x,.1,p.z,.2,8.9,.2,'#6a5a48',0,0);pb.box(p.x,8.3,p.z,p.ax?.12:1.6,.12,p.ax?1.6:.12,'#55504a');pb.box(p.x,6.7,p.z,p.ax?.12:1,.12,p.ax?1:.12,'#55504a')}}
  HOM.poles=[...K9.values()];
  // parks
  if(!mob)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(kind(i,j)=='park'){const cx=rc(i)+C/2,cz=rc(j)+C/2,free=(x,z,r)=>!trees.some(q=>hypot(q.x-x,q.z-z)<r);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])for(const s of[-1,1]){let bed=0;for(let t=4.5;t<21.5;t+=hoF(.28,.46)){if(hoR()<.045)bed=hoP([0,1,2,3]);if(!bed)continue;const o=s*hoF(2.3,3.15),x=cx+a*t+b*o,z=cz+b*t+a*o;if(!free(x,z,.6))continue;pxAt(bed==1?hoP(['gaz1','gaz2','gaz3']):bed==2?'urs1':hoP(['per1','per2']),x,.165,z,hoR()*6.3,hoF(1.25,1.9))}}
    for(let q=0;q<5;q++){const x=cx+hoP([-1,1])*hoF(7,18),z=cz+hoP([-1,1])*hoF(7,18);if(free(x,z,2.4)&&!HOM.st.some(e=>e[0]=='pic'&&hypot(e[1]-x,e[2]-z)<5)){HOM.st.push(['pic',x,z,hoR()*6,.16]);HOM.pv.push([x-.5,z-.5,x+.5,z+.5])}}
    for(const t of trees)if(abs(t.x-cx)<23&&abs(t.z-cz)<23)for(let q=0;q<5;q++){const a=hoR()*6.3,r=.28*t.s+hoF(.05,.3);pxAt('gr1',t.x+cos(a)*r,.165,t.z+sin(a)*r,hoR()*6.3,hoF(1,2))}}
  seed=keep}
