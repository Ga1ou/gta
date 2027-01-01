// ---------- Title pictures ----------
// Behind the title the camera drifts through the best corners of the island. Every shot has its own hour and its own people; a short black moment hides the change.
// Put people and traffic around a place at once. Only for moments when nobody is watching; lo is how close they may come
let crowdIn=0;const scatter=(x,z,lo)=>{for(const p of peds){if(p.npc||p.shop||p.down)continue;if(p.bc)p.bc.n=0;else{p.i=-1;p.X=undefined}}FOLK.first=1;crowdIn=lo;for(const c of cars)if(c.mode=='ai'&&!c.home)place(c,x,z,lo+5,150)};
const TTL=(()=>{const W=-H,o0=[rc(4)-11.8,rc(5)+29],tf=document.getElementById('tf'),S=[
  // hour, seconds, where the people are, camera from and to, looking from and to, angle
  [18.1,9,[W-57,-60],[W-55,1.9,-12],[W-53,2.6,-32],[W-19,21,-125],[W-20,23,-125],50],
  [19.3,9,[W-12,60],[W-19,1.7,99],[W-17,2.2,83],[W+15,9,20],[W+15,10,12],46],
  [18.3,9,[H+17,H+17],[H+65,3.4,H+49],[H+55,5.2,H+63],[H+23,17,H+17],[H+23,18,H+17],46],
  [17.7,9,[-40,H+47],[-65,1.5,H+55],[-78,2,H+55],[-140,5,H+47],[-152,6.5,H+47],42],
  [19.45,9,o0,[o0[0]+1.6,1.5,o0[1]+13],[o0[0]+1.9,1.9,o0[1]+6],[o0[0]+16,7.5,o0[1]-80],[o0[0]+16,9,o0[1]-80],38],
  [18.5,10,[W-67,120],[W-150,10,160],[W-120,7.5,139],[W+3,15,20],[W+3,17,8],46]];
 let i=-1,t=0;const A=new T.Vector3,B=new T.Vector3,sky1=n=>{for(let k=0;k<n;k++)CLD.step()};
 const cut=k=>{const s=S[k];i=k;t=0;hour=s[0];P.x=s[2][0];P.z=s[2][1];P.y=0;P.gy=max(0,roofAt(P.x,P.z,1));P.sw=0;cam.position.set(...s[3]);scatter(P.x,P.z,4);envH=-9;daylight(P.x,P.z);sky1(CLD.on>=1?82:mob?110:210);tf.style.opacity=0};
 return{step(rt){if(i<0||t>S[i][1])cut((i+1)%S.length);t+=rt;const s=S[i],u=t/s[1];if(s[1]-t<.85)tf.style.opacity=1;hour=s[0];WX.t=max(WX.t,300);
   A.fromArray(s[3]).lerp(B.fromArray(s[4]),u);cam.position.copy(A);A.fromArray(s[5]).lerp(B.fromArray(s[6]),u);yaw=atan2(A.x-cam.position.x,A.z-cam.position.z);cam.up.set(0,1,0);cam.lookAt(A);if(cam.fov!=s[7]){cam.fov=s[7];cam.updateProjectionMatrix()}},
  // Back to the street where the day begins
  end(){tf.remove();P.x=o0[0];P.z=o0[1];P.y=0;P.gy=max(0,roofAt(P.x,P.z,1));P.sw=0;P.h=P.md=yaw=PI;hour=10.6;first=true;envH=-9;cam.position.set(P.x,2,P.z+6);scatter(P.x,P.z,9);daylight(P.x,P.z);if(i>=0)sky1(82)}}})();
