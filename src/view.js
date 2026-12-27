/* ================= 3. DRAWING: kids, fields, camera ================= */
const T3=THREE,mats={},ramp=(()=>{const t=new T3.DataTexture(new Uint8Array([120,120,120,255,205,205,205,255,255,255,255,255]),3,1);t.magFilter=t.minFilter=T3.NearestFilter;t.needsUpdate=true;return t})();
const mat=c=>mats[c]||(mats[c]=new T3.MeshToonMaterial({color:c,gradientMap:ramp}));
const G={ball:new T3.SphereGeometry(1,20,14),lim:new T3.CylinderGeometry(.062,.052,1,8).translate(0,-.5,0),box:new T3.BoxGeometry(1,1,1),cyl:new T3.CylinderGeometry(1,1,1,16),cone:new T3.ConeGeometry(1,1,10),face:new T3.SphereGeometry(1.012,24,16,Math.PI/2-1,2,.75,1.6),half:new T3.SphereGeometry(1,20,12,0,6.2832,0,1.5),
 body:new T3.LatheGeometry([[0,0],[.17,0],[.2,.06],[.19,.25],[.13,.42],[.06,.46],[0,.46]].map(p=>new T3.Vector2(...p)),16),bat:new T3.LatheGeometry([[0,0],[.028,0],[.022,.03],[.024,.3],[.05,.62],[.052,.82],[.03,.88],[0,.89]].map(p=>new T3.Vector2(...p)),12).rotateX(Math.PI/2)};
