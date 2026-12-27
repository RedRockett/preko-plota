/* ================= 6. LEAGUE, ALBUM, STRATEGY ================= */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let L=store.get('league',null);const saveL=()=>store.set('league',L);
const lname=i=>i===L.me&&L.name?L.name:nm(TEAMS[i]);
function newLeague(roster){const mine=opt.team;
 const T=TEAMS.map((_,i)=>({i,w:0,l:0,rf:0,ra:0,def:null,order:null,ids:roster}));const pool=shuffle(KIDS.map((_,i)=>i).filter(i=>!roster.includes(i)));let c=0;
 // everyone else plays for several teams: this is a neighbourhood, not a franchise
 for(const q of T)if(q.i!==mine){q.ids=[];while(q.ids.length<8){const k=pool[c++%pool.length];if(!q.ids.includes(k))q.ids.push(k);if(c%pool.length===0)pool.push(pool.shift())}}
 const a=shuffle(TEAMS.map((_,i)=>i)),R=[];for(let r=0;r<7;r++){const g=[];for(let i=0;i<4;i++){const x=a[i],y=a[7-i];g.push((r+i)%2?[x,y]:[y,x])}R.push(g);a.splice(1,0,a.pop())}
 L={me:mine,name:opt.tname||'',T,R:[...R,...R.map(g=>g.map(([x,y])=>[y,x]))],r:0,stat:{},diff:opt.diff,inn:opt.inn,last:[],po:null,season:(L&&L.season||0)+1};saveL()}
const table=()=>L.T.slice().sort((a,b)=>b.w-a.w||(b.rf-b.ra)-(a.rf-a.ra)||a.i-b.i);
function leagueSim([aw,hm],live){const A=L.T[aw],H=L.T[hm],s=new Sim({teams:[A.ids,H.ids],tm:[aw,hm],cpu:live?[aw!==L.me,hm!==L.me]:[true,true],field:TEAMS[hm].f,diff:live?L.diff:1,innings:L.inn,errors:opt.errs,assist:true,
  def:A.def||H.def?[A.def||best0(A.ids).def[0],H.def||best0(H.ids).def[0]]:undefined,order:A.def||H.def?[A.order||best0(A.ids).order[0],H.order||best0(H.ids).order[0]]:undefined});s.nm=[aw,hm].map(i=>i===L.me&&L.name?L.name:null);s.game=[aw,hm];return s}
const best0=ids=>new Sim({teams:[ids,ids],cpu:[true,true],field:0,diff:1,innings:1});
function runOut(s){let n=0;while(s.phase!=='over'&&n++<4e5){s.update(1/60);s.ev.length=0}return s}
function book(s){const[a,h]=s.game,A=L.T[a],H=L.T[h],w=s.score[0]>s.score[1]?a:h;
 if(!L.po){A.rf+=s.score[0];A.ra+=s.score[1];H.rf+=s.score[1];H.ra+=s.score[0];L.T[w].w++;L.T[w===a?h:a].l++;
  // season numbers belong to a kid on a team
  for(const side of[0,1])for(const id of s.teams[side]){const q=s.stat[id];if(!q)continue;const k=s.game[side]+'-'+id,z=L.stat[k]||(L.stat[k]={});for(const f in q)z[f]=(z[f]||0)+q[f]}}
 else{const P=L.po.p.find(p=>p.includes(a)&&p.includes(h)&&p[2]<2&&p[3]<2);if(P)P[P[0]===w?2:3]++}
 L.last.push([a,h,s.score[0],s.score[1]])}
const myGame=()=>{if(L.champ!=null)return null;if(!L.po)return L.R[L.r].find(g=>g.includes(L.me));const p=L.po.p.find(p=>(p[0]===L.me||p[1]===L.me)&&p[2]<2&&p[3]<2);return p?((p[2]+p[3])%2?[p[0],p[1]]:[p[1],p[0]]):null};
function advance(mine){L.last=[];if(mine)book(mine);
 if(!L.po){for(const g of L.R[L.r])if(!g.includes(L.me))book(runOut(leagueSim(g)));L.r++;if(L.r>=L.R.length){const t=table();L.seed=t.map(x=>x.i);L.po={st:0,p:[[t[0].i,t[3].i,0,0],[t[1].i,t[2].i,0,0]]}}}
 else{for(const p of L.po.p)if(p[2]<2&&p[3]<2&&!(mine&&p.includes(mine.game[0])&&p.includes(mine.game[1])))book(runOut(leagueSim((p[2]+p[3])%2?[p[0],p[1]]:[p[1],p[0]])));
  if(L.po.p.every(p=>p[2]>1||p[3]>1)){const w=L.po.p.map(p=>p[2]>1?p[0]:p[1]);if(L.po.st===0)L.po={st:1,semi:L.po.p,p:[[w[0],w[1],0,0]]};else{L.champ=w[0];if(w[0]===L.me){trophy('champ');store.set('titles',store.get('titles',0)+1)}}}}
 saveL()}
