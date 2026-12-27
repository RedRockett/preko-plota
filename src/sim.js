/* ================= 1. DATA: change kids, fields and pitches here ================= */
// sk = [contact, power, speed, fielding, pitching], each 1..10
const KIDS=[
 {n:'Buca',sk:[4,10,2,4,5],h:1.0,w:1.35,skin:'#f0c19c',hair:'#6b3d1f',st:'buzz',cap:1,L:0,en:'Hits it into the next village. Walks there after it.',sr:'Šalje loptu u susedno selo. Posle ide po nju.'},
 {n:'Strela',sk:[7,3,10,7,3],h:.98,w:.85,skin:'#d99b6c',hair:'#231a18',st:'tail',L:1,en:'Already on first while you read this.',sr:'Dok ovo čitaš, ona je već na prvoj.'},
 {n:'Čvorak',sk:[6,5,6,6,8],h:1.02,w:.9,skin:'#f3caa8',hair:'#c8571b',st:'mess',fr:1,L:0,en:'Whistles before every pitch.',sr:'Zvižduće pre svakog bacanja.'},
 {n:'Profa',sk:[9,3,3,6,6],h:.95,w:.9,skin:'#f0c4a0',hair:'#3a2a20',st:'bowl',gl:1,L:0,en:'Works out the angle first. Is usually right.',sr:'Prvo izračuna ugao. Obično pogodi.'},
 {n:'Dunja',sk:[7,7,5,8,4],h:1.05,w:1,skin:'#c98a5e',hair:'#4a2413',st:'curly',L:0,en:'Nothing gets past her. Nothing.',sr:'Pored nje ništa ne prolazi. Ništa.'},
 {n:'Kliker',sk:[5,2,8,9,5],h:.82,w:.85,skin:'#f5d0b0',hair:'#e6c25a',st:'mess',L:0,en:'Smallest kid, biggest dive.',sr:'Najmanji, a najdalje se baca.'},
 {n:'Mrva',sk:[8,2,9,5,2],h:.8,w:.8,skin:'#e8b48c',hair:'#8a4b22',st:'pig',fr:1,L:1,en:'Pitchers can never find her strike zone.',sr:'Bacači nikad ne nađu njenu zonu.'},
 {n:'Varnica',sk:[4,6,4,5,10],h:1.1,w:.8,skin:'#f2cdb0',hair:'#1d1d28',st:'spike',L:1,en:'His curve makes the streetlights flicker.',sr:'Od njegove krive lopte trepere bandere.'},
 {n:'Baklava',sk:[6,8,3,4,4],h:.95,w:1.25,skin:'#cf9465',hair:'#1f1512',st:'bun',L:0,en:'Swings sweet, runs slow.',sr:'Slatko udara, sporo trči.'},
 {n:'Vihor',sk:[5,6,9,6,5],h:1.06,w:.9,skin:'#a86b42',hair:'#17110f',st:'curly',cap:1,L:0,en:'Runs first, asks which base later.',sr:'Prvo trči, pa pita na koju bazu.'},
 {n:'Kvaka',sk:[5,5,5,7,9],h:1,w:1,skin:'#efc09a',hair:'#777d8c',st:'bowl',cap:1,L:0,en:'There is always a catch. It is in his glove.',sr:'Uvek ima neka kvaka. U njegovoj rukavici.'},
 {n:'Jagoda',sk:[8,6,6,5,3],h:.94,w:1,skin:'#f6cfb4',hair:'#c22f3a',st:'pig',L:1,en:'Bats left, throws left, eats dessert first.',sr:'Udara levom, baca levom, prvo jede dezert.'},
 {n:'Betonjer',sk:[3,9,3,7,6],h:1.14,w:1.25,skin:'#e2ab80',hair:'#2a1c14',st:'buzz',L:0,en:'Built a mound once. By himself.',sr:'Jednom je sam sagradio humku.'},
 {n:'Zvrk',sk:[6,4,7,6,8],h:.9,w:.9,skin:'#d8a075',hair:'#5a2f7a',st:'spike',gl:1,L:1,en:'Spins. The ball spins too.',sr:'Vrti se. I lopta se vrti.'},
 {n:'Sova',sk:[7,5,4,8,6],h:1,w:.95,skin:'#f1c7a6',hair:'#b98a4a',st:'long',gl:1,L:0,en:'Sees the ball best at dusk.',sr:'Loptu najbolje vidi u sumrak.'},
 {n:'Limun',sk:[6,7,7,4,4],h:1.03,w:.95,skin:'#eab98f',hair:'#f0d24a',st:'long',L:0,en:'Makes a sour face, then hits a double.',sr:'Napravi kiselu facu, pa udari dupli.'},
 {n:'Cipiripi',sk:[7,4,8,8,2],h:.86,w:.85,skin:'#e0a57c',hair:'#2b2320',st:'tail',cap:1,L:0,en:'Never stops talking. Not even mid-slide.',sr:'Ne prestaje da priča. Ni dok klizi u bazu.'},
 {n:'Gusar',sk:[4,8,5,5,7],h:1.07,w:1.1,skin:'#edbb92',hair:'#93351f',st:'mess',L:0,en:'Steals bases. Gives them back after the game.',sr:'Krade baze. Posle meča ih vrati.'},
 {n:'Ajkula',sk:[6,7,6,4,7],h:1.02,w:.95,skin:'#b87a50',hair:'#17202e',st:'spike',L:0,en:'Smells a slow pitch from two streets away.',sr:'Sporu loptu nanjuši iz druge ulice.'},
 {n:'Pahulja',sk:[8,3,5,9,5],h:.93,w:.9,skin:'#fbdcc6',hair:'#f3ead2',st:'bun',L:1,en:'Quiet. The ball lands softly in her glove.',sr:'Tiha. Lopta joj meko pada u rukavicu.'},
 {n:'Džezva',sk:[5,8,2,6,8],h:.98,w:1.3,skin:'#8f5a38',hair:'#140f0d',st:'curly',gl:1,L:0,en:'Slow to boil. Then watch out.',sr:'Sporo provri. A onda se čuvaj.'},
 {n:'Kockica',sk:[9,4,5,5,4],h:.88,w:1.05,skin:'#f0c29b',hair:'#7a4a22',st:'bowl',fr:1,L:0,en:'Collects stickers and singles.',sr:'Skuplja sličice i singlove.'},
 {n:'Fenjer',sk:[3,6,6,7,9],h:1.12,w:.85,skin:'#dba278',hair:'#c98a2b',st:'long',L:1,en:'Throws best after the streetlights come on.',sr:'Najbolje baca kad se upale bandere.'},
 {n:'Tutnjava',sk:[5,9,5,3,4],h:1.09,w:1.2,skin:'#a4683f',hair:'#24140f',st:'pig',L:1,en:'You hear her swing before you see it.',sr:'Njen zamah prvo čuješ, pa vidiš.'}];