const mesh=(g,c,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const m=new T3.Mesh(g,typeof c==='string'?mat(c):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
function faceMat(k){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),seed=k.n.charCodeAt(1)+k.n.length*7;
 const eye=(ex)=>{x.fillStyle='#fff';x.beginPath();x.ellipse(ex,112,25,31,0,0,7);x.fill();x.fillStyle='#2a1a22';x.beginPath();x.ellipse(ex+(ex<128?5:-5),116,13,17,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(ex+(ex<128?0:-10),109,5,0,7);x.fill()};
 x.fillStyle='#ff6a5040';for(const ex of[58,198]){x.beginPath();x.ellipse(ex,164,20,14,0,0,7);x.fill()}
 if(k.fr){x.fillStyle='#9c5a34aa';for(let i=0;i<10;i++){x.beginPath();x.arc((i%2?178:58)+Math.sin(i*5)*22,150+Math.cos(i*3)*12,3.4,0,7);x.fill()}}
 eye(86);eye(170);x.strokeStyle=k.hair;x.lineWidth=10;x.lineCap='round';const br=(seed%3-1)*7;x.beginPath();x.moveTo(62,72+br);x.lineTo(104,70-br);x.moveTo(152,70-br);x.lineTo(194,72+br);x.stroke();
 x.fillStyle='#00000026';x.beginPath();x.ellipse(128,146,11,8,0,0,7);x.fill();
 x.strokeStyle=x.fillStyle='#5e1f24';x.lineWidth=7;x.beginPath();if(seed%4===0){x.arc(128,168,26,.1,3.04);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(110,170,36,9)}else if(seed%4===1){x.arc(128,160,28,.35,2.8);x.stroke()}else if(seed%4===2){x.moveTo(106,186);x.quadraticCurveTo(134,196,154,176);x.stroke()}else{x.ellipse(128,186,12,10,0,0,7);x.fill()}
 if(k.gl){x.strokeStyle='#22303a';x.lineWidth=8;for(const ex of[84,172]){x.beginPath();x.arc(ex,113,38,0,7);x.stroke()}x.beginPath();x.moveTo(120,108);x.lineTo(136,108);x.stroke()}
 const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return new T3.MeshToonMaterial({map:t,transparent:true,gradientMap:ramp,polygonOffset:true,polygonOffsetFactor:-2})}
class Kid{
 constructor(id,tm){const k=this.k=typeof id==='object'?id:KIDS[id],T=TEAMS[tm];id=k.id||0;this.id=id;const g=this.g=new T3.Group(),b=this.b=new T3.Group();g.scale.setScalar(k.h*1.06);g.add(b);b.position.y=.36;
  const body=mesh(G.body,T.c,0,0,0,k.w,1,k.w);b.add(body);b.add(mesh(G.cyl,T.c2,0,.05,0,.202*k.w,.05,.202*k.w));
  const h=this.h=new T3.Group();h.position.y=.66;b.add(h);const R=.27;h.add(mesh(G.ball,k.skin,0,0,0,R,R*.96,R));h.add(mesh(G.ball,k.skin,R*.97,-.02,0,.055),mesh(G.ball,k.skin,-R*.97,-.02,0,.055));
  const f=new T3.Mesh(G.face,k.fm||(k.fm=faceMat(k)));f.scale.setScalar(R);h.add(f);
  const H=(x,y,z,s,sy,sz)=>h.add(mesh(G.ball,k.hair,x,y,z,s,sy,sz)),cap=(s=1.07,tilt=-.42)=>{const m=mesh(G.half,k.hair,0,.015,-.01,R*s);m.rotation.x=tilt;h.add(m)};
  cap(k.st==='buzz'?1.03:1.08);
  if(k.st==='tail'){H(0,.12,-.3,.09);H(0,-.02,-.38,.08,.17,.08)}
  if(k.st==='pig')for(const s of[-1,1]){H(s*.3,.06,-.05,.09);H(s*.37,-.06,-.05,.065,.12,.065)}
  if(k.st==='bun')H(0,.31,-.07,.12);
  if(k.st==='curly')for(let i=0;i<11;i++){const a=i*2.4,r=.1+.017*i;H(Math.cos(a)*r,.24-i*.008,Math.sin(a)*r-.05,.09)}
  if(k.st==='mess')for(let i=0;i<6;i++)H(-.16+i*.065,.22+(i%2)*.03,.1-(i%3)*.06,.08,.05,.11);
  if(k.st==='spike')for(let i=0;i<7;i++){const m=mesh(G.cone,k.hair,-.15+i*.05,.3,-.03-(i%2)*.09,.055,.2,.055);m.rotation.z=(.15-i*.05)*2.4;h.add(m)}
  if(k.st==='long'){H(0,-.12,-.17,.24,.26,.13)}
  if(k.st==='bowl'){const m=mesh(G.half,k.hair,0,-.005,-.005,R*1.12);m.rotation.x=-.22;h.add(m)}
  if(k.cap){const m=mesh(G.half,T.c,0,.05,0,R*1.1);m.rotation.x=-.12;h.add(m);const v=mesh(G.cyl,T.c2,0,.1,.24,.17,.02,.17);v.rotation.x=.12;h.add(v)}
  const L=(c,y)=>{const m=mesh(G.lim,c);m.position.y=y;return m};
  this.sh=[new T3.Vector3(-.15*k.w,.37,0),new T3.Vector3(.15*k.w,.37,0)];this.arm=[0,1].map(()=>{const m=L(k.skin,0);b.add(m);return m});this.hd=[0,1].map(()=>{const m=mesh(G.ball,k.skin,0,0,0,.068);b.add(m);return m});
  this.leg=[0,1].map(()=>{const m=mesh(G.lim,T.p,0,0,0,1.35,1,1.35);g.add(m);return m});this.ft=[0,1].map(()=>{const m=mesh(G.ball,'#fff',0,0,0,.075,.055,.12);g.add(m);return m});
  const gi=k.L?0:1;this.gi=gi;this.glove=mesh(G.ball,'#8a4a22',0,0,.02,1.9,2,1);this.hd[gi].add(this.glove);
  this.bat=new T3.Group();this.bat.rotation.order='YXZ';this.bat.add(mesh(G.bat,'#e2b06a'));b.add(this.bat);this.bat.visible=false;
  this.blob=new T3.Mesh(blobG,blobM);this.blob.position.y=.03;g.add(this.blob);
  this.H=[new T3.Vector3(-.3,.1,.1),new T3.Vector3(.3,.1,.1)];this.Ft=[new T3.Vector3(-.1,.05,0),new T3.Vector3(.1,.05,0)];this.ph=id*1.7;this.y=.36;this.lean=0;this.tw=0}
 put(x,z,face){this.g.position.set(x,0,z);if(face!=null){let d=(face-this.g.rotation.y)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;this.g.rotation.y+=d*.3}}
 pose(act,at,dt,o={}){const t=(this.ph+=dt),H=this.H,F=this.Ft,s=this.k.L?-1:1,th=1-this.gi,gl=this.gi;let y=.36,ln=0,tw=0,k=1-Math.exp(-dt*18),hop=0;const h=[[-.27,.1,.08],[.27,.1,.08]],f=[[-.1,.05,0],[.1,.05,0]];const sg=[-1,1];
  this.bat.visible=act==='bat';this.glove.visible=!!o.glove;
  if(act==='run'){const w=t*(o.spd||6)*2.3;for(let i=0;i<2;i++){const c=Math.sin(w+i*Math.PI);f[i]=[sg[i]*.08,.06+Math.max(0,Math.cos(w+i*Math.PI))*.2,c*.3];h[i]=[sg[i]*.27,.22+Math.abs(c)*.05,-c*.24]}y=.37+Math.abs(Math.sin(w))*.05;ln=.2;k=.6}
  else if(act==='ready'){y=.27;ln=.3;f[0][0]=-.19;f[1][0]=.19;h[0]=[-.15,.1,.3];h[1]=[.15,.1,.3];y+=Math.sin(t*3)*.012}
  else if(act==='squat'){y=.17;ln=.12;f[0]=[-.24,.05,.1];f[1]=[.24,.05,.1];h[gl]=[sg[gl]*.05,.3,.42];h[th]=[sg[th]*.24,.08,.1]}
  else if(act==='pitch'){const a=at/.75;k=.5;if(a<.5){h[0]=[-.06,.62,.2];h[1]=[.06,.62,.2];f[gl]=[sg[gl]*.05,.36,.2];tw=-sg[th]*-.5}else if(a<.93){h[th]=[sg[th]*.4,.52,-.32];h[gl]=[sg[gl]*.2,.35,.4];f[gl]=[sg[gl]*.1,.2,.4];tw=sg[th]*-.5}else{h[th]=[sg[th]*-.05,.15,.5];f[gl]=[sg[gl]*.1,.05,.42];f[th]=[sg[th]*.12,.12,-.32];ln=.5;tw=sg[th]*.5}}
  else if(act==='throw'){k=.6;if(at<.13){h[th]=[sg[th]*.4,.55,-.3];h[gl]=[sg[gl]*.15,.4,.4]}else{h[th]=[0,.25,.5];ln=.35}f[gl]=[sg[gl]*.1,.05,.3]}
  else if(act==='catch'){k=.5;const up=o.by==null?.4:clamp(o.by-.45,.02,.85);h[gl]=[sg[gl]*.08,up,.35];h[th]=[sg[th]*.1,up-.03,.3];if(up<.15){y=.24;ln=.4}}
  else if(act==='miss'){y=.2;ln=1.15;h[0]=[-.12,.5,.35];h[1]=[.12,.5,.35];f[0]=[-.12,.08,-.4];f[1]=[.12,.08,-.4]}
  else if(act==='cheer'){hop=Math.abs(Math.sin(t*8))*.25;h[0]=[-.3,.78,.05];h[1]=[.3,.78,.05]}
  else if(act==='bat'){const q=o.sw==null?-1:o.sw,z=q<0?0:clamp(q/.12,0,1),e=q<.12?0:clamp((q-.12)/.16,0,1);const ph=q<0?-2.15+Math.sin(t*2.5)*.06:lerp(lerp(-2.15,0,z*z),2.3,e),ti=q<0?1.05:lerp(1.05,o.tilt||0,z)+e*.5;
   f[0]=[-.24,.05,0];f[1]=[.24,.05,0];y=.32;const hx=Math.sin(ph)*.24*s,hz=Math.cos(ph)*.12+.27,hy=q<0?.42:.3;h[0]=[hx-.03,hy,hz];h[1]=[hx+.03,hy+.03,hz];this.bat.position.set(hx,hy,hz);this.bat.rotation.set(-ti,ph*s,0);tw=q<0?-.35*s:lerp(-.35,.7,clamp(q/.25,0,1))*s;k=.8}
  else y+=Math.sin(t*2.2)*.008;
  this.y+=(y-this.y)*k;this.lean+=(ln-this.lean)*k;this.tw+=(tw-this.tw)*k;this.b.position.y=this.y+hop;this.b.rotation.set(this.lean,act==='bat'?0:this.tw,0);
  if(act==='bat')this.h.rotation.y+=((o.look||1.15*s)-this.h.rotation.y)*.4;else this.h.rotation.y*=.8;this.h.rotation.x=-this.lean*.7;
  for(let i=0;i<2;i++){H[i].lerp(V.set(...h[i]),k);F[i].lerp(V.set(...f[i]),k);limb(this.arm[i],this.sh[i],H[i]);this.hd[i].position.copy(H[i]);V2.set(sg[i]*.09,this.b.position.y+.04,0);V3.copy(F[i]);V3.y+=hop;limb(this.leg[i],V2,V3);this.ft[i].position.set(V3.x,V3.y,V3.z+.04)}
  this.blob.position.y=.03}
}
const V=new T3.Vector3,V2=new T3.Vector3,V3=new T3.Vector3,V4=new T3.Vector3,DN=new T3.Vector3(0,-1,0);
const limb=(m,a,b)=>{V4.subVectors(b,a);const l=V4.length()||.01;m.position.copy(a);m.scale.y=l;m.quaternion.setFromUnitVectors(DN,V4.divideScalar(l))};
const blobM=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'#1a0a20a0');g.addColorStop(1,'#1a0a2000');x.fillStyle=g;x.fillRect(0,0,64,64);return new T3.MeshBasicMaterial({map:new T3.CanvasTexture(c),transparent:true,depthWrite:false})})(),blobG=new T3.PlaneGeometry(.95,.95).rotateX(-Math.PI/2);