function topKids(){const E=Object.entries(L.stat).map(([k,v])=>{const[t,i]=k.split('-').map(Number);return{t,i,...v}}),top=(f,ok=()=>true)=>E.filter(ok).sort((a,b)=>f(b)-f(a)).slice(0,3),m=Math.max(3,L.r*1.5);
 return[['hrL',top(e=>e.hr),e=>e.hr],['avgL',top(e=>e.h/e.ab,e=>e.ab>=m),e=>(e.h/e.ab).toFixed(3).replace(/^0/,'')],['rbiL',top(e=>e.rbi),e=>e.rbi],['kL',top(e=>e.so||0,e=>e.so),e=>e.so],['sbL',top(e=>e.sb||0,e=>e.sb),e=>e.sb]]}
function screen(h){$('menu').hidden=$('draft').hidden=$('hud').hidden=$('panel').hidden=true;$('bPause').hidden=true;$('bLang').hidden=$('bSnd').hidden=false;$('scr').hidden=false;$('scr').innerHTML=h;$('scr').scrollTop=0;scrOn=true}
let scrOn=false,redraw=null;
function openLeague(){redraw=openLeague;cup=null;if(!L)return openDraft();const g=myGame(),t=table(),dot=i=>`<u style="background:${TEAMS[i].c}"></u>`,over=L.champ!=null,opp=g&&g.find(i=>i!==L.me);
 const series=(p)=>`<div class="ser">${[0,1].map(i=>`<div>${dot(p[i])}<span>${esc(lname(p[i]))}</span><b>${p[2+i]}</b></div>`).join('')}</div>`;
 const mv=over&&Object.entries(L.stat).filter(([k])=>+k.split('-')[0]===L.champ).sort((a,b)=>(b[1].h*2+b[1].hr*3+b[1].rbi*2)-(a[1].h*2+a[1].hr*3+a[1].rbi*2))[0];
 screen(`<h1>${t_('leagueT')}</h1><div class="lg"><section class="nx" style="background:${TEAMS[over?L.champ:g?opp:L.me].c}">${over?`<h2>${L.champ===L.me?t_('youCh'):esc(lname(L.champ))+' '+t_('champ')}</h2>${mv?`<div class="mvp"><img alt="" src="${faces[+mv[0].split('-')[1]]}"><p>${t_('mvpS')}: <b>${KIDS[+mv[0].split('-')[1]].n}</b></p></div>`:''}<button class="go" id="lNew">${t_('newS')}</button>`
  :`<p>${L.po?t_(L.po.st?'fin':'semi'):`${t_('week')} ${L.r+1} ${t_('of')} ${L.R.length}`}</p><h2>${g?`${esc(lname(g[0]))} – ${esc(lname(g[1]))}`:t_('outP')}</h2>${g?`<p>${nm(FIELDS[TEAMS[g[1]].f])}, ${t_(g[1]===L.me?'homeG':'awayG')}</p><div class="fc">${L.T[opp].ids.map(i=>`<img alt="${KIDS[i].n}" src="${faces[i]}">`).join('')}</div><button class="go" id="lPlay">${t_('play')}</button>`:''}<div class="g g2"><button class="go alt" id="lSim">${t_('simG')}</button><button class="go alt" id="lSq">${t_('squad')}</button></div>`}</section>
  <section>${L.po?`<div class="brk">${(L.po.semi||L.po.p).map(series).join('')}${L.po.st?series(L.po.p[0]):''}</div>`:''}<table><tr><th></th><th>${t_('W')}</th><th>${t_('Lo')}</th><th>${t_('diffR')}</th></tr>${t.map((x,i)=>`<tr class="${x.i===L.me?'me':''} ${i===3?'cut':''}"><td>${dot(x.i)}${esc(lname(x.i))}</td><td>${x.w}</td><td>${x.l}</td><td>${x.rf-x.ra>0?'+':''}${x.rf-x.ra}</td></tr>`).join('')}</table><p>${t_('seedP')}</p></section>
  ${L.last.length?`<section><h2>${t_('lastG')}</h2>${L.last.map(q=>`<div class="rs">${dot(q[0])}<span>${esc(lname(q[0]))}</span><b>${q[2]} : ${q[3]}</b><span>${esc(lname(q[1]))}</span>${dot(q[1])}</div>`).join('')}</section>`:''}
  ${L.r?`<section class="ld"><h2>${t_('leaders')}</h2><div>${topKids().filter(x=>x[1].length).map(([k,l,f])=>`<div><h3>${t_(k)}</h3>${l.map(e=>`<div class="rs"><img alt="" src="${faces[e.i]}"><span>${KIDS[e.i].n}</span>${dot(e.t)}<b>${f(e)}</b></div>`).join('')}</div>`).join('')}</div></section>`:''}</div>
  <div class="g g2 ft"><button class="go alt" id="lMenu">${t_('menu')}</button><button class="go alt" id="lDel">${t_('delL')}</button></div>`);
 const on=(i,f)=>{if($(i))$(i).onclick=()=>{snd.click();f()}};on('lMenu',toMenu);let sure=false;on('lDel',()=>{if(!sure){sure=true;$('lDel').textContent=t_('confirm');return}L=null;store.set('league',null);openDraft()});
 on('lPlay',()=>{const s=leagueSim(g,true);S=s;S.mode='league';scrOn=false;$('scr').hidden=true;begin();big(nm(FIELDS[S.field]),`${tn(0)} – ${tn(1)}`,2)});on('lSim',()=>{advance(g?runOut(leagueSim(g)):null);openLeague()});on('lSq',()=>squad(L.me,L.T[L.me],openLeague));on('lNew',()=>{opt.team=L.me;opt.tname=L.name;const k=L.T[L.me];newLeague(k.ids);L.T[L.me].def=k.def;L.T[L.me].order=k.order;saveL();openLeague()})}
