import crypto from 'node:crypto';
import { arcadeClues } from './arcade-bot-clues.js';
import fs from 'node:fs';
import vm from 'node:vm';
const sandbox = { window: {} }; vm.runInNewContext(fs.readFileSync(new URL('./public/arcade-topics.js', import.meta.url), 'utf8'), sandbox);
const normalize = s => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
const decks = Object.fromEntries(Object.entries(sandbox.window.NODUPES_ARCADE).map(([topic,line]) => [topic, [...new Map(line.split(/\s+/).map(pair => { const [word,hint] = pair.split('='); return [normalize(word), {word:normalize(word),hint}]; })).values()]]));
const shuffle = a => { a = [...a]; for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]];} return a; };
const fail = message => { throw Object.assign(new Error(message), {status:403}); };
export function informedArcadeClue(word, primary, choices, clues) {
 const used = new Set(clues.map(c => normalize(c.text)));
 const candidates = [...new Set([primary, ...(arcadeClues[word] || [])])].filter(hint => typeof hint === 'string' && /^[a-z]{2,24}$/.test(hint) && !used.has(hint) && !choices.some(answer => hint === answer || (answer.length >= 4 && hint.includes(answer))));
 return candidates.length ? candidates[crypto.randomInt(candidates.length)] : null;
}
export function arcadeEngine({docs, save, broadcast}) {
 const table = code => docs().get(`tables/${code}`);
 const people = code => [...docs()].filter(([p])=>p.startsWith(`tables/${code}/members/`)).map(([p,d])=>({id:p.split('/').pop(),...d})).filter(m=>!m.bot&&!m.id.startsWith('bot-')).sort((a,b)=>a.joined-b.joined);
 const leader = code => {const all=people(code);return (all.find(m=>Date.now()-(m.seen||m.joined||0)<100e3)||all[0])?.id;};
 const identity = (code,token) => Object.entries(docs().get('arcadeAuth/'+code)||{}).find(([,v])=>v===token)?.[0];
 const changed = code => { save(); broadcast(code); };
 function seat(code,id,token) {
  const t=table(code); if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,80}$/.test(id)||id.startsWith('bot-')) fail('Invalid seat');
  const seats=docs().get('arcadeAuth/'+code)||{};docs().set('arcadeAuth/'+code,seats);
  if(seats[id]) {if(seats[id]!==token) fail('Seat already claimed'); return {token};}
  const fresh=crypto.randomBytes(32).toString('hex');seats[id]=fresh;changed(code);return {token:fresh};
 }
 function projection(code,token,all) {
  const t=table(code); if(!t)return all;
  const out=structuredClone(all), p=`tables/${code}`, v=out[p]; if(!v)return out;
  delete v._arcadeSeats; delete v._arcade;
  if(t.mode!=='arcade')return out;
  const id=identity(code,token), r=t._arcade, participant=r?.order.includes(id)&&people(code).some(m=>m.id===id), resolved=['sresult','over'].includes(t.phase);
  for(const key of ['sn','sx','topic','grid','word','deck','pdeck','pick','seen','shown','arcadeSecret','arcadeWord','arcadeSniffer'])delete v[key];
  v.arcadeMine=!!participant&&id===r?.sniffer;
  if(r){
   const informed=participant&&id!==r.sniffer;
   if(resolved || informed || (participant&&t.phase==='sguess')){v.topic=r.topic;v.grid=r.grid;}
   if(resolved || (informed&&t.phase!=='sguess')){v.arcadeSecret=r.secret;v.arcadeWord=r.grid[r.secret];}
   if(resolved||t.phase==='sguess')v.arcadeSniffer=r.sniffer;
  }
  // Votes remain private until the vote has ended. Counts are public.
  const prefix=`${t.game}.${t.history.length}.${t.deal}:`;
  let count=0;for(const [k,d]of Object.entries(out))if(k.startsWith(p+'/members/')){if(String(d.sv||'').startsWith(prefix))count++;if(k!==p+'/members/'+id&&!resolved&&t.phase!=='sguess')delete d.sv;}
  v.arcadeVotes=count+Object.keys(r?.botVotes||{}).length;
  return out;
 }
 function finish(code,caught,index){
  const t=table(code),r=t._arcade,stole=caught&&index===r.secret,outcome=!caught?'escaped':stole?'stole':'team';
  const points=t.practice?{}:outcome==='team'?Object.fromEntries(r.order.filter(id=>id!==r.sniffer).map(id=>[id,1])):{[r.sniffer]:outcome==='escaped'?2:1};
  t.history.push({topic:r.topic,word:r.grid[r.secret],sniffer:r.sniffer,clues:r.clues.map(c=>({by:c.by,t:c.text})),votes:r.votes||{},caught,guess:Number.isInteger(index)?r.grid[index]:null,outcome,points,practice:!!t.practice}); t.phase='sresult';
 }
 function deal(code){
  const t=table(code),humans=people(code).map(m=>m.id);if(!humans.length)fail('No players');
  const bots=Array.from({length:Math.max(0,7-humans.length)},(_,i)=>`bot-${i}`),ids=[...humans,...bots],last=t.history.at(-1)?.sniffer;
  const topics=Object.keys(decks).filter(k=>decks[k].length>=10),fresh=topics.filter(k=>!t.history.some(h=>h.topic===k)),topic=shuffle(fresh.length?fresh:topics)[0];
  const grid=shuffle(decks[topic]).slice(0,10).map(x=>x.word),secret=crypto.randomInt(grid.length),sniffer=shuffle(ids.filter(id=>id!==last))[0];
  const order=shuffle(ids); if(order[0]===sniffer){const i=1+crypto.randomInt(order.length-1);[order[0],order[i]]=[order[i],order[0]];}
  t._arcade={topic,grid,secret,sniffer,order,clues:[],botVotes:{},votes:{}};Object.assign(t,{order,first:0,deal:(t.deal||0)+1,phase:'sclues',votes:{}});
  for(const key of ['sn','sx','topic','grid','word','deck','pdeck','seen','shown'])delete t[key];
 }
 function addClue(code,id,text){
  const t=table(code),r=t._arcade;
  if(t.phase!=='sclues'||r.order[r.clues.length]!==id)fail('Not your turn');
  text=normalize(String(text||''));if(!/^[a-z]{2,24}$/.test(text)||r.clues.some(c=>c.text===text))fail('Invalid clue');
  if(id!==r.sniffer&&r.grid.some(w=>w===text))fail('Answer cannot be a clue');
  const c={game:t.game,round:t.history.length,deal:t.deal,by:id,text,i:r.clues.length};r.clues.push(c);docs().set(`tables/${code}/clues/${t.game}-${t.history.length}-${t.deal}-${id}`,c);
  if(r.clues.length===r.order.length){t.phase='discuss';r.discussUntil=Date.now()+90000;}
 }
 // An infiltrator's bot helper receives only previously spoken clues and public vocabulary.
 function infiltratorClue(clues){const used=new Set(clues.map(c=>c.text));return ['mysterious','familiar','legendary','classic','adventure','popular','memorable','unexpected','iconic','favorite'].find(c=>!used.has(c));}
 function tick(code){
  const t=table(code),r=t?._arcade;if(t?.mode!=='arcade'||!r)return;
  try {
   const seated=new Set(people(code).map(m=>m.id));
   if(['sclues','discuss','svote','sguess'].includes(t.phase)&&r.order.some(id=>!id.startsWith('bot-')&&!seated.has(id))){if(!seated.size)return;if(t.phase==='sguess'){finish(code,true,null);}else{deal(code);}changed(code);return;}
   if(t.phase==='sclues'){const id=r.order[r.clues.length];if(id?.startsWith('bot-')){let clue;if(id===r.sniffer){clue=infiltratorClue(r.clues);}else{const word=r.grid[r.secret],primary=decks[r.topic].find(x=>x.word===word)?.hint;clue=informedArcadeClue(word,primary,r.grid,r.clues);if(!clue)throw new Error('No unused informed clue for '+word);}addClue(code,id,clue);changed(code);}}
   if(t.phase==='discuss'&&Date.now()>=r.discussUntil){t.phase='svote';changed(code);}
   if(t.phase==='svote'){let added=false;for(const id of r.order.filter(id=>id.startsWith('bot-')))if(!r.botVotes[id]){r.botVotes[id]=shuffle(r.order.filter(x=>x!==id))[0];added=true;}if(added)changed(code);}
   if(t.phase==='sguess'&&r.sniffer.startsWith('bot-')){const clues=r.clues.filter(c=>c.by!==r.sniffer).map(c=>c.text),scored=r.grid.map((word,index)=>({index,score:clues.filter(clue=>[decks[r.topic].find(x=>x.word===word)?.hint,...(arcadeClues[word]||[])].includes(clue)).length})).sort((a,b)=>b.score-a.score);finish(code,true,scored[0].index);changed(code);}
  }catch(e){console.error('Arcade bot:',e.message);}
 }
 const timer=setInterval(()=>{for(const [p,t]of docs())if(/^tables\/[A-Z0-9]{4,8}$/.test(p)&&t.mode==='arcade')tick(p.split('/')[1]);},600);timer.unref();
 function action(code,token,b){
  const t=table(code),id=identity(code,token);if(t?.mode!=='arcade'||!id||!people(code).some(m=>m.id===id))fail('Seat credential required');
  const host=()=>{if(leader(code)!==id)fail('Leader only');},r=t._arcade;
  switch(b.action){
   case 'start':host();if(!['lobby','over'].includes(t.phase))fail('Wrong phase');t.game=(t.game||0)+1;t.history=[];t.practice=!!b.practice;deal(code);break;
   case 'next':host();if(t.phase!=='sresult')fail('Wrong phase');if(!t.practice&&t.history.filter(h=>!h.practice).length>=(t.rounds||5)){t.phase='over';break;}t.practice=!!t.practice&&!!b.again;deal(code);break;
   case 'clue':addClue(code,id,b.text);break;
   case 'open':host();if(t.phase!=='discuss')fail('Wrong phase');t.phase='svote';break;
   case 'vote':if(t.phase!=='svote'||!r.order.includes(id)||!r.order.includes(b.suspect)||id===b.suspect)fail('Invalid vote');docs().get(`tables/${code}/members/${id}`).sv=`${t.game}.${t.history.length}.${t.deal}:${b.suspect}`;break;
   case 'reveal':{host();if(t.phase!=='svote')fail('Wrong phase');const votes={...r.botVotes},prefix=`${t.game}.${t.history.length}.${t.deal}:`;for(const m of people(code))if(r.order.includes(m.id)&&String(m.sv||'').startsWith(prefix))votes[m.id]=m.sv.slice(prefix.length);if(Object.keys(votes).length<r.order.length)fail('Waiting for votes');const tally={};for(const target of Object.values(votes))tally[target]=(tally[target]||0)+1;const top=Math.max(...Object.values(tally));const caught=tally[r.sniffer]===top&&Object.values(tally).filter(n=>n===top).length===1;r.votes=votes;t.votes=votes;if(caught)t.phase='sguess';else finish(code,false,null);break;}
   case 'guess':if(t.phase!=='sguess'||id!==r.sniffer||!Number.isInteger(b.index)||b.index<0||b.index>=r.grid.length)fail('Invalid comeback guess');finish(code,true,b.index);break;
   case 'lobby':host();t.phase='lobby';break;
   default:fail('Unknown Arcade action');
  }changed(code);return {ok:true};
 }
 function guard(op,p,data,token){
  const code=p.split('/')[1],t=table(code);if(data&&Object.keys(data).some(k=>k.startsWith('_arcade')))fail('Private fields');if(t?.mode!=='arcade')return;
  const id=identity(code,token),parts=p.split('/');if(!id)fail('Seat credential required');
  if(parts.length===2){if(op!=='update'||leader(code)!==id||!['mode','lobby','over'].includes(t.phase)||Object.keys(data||{}).some(k=>!['mode','phase','rounds','level','cards'].includes(k))||(data.phase&&!['lobby','mode'].includes(data.phase)))fail('Arcade round is server owned');}
  else if(parts[2]==='clues')fail('Use Arcade clue action');
  else if(parts[2]==='members'){if(data&&Object.hasOwn(data,'joined')){const existing=docs().get(p);data.joined=existing?.joined || Date.now();}if(parts[3]!==id)fail('Own seat only');if(data&&Object.keys(data).some(k=>!['joined','seen','avatar','wait'].includes(k)))fail('Use Arcade action');}
 }
 return {seat,projection,action,guard,identity};
}