const LOOK={
 livada:{sky:['#3f78c9','#ffd08a','#ff9d5c'],fog:'#ffcf94',sun:['#ffe0a6',2.5,[-30,26,10]],hemi:['#ffe9c8','#7c9a4a',1.5],g:['#6fae3c','#63a236'],dirt:'#b8743f',line:'#fff8e6'},
 blok:{sky:['#4a4fa8','#f49ab0','#ffc79a'],fog:'#e9a7b0',sun:['#ffd0b0',2.2,[26,30,14]],hemi:['#ffe0e6','#6d7a8a',1.6],g:['#4f8f86','#4a877f'],dirt:'#d98a4e',line:'#ffffff'},
 krov:{sky:['#10143c','#3d2a6b','#e0708a'],fog:'#5a3a78',sun:['#dcd6ff',2.5,[-20,34,16]],hemi:['#b7a8ff','#7a6a8a',2.4],g:['#7d7a94','#74708b'],dirt:'#d08250',line:'#ffe9a8'},
 sneg:{sky:['#5f8fd6','#cfe3f7','#ffe3d6'],fog:'#dfeaf6',sun:['#fff0dc',2.3,[-24,30,12]],hemi:['#e8f2ff','#b8c8e4',1.5],g:['#f1f6fd','#e4edf9'],dirt:'#a9825f',line:'#d3402e'},
 plaza:{sky:['#1f8fd6','#a9e4ee','#e9f7e6'],fog:'#c9ecec',sun:['#fff6d8',2.9,[20,40,10]],hemi:['#e6fbff','#d9b878',1.5],g:['#f0d08e','#eac884'],dirt:'#c99a5c',line:'#2f7fae'}};