const t_=t;
/* strategy board. o = {ids, def, order}; edits it in place */
const PN={en:['P','C','1B','2B','3B','LF','CF','RF'],sr:['B','H','1B','2B','3B','LP','SP','DP']};
function squad(tm,o,back){redraw=()=>squad(tm,o,back);if(!o.def){const b=best0(o.ids);o.def=b.def[0].slice();o.order=b.order[0].slice()}let a=-1,b=-1;const XY=[[50,66],[50,87],[72,57],[60,40],[30,52],[17,24],[50,14],[83,24]];
 const D=()=>{screen(`<h1>${t_('squad')}</h1><p>${t_('posT')}</p><div class="sq"><section><h2>${t_('order')}</h2>${o.order.map((id,i)=>{const k=KIDS[id],pal=o.ids.includes(palOf(id));return`<button class="ln" data-o="${i}" aria-pressed="${a===i}"><b>${i+1}</b><img alt="" src="${faces[id]}"><span>${k.n}${pal?` <small>+ ${KIDS[palOf(id)].n}</small>`:''}</span><i>${k.sk.map((v,j)=>`<em title="${t_('sk')[j]}" style="height:${v*10}%"></em>`).join('')}</i></button>`}).join('')}</section>
  <section class="dia"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 97 2 45Q50 -30 98 45Z" fill="#4f9a3a"/><path d="M50 95 76 66 50 37 24 66Z" fill="none" stroke="#c07a45" stroke-width="5"/></svg>${o.def.map((id,i)=>`<button data-p="${i}" aria-pressed="${b===i}" style="left:${XY[i][0]}%;top:${XY[i][1]}%"><img alt="" src="${faces[id]}"><span>${PN[opt.lang][i]} ${KIDS[id].n}</span></button>`).join('')}</section></div><button class="go" id="sqOk">${t_('done')}</button>`);
  $('scr').querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const i=+e.dataset.o;snd.click();if(a<0)a=i;else{[o.order[a],o.order[i]]=[o.order[i],o.order[a]];a=-1}keep()});$('scr').querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const i=+e.dataset.p;snd.click();if(b<0)b=i;else{[o.def[b],o.def[i]]=[o.def[i],o.def[b]];b=-1}keep()});
  $('sqOk').onclick=()=>{if(L)saveL();back()}},keep=()=>{const y=$('scr').scrollTop;D();$('scr').scrollTop=y};D()}
