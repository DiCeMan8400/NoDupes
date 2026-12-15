// Real HTTP responses, including SSE, must respect the room's opaque seat credential.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { server, finish, check, wait } from './harness.mjs';
const app = process.argv[2] || '.', scratch = process.argv[3] || '.scratch';
try {
  const s = await server(app, path.join(scratch, 'private-arcade'), 39147);
  const call = async (endpoint, body, token) => {
    const response = await fetch(s.base + endpoint, { method: body ? 'POST' : 'GET', headers: { ...(body ? {'content-type':'application/json'} : {}), ...(token ? {'X-Arcade-Token':token} : {}) }, ...(body ? {body:JSON.stringify(body)} : {}) });
    return { status:response.status, body:await response.json() };
  };
  const table = async (code, token) => (await call('/api/doc?path=tables/' + code, null, token)).body.data;
  const frame = async (code, token) => {
    const controller = new AbortController();
    const response = await fetch(s.base + '/api/events?code=' + code + (token ? '&token=' + encodeURIComponent(token) : ''), {signal:controller.signal});
    const reader = response.body.getReader(); let buffer = '';
    try { while (!buffer.includes('\n\n')) { const {value,done} = await reader.read(); if(done) break; buffer += new TextDecoder().decode(value); } return JSON.parse(buffer.split('\n').find(l=>l.startsWith('data: ')).slice(6)).docs; }
    finally { controller.abort(); }
  };
  const liveFrame = async (code, token, mutate) => {
    const controller = new AbortController(), response = await fetch(s.base + '/api/events?code=' + code + '&token=' + encodeURIComponent(token), {signal:controller.signal});
    const reader = response.body.getReader(); let buffer = '', count = 0;
    try { while (true) { const {value,done} = await reader.read(); if(done) throw Error('SSE closed'); buffer += new TextDecoder().decode(value); let boundary;
      while((boundary=buffer.indexOf('\n\n'))>=0) { const event=buffer.slice(0,boundary); buffer=buffer.slice(boundary+2); const line=event.split('\n').find(l=>l.startsWith('data: ')); if(!line)continue;
        if(++count===1) await mutate(); else return JSON.parse(line.slice(6)).docs;
      }
    } } finally {controller.abort();}
  };
  const hidden = (t, label) => { for (const key of ['_arcade','_arcadeSeats','topic','grid','sx','sn','word','arcadeWord','arcadeSecret','arcadeSniffer']) assert(!Object.hasOwn(t,key), label + ' leaked ' + key); };
  let hostInfiltrator = false, secretAtNine = false, restartSeat;
  for (let round = 0; round < 100 && (!hostInfiltrator || !secretAtNine); round++) {
    const code = 'P' + String(round).padStart(3,'0'), ids = Array.from({length:7},(_,i)=>'u-person' + i), tokens = {};
    assert.equal((await call('/api/write',{op:'set',path:'tables/'+code,data:{phase:'mode',game:0,history:[],order:[],created:Date.now()}})).status,200);
    for (const [i,id] of ids.entries()) {
      const claim = await call('/api/arcade/seat',{code,id}); assert.equal(claim.status,200, JSON.stringify(claim.body)); tokens[id] = claim.body.token;
      assert(tokens[id]);
      assert.equal((await call('/api/write',{op:'set',path:`tables/${code}/members/${id}`,data:{joined:Date.now()+i,seen:Date.now()}},tokens[id])).status,200);
    }
    assert.equal((await call('/api/write',{op:'update',path:'tables/'+code,data:{mode:'arcade',phase:'lobby'}},tokens[ids[0]])).status,200);
    const action = (id, action, data = {}) => call('/api/arcade/action',{code,action,...data},tokens[id]);
    assert.equal((await action(ids[0],'start')).status,200);
    const views = await Promise.all(ids.map(id=>table(code,tokens[id]))), sniffer = ids[views.findIndex(t=>t.arcadeMine)]; assert(sniffer);
    const informedId = ids.find(id=>id!==sniffer), informed = views[ids.indexOf(informedId)], before = informed.grid;
    assert.equal(before.length,10); assert.equal(new Set(before.map(w=>w.trim().toLowerCase())).size,10);
    assert.equal(before[informed.arcadeSecret],informed.arcadeWord);
    assert.notEqual(informed.order[0],sniffer);
    if(round===0) restartSeat={code,id:sniffer,token:tokens[sniffer]};
    const spy = views[ids.indexOf(sniffer)]; hidden(spy,'initial infiltrator'); hidden(await table(code),'spectator');
    const heartbeat=await call('/api/write',{op:'update',path:`tables/${code}/members/${sniffer}`,data:{seen:Date.now()}},tokens[sniffer]); assert.equal(heartbeat.status,200); hidden(heartbeat.body.docs['tables/'+code],'write response');
    const memberResponse=await call('/api/col?path=tables/'+code+'/members',null,tokens[sniffer]);assert.equal(memberResponse.status,200);assert.equal(memberResponse.body.docs.length,7);
    hidden((await frame(code,tokens[sniffer]))['tables/'+code],'infiltrator SSE'); hidden((await frame(code))['tables/'+code],'spectator SSE');
    // Neither another ID nor another room's token may claim this seat or see the hidden data.
    assert.notEqual((await call('/api/arcade/seat',{code,id:sniffer})).status,200);
    assert.notEqual((await call('/api/write',{op:'update',path:'tables/'+code,data:{grid:['cheat'],phase:'sresult'}},tokens[sniffer])).status,200);
    assert.notEqual((await call('/api/write',{op:'update',path:'tables/'+code,data:{mode:'classic'}},tokens[sniffer])).status,200);
    assert.notEqual((await call('/api/write',{op:'delete',path:'tables/'+code},'wrong-token')).status,200);
    hidden(await table(code,'wrong-token'),'wrong-token reader');
    if(round===0) { const changed = await liveFrame(code,tokens[sniffer],async()=>{ assert.equal((await action(informed.order[0],'clue',{text:'pumpernickel'})).status,200); }); hidden(changed['tables/'+code],'live infiltrator update'); assert.equal(Object.keys(changed).filter(k=>k.includes('/clues/')).length,1); }
    for (const [i,id] of informed.order.entries()) if(round!==0 || i!==0) assert.equal((await action(id,'clue',{text:['pumpernickel','marshmallow','tangerine','trumpet','pancake','jigsaw','velvet'][i]})).status,200);
    assert.equal((await table(code,tokens[informedId])).phase,'discuss');
    hidden((await frame(code,tokens[sniffer]))['tables/'+code],'reconnected infiltrator');
    assert.equal((await action(ids[0],'open')).status,200);
    for (const id of ids) assert.equal((await action(id,'vote',{suspect:id===sniffer?informedId:sniffer})).status,200);
    hidden(await table(code,tokens[sniffer]),'vote infiltrator');
    assert.equal((await action(ids[0],'reveal')).status,200);
    const comeback = await table(code,tokens[sniffer]); assert.equal(comeback.phase,'sguess'); assert.deepEqual(comeback.grid,before); assert.equal(comeback.topic,informed.topic);
    for(const key of ['arcadeSecret','arcadeWord','sx','sn','word']) assert(!Object.hasOwn(comeback,key),'comeback leaked '+key);
    const spectatorComeback = await table(code); for(const key of ['topic','grid','sx','sn','word','arcadeWord','arcadeSecret']) assert(!Object.hasOwn(spectatorComeback,key),'comeback spectator leaked '+key);
    assert.notEqual((await action(informedId,'guess',{index:9})).status,200);
    assert.notEqual((await action(sniffer,'guess',{index:10})).status,200);
    assert.equal((await table(code,tokens[sniffer])).phase,'sguess');
    assert.equal((await action(sniffer,'guess',{index:9})).status,200);
    const result = await table(code), h = result.history.at(-1); assert.equal(result.phase,'sresult'); assert.equal(h.word,informed.arcadeWord);
    assert.equal(Object.values(h.votes).filter(v=>v===sniffer).length,6,'all same-target votes count');
    assert.equal(h.guess,before[9]); assert.equal(h.outcome,informed.arcadeSecret===9?'stole':'team');
    if(informed.arcadeSecret===9) { secretAtNine=true; assert.equal(h.points[sniffer],1); }
    else for(const id of ids.filter(id=>id!==sniffer)) assert.equal(h.points[id],1);
    if(sniffer===ids[0]) hostInfiltrator=true;
  }
  await wait(750);
  const restartDir=path.resolve(scratch,'private-arcade-restart');fs.mkdirSync(restartDir,{recursive:true});fs.copyFileSync(path.join(scratch,'private-arcade','tables.json'),path.join(restartDir,'tables.json'));
  const restarted=spawn(process.execPath,['server.js'],{cwd:path.resolve(app),env:{...process.env,PORT:'39148',HOST:'127.0.0.1',DATA_DIR:restartDir,NODUPES_AI:'off',PFX_PATH:''},stdio:'ignore'});
  try {
    for(let i=0;i<50;i++){try{await fetch('http://127.0.0.1:39148/api/health');break;}catch{await wait(100);}}
    const claim=await fetch('http://127.0.0.1:39148/api/arcade/seat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(restartSeat)});assert.equal(claim.status,200);assert.equal((await claim.json()).token,restartSeat.token);
    const stolen=await fetch('http://127.0.0.1:39148/api/arcade/seat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:restartSeat.code,id:restartSeat.id})});assert.notEqual(stolen.status,200);
  } finally {restarted.kill();}
  check('Seat credentials survive server restart and cannot be reclaimed without token',true);
  assert(hostInfiltrator,'sampled host infiltrator'); assert(secretAtNine,'sampled last-choice secret');
  await call('/api/write',{op:'set',path:'tables/SNIF',data:{mode:'sniff',phase:'sclues',grid:Array.from({length:16},(_,i)=>'word'+i),topic:'test',sx:'sealed',sn:'sealed-player'}});
  const sniff = await table('SNIF'); assert.equal(sniff.grid.length,16); assert.equal(sniff.sx,'sealed');
  assert.equal((await call('/api/write',{op:'update',path:'tables/SNIF',data:{phase:'discuss'}})).status,200);
  check('Parameter Sniffing legacy reads and writes unchanged',true);
  check('Arcade HTTP secrecy, SSE reconnect, both roles, host infiltrator, vote counts, comeback bounds and scoring',true);
} catch(error) { check('Arcade private round checks',false,error.stack); }
finish();