const cv=document.getElementById('gl');let R3,scene,cam,world,sun,hemi,ballM,ballS,mark,trail,zone,curB,curP,hint,meterR,crowd,cheerT=0,sparks,snowP,tee,ghost;
function paint(ctx,S,ox,oz,W,L,id){const X=x=>(x-ox)*S,Z=z=>(z-oz)*S;ctx.fillStyle=L.g[0];ctx.fillRect(0,0,W,W);ctx.fillStyle=L.g[1];
 if(id==='livada')for(let i=-12;i<16;i+=2)ctx.fillRect(0,Z(-i*5-5),W,5*S);
 else if(id==='blok'||id==='krov'){for(let i=-10;i<10;i++)for(let j=-22;j<8;j++)if((i+j)%2)ctx.fillRect(X(i*7),Z(j*7),7*S,7*S)}
 let s=7;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 const dots=(n,cs,r)=>{for(let i=0;i<n;i++){ctx.fillStyle=cs[i%cs.length];const x=-70+rn()*140,z=-100+rn()*140;ctx.beginPath();ctx.ellipse(X(x),Z(z),r*S*(.5+rn()),r*S*.5,rn()*3,0,7);ctx.fill()}};
 if(id==='livada')dots(1500,['#7dbb4488','#57942e88','#f6e27a'],.12);if(id==='plaza')dots(1800,['#fbe2ab99','#d9b06a88','#fff3cf99'],.16);if(id==='sneg')dots(1300,['#ffffffcc','#cfdcf088'],.22);if(id==='krov')dots(120,['#7b769055','#575268aa'],.8);if(id==='blok')dots(260,['#437b7455','#5fa39955'],.5);
 ctx.fillStyle=ctx.strokeStyle=L.dirt;ctx.lineJoin='round';ctx.lineWidth=2.6*S;ctx.beginPath();ctx.moveTo(X(0),Z(0));for(let i=1;i<5;i++)ctx.lineTo(X(BASE[i][0]),Z(BASE[i][1]));ctx.closePath();ctx.stroke();
 for(const [x,z,r]of[[0,0,3.6],[0,-13,2.1],[DG,-DG,2.6],[-DG,-DG,2.6],[0,-2*DG,2.6]]){ctx.beginPath();ctx.arc(X(x),Z(z),r*S,0,7);ctx.fill()}
 for(let i=0;i<900;i++){const a=rn()*4,j=Math.min(3,a|0),q=a-j,x=lerp(BASE[j][0],BASE[j+1][0],q)+(rn()-.5)*2.4,z=lerp(BASE[j][1],BASE[j+1][1],q)+(rn()-.5)*2.4;ctx.fillStyle=i%2?'#ffffff22':'#4a200022';ctx.fillRect(X(x),Z(z),.12*S,.08*S)}
 ctx.strokeStyle=L.line;ctx.lineWidth=.13*S;ctx.lineCap='round';for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(X(d*.9),Z(-.9));ctx.lineTo(X(d*34),Z(-34));ctx.stroke();ctx.strokeRect(X(d>0?.5:-1.5),Z(-.95),1*S,1.9*S)}
 ctx.fillStyle='#fff';ctx.beginPath();[[-.24,-.2],[.24,-.2],[.24,.05],[0,.28],[-.24,.05]].forEach(([x,z],i)=>ctx[i?'lineTo':'moveTo'](X(x),Z(z)));ctx.fill()}
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return t}
function inst(g,c,list){const m=new T3.InstancedMesh(g,typeof c==='string'?mat(c):c,list.length),o=new T3.Object3D;list.forEach((a,i)=>{o.position.set(a[0],a[1],a[2]);o.scale.set(a[3],a[4]??a[3],a[5]??a[3]);o.rotation.set(0,a[6]||0,a[7]||0);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(a[8])m.setColorAt(i,new T3.Color(a[8]))});m.castShadow=true;return m}
let builtId=-1;
function buildField(fi){if(builtId===fi)return;builtId=fi;const F=FIELDS[fi],id=F.id,L=LOOK[id];if(world){scene.remove(world);world.traverse(o=>{if(o.material?.map&&!Object.values(mats).includes(o.material)){o.material.map.dispose();o.material.dispose()}})}
 world=new T3.Group();scene.add(world);let sd=fi*97+11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,W=mat('#ffffff');
 scene.fog=new T3.Fog(L.fog,90,330);sun.color.set(L.sun[0]);sun.intensity=L.sun[1];sun.position.set(...L.sun[2]).add(V.set(0,0,-28));sun.target.position.set(0,0,-28);hemi.color.set(L.hemi[0]);hemi.groundColor.set(L.hemi[1]);hemi.intensity=L.hemi[2];
 const sky=new T3.Mesh(new T3.SphereGeometry(380,24,16),new T3.MeshBasicMaterial({side:T3.BackSide,fog:false,map:ctex(16,512,(x)=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(.05,L.sky[0]);g.addColorStop(.4,L.sky[1]);g.addColorStop(.52,L.sky[2]);x.fillStyle=g;x.fillRect(0,0,16,512)})}));world.add(sky);
 const far=mesh(new T3.CircleGeometry(400,40).rotateX(-Math.PI/2),{plaza:'#e8c784',blok:'#5b7d72',livada:'#7fae48',sneg:'#eaf1fb',krov:'#2a2450'}[id],0,id==='krov'?-26:-.06,-30);far.receiveShadow=true;world.add(far);
 const gr=new T3.Mesh(new T3.PlaneGeometry(140,140).rotateX(-Math.PI/2),new T3.MeshLambertMaterial({map:ctex(2048,2048,x=>paint(x,2048/140,-70,-100,2048,L,id))}));gr.position.set(0,0,-30);gr.receiveShadow=true;world.add(gr);
 const hm=new T3.Mesh(new T3.PlaneGeometry(9,9).rotateX(-Math.PI/2),new T3.MeshLambertMaterial({map:ctex(1024,1024,x=>paint(x,1024/9,-4.5,-5.5,1024,L,id))}));hm.position.set(0,.012,-1);hm.receiveShadow=true;world.add(hm);
 world.add(inst(G.box,'#ffffff',[1,2,3].map(b=>[BASE[b][0],.07,BASE[b][1],.6,.12,.6,Math.PI/4])));const md=mesh(G.half,L.dirt,0,-.03,-13,1.7,.22,1.7);world.add(md);world.add(mesh(G.box,'#fff',0,.2,-13.05,.5,.04,.12));
 // the fence itself: board by board
 const bd=[],post=[],N=id==='livada'?210:id==='blok'?44:id==='krov'?60:id==='sneg'?150:84,cols=id==='livada'?['#f0922e','#fff0d0','#e2562e','#f7b348','#7a3a7f','#5aa04a']:id==='blok'?['#e76f51','#f4a261','#2a9d8f','#e9c46a','#6d597a','#b9c4cc']:id==='krov'?['#4a4468','#554e76']:id==='sneg'?['#a8652c','#c07a3a','#8f5424']:['#ffffff','#1f7fc0'];
 for(let i=0;i<=N;i++){const a=-.86+1.72*i/N,r=fenceR(F,a)+.1,x=Math.sin(a)*r,z=-Math.cos(a)*r,w=1.72*r/N*(id==='livada'?.86:1.03),h=(id==='krov'?1.3:F.H)*(id==='livada'?.94+rn()*.13:1);bd.push([x,h/2,z,w,h,id==='plaza'?.05:id==='blok'?.35:.09,-a,id==='livada'?(rn()-.5)*.03:0,id==='livada'?cols[(i/9|0)%6]:id==='blok'?cols[(i*5+(i/3|0))%6]:id==='sneg'?cols[i%3]:cols[(i/2|0)%2]]);if(i%(id==='plaza'?2:id==='krov'?5:14)===0)post.push([x*1.004,F.H*.55,z*1.004,.07,F.H*1.12,.07])}
 world.add(inst(G.box,new T3.MeshToonMaterial({gradientMap:ramp}),bd));world.add(inst(G.cyl,'#5b3a24',post));
 if(id==='livada')world.add(inst(G.cone,new T3.MeshToonMaterial({gradientMap:ramp}),bd.map(b=>[b[0],b[4]+.09,b[2],b[3]*.62,.24,.08,b[6],0,b[8]])));
 const ring=(n,r0,r1,a0,a1)=>Array.from({length:n},(_,i)=>{const a=lerp(a0,a1,(i+rn()*.7)/n),r=fenceR(F,a)+lerp(r0,r1,rn());return[Math.sin(a)*r,-Math.cos(a)*r,a]});
 const trees=(P,leaf,fruit)=>{const tr=[],cr=[],fr=[];for(const[x,z]of P){const s=.8+rn()*.5;tr.push([x,1.2*s,z,.22*s,2.4*s,.22*s]);for(let i=0;i<5;i++){const a=i*1.3+rn(),q=[x+Math.cos(a)*1.3*s,(3.2+rn()*1.3)*s,z+Math.sin(a)*1.3*s,1.5*s,1.25*s,1.5*s,0,0,leaf[(rn()*leaf.length)|0]];cr.push(q);if(fruit)for(let j=0;j<6;j++){const b=rn()*6.3,e=rn()*1.4-.6;fr.push([q[0]+Math.cos(b)*Math.cos(e)*1.5*s,q[1]+Math.sin(e)*1.2*s,q[2]+Math.sin(b)*Math.cos(e)*1.5*s,.16])}}}
  world.add(inst(G.cyl,'#6a4128',tr),inst(G.ball,new T3.MeshToonMaterial({gradientMap:ramp}),cr));if(fruit)world.add(inst(G.ball,fruit,fr))};
 const back=(n,r0,r1,w=1.05)=>Array.from({length:n},(_,i)=>{const a=Math.PI+lerp(-w,w,(i+rn()*.6)/n),r=lerp(r0,r1,rn());return[Math.sin(a)*r,-Math.cos(a)*r,a]});
 const wl=[];for(let i=0;i<34;i++){const a=Math.PI+lerp(-1.15,1.15,i/33);wl.push([Math.sin(a)*9.5,.55,-Math.cos(a)*9.5,id==='livada'?.56:.68,id==='livada'?1.05+rn()*.15:1.1,.09,-a,0,cols[(id==='livada'?i/4|0:i)%cols.length]])}world.add(inst(G.box,new T3.MeshToonMaterial({gradientMap:ramp}),wl));
 const sides=(n)=>Array.from({length:n},(_,i)=>{const d=i%2?1:-1,q=8+rn()*34;return[d*(q+11+rn()*9),-q+4]});
 if(id==='livada'){trees([...ring(26,5,26,-.95,.95),...sides(12),...back(18,20,42)],['#4f8f35','#61a340','#3f7d33'],'#7b2d86');
  const hay=ring(9,4,16,-.8,.8);world.add(inst(G.cone,'#e8b84a',hay.map(([x,z])=>[x,2,z,1.9,4.2,1.9])),inst(G.cyl,'#6a4128',hay.map(([x,z])=>[x,2.3,z,.08,4.9,.08])));
  const hs=ring(7,34,52,-.8,.8).concat(back(5,46,60,.8).map(([x,z,a])=>[x,z,a]));world.add(inst(G.box,'#fff4e0',hs.map(([x,z,a])=>[x,2.4,z,8,4.8,6,-a])),inst(new T3.CylinderGeometry(.02,1,1,4).rotateY(Math.PI/4),'#c8432c',hs.map(([x,z,a])=>[x,6.3,z,6.7,3.4,5.3,-a])),inst(G.box,'#4a6a8a',hs.flatMap(([x,z,a])=>[-2,2].map(o=>[x+Math.cos(a)*o-Math.sin(a)*3.05,2.6,z+Math.sin(a)*o+Math.cos(a)*3.05,1.3,1.5,.1,-a]))));
  world.add(inst(G.ball,new T3.MeshToonMaterial({gradientMap:ramp}),Array.from({length:22},(_,i)=>[-240+(i%12)*44,-8,i<12?-190-rn()*60:190+rn()*50,48+rn()*20,26+rn()*20,40,0,0,['#6f9a55','#86a865','#7a8f72'][i%3]])))}
 if(id==='blok'){const bl=[[-52,-70,34,30],[-12,-82,30,40],[28,-80,32,34],[64,-58,26,26],[-78,-36,22,24],[82,-22,20,30],[-34,62,34,30],[10,74,30,38],[50,60,32,28]];
  const win=k=>ctex(256,256,(x)=>{x.fillStyle=['#e7dccb','#d8cfd6','#cfd6d4'][k%3];x.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let c=0;c<8;c++){x.fillStyle=rn()<.45?'#ffd98a':'#56607c';x.fillRect(c*32+6,r*32+7,14,16);x.fillStyle=['#e76f51','#2a9d8f','#e9c46a','#b8a9a0'][(rn()*4)|0];x.fillRect(c*32+4,r*32+23,24,6)}});
  bl.forEach(([x,z,w,h],i)=>{const m=new T3.Mesh(G.box,new T3.MeshLambertMaterial({map:win(i)}));m.position.set(x,h/2,z);m.scale.set(w,h,10);m.rotation.y=z>0?0:-Math.atan2(x,-z)*.8;world.add(m);world.add(inst(G.box,'#8a7f8c',[[x-4,h+1.2,z,4,2.4,4],[x+5,h+.8,z,2,1.6,3]]))});
  trees([...ring(12,4,12,-.95,.95),...sides(8),...back(11,19,34)],['#3f7f55','#4f9464','#7aa54e']);
  const lm=sides(6).concat(ring(4,2,3,-.7,.7));world.add(inst(G.cyl,'#4b4560',lm.map(([x,z])=>[x,3.5,z,.09,7,.09])),inst(G.ball,new T3.MeshBasicMaterial({color:'#fff0b0'}),lm.map(([x,z])=>[x,7.1,z,.42])));
  const car=ring(6,3,5,-.75,.75);world.add(inst(G.box,new T3.MeshToonMaterial({gradientMap:ramp}),car.flatMap(([x,z,a],i)=>{const c=['#e2432e','#f3e9d2','#3a86c8'][i%3];return[[x,.8,z,3.6,.8,1.6,-a,0,c],[x,1.5,z,1.9,.7,1.4,-a,0,c]]})))}
 if(id==='plaza'){const wa=new T3.Mesh(new T3.PlaneGeometry(700,240).rotateX(-Math.PI/2),new T3.MeshLambertMaterial({color:'#2fb0c4'}));wa.position.set(0,-.02,-192);world.add(wa);const wv=[];for(let i=0;i<70;i++)wv.push([-200+rn()*400,.05,-78-rn()*150,3+rn()*9,.04,.25]);world.add(inst(G.box,'#d8f6f4',wv));
  const um=ring(14,3,12,-.95,.95).concat(sides(10),back(14,16,34));world.add(inst(G.cyl,'#fff',um.map(([x,z])=>[x,1.4,z,.06,2.8,.06])),inst(G.cone,new T3.MeshToonMaterial({gradientMap:ramp}),um.map(([x,z],i)=>[x,2.9,z,2.1,.9,2.1,0,.08,['#e2432e','#ffb03b','#fff3d9','#7a2f7d'][i%4]])),inst(G.box,new T3.MeshToonMaterial({gradientMap:ramp}),um.map(([x,z],i)=>[x+1.6,.05,z+.6,1,.06,2.1,.3,0,['#3a86c8','#ff7a59','#61c0a0'][i%3]])));
  world.add(inst(G.ball,new T3.MeshToonMaterial({gradientMap:ramp}),Array.from({length:70},(_,i)=>[-190+(i%44)*9+(i>43?70:0),4,i<44?-215-rn()*8:62+rn()*10,5+rn()*3,8+rn()*7,5,0,0,['#3d8a4e','#4e9c58','#357a4c'][i%3]])));
  world.add(inst(G.box,new T3.MeshToonMaterial({gradientMap:ramp}),[[-40,1,-120,34,2.4,7,0,0,'#c2452e'],[-52,3.4,-120,6,3,5,0,0,'#fff3d9'],[60,.8,-150,26,2,6,0,0,'#2d5f86'],[70,2.8,-150,5,2.6,4,0,0,'#fff3d9']]))}
 if(id==='krov'){const net=new T3.Mesh(new T3.CylinderGeometry(1,1,3.9,60,1,true,Math.PI-.86,1.72),new T3.MeshBasicMaterial({color:'#cfc6ff',wireframe:true,transparent:true,opacity:.22}));{const q=net.geometry.attributes.position;for(let i=0;i<q.count;i++){const a=Math.atan2(q.getX(i),-q.getZ(i)),R=fenceR(F,a)+.1;q.setX(i,Math.sin(a)*R);q.setZ(i,-Math.cos(a)*R)}}net.position.y=3.25;world.add(net);
  const edge=mesh(G.box,'#443d63',0,-13.1,-30,140,26,140);world.add(edge);
  const tw=ctex(128,256,x=>{x.fillStyle='#251f48';x.fillRect(0,0,128,256);for(let r=0;r<16;r++)for(let c=0;c<6;c++){x.fillStyle=rn()<.45?['#ffd98a','#ffb46a','#a8d8ff'][rn()*3|0]:'#352d60';x.fillRect(c*21+5,r*16+4,11,8)}});for(let i=0;i<34;i++){const a=i/34*6.283,q=115+rn()*110,h=20+rn()*46,m=new T3.Mesh(G.box,new T3.MeshBasicMaterial({map:tw}));m.position.set(Math.sin(a)*q,h/2-24,-30-Math.cos(a)*q);m.scale.set(16+rn()*14,h,16+rn()*12);world.add(m)}
  const st=[];for(let i=0;i<160;i++){const a=rn()*6.28,e=.25+rn()*1.1;st.push([Math.sin(a)*Math.cos(e)*340,Math.sin(e)*340,-Math.cos(a)*Math.cos(e)*340,.7+rn()*.7])}world.add(inst(G.ball,new T3.MeshBasicMaterial({color:'#fff6d8',fog:false}),st));world.add(mesh(G.ball,new T3.MeshBasicMaterial({color:'#ffeec2',fog:false}),-120,120,-270,15));
  const an=sides(8).concat(back(6,14,22));world.add(inst(G.cyl,'#8d86ad',an.map(([x,z])=>[x,2.4,z,.06,4.8,.06])),inst(G.box,'#8d86ad',an.flatMap(([x,z])=>[1,2,3].map(i=>[x,2.8+i*.6,z,2.2-i*.4,.05,.05]))));
  const ln=[];for(let i=0;i<40;i++){const a=-.8+1.6*i/39,R=fenceR(F,a)+.2;ln.push([Math.sin(a)*R,5.35-Math.abs(Math.sin(i*.8))*.35,-Math.cos(a)*R,.17,.17,.17,0,0,['#ffd35c','#ff7a6a','#7de0d0','#ffffff'][i%4]])}world.add(inst(G.ball,new T3.MeshBasicMaterial({color:'#fff'}),ln));
  world.add(inst(G.box,'#a5523c',F.ob.map(o=>[o[0],o[3]/2,o[1],o[2]*1.7,o[3],o[2]*1.7])),inst(G.box,'#d9cfe6',F.ob.map(o=>[o[0],o[3]+.1,o[1],o[2]*2,.22,o[2]*2])))}
 if(id==='sneg'){const T=[...ring(34,3,30,-.98,.98),...sides(16),...back(18,15,40)],c=[],w=[];for(const[x,z]of T){const k=.8+rn()*.9;for(let i=0;i<3;i++){c.push([x,(1.6+i*1.5)*k,z,(1.9-i*.5)*k,2.4*k,(1.9-i*.5)*k]);w.push([x,(2.25+i*1.5)*k,z,(1.25-i*.33)*k,1.2*k,(1.25-i*.33)*k])}}world.add(inst(G.cone,'#2f6b58',c),inst(G.cone,'#f7fbff',w));
  world.add(inst(G.cone,'#dbe6f6',Array.from({length:16},(_,i)=>[-260+i*36,26,-210-rn()*50,46+rn()*22,60+rn()*46,40])),inst(G.ball,'#f1f6fd',Array.from({length:14},(_,i)=>[-150+i*24,-9,-108-rn()*30,26,17+rn()*9,20])));
  const hs=ring(4,26,40,-.6,.6).concat(back(3,36,46,.6));world.add(inst(G.box,'#8a4f2a',hs.map(([x,z,a])=>[x,2,z,7,4,6,-a])),inst(new T3.CylinderGeometry(.02,1,1,4).rotateY(Math.PI/4),'#f7fbff',hs.map(([x,z,a])=>[x,5.8,z,6.4,4.2,5.6,-a])));
  for(const o of F.ob){for(const[y,q]of[[.6,.85],[1.5,.6],[2.15,.42]])world.add(mesh(G.ball,'#ffffff',o[0],y,o[1],q));const n=mesh(G.cone,'#f08a2a',o[0]-o[0]*.012,2.15,o[1]+.5,.08,.5,.08);n.rotation.x=1.5;world.add(n);world.add(mesh(G.cyl,'#d3402e',o[0],1.85,o[1],.42,.16,.42),mesh(G.cyl,'#2a2440',o[0],2.65,o[1],.3,.4,.3),mesh(G.ball,'#201a2c',o[0]-.14,2.25,o[1]+.38,.05),mesh(G.ball,'#201a2c',o[0]+.14,2.25,o[1]+.38,.05))}}
 if(id==='livada'){world.add(inst(G.cone,'#e8b84a',F.ob.map(o=>[o[0],2.1,o[1],1.9,4.2,1.9])),inst(G.cyl,'#6a4128',F.ob.map(o=>[o[0],2.4,o[1],.08,5,.08])))}
 if(id==='blok'){world.add(inst(G.cyl,'#d3402e',F.ob.map(o=>[o[0],1.1,o[1],.8,2.2,.8])),inst(G.half,'#8f2a1c',F.ob.map(o=>[o[0],2.2,o[1],.86,.4,.86])))}
 snowP.visible=id==='sneg';ballM.material.color.set(id==='sneg'?'#ff7a1a':'#ffffff');trail.material.color.set(id==='sneg'?'#ff7a1a':'#fff3d9');mark.material.color.set(id==='sneg'?'#d3402e':'#ffffff');hint.material.color.set(id==='sneg'?'#d3402e':'#ffffff');zone.material.color.set(id==='sneg'?'#2c1033':'#ffffff');
 // neighbours watching from behind the fence and along the lines
 const cp=ring(30,.8,1.6,-.74,.74).concat(Array.from({length:22},(_,i)=>{const d=i%2?1:-1,q=6+(i>>1)*2.3;return[d*(q+6.5),-q+2.5]}),back(16,10.4,11.6)),cl=['#e2432e','#ffb03b','#3a86c8','#61c0a0','#fff3d9','#d96a9b','#7a2f7d'],sk=['#f0c19c','#c98a5e','#e8b48c','#a86b42'];
 crowd={P:cp.map(([x,z],i)=>[x,i<30?(id==='krov'?.7:F.H-.62):i<52?.35:.75,z,i]),b:inst(G.ball,new T3.MeshToonMaterial({gradientMap:ramp}),cp.map((p,i)=>[0,0,0,.3,.42,.26,0,0,cl[i%7]])),h:inst(G.ball,new T3.MeshToonMaterial({gradientMap:ramp}),cp.map((p,i)=>[0,0,0,.25,.25,.25,0,0,sk[i%4]])),r:inst(G.half,new T3.MeshToonMaterial({gradientMap:ramp}),cp.map((p,i)=>[0,0,0,.27,.27,.27,0,0,['#2a1c14','#8a4b22','#d8c9b0','#6b3d1f'][i%4]]))};
 for(const m of[crowd.b,crowd.h,crowd.r]){m.castShadow=false;m.frustumCulled=false;world.add(m)}crowdMove(0);R3.shadowMap.needsUpdate=true}