// friends: a pair on the same team gets +1 contact and +1 fielding each
const PALS=[[0,8],[1,9],[2,13],[3,14],[4,23],[5,6],[7,22],[10,18],[11,15],[12,20],[16,21],[17,19]],palOf=i=>{const p=PALS.find(p=>p.includes(i));return p[0]===i?p[1]:p[0]};
KIDS.forEach((k,i)=>k.id=i);
const TEAMS=[{en:'Plums',sr:'Šljive',c:'#7a2f7d',c2:'#ffd35c',p:'#f4ead2',f:0},{en:'Hornets',sr:'Stršljeni',c:'#f0a020',c2:'#2a2230',p:'#3b3450',f:1},{en:'Catfish',sr:'Somovi',c:'#1f8a92',c2:'#ff8a5c',p:'#e8f0ea',f:2},{en:'Pigeons',sr:'Golubovi',c:'#7f8da3',c2:'#f2f5f8',p:'#39445a',f:3},
 {en:'Snowplows',sr:'Grtalice',c:'#2f62c9',c2:'#ffffff',p:'#dfe8fb',f:4},{en:'Paprikas',sr:'Paprike',c:'#d3321f',c2:'#8fce5a',p:'#fff1dc',f:0},{en:'Pretzels',sr:'Perece',c:'#a8652c',c2:'#ffe9bd',p:'#4a2c17',f:1},{en:'Crickets',sr:'Zrikavci',c:'#3f9a3c',c2:'#f6e85a',p:'#263a22',f:2}];
// fence: [corner, centre] in metres. bounce/roll: how lively the ground is
const FIELDS=[
 {id:'livada',en:'Plum Orchard',sr:'Šljivik',noteEn:'Soft grass, no wind.',noteSr:'Meka trava, bez vetra.',fence:[45,56],H:2.2,bounce:.46,roll:5.5,wind:[0,0],ob:[[-24,-39,1.7,3.6],[29,-33,1.7,3.6]]},
 {id:'blok',en:'The Block',sr:'Blok',noteEn:'Hard ground: grounders fly. Short corners, high wall.',noteSr:'Tvrda podloga, lopta leti. Kratki uglovi, visok zid.',fence:[41,54],H:3.6,bounce:.62,roll:3,wind:[0,0],ob:[[13,-46,.8,2.2],[-13,-46,.8,2.2]]},
 {id:'plaza',en:'River Beach',sr:'Plaža',noteEn:'Sand stops the ball dead. Wind blows out to right.',noteSr:'Pesak zaustavlja loptu. Vetar duva udesno.',fence:[46,58],H:1.5,bounce:.28,roll:9,wind:[2.2,-1.2],ob:[]},
 {id:'krov',en:'The Rooftop',sr:'Krov',noteEn:'Ten floors up. Short, with a tall net and chimneys in play.',noteSr:'Deseti sprat. Kratko, visoka mreža, dimnjaci u igri.',fence:[37,48],H:5.2,bounce:.56,roll:3.4,wind:[0,0],ob:[[-17,-35,1.1,2.6],[17,-35,1.1,2.6],[0,-43,1.3,2.2]]},
 {id:'sneg',en:'Snow Hill',sr:'Snežno brdo',noteEn:'Deep snow, dead bounces. Wind blows in. Mind the snowmen.',noteSr:'Dubok sneg, lopta ne odskače. Vetar u lice. Pazi na Sneška.',fence:[43,52],H:1.7,bounce:.2,roll:7.5,wind:[0,1.6],ob:[[-20,-42,1.1,2.1],[23,-38,1.1,2.1]]}];
const PITCH={fast:{T:.74,bx:0,by:.1,err:.10,cost:1},slow:{T:1.18,bx:0,by:.62,err:.08,cost:.7},hook:{T:.95,bx:.75,by:.4,err:.13,cost:1.2},drop:{T:.9,bx:0,by:.72,err:.13,cost:1.2},
 // cards: trick pitches. They are hard to hit, and they wear the pitcher out
 zig:{T:.92,bx:0,by:.25,err:.03,cost:5,card:1},echo:{T:.9,bx:0,by:.2,err:.05,cost:5,card:1},peek:{T:.95,bx:.3,by:.3,err:.05,cost:5,card:1},heavy:{T:.86,bx:0,by:.15,err:.05,cost:5,card:1}};
const CARDS={pit:['zig','echo','peek','heavy','lemon'],bat:['pin','hopper','honey']},isBat=c=>CARDS.bat.includes(c);
const DIFF=[{T:1.42,cpuT:.075,cpuA:.17,win:1.45,cpuCtl:1.35,mark:.2},{T:1.14,cpuT:.056,cpuA:.135,win:1.12,cpuCtl:1,mark:.45},{T:.94,cpuT:.045,cpuA:.115,win:.95,cpuCtl:.8,mark:.75},{T:.8,cpuT:.036,cpuA:.095,win:.82,cpuCtl:.62,mark:.88}];

