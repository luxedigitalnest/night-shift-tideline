import { strict as a } from 'node:assert';
import {test} from 'node:test';
import {MISSIONS,newMission,tick,solve,EDGES,edgeKey} from './core.mjs';
// Independent time-expanded graph explores all legal moves, pickup states, and tide. No use of production planner.
const dirs=['up','down','left','right'];
for(let idx=0;idx<MISSIONS.length;idx++)test('time-expanded exhaustive search mission '+idx,()=>{
 const m=MISSIONS[idx],s0=newMission(idx),q=[s0],seen=new Set(),answers=[];let cursor=0;
 while(cursor<q.length){let s=q[cursor++];let k=[s.position,s.elapsed,s.cargo,s.status].join('/');if(seen.has(k))continue;seen.add(k);if(s.status==='complete'){answers.push(s.elapsed);continue;}if(s.status!=='active')continue;for(let dir of dirs){let v=tick(s,dir);if(v.position!==s.position)q.push(v);}}
 a.ok(answers.length);let optimum=Math.min(...answers),solver=solve(idx);a.equal(solver.status,'complete');a.ok(solver.elapsed>=optimum);a.ok(m.budget-optimum>=3 && m.budget-optimum<=6);console.log('mission',idx,'states',seen.size,'optimal',optimum,'budget',m.budget,'planner',solver.elapsed);
});
test('all closure identifiers correspond to real road edges',()=>{let e=new Set(EDGES.map(q=>q.id));for(let m of MISSIONS){for(let k of [...m.closures,...m.slow,...(m.tide?[m.tide.edge]:[])])a.ok(e.has(k),k);}});