const cO=new T3.Object3D;function crowdMove(t){crowd.P.forEach(([x,y,z,i])=>{const j=cheerT>0?Math.abs(Math.sin(t*7+i*1.3))*.5*Math.min(1,cheerT):Math.sin(t*1.5+i)*.02;const s=(m,yy,k)=>{cO.position.set(x,y+j+yy,z);cO.scale.set(...k);cO.updateMatrix();m.setMatrixAt(i,cO.matrix);m.instanceMatrix.needsUpdate=true};s(crowd.b,0,[.3,.42,.26]);s(crowd.h,.55,[.25,.25,.25]);s(crowd.r,.58,[.27,.27,.27])})}
function init3(){R3=new T3.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R3.shadowMap.enabled=true;R3.shadowMap.type=T3.PCFSoftShadowMap;R3.shadowMap.autoUpdate=false;scene=new T3.Scene;cam=new T3.PerspectiveCamera(40,1,.1,800);
 sun=new T3.DirectionalLight('#fff',2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:1,far:220});sun.shadow.bias=-.002;hemi=new T3.HemisphereLight('#fff','#777',1.5);scene.add(sun,sun.target,hemi);
 ballM=mesh(G.ball,new T3.MeshBasicMaterial({color:'#ffffff'}),0,1,0,.085);const seam=new T3.Mesh(new T3.TorusGeometry(1.0,.09,6,20),new T3.MeshBasicMaterial({color:'#e2432e'}));ballM.add(seam);ballS=new T3.Mesh(blobG,blobM);scene.add(ballM,ballS);
 const rg=(r,w,c,o=1)=>{const m=new T3.Mesh(new T3.RingGeometry(r-w,r,36),new T3.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,side:T3.DoubleSide}));m.renderOrder=9;scene.add(m);return m};
 mark=rg(1,.14,'#ffffff',.9);mark.rotation.x=-Math.PI/2;curB=rg(1,.13,'#ffb03b');curB.add(new T3.Mesh(new T3.CircleGeometry(.1,12),curB.material));curP=rg(1,.2,'#ff5a45');curP.add(new T3.Mesh(new T3.CircleGeometry(.25,12),curP.material));meterR=rg(1,.09,'#ffffff');hint=rg(1,.25,'#ffffff',.8);
 zone=new T3.LineSegments(new T3.BufferGeometry().setFromPoints([[0,0],[1,0],[1,0],[1,1],[1,1],[0,1],[0,1],[0,0],[1/3,0],[1/3,1],[2/3,0],[2/3,1],[0,1/3],[1,1/3],[0,2/3],[1,2/3]].map(([x,y])=>new T3.Vector3(lerp(-ZONE.x,ZONE.x,x),lerp(ZONE.y0,ZONE.y1,y),0))),new T3.LineBasicMaterial({color:'#fff',transparent:true,opacity:.5,depthTest:false}));zone.renderOrder=8;scene.add(zone);
 const tg=new T3.BufferGeometry();tg.setAttribute('position',new T3.BufferAttribute(new Float32Array(90),3));trail=new T3.Points(tg,new T3.PointsMaterial({color:'#fff3d9',size:.16,transparent:true,opacity:.75}));trail.frustumCulled=false;scene.add(trail);trail.q=[];
 const sg=new T3.BufferGeometry();sg.setAttribute('position',new T3.BufferAttribute(new Float32Array(360),3));const sc=new Float32Array(360),pc=['#ffb03b','#e2432e','#fff3d9','#7a2f7d'].map(c=>new T3.Color(c));for(let i=0;i<120;i++)pc[i%4].toArray(sc,i*3);sg.setAttribute('color',new T3.BufferAttribute(sc,3));sparks=new T3.Points(sg,new T3.PointsMaterial({size:.35,vertexColors:true}));sparks.v=[];sparks.visible=false;sparks.frustumCulled=false;scene.add(sparks);
 snowP=new T3.Points(new T3.BufferGeometry().setAttribute('position',new T3.BufferAttribute(new Float32Array(900*3).map((_,i)=>i%3===1?Math.random()*26:i%3?Math.random()*90-75:Math.random()*90-45),3)),new T3.PointsMaterial({color:'#fff',size:.16}));snowP.frustumCulled=false;scene.add(snowP);tee=new T3.Group();tee.add(mesh(G.cyl,'#2a2440',0,.33,0,.035,.66,.035),mesh(G.cyl,'#2a2440',0,.03,0,.24,.05,.24));scene.add(tee);ghost=[0,1].map(()=>{const m=mesh(G.ball,ballM.material,0,-9,0,.075);scene.add(m);return m});
 resize();addEventListener('resize',resize)}
