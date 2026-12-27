const fs=require('fs');eval(fs.readFileSync(__dirname+'/../src/sim.js','utf8')+';globalThis.S=Sim;globalThis.K=KIDS');
for(const [diff,field,tee] of [[0,0],[1,1],[1,3],[1,4],[2,2],[3,0],[1,0,true]]){
 const N=80,c={};let runs=0,half=0,pitches=0,time=0,home=0,maxT=0,maxInn=0,long=0;
 for(let g=0;g<N;g++){const ids=[...Array(24).keys()].sort(()=>Math.random()-.5);
  const s=new S({teams:[ids.slice(0,8),ids.slice(8,16)],cpu:[true,true],field,diff,innings:3,tee});let n=0;
  while(s.phase!=='over'&&n++<4e5){s.update(1/60);
   if(s.phase==='play'&&s.t>maxT)maxT=s.t;
   for(const e of s.ev){if(e.k==='play'){c[e.msg]=(c[e.msg]||0)+1;if(s.t>20)long++}if(['k','walk','foul','strike','ball','card','lemon','stuck','relief'].includes(e.k))c[e.k]=(c[e.k]||0)+1;if(e.k==='wind')pitches++}
   s.ev=[];const act=s.on.filter(x=>x!=null);if(new Set(act).size!==act.length)throw 'dup';if(s.outs>3||isNaN(s.ball.x))throw 'bad '+s.outs}
  if(n>=4e5)throw 'stuck '+s.phase;
  runs+=s.score[0]+s.score[1];home+=s.score[1]>s.score[0];time+=s.time;maxInn=Math.max(maxInn,s.inn);half+=s.line[0].length+s.line[1].length}
 console.log('diff',diff,'field',field,tee?'TEE':'','R/half',(runs/half).toFixed(2),'pitches',(pitches/N)|0,'min',(time/N/60).toFixed(1),'home%',(home/N*100)|0,'maxPlay',maxT.toFixed(1),'inn',maxInn,JSON.stringify(c))}