/* ================= 2. RULES AND PHYSICS (no drawing in this part) ================= */
const BL=18,DG=BL*Math.SQRT1_2,BASE=[[0,0],[DG,-DG],[0,-2*DG],[-DG,-DG],[0,0]];
const SPOT=[[0,-13],[0,2],[10.8,-17],[4,-27],[-9.5,-20.5],[-20,-37],[0,-43],[20,-37]]; // P C 1B 2B 3B LF CF RF
const ZONE={x:.34,y0:.42,y1:1.16};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,hyp=Math.hypot;
const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());
const fenceR=(f,a)=>f.fence[0]+(f.fence[1]-f.fence[0])*Math.max(0,Math.cos(2*clamp(a,-.7854,.7854)));
const isFoul=(x,z)=>Math.abs(x)>-z+.12;
const runPos=p=>{const i=clamp(Math.floor(p),0,3),k=p-i,a=BASE[i],b=BASE[i+1];return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]};
const STEP=1/60;
// Whole path of a loose ball, worked out in advance. Everyone (fielders, runners, camera) reads from it.
function flight(x,y,z,vx,vy,vz,F,hop=0){
 const o={p:[],land:-1,hr:-1,foul:false,far:0};let out=false;
 for(let i=0;i<900;i++){
  o.p.push([x,y,z]);
  const s=hyp(vx,vy,vz),k=.0078*s*STEP;
  if(y>.12||vy>0){vx-=vx*k-(o.land<0?F.wind[0]*STEP:0);vz-=vz*k-(o.land<0?F.wind[1]*STEP:0);vy-=vy*k+9.8*STEP}
  x+=vx*STEP;y+=vy*STEP;z+=vz*STEP;
  if(y<=.1){y=.1;if(o.land<0){o.land=i;o.far=hyp(x,z);if(o.hr<0)o.foul=isFoul(x,z)}
   if(hop>0){hop--;vy=4.6+Math.random()*3.6;const c=(Math.random()-.5)*.8,q=vx*Math.cos(c)-vz*Math.sin(c);vz=vx*Math.sin(c)+vz*Math.cos(c);vx=q}else if(vy<-1.6){vy*=-F.bounce;vx*=.8;vz*=.8}else{vy=0;const h=hyp(vx,vz),d=Math.max(0,h-F.roll*STEP)/(h||1);vx*=d;vz*=d}}
  for(const b of F.ob){const q=hyp(x-b[0],z-b[1]);if(y<b[3]&&q<b[2]&&q>0){const nx=(x-b[0])/q,nz=(z-b[1])/q,d=vx*nx+vz*nz;x=b[0]+nx*b[2];z=b[1]+nz*b[2];if(d<0){vx-=1.5*d*nx;vz-=1.5*d*nz}if(o.land<0){o.land=i;o.far=hyp(x,z);o.foul=isFoul(x,z)}}}
  const r=hyp(x,z),a=Math.atan2(x,-z),R=fenceR(F,a);
  if(!out&&r>R-.2){
   if(y>F.H&&o.land<0){out=true;if(!isFoul(x,z))o.hr=i;else o.foul=true}
   else{const nx=x/r,nz=z/r,d=vx*nx+vz*nz;if(d>0){vx-=1.4*d*nx;vz-=1.4*d*nz;vx*=.75;vz*=.75}x=nx*(R-.22);z=nz*(R-.22)}}
  if(y<=.11&&vy===0&&hyp(vx,vz)<.1)break;
  if(out&&o.land>=0)break;
 }
 return o}

class Sim{
 constructor(o){ // o:{teams:[[8 kid ids],[8]],cpu:[bool,bool],field,diff,innings,derby}
  Object.assign(this,o);this.F=FIELDS[o.field];this.Df=DIFF[o.diff];this.ev=[];
  this.score=[0,0];this.hits=[0,0];this.line=[[],[]];this.inn=1;this.half=0;this.outs=0;this.b=0;this.s=0;this.up=[0,0];this.inat=[0,0];this.pocket=[[],[]];this.tm=this.tm||[0,1];this.nm=this.nm||[null,null];this.on=[null,null,null,null];
  this.tk={};this.time=0;this.K=this.teams.map(t=>{const o={};for(const i of t){const k=KIDS[i],sk=k.sk.slice();if(t.includes(palOf(i))){sk[0]=Math.min(10,sk[0]+1);sk[3]=Math.min(10,sk[3]+1)}o[i]={...k,sk}}return o});this.stat={};this.lastPlay='';
  this.def=o.def||this.teams.map(t=>{ // best pitcher pitches, fast hands infield, legs outfield
   const l=t.slice(),take=f=>l.splice(l.reduce((b,k,i)=>f(KIDS[k].sk)>f(KIDS[l[b]].sk)?i:b,0),1)[0],d=[];
   d[0]=take(s=>s[4]*2-s[2]*.3);d[6]=take(s=>s[2]*1.3+s[3]);d[3]=take(s=>s[3]*1.3+s[2]);d[4]=take(s=>s[3]*1.4+s[2]*.5);d[5]=take(s=>s[2]+s[3]*.6);d[7]=take(s=>s[2]+s[3]*.6);d[2]=take(s=>s[3]);d[1]=l[0];return d});
  this.order=o.order||this.teams.map(t=>{const s=t.slice().sort((a,b)=>KIDS[b].sk[0]+KIDS[b].sk[2]-KIDS[a].sk[0]-KIDS[a].sk[2]);const p=s.slice().sort((a,b)=>KIDS[b].sk[1]*1.3+KIDS[b].sk[0]-KIDS[a].sk[1]*1.3-KIDS[a].sk[0]).slice(0,2);const r=s.filter(k=>!p.includes(k));return[r[0],r[1],p[1],p[0],...r.slice(2)]});
  this.ball={x:0,y:1,z:-13};this.run=[];this.field_();this.pre(1.2)}
 get bat(){return this.half}get fld(){return 1-this.half}
 get batter(){return this.K[this.bat][this.batterId]}
 get batterId(){return this.order[this.bat][this.up[this.bat]%8]}
 get pitcher(){return this.K[this.fld][this.def[this.fld][0]]}
 get pk(){return this.fld+'-'+this.def[this.fld][0]}get fat(){return this.tk[this.pk]||0}
 give(t,kind){const L=kind?CARDS[kind]:[...CARDS.pit,...CARDS.bat],c=L[Math.random()*L.length|0];if(this.derby||this.tee&&!isBat(c)||this.pocket[t].length>=3)return;this.pocket[t].push(c);this.emit('card',{t,c})}
 spend(t,c){const i=this.pocket[t].indexOf(c);if(i<0)return false;this.pocket[t].splice(i,1);return true}
 lemon(){if(this.phase!=='pre'||!this.spend(this.fld,'lemon'))return;this.tk[this.pk]=0;this.emit('lemon')}
 emit(k,d){this.ev.push({k,...d})}
 field_(){this.f=this.def[this.fld].map((id,i)=>{const k=this.K[this.fld][id];return{id,i,k,x:SPOT[i][0],z:SPOT[i][1],spd:3.7+k.sk[2]*.17,arm:14.5+(k.sk[4]*.5+k.sk[3]*.5)*.7,act:'idle',at:0,tried:0}})}
 pre(wait=.5){this.phase='pre';this.t=0;this.wait=wait;this.pit=null;this.sw=null;this.steal=false;this.holder=this.f[0];this.thr=null;this.path=null;this.want=0;this.mv=null;this.cpuIn=wait+.5+Math.random()*.7;
  this.run=[1,2,3].filter(b=>this.on[b]!=null).map(b=>this.mk(this.on[b],b));this.emit('pre')}
 mk(id,b){return{id,k:this.K[this.bat][id],start:b,p:b,tgt:b,spd:4.9+KIDS[id].sk[2]*.2,steal:false,must:false,out:false,in:false,turns:0,wait:0}}
 save(){return{teams:this.teams,tm:this.tm,nm:this.nm,errors:this.errors,tee:this.tee,cpu:this.cpu,field:this.field,diff:this.diff,innings:this.innings,def:this.def,order:this.order,st:JSON.parse(JSON.stringify({score:this.score,hits:this.hits,line:this.line,inn:this.inn,half:this.half,outs:this.outs,b:this.b,s:this.s,up:this.up,inat:this.inat,pocket:this.pocket,on:this.on,tk:this.tk,stat:this.stat}))}}
 load(st){Object.assign(this,st);this.field_();this.pre(1);return this}
 addInat(t,v){const b=this.inat[t];this.inat[t]=clamp(b+v,0,100);if(this.inat[t]>=100&&this.pocket[t].length<3&&!this.derby){this.inat[t]=0;this.give(t)}}