let dpr=Math.min(devicePixelRatio||1,2);function resize(){const w=innerWidth||1,h=innerHeight||1;R3.setPixelRatio(dpr);R3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
function burst(x,y,z,n=120){sparks.v=Array.from({length:120},(_,i)=>i<n?{x,y,z,a:(Math.random()-.5)*13,b:4+Math.random()*10,c:(Math.random()-.5)*13}:{x:0,y:-50,z:0,a:0,b:0,c:0});sparks.visible=true;sparks.t=2.6}
const GRAN=[{n:'Ruža',id:1,h:.95,w:1.2,skin:'#f0c7a8',hair:'#e9e4ea',st:'bun',gl:1},{n:'Mile',id:2,h:1.02,w:1.1,skin:'#dfa883',hair:'#cfcfd4',st:'buzz',cap:1}]; // the two commentators
function portraits(){const r=new T3.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(192,192);const s=new T3.Scene,c=new T3.PerspectiveCamera(24,1,.1,20);const l=new T3.DirectionalLight('#fff4e0',2.4);l.position.set(-2,3,4);s.add(l,new T3.HemisphereLight('#fff','#a58',1.6));
 const out=[...KIDS,...GRAN].map((k,i)=>{const d=new Kid(k,i===24?5:i===25?4:0);d.blob.visible=false;d.pose('idle',0,.5);s.add(d.g);d.g.rotation.y=-.25;const y=1.03*k.h*1.06;c.position.set(0,y+.05,2.05);c.lookAt(0,y-.03,0);r.render(s,c);const u=r.domElement.toDataURL();s.remove(d.g);return u});
 r.dispose();r.forceContextLoss();for(const k of [...KIDS,...GRAN])k.fm&&(k.fm.map.needsUpdate=true);return out}
/* cast: one drawn kid per kid in the match */
const cast={};let S_tm=[0,1];function kidOf(id,side){const tm=S_tm[side],q=id+'-'+tm;if(!cast[q]){cast[q]=new Kid(id,tm);scene.add(cast[q].g)}return cast[q]}
const camP=new T3.Vector3(0,3,6),camL=new T3.Vector3(0,1,-10);let camF=40,camMode='',shake=0;
function draw(S,dt,ui){
 S_tm=S.tm;for(const q in cast)cast[q].g.visible=false;const live=S.phase==='play',team=S.fld,mode=ui.cam;
 for(const f of S.f){const m=kidOf(f.id,team);m.g.visible=S.derby?f.i===0:!(f.i===1&&mode==='bat'&&!live);m.put(f.x,f.z,f.face);let a=f.act,o={glove:1,by:S.ball.y,spd:f.spd};
  if(S.phase==='pre'||S.phase==='dead'||S.phase==='half')a='idle';if(S.phase==='wind'||S.phase==='pitch')a=f.i===0?'pitch':'idle';
  if((a==='catch'&&f.at>.5)||(a==='throw'&&f.at>.45)||(a==='miss'&&f.at>.6)||a==='pitch'&&f.at>1.5)a='idle';if(f.mvg&&a!=='throw'&&a!=='miss')a='run';
  if(a==='idle')a=ui.joy===team?'cheer':f.i===1?'squat':S.phase==='pre'||S.phase==='wind'||S.phase==='pitch'||live?(f.i?'ready':'idle'):'idle';m.pose(a,f.at,dt,o)}
 for(const r of S.run){if(r.out&&r.gone>.7||r.in&&!S.res?.hr)continue;const m=kidOf(r.id,S.bat),q=runPos(Math.min(r.p,4)),mv=Math.abs(r.p-r.tgt)>.001&&!r.out,d=r.tgt>=r.p?1:-1,e=runPos(clamp(r.p+.05*d,0,4));m.g.visible=true;if(r.out)r.gone=(r.gone||0)+dt;
  m.put(q[0]*1.0,q[1],mv?Math.atan2(e[0]-q[0],e[1]-q[1]):Math.atan2(-q[0],-q[1]));m.pose(mv?'run':r.in||ui.joy===S.bat?'cheer':r.out?'miss':'idle',0,dt,{spd:r.spd})}
 if(S.phase==='pre'||S.phase==='wind'||S.phase==='pitch'||S.phase==='dead'&&S.sw&&!S.path||S.res?.steal&&(live||S.phase==='dead')){const id=S.batterId2??S.batterId,m=kidOf(id,S.bat),L=m.k.L?1:-1;m.g.visible=true;m.put(L*.86,.05,-L*Math.PI/2);m.g.rotation.y=-L*Math.PI/2;const sw=S.sw&&!S.res?.steal?(S.phase==='pitch'?S.t-S.sw.t:.4):null,y=S.sw?S.sw.y:.8;m.pose('bat',0,dt,{sw,tilt:clamp((y-.85)*.9,-.6,.4)})}
 // ball
 const b=S.ball;ballM.position.set(b.x,b.y,b.z);ballM.rotation.x+=dt*14;ballM.scale.setScalar(live&&!S.holder?.085*clamp(cam.position.distanceTo(ballM.position)/17,1,2.6):.075);ballM.visible=S.phase!=='pre'&&S.phase!=='half'&&!(S.phase==='dead'&&!S.path);ballS.visible=ballM.visible;ballS.position.set(b.x,.04,b.z);ballS.scale.setScalar(live?clamp(1+b.y*.05,.8,2.2):.5);

 const pz=S.phase==='pitch'?S.pit:null,u=pz?S.t/pz.T:0;if(pz?.type==='peek'&&u>.32&&u<.78)ballM.visible=ballS.visible=false;ghost.forEach((g,i)=>{const on=pz?.type==='echo'&&u<1.05;g.visible=on;if(on)g.position.set(b.x+(i?.5:-.5)*Math.min(1,u*2.2),b.y+Math.sin(u*9+i*3)*.12,b.z)});if(pz?.type==='heavy')ballM.scale.setScalar(.13);tee.visible=!!S.tee&&(S.phase==='pre'||S.phase==='wind'||S.phase==='pitch');if(tee.visible&&S.phase!=='pitch'){ballM.visible=true;ballM.position.set(0,.74,0);ballM.scale.setScalar(.075)}
 if(snowP.visible){const a=snowP.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*(1.4+i%5*.3);if(y<0)y=26;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(S.time+i)*dt*.4)}a.needsUpdate=true}
 const tq=trail.q;if(ballM.visible&&(S.phase==='pitch'&&S.pit.card||live&&!S.holder)){tq.unshift([b.x,b.y,b.z]);if(tq.length>30)tq.pop()}else tq.length=0;const ta=trail.geometry.attributes.position;for(let i=0;i<30;i++){const p=tq[i]||[0,-9,0];ta.setXYZ(i,...p)}ta.needsUpdate=true;
 mark.visible=live&&S.air&&S.path.land>0&&!S.res.hr;if(mark.visible){const p=S.path.p[S.path.land],k=clamp((S.path.land-S.pi)/80,.25,2);mark.position.set(p[0],.08,p[2]);mark.scale.setScalar(.7+k)}
 const bt=S.phase==='pre'||S.phase==='wind'||S.phase==='pitch';zone.visible=bt&&!ui.menu;
 const hb=!S.cpu[S.bat]&&!ui.menu,hp=!S.cpu[S.fld]&&!ui.menu,k=S.batter.sk;curB.visible=bt&&hb;if(curB.visible){const a=ui.aim[S.bat],M={power:.74,bunt:1.2,ground:1.1,pin:1.5,hopper:1.4,honey:1.25}[S.cur]||1;curB.position.set(a.x,a.y,.02);curB.scale.setScalar(.31*M*(.86+k[0]*.028)*S.Df.win*.8)}
 curP.visible=S.phase==='pre'&&hp;meterR.visible=curP.visible&&ui.meter>0;if(curP.visible){const a=ui.aim[S.fld];curP.position.set(a.x,a.y,.03);curP.scale.setScalar(ui.cam==='pitch'?.13:.09);meterR.position.copy(curP.position);if(ui.meter>0){const s=ui.meter*(ui.cam==='pitch'?.13:.09);meterR.scale.setScalar(s);meterR.material.color.set(Math.abs(ui.meter-1)<.35?'#7dff6a':'#ffffff')}}
 hint.visible=S.phase==='pitch'&&hb&&(ui.marks||S.tee)&&!['echo','peek'].includes(S.pit.type)&&S.t/S.pit.T>(S.tee?0:S.Df.mark);if(hint.visible){const s=S.t/S.pit.T;hint.position.set(S.pit.tx,S.pit.ty,.01);hint.scale.setScalar(.07+Math.max(0,1-s)*.3);hint.material.opacity=.35+.5*s}
 // camera
 let P,Lk,fv;const pr=cam.aspect<1;
 if(mode==='bat'){P=[0,pr?2.1:1.95,pr?5.6:4.3];Lk=[0,pr?.9:1.12,-9];fv=pr?52:38}
 else if(mode==='pitch'){P=[2,2.7,-21.5];Lk=[-.05,pr?.6:.95,0];fv=pr?30:22}
 else if(S.path&&(live||S.phase==='dead')){const bx=b.x,bz=Math.min(b.z,0),d=hyp(bx,bz);P=[bx*.42,9+d*.13+(S.res?.hr?1:0),12+bz*.42];Lk=[bx*.8,Math.min(b.y*.45,9),bz*.86-2];fv=pr?58:42}
 else{P=[-11,7,10];Lk=[0,0,-15];fv=pr?62:44}
 if(ui.menu){if(!live)P=[-8,6.5,6],Lk=[0,.5,-14];const off=pr?0:-cam.aspect*2.4;P[0]+=off;Lk[0]+=off*1.6}
 const snap=camMode!==mode&&mode!=='play',e=snap?1:1-Math.exp(-dt*(live?4.5:6));camMode=mode;camP.lerp(V.set(...P),e);camL.lerp(V.set(...Lk),e);camF+=(fv-camF)*e;cam.position.copy(camP);if(shake>0){shake-=dt;cam.position.x+=Math.sin(shake*90)*shake*.25;cam.position.y+=Math.cos(shake*77)*shake*.2}cam.lookAt(camL);if(Math.abs(cam.fov-camF)>.01){cam.fov=camF;cam.updateProjectionMatrix()}
 if(cheerT>0)cheerT-=dt;crowdMove(S.time);
 if(sparks.visible){sparks.t-=dt;const a=sparks.geometry.attributes.position;sparks.v.forEach((q,i)=>{q.b-=9*dt;q.x+=q.a*dt;q.y+=q.b*dt;q.z+=q.c*dt;a.setXYZ(i,q.x,q.y,q.z)});a.needsUpdate=true;if(sparks.t<0)sparks.visible=false}
 R3.render(scene,cam)}
