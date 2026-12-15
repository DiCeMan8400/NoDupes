import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { informedArcadeClue, arcadeEngine } from '../arcade-server.js';
import { arcadeClues } from '../arcade-bot-clues.js';
const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(new URL('../public/arcade-topics.js',import.meta.url),'utf8'),sandbox);
let checked=0;
for(const [topic,line] of Object.entries(sandbox.window.NODUPES_ARCADE)){
 const entries=line.split(/\s+/).map(p=>p.split('=')),grid=entries.map(p=>p[0]);
 for(const [word,primary]of entries){const seen=[{text:primary}];for(let i=0;i<6;i++){
  const clue=informedArcadeClue(word,primary,grid,seen);
  assert(clue,`${topic}/${word} exhausted after ${i}`);assert(arcadeClues[word]?.includes(clue),`${word}: unrelated ${clue}`);assert(!seen.some(c=>c.text===clue));assert(!grid.includes(clue));assert.match(clue,/^[a-z]{2,24}$/);seen.push({text:clue});
 }checked++;}
}
// Drive the actual bot timer with synthetic private rounds. Infiltrators must produce
// the same clue for identical public logs despite changing every hidden field.
const states=new Map();const make=(code,word,sniffer)=>{
 states.set(`tables/${code}`,{mode:'arcade',phase:'sclues',game:1,deal:1,history:[],_arcade:{topic:'Nintendo heroes',grid:[word],secret:0,sniffer,order:['bot-0','u-test'],clues:[].slice(),botVotes:{}}});
 states.set(`tables/${code}/members/u-test`,{joined:Date.now(),seen:Date.now()});
};
make('BOTI','mario','u-test');make('SPYA','mario','bot-0');make('SPYB','luigi','bot-0');
for(const code of ['SPYA','SPYB'])Object.assign(states.get(`tables/${code}`)._arcade,{order:['u-test','bot-0'],clues:[{by:'u-test',text:'plumber'}]});
Object.assign(states.get('tables/SPYB')._arcade,{topic:'Pokemon starters',grid:['bulbasaur','pikachu'],secret:1});
arcadeEngine({docs:()=>states,save:()=>{},broadcast:()=>{}});
await new Promise(resolve=>setTimeout(resolve,800));
const informed=states.get('tables/BOTI')._arcade.clues[0]?.text;
assert(['plumber',...arcadeClues.mario].includes(informed));
assert.equal(states.get('tables/SPYA')._arcade.clues[1]?.text,states.get('tables/SPYB')._arcade.clues[1]?.text);
assert(states.get('tables/SPYA')._arcade.clues.length===2);
console.log(`PASS: six distinct relevant bot clues for all ${checked} answers; informed timer and infiltrator hidden-data independence`);