 /* ----- pitching ----- */
 pitchGo(type,x,y,acc){ // acc 0..1 = how well the throw was timed
  if(this.phase!=='pre'||this.t<this.wait)return false;
  if(!PITCH[type]||PITCH[type].card&&!this.spend(this.fld,type))type='fast';
  const P=PITCH[type],k=this.pitcher.sk[4],tr=clamp((this.fat-25)/40,0,1),e=P.err*(1.5-acc)*(1.35-k*.07)*(1+tr)*(this.cpu[this.fld]?this.Df.cpuCtl:1)*(this.derby?.3:1);
  const L=this.pitcher.L?-1:1;
  this.pit={type,x0:.35*L,y0:1.55,tx:x+gauss()*e,ty:Math.max(.08,y+gauss()*e),T:P.T*this.Df.T*(1.13-k*.022)*(1+tr*.15)*(this.derby?1.05:1),bx:P.bx*(.6+k*.06)*L,by:P.by,card:P.card};if(this.tee)Object.assign(this.pit,{type:'tee',tx:0,ty:.74,T:1.5,card:0});if(this.steal||this.cpu[this.bat]&&!this.tee&&this.b+this.s<5&&Math.random()<.3)this.lead();
  this.tk[this.pk]=this.fat+P.cost;this.phase='wind';this.t=0;this.holder=null;this.f[0].act='pitch';this.f[0].at=0;this.emit('wind');this.plan=null;
  if(this.cpu[this.bat])this.plan=this.cpuSwing();return true}
 // stealing: runners with a free base ahead leave with the windup
 canGo(){const o=this.on;return[1,2].filter(b=>o[b]!=null&&(o[b+1]==null||b===1&&o[2]!=null&&o[3]==null))}
 askSteal(v=!this.steal){if(this.phase!=='pre'||this.tee||this.derby||!this.canGo().length)return false;this.steal=v;this.emit('steal',{v});return true}
 lead(){const G=this.canGo();for(const r of this.run)if(G.includes(r.start)&&(this.steal||r.k.sk[2]>=8&&r.start===1&&this.on[2]==null&&Math.random()<.35)){r.steal=true;r.tgt=r.start+1;r.wait=.98}}
 creep(dt){for(const r of this.run)if(r.steal){if(r.wait>0){r.wait-=dt;continue}r.p=Math.min(r.tgt,r.p+r.spd*dt/BL)}}
 catchThief(){ // the pitch reached the catcher while someone was running
  const c=this.f[1];this.path={p:[[0,.8,1.6]],land:0,hr:-1,foul:false,far:0};this.pi=0;this.phase='play';this.t=0;this.air=false;this.canFly=false;this.res={runs:0,outs:0,by:[],steal:true};this.holdT=0;this.calm=0;this.still=0;
  this.f.forEach(f=>{f.tried=0;f.goal=null;f.act='idle'});this.br={out:true,batter:true};this.ch=c;this.chI=0;this.cv=[null,this.f[2],this.f[3],this.f[4],c];for(let b=1;b<4;b++)this.cv[b].goal=[BASE[b][0]*.97,BASE[b][1]*.98];this.holder=c;c.act='catch';c.at=0;this.want=0;this.emit('thief')}
 pitchAt(s){const p=this.pit;if(p.type==='tee')return[p.tx,p.ty,0];const u=Math.max(0,4*s*(1-s));return[lerp(p.x0,p.tx,s)+p.bx*u+(p.type==='zig'?Math.sin(s*19)*.42*u:0),Math.max(.09,lerp(p.y0,p.ty,s)+p.by*u),-12.4*(1-s)]}
 inZone(){const p=this.pit;return Math.abs(p.tx)<=ZONE.x+.06&&p.ty>=ZONE.y0-.06&&p.ty<=ZONE.y1+.06}
 cpuPitch(){const r=Math.random(),pk=this.pocket[this.fld];if(this.fat>28)this.lemon();const cd=pk.find(c=>PITCH[c]);let ty=cd&&this.s>0&&r<.4?cd:r<.45?'fast':r<.65?'hook':r<.82?'drop':'slow';if(this.derby)ty=this.practice?['fast','slow','hook','drop'][Math.random()*4|0]:'fast';
  const edge=this.derby?.35:this.b>=3?.55:this.s===2?1.2:1,a=Math.random()*6.283;
  this.pitchGo(ty,Math.cos(a)*ZONE.x*edge,.79+Math.sin(a)*.37*edge,.65)}
 /* ----- batting ----- */
 cpuSwing(){const p=this.pit,k=this.batter.sk,z=this.inZone(),d=Math.max(Math.abs(p.tx)-ZONE.x,ZONE.y0-p.ty,p.ty-ZONE.y1,0),go=this.tee?1:z?.70+(this.s===2?.18:0):Math.max(0,.42-d*2+(this.s===2?.1:0));
  if(Math.random()>go)return null;
  const sk=1.3-k[0]*.055,off=this.tee?.8:p.card?1.6:p.type==='fast'?1:1.13;
  return{t:p.T-.12+gauss()*this.Df.cpuT*sk*off,x:p.tx+gauss()*this.Df.cpuA*sk*off,y:p.ty-.05+gauss()*this.Df.cpuA*sk*off,m:this.pocket[this.bat].find(c=>isBat(c)&&Math.random()<.5)||(k[1]>=7&&Math.random()<.5?'power':k[2]>=8&&Math.random()<.3?'ground':'contact')}}
 swing(x,y,m){ // m: contact, power, bunt, inat
  if(this.sw||(this.phase!=='pitch'&&this.phase!=='wind'))return false;
  if(isBat(m)&&!this.spend(this.bat,m))m='power';
  this.sw={x,y,m,t:this.phase==='pitch'?this.t:-1};this.emit('swing',{m});return true}
 judge(){ // called when the ball reaches the bat
  const p=this.pit,w=this.sw,k=this.batter.sk,hum=!this.cpu[this.bat],M={contact:[1,1,.92],power:[.72,.74,1.13],bunt:[1.7,1.2,.3],ground:[1.15,1.1,.97],pin:[1.7,1.5,1.27],hopper:[1.5,1.4,.9],honey:[1.3,1.25,.92]}[w.m];
  const tw=.13*M[0]*(.86+k[0]*.028)*(hum?this.Df.win:1),rw=.31*M[1]*(.86+k[0]*.028)*(hum?this.Df.win:1);
  const dt=w.t+.12-p.T,dx=p.tx-w.x,dy=p.ty-w.y,r=hyp(dx,dy);
  w.dt=dt;w.off=r/rw;w.tim=dt/tw;
  if(Math.abs(dt)>tw||r>rw)return false;
  const q=(1-.62*(dt/tw)**2)*(1-.55*(r/rw)**2),side=this.batter.L?1:-1;
  let spd=(15+k[1]*.62+15.5*q)*M[2],ang=9+dy*100+gauss()*6,spray=side*(-dt/tw)*58+dx*14+gauss()*5;
  if(w.m==='bunt'){spd=5+Math.random()*4;ang=-12+gauss()*8;spray=clamp(spray*.7+gauss()*10,-60,60)}
  if(w.m==='pin'){ang=clamp(ang,12,38);spray*=.6}if(w.m==='ground')ang=clamp(ang-20,-24,4);if(w.m==='hopper'){ang=-9;spd=Math.max(17,spd*.8);spray*=.7}if(p.type==='heavy'){spd*=.66;ang-=6}
  ang=clamp(ang,-28,68);if(Math.abs(spray)>45)spd*=.85;
  const a=ang*Math.PI/180,b=clamp(spray,-80,80)*Math.PI/180;
  this.hit(p.tx,Math.max(.3,p.ty),-.2,spd*Math.cos(a)*Math.sin(b),spd*Math.sin(a),-spd*Math.cos(a)*Math.cos(b),w.m);this.emit('hit',{q,spd,m:w.m});return true}
 hit(x,y,z,vx,vy,vz,m){
  this.path=flight(x,y,z,vx,vy,vz,this.F,m==='hopper'?6:0);this.pi=0;this.phase='play';this.t=0;this.air=true;this.res={honey:m==='honey',trick:!!this.pit.card,runs:0,outs:0,err:false,fly:false,force:false,dbl:0,by:[]};this.holdT=0;this.calm=0;this.held=0;this.still=0;
  this.f.forEach(f=>{f.tried=0;f.goal=null;f.act='idle'});
  const b=this.mk(this.batterId,0);b.batter=true;b.tgt=1;b.wait=.3;this.run.push(b);this.br=b;
  if(this.derby){this.run=[];return}
  this.assign()}
 /* ----- fielding ----- */
 reachIdx(f){const P=this.path.p,now=this.pi;for(let i=now;i<P.length;i+=2){if(P[i][1]>2.1)continue;const d=hyp(P[i][0]-f.x,P[i][2]-f.z)-.8;if(d<=f.spd*Math.max(0,(i-now)*STEP-(this.t<.3?.42:0)))return i}return P.length+Math.round(hyp(P[P.length-1][0]-f.x,P[P.length-1][2]-f.z)/f.spd*60)}
 assign(){let best=1e9,c=this.f[0];for(const f of this.f){const i=this.reachIdx(f)+(f.i===1?12:0);if(i<best){best=i;c=f}}
  this.ch=c;this.chI=best;this.canFly=this.air&&this.path.hr<0&&best<=this.path.land;
  const cv=[null,this.f[2],this.f[3],this.f[4],this.f[1]];for(let b=1;b<5;b++)if(cv[b]===c)cv[b]=c===this.f[0]?c:this.f[0];this.cv=cv;
  for(let b=1;b<5;b++)if(cv[b]!==c)cv[b].goal=[BASE[b][0]*.97,BASE[b][1]*.98-(b===4?.3:0)]}
 forced(r){if(r.out||r.in||this.res.fly)return false;if(r.batter)return r.p<1;if(this.br.out||r.p>=r.start+1)return false;for(let b=1;b<r.start;b++)if(!this.run.some(q=>q.start===b&&!q.out))return false;return true}
 safe(r){return!(r.p<.5)&&Math.abs(r.p-Math.round(r.p))<.012&&!r.must}
 throwTo(b){if(this.phase!=='play'||this.derby)return;this.want=b;if(this.holder&&this.holdT>=0)this.release(b)}
 release(b){const h=this.holder;this.want=0;const B=BASE[b],d=hyp(h.x-B[0],h.z-B[1]);if(d<1.1)return;
  let rc=this.cv[b];if(rc===h)rc=this.f.filter(f=>f!==h).sort((p,q)=>hyp(p.x-B[0],p.z-B[1])-hyp(q.x-B[0],q.z-B[1]))[0],rc.goal=B.slice(),this.cv[b]=rc;
  const run=Math.max(0,hyp(rc.x-B[0],rc.z-B[1])-.8)/rc.spd;
  this.thr={x:h.x,y:1.4,z:h.z,b,rc,t:-.2,T:Math.max(d/h.arm,run-.1,.12)};h.act='throw';h.at=0;h.face=Math.atan2(B[0]-h.x,B[1]-h.z);h.goal=null;this.holder=null;this.holdT=0;this.emit('throw',{b})}
 ballTime(b){const B=BASE[b],d=(x,z)=>hyp(x-B[0],z-B[1]);if(this.holder)return .3+d(this.holder.x,this.holder.z)/this.holder.arm;
  if(this.thr){const q=this.thr;return q.T-q.t+(q.b===b?0:.4+hyp(BASE[q.b][0]-B[0],BASE[q.b][1]-B[1])/q.rc.arm)}
  const i=Math.min(this.chI,this.path.p.length-1),P=this.path.p[i];return Math.max(0,this.chI-this.pi)*STEP+.5+d(P[0],P[2])/this.ch.arm}
 decide(){ // where should the kid holding the ball throw?
  const h=this.holder;let best=null,bv=-1,open=null;
  for(const r of this.run){if(r.out||r.in||this.safe(r)&&r.tgt===Math.round(r.p))continue;
   const b=r.must?r.start:r.tgt>r.p?Math.floor(r.p)+1:Math.max(1,Math.floor(r.p)),F=r.must||this.forced(r)&&b===r.start+1;
   const tr=Math.abs(b-r.p)*BL/r.spd,B=BASE[b],d=hyp(h.x-B[0],h.z-B[1]),foot=d<1?0:(d-.9)/h.spd,arm=.3+d/h.arm,m=tr-Math.min(foot,arm)-(F?0:.22);
   if(m>.04){const v=this.outs+this.res.outs>=2?2+m:b*.8+(b===4?2:0)+(F?1:0)+Math.min(m,1);if(v>bv){bv=v;best={b,walk:foot<=arm}}}
   if(!open||b>open)open=b}
  if(best)return best;
  if(open){const d=hyp(h.x-BASE[open][0],h.z-BASE[open][1]);if(d>5)return{b:open}}
  if(hyp(h.x,h.z)>32)return{b:2};return null}
 out(r,how){r.out=true;r.how=how;this.res.outs++;this.res.by.push(how);if(how==='force'||r.batter&&r.p<1)this.res.force=true;this.addInat(this.fld,12);const q=runPos(r.p);this.emit('out',{how,x:q[0],z:q[1]})}
 take(f){this.holder=f;this.holdT=0;if(this.res.honey){this.res.honey=false;this.holdT=-1.25;this.emit('stuck')}f.act='catch';f.at=0;f.goal=null;const fly=this.air;this.air=false;this.path&&(this.pi=Math.min(this.pi,this.path.p.length-1));this.thr=null;this.emit('catch',{fly});
  if(fly){this.res.fly=true;this.out(this.br,'fly');for(const r of this.run)if(!r.batter&&!r.out&&!r.in){if(r.p>r.start+.012){r.must=true;r.tgt=r.start}else{r.p=r.start;r.tgt=r.start}}}}
 loose(dt){
  this.pi+=dt*60;const P=this.path.p,i=Math.min(P.length-1,this.pi|0),q=P[i],b=this.ball,sp=hyp(q[0]-b.x,q[1]-b.y,q[2]-b.z)/dt;b.x=q[0];b.y=q[1];b.z=q[2];
  if(this.path.hr>=0&&i>=this.path.hr&&!this.res.hr){this.res.hr=true;this.emit('hr',{far:this.path.far});for(const r of this.run){r.tgt=4;r.spd=9}}
  if(this.air&&this.path.land>=0&&i>=this.path.land){this.air=false;this.emit('land',{x:q[0],z:q[2]});if(this.path.foul)return this.foul()}
  if(this.derby){if(!this.air&&!this.res.hr&&this.t>1||this.res.hr&&i>=P.length-1)this.endPlay();return}
  if(this.res.hr)return;
  for(const f of this.f){if(f.tried&&this.pi<f.tried)continue;const d=hyp(f.x-b.x,f.z-b.z);
   if(d<(b.y>1.9?.7:1)&&b.y<2.25){
    const bad=clamp((sp-13)*.017+.07-f.k.sk[3]*.016,.008,.42)*(f===this.ch?1:1.3);
    if(this.errors!==false&&Math.random()<bad){f.tried=this.pi+40;f.act='miss';f.at=0;if(this.air||sp>9)this.res.err=true;this.emit('miss');
     const a=P[Math.min(P.length-1,i+1)],vx=(a[0]-q[0])*60,vz=(a[2]-q[2])*60;this.air=false;this.path=flight(b.x,Math.max(.3,b.y),b.z,vx*.3+gauss()*1.5,1.5,vz*.3+gauss()*1.5,this.F);this.path.hr=-1;this.pi=0;f.tried=35;this.assign();return}
    return this.take(f)}}}
 foul(){this.phase='dead';this.t=0;this.dead=1;if(this.derby){this.dN=(this.dN||0)+1;this.dLast=0}else if(this.s<2||this.sw.m==='bunt')this.s++;this.run=this.run.filter(r=>!r.batter);this.run.forEach(r=>{r.p=r.tgt=r.start;r.steal=false});this.emit('foul');if(this.s>=3)this.k()}
 /* ----- running ----- */
 runCmd(d){if(this.phase!=='play'||this.res.hr)return;const L=this.run.filter(r=>!r.out&&!r.in).sort((a,b)=>b.p-a.p);
  if(d>0){let lim=9;for(const r of L){if(!r.must){const n=Math.min(4,Math.floor(r.p+.02)+1),m=r.tgt>r.p+.3&&r.tgt-r.p<.45?r.tgt+1:n;const g=Math.min(4,m);if(g<lim||g===4){r.tgt=Math.max(r.tgt,g);r.man=1.6}}lim=r.tgt}}
  else for(const r of L.reverse())if(!this.forced(r)&&r.tgt>r.p){const g=Math.floor(r.p);if(g>=1&&!L.some(q=>q!==r&&q.tgt===g)){r.tgt=g;r.man=1.6}}
  this.emit('runcmd',{d})}
 think(){const L=this.run.filter(r=>!r.out&&!r.in).sort((a,b)=>b.p-a.p),mg=this.cpu[this.bat]?.3:.45,two=this.outs+this.res.outs>=2;let lim=9;
  const flyHold=this.air&&this.canFly&&!two;
  for(const r of L){
   if(r.must){lim=r.tgt;continue}
   if(!r.batter&&flyHold&&!r.man)r.tgt=r.start;
   else{ if(this.forced(r)&&!r.batter)r.tgt=Math.max(r.tgt,r.start+1);
    const near=r.tgt-r.p<.3&&r.tgt>=r.p-.001;
    if(near&&r.tgt<4&&!(r.man>0)){const n=r.tgt+1,tr=(n-r.p)*BL/r.spd;if((n<lim||n===4&&lim!==4||n===4)&&tr+mg+(n===4?.1:0)<this.ballTime(n))r.tgt=n}
    // caught in between: turn back once if the ball is already waiting ahead
    if(!r.batter||r.p>1){const a=Math.ceil(r.p);if(r.tgt>r.p&&!this.forced(r)&&r.turns<1&&!(r.man>0)&&r.p-Math.floor(r.p)<.55&&r.p-Math.floor(r.p)>.02&&this.ballTime(a)+.15<(a-r.p)*BL/r.spd){const g=Math.floor(r.p);if(g>=1&&!L.some(q=>q!==r&&q.tgt===g)){r.tgt=g;r.turns++}}}}
   if(r.tgt>=lim&&r.tgt<4&&!this.forced(r))r.tgt=Math.max(Math.min(lim-1,r.tgt),Math.floor(r.p));
   lim=r.tgt}}
 play(dt){
  this.brain=(this.brain||0)-dt;if(this.brain<=0&&!this.res.hr&&!this.derby){this.brain=.1;this.think()}
  // runners
  for(const r of this.run){if(r.out||r.in)continue;if(r.man>0)r.man-=dt;if(r.wait>0){r.wait-=dt;continue}const s=r.spd*dt/BL;
   if(r.p<r.tgt)r.p=Math.min(r.tgt,r.p+s);else if(r.p>r.tgt)r.p=Math.max(r.tgt,r.p-s);
   if(r.must&&r.p<=r.start)r.must=false;
   if(r.p>=4){r.in=true;this.res.runs++;this.emit('score',{id:r.id})}}
  // ball
  if(this.thr){const q=this.thr;q.t+=dt;const s=clamp(q.t/q.T,0,1),B=BASE[q.b];this.ball.x=lerp(q.x,B[0],s);this.ball.z=lerp(q.z,B[1],s);this.ball.y=1.4+Math.sin(s*3.14)*q.T*q.T*1.6;if(q.t>=q.T){q.rc.x=lerp(q.rc.x,B[0],.6);q.rc.z=lerp(q.rc.z,B[1],.6);this.take(q.rc)}}
  else if(!this.holder){this.loose(dt);if(this.phase!=='play')return}
  // kids in the field
  for(const f of this.f){f.at+=dt;f.mvg=0;let g=f.goal,sp=f.spd;
   if(f===this.ch&&!this.holder&&!this.thr&&!this.res.hr){const i=Math.min(this.chI,this.path.p.length-1),P=this.path.p[i];g=[P[0],P[2]];if(this.pi>=this.chI){const b=this.ball;g=[b.x,b.z]}
    if(this.t<.4)g=null;if(f.act==='miss'&&f.at<.5)g=null;
    if(this.mv&&!this.cpu[this.fld]){g=[f.x+this.mv[0]*3,f.z+this.mv[1]*3];sp*=1.08;f.hand=.35}else if(f.hand>0){f.hand-=dt;if(f.hand<=0)this.assign()}}
   for(const o of this.F.ob){const q=hyp(f.x-o[0],f.z-o[1]);if(q<o[2]+.3&&q>0){f.x=o[0]+(f.x-o[0])/q*(o[2]+.3);f.z=o[1]+(f.z-o[1])/q*(o[2]+.3)}}
   if(f===this.holder){if(this.mv&&!this.cpu[this.fld])g=[f.x+this.mv[0]*3,f.z+this.mv[1]*3];else if(f.act==='catch'&&f.at<.15)g=null}
   if(g){const dx=g[0]-f.x,dz=g[1]-f.z,d=hyp(dx,dz);if(d>.12){const m=Math.min(d,sp*dt);f.x+=dx/d*m;f.z+=dz/d*m;f.mvg=1;f.face=Math.atan2(dx,dz)}else f.face=Math.atan2(this.ball.x-f.x,this.ball.z-f.z)}
   else if(f.act!=='throw'||f.at>.4)f.face=Math.atan2(this.ball.x-f.x,this.ball.z-f.z)}
  if(this.derby)return;
  const h=this.holder;
  if(h){this.ball.x=h.x+Math.sin(h.face||0)*.35;this.ball.y=1;this.ball.z=h.z+Math.cos(h.face||0)*.35;this.holdT+=dt;
   for(const r of this.run){if(r.out||r.in)continue;const fo=this.forced(r),b=r.must?r.start:r.start+1;
    if((fo||r.must)&&hyp(h.x-BASE[b][0],h.z-BASE[b][1])<1.05){this.out(r,r.must?'tag':'force');continue}
    if(!this.safe(r)){const q=runPos(r.p);if(hyp(h.x-q[0],h.z-q[1])<1.15)this.out(r,'tag')}}
   if(this.outs+this.res.outs>=3)return this.endPlay();
   if(this.want){if(this.holdT>=0)this.release(this.want)}
   else if(this.holdT>(this.cpu[this.fld]?.22:this.assist?(this.res.steal?.4:.75):2.2)&&!this.mv){const d=this.decide();if(d){if(d.walk)h.goal=BASE[d.b].slice();else if((this.still=(this.still||0)+1)<9)this.release(d.b)}else h.goal=null}}
  const live=this.run.filter(r=>!r.out&&!r.in);
  if((this.holder||this.res.hr)&&live.every(r=>this.safe(r)&&r.tgt===Math.round(r.p)))this.calm+=dt;else this.calm=0;
  if(this.calm>(live.length?.55:.35)||this.t>26)this.endPlay()}
 endPlay(){const R=this.res;
  if(this.derby){this.dN=(this.dN||0)+1;this.dLast=R.hr?Math.round(this.path.far):0;if(R.hr){this.dHR=(this.dHR||0)+1;this.dBest=Math.max(this.dBest||0,this.dLast)}this.emit('derby',{hr:!!R.hr,far:Math.round(this.path.far)});this.phase='dead';this.t=0;this.dead=1;return}
  let runs=R.runs;if(this.outs+R.outs>=3&&R.force)runs=0;this.outs=Math.min(3,this.outs+R.outs);this.on=[null,null,null,null];
  for(const r of this.run)if(!r.out&&!r.in){let b=clamp(Math.round(r.p),1,3);while(this.on[b]!=null&&b<3)b++;while(this.on[b]!=null&&b>1)b--;this.on[b]=r.id}
  if(R.steal){this.addRuns(runs);const ok=!R.outs;for(const r of this.run)if(r.steal){const q=this.st(r.id);if(!r.out&&Math.round(r.p)>r.start)q.sb=(q.sb||0)+1}this.emit('play',{msg:ok?'stolen':'nabbed',runs});this.phase='dead';this.t=0;this.dead=1.1;return}
  const st=this.st(this.batterId);st.ab++;let msg;
  if(R.hr){msg=runs===4?'slam':'hr';st.hr++}else if(R.outs>1){msg='dp';this.give(this.fld,'bat')}else if(R.outs)msg=R.by[0]==='fly'?(runs?'sac':'fly'):R.by[0]==='tag'?'tag':'force';
  else if(R.err)msg='err';else msg=['','single','double','triple','triple'][this.br.in?4:Math.round(this.br.p)]||'single';
  if(!this.br.out&&!R.err&&!(R.outs&&R.force)){st.h++;this.hits[this.bat]++;this.addInat(this.bat,R.hr?35:20);if(R.trick)this.give(this.bat,'bat')}st.rbi+=runs;
  this.addRuns(runs);this.lastPlay=msg;this.emit('play',{msg,runs,far:Math.round(this.path.far)});this.nextBat();this.phase='dead';this.t=0;this.dead=R.hr?1.6:1.2}
 st(id){return this.stat[id]||(this.stat[id]={ab:0,h:0,hr:0,rbi:0,k:0})}
 addRuns(n){this.score[this.bat]+=n;const l=this.line[this.bat];l[this.inn-1]=(l[this.inn-1]||0)+n}
 nextBat(){this.up[this.bat]++;this.b=this.s=0}
 k(){const s=this.st(this.batterId);s.ab++;s.k++;this.st(this.def[this.fld][0]).so=(this.st(this.def[this.fld][0]).so||0)+1;this.outs++;this.addInat(this.fld,18);this.emit('k');if(Math.random()<.6)this.give(this.fld,'pit');this.nextBat()}
 noHit(){ // ball reached the catcher
  if(this.tee){this.phase='dead';this.t=0;this.dead=.5;if(this.sw){this.s++;this.emit('strike',{sw:true});if(this.s>=3){this.k();this.dead=1.2}}return}
  this.count();if(this.outs<3&&!this.walked&&this.run.some(r=>r.steal))this.catchThief()}
 count(){this.walked=false;
  this.phase='dead';this.t=0;this.dead=.75;if(this.derby){this.dN=(this.dN||0)+1;this.dLast=0;this.emit('derby',{hr:false,far:0});return}
  if(this.sw||this.inZone()){this.s++;this.addInat(this.fld,4);this.emit('strike',{sw:!!this.sw});if(this.s>=3){this.k();this.dead=1.2}}
  else{this.b++;this.addInat(this.bat,3);this.emit('ball');if(this.b>=4){this.dead=1.2;this.walked=true;this.emit('walk');let r=0,c=this.batterId;for(let b=1;b<4;b++){const o=this.on[b];this.on[b]=c;c=o;if(c==null)break}if(c!=null)r=1;if(r)this.addRuns(1);this.nextBat()}}}
 relief(){const t=this.fld,d=this.def[t],v=i=>KIDS[d[i]].sk[4]*4-(this.tk[t+'-'+d[i]]||0);let b=1;for(let i=1;i<8;i++)if(v(i)>v(b))b=i;[d[0],d[b]]=[d[b],d[0]];this.refield();this.emit('relief',{id:d[0]})}
 refield(){if(this.phase==='pre'||this.phase==='dead'){this.field_();this.holder=this.f[0]}}
 after(){ // decide what follows a finished pitch or play
  if(this.derby){if(!this.practice&&(this.dN||0)>=10){this.phase='over';this.emit('over')}else this.pre(.4);return}
  const last=this.inn>=this.innings;
  if(this.half===1&&last&&this.score[1]>this.score[0])return this.over();
  if(this.outs<3)return this.pre(.35);
  if(this.half===0&&last&&this.score[1]>this.score[0])return this.over();
  if(this.half===1&&(last&&this.score[0]!==this.score[1]||this.inn>1&&Math.abs(this.score[0]-this.score[1])>=12))return this.over();
  const l=this.line[this.bat];l[this.inn-1]=l[this.inn-1]||0;
  this.outs=this.b=this.s=0;this.on=[null,null,null,null];if(this.half===1)this.inn++;this.half=1-this.half;
  if(this.inn>this.innings)this.on[2]=this.order[this.bat][(this.up[this.bat]+7)%8];
  for(const q in this.tk)if(q!==this.pk)this.tk[q]=Math.max(0,this.tk[q]-3);this.field_();if(this.cpu[this.fld]&&this.fat>36)this.relief();this.run=[];this.phase='half';this.t=0;this.emit('half')}
 over(){const l=this.line[this.bat];l[this.inn-1]=l[this.inn-1]||0;this.phase='over';this.emit('over')}
 home(dt){for(const f of this.f){f.at+=dt;f.mvg=0;const s=SPOT[f.i],dx=s[0]-f.x,dz=s[1]-f.z,d=hyp(dx,dz);if(d>.1){const m=Math.min(d,f.spd*1.7*dt);f.x+=dx/d*m;f.z+=dz/d*m;f.mvg=1;f.face=Math.atan2(dx,dz)}else f.face=f.i===1?Math.PI:Math.atan2(-f.x,-f.z)}
  const h=this.holder;if(h){this.ball.x=h.x+.25;this.ball.y=.95;this.ball.z=h.z+.2}}
 update(dt){this.time+=dt;this.t+=dt;
  if(this.phase==='pre'){this.home(dt);if((this.cpu[this.fld]||this.tee)&&this.t>this.cpuIn)this.cpuPitch()}
  else if(this.phase==='wind'){this.creep(dt);this.f[0].at+=dt;this.home(0);const h=this.f[0];this.ball.x=h.x+(h.k.L?-.3:.3);this.ball.y=1.4;this.ball.z=h.z+.1;if(this.sw&&this.sw.t<0){}if(this.t>.75){this.phase='pitch';this.t=0;this.f[0].at=.75;this.emit('release',{type:this.pit.type})}}
  else if(this.phase==='pitch'){this.creep(dt);this.f[0].at+=dt;const p=this.pit;if(this.plan&&this.t>=this.plan.t){const q=this.plan;this.plan=null;this.swing(q.x,q.y,q.m)}
   const q=this.pitchAt(this.t/p.T);this.ball.x=q[0];this.ball.y=q[1];this.ball.z=q[2];
   if(this.sw&&!this.sw.done&&this.t>=Math.max(p.T,this.sw.t+.12)){this.sw.done=1;if(this.judge())return}
   if(this.t>p.T*1.14&&(!this.sw||this.sw.done)){this.f[1].act='catch';this.f[1].at=0;this.emit('mitt');this.holder=null;this.noHit()}}
  else if(this.phase==='play')this.play(dt);
  else if(this.phase==='dead'){this.home(dt*(this.t>.4?1:0));if(this.t>this.dead)this.after()}
  else if(this.phase==='half'){if(this.t>1.7)this.pre(.7)}
 }}