/* album */
let albK=0;function album(){redraw=album;const car=store.get('career',{}),tr=store.get('tro',{}),k=KIDS[albK],c=car[albK],p=palOf(albK);
 screen(`<h1>${t_('album')}</h1><div class="al"><section class="card" style="background:${k.hair}"><div><img alt="" src="${faces[albK]}"></div><h2>${k.n}</h2><p>${nm(k)}</p><div class="sk">${k.sk.map((v,i)=>`<span>${t_('sk')[i]}</span><i><b style="width:${v*10}%"></b></i>`).join('')}</div><p class="pl"><img alt="" src="${faces[p]}"><span><b>${t_('pal')}: ${KIDS[p].n}</b><br>${t_('palN')}</span></p><h3>${t_('career')}</h3>${c?`<div class="cs">${[['hitsL',`${c.h||0}/${c.ab||0}`],['hrL',c.hr||0],['rbiL',c.rbi||0],['sbL',c.sb||0],['kL',c.so||0]].map(([a,b])=>`<div><b>${b}</b>${t_(a)}</div>`).join('')}</div>`:`<p>${t_('never')}</p>`}</section>
  <section><div class="agrid">${KIDS.map((q,i)=>`<button data-a="${i}" aria-pressed="${i===albK}"><img alt="" src="${faces[i]}">${q.n}</button>`).join('')}</div><h2>${t_('trophies')} ${TROPHY.filter(x=>tr[x[0]]).length}/${TROPHY.length}</h2><div class="tg">${TROPHY.map(x=>`<div class="${tr[x[0]]?'got':''}"><svg viewBox="0 0 24 24"><path d="M6 3h12v5a6 6 0 0 1-5 5.9V17h3v3H8v-3h3v-3.100A6 6 0 0 1 6 8zM2 4h3v5a3 3 0 0 1-3-3zm17 0h3v2a3 3 0 0 1-3 3z"/></svg><b>${x[opt.lang==='sr'?2:1]}</b>${x[opt.lang==='sr'?4:3]}</div>`).join('')}</div></section></div><button class="go alt" id="aB">${t_('back2')}</button>`);
 $('scr').querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{albK=+e.dataset.a;const y=$('scr').scrollTop;jingle(albK);album();$('scr').scrollTop=innerWidth<800?0:y});$('aB').onclick=toMenu}
/* trophies and career numbers */
function trophy(id){const T=store.get('tro',{});if(T[id])return;T[id]=1;store.set('tro',T);const x=TROPHY.find(x=>x[0]===id);toastQ.push([t_('newT'),x[opt.lang==='sr'?2:1]]);snd.tune([0,4,7,12,16])}
const toastQ=[];let toastT=0;function toasts(dt){if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').hidden=true;return}const q=toastQ.shift();if(!q)return;$('toast').hidden=false;$('toast').textContent='';const b=document.createElement('b');b.textContent=q[1];$('toast').append(q[0]+': ',b);toastT=3}
function career(s){const m=me(),C=store.get('career',{});for(const id of s.teams[m]){const q=s.stat[id];if(!q)continue;const z=C[id]||(C[id]={});for(const f in q)z[f]=(z[f]||0)+q[f]}store.set('career',C);
 const sum=f=>Object.values(C).reduce((a,c)=>a+(c[f]||0),0),mine=f=>s.teams[m].reduce((a,i)=>a+(s.stat[i]?.[f]||0),0);if(sum('hr')>=25)trophy('hr25');if(sum('sb')>=5)trophy('sb5');if(mine('so')>=6)trophy('k6');
 if(s.won){trophy('first');if(!s.score[1-m])trophy('shut');if(s.diff===3)trophy('legend');if(s.half===1&&m===1&&s.lastPlay&&s.outs<3&&s.lastRuns)trophy('walkoff');if(PALS.filter(p=>p.every(i=>s.teams[m].includes(i))).length>=4)trophy('pals')}}
/* every kid has a tiny walk-up tune, worked out from their number */
function jingle(id){const sc=[0,2,4,7,9,12,14],w=['square','triangle','sawtooth'][id%3];let v=id*31+7;for(let i=0,T=0;i<6;i++){v=(v*73+11)%997;const d=[.11,.11,.2][v%3];snd.tone(220*2**((sc[v%7]+(id%5))/12),d*1.4,.07,w,T);T+=d}}
/* the bench */
let sayT=0,lastS='';function bench(k,force){if(ui.menu||S.derby||!force&&sayT>1.2)return;const a=LINES[opt.lang][k];if(!a)return;let l=a[Math.random()*a.length|0];if(l===lastS&&a.length>1)l=a[(a.indexOf(l)+1)%a.length];lastS=l;const g=l[0]==='r'?0:1,b=S.batterId2??S.batterId;
 $('bench').hidden=false;$('bench').innerHTML=`<img alt="" src="${faces[24+g]}"><p><b>${GRAN[g].n}</b> ${esc(l.slice(2).replace('{b}',KIDS[b].n).replace('{p}',KIDS[S.def[S.fld][0]].n))}</p>`;sayT=3.8;for(let i=0;i<5;i++)snd.tone((g?150:330)*(1+Math.random()*.35),.05,.035,'sawtooth',i*.075)}
