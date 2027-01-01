// Original deterministic tide-dispatch simulation; no network, accounts, or model keys.
export const W=10,H=7;
export const key=(x,y)=>`${x},${y}`;
export const xy=k=>k.split(',').map(Number);
const directions=[[1,0,'right'],[-1,0,'left'],[0,1,'down'],[0,-1,'up']];
const water=new Set(['0,0','1,0','0,1','9,0','9,1','0,6','1,6','8,6','9,6']);
const nodes=new Map();
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let k=key(x,y);if(!water.has(k))nodes.set(k,{x,y,k});}
export const edgeKey=(a,b)=>[a,b].sort().join('|');
export const EDGES=[];for(const [k,{x,y}] of nodes)for(const [dx,dy] of [[1,0],[0,1]]){const b=key(x+dx,y+dy);if(nodes.has(b))EDGES.push({a:k,b,id:edgeKey(k,b)});}
export const LOCATIONS=Object.freeze({'2,1':'PUMP HOUSE','7,1':'NORTH CLINIC','8,4':'FERRY DEPOT','2,5':'OLD MARKET','5,3':'CENTRAL DISPATCH','5,5':'COMMUNITY HALL','1,3':'WEST SUBSTATION','4,0':'HILL SHELTER','7,5':'PIER 7'});
const e=(a,b)=>edgeKey(a,b);
export const MISSIONS=[
 {name:'Battery run',cargo:'Backup battery',start:'5,3',pickup:'1,3',drop:'7,1',budget:18,closures:[e('3,3','4,3'),e('5,2','6,2')],slow:[e('2,2','3,2')]},
 {name:'High water',cargo:'Insulin cooler',start:'7,1',pickup:'8,4',drop:'2,5',budget:18,closures:[e('7,3','7,4'),e('4,4','5,4'),e('5,3','5,4')],slow:[e('3,5','4,5'),e('6,4','6,5')]},
 {name:'Last light',cargo:'Emergency lanterns',start:'2,5',pickup:'2,1',drop:'4,0',budget:13,closures:[e('2,3','2,4'),e('3,1','4,1')],slow:[e('3,3','3,4')]},
 {name:'Cross-town',cargo:'Water test kit',start:'4,0',pickup:'5,5',drop:'7,5',budget:17,closures:[e('5,1','5,2'),e('4,4','4,5'),e('6,5','7,5')],slow:[e('4,2','4,3'),e('5,4','5,5')]},
 {name:'Rising tide',cargo:'Radio relay',start:'7,5',pickup:'8,4',drop:'5,3',budget:13,closures:[e('8,4','7,4'),e('8,3','7,3'),e('6,3','5,3')],slow:[e('7,2','7,3')],tide:{after:5,edge:e('8,3','8,2')}}
];
export function neighbor(k,dir){const [x,y]=xy(k),d=directions.find(q=>q[2]===dir);if(!d)return null;const n=key(x+d[0],y+d[1]);return nodes.has(n)?n:null;}
export function available(state,from,to){if(!nodes.has(from)||!nodes.has(to))return false;const [x,y]=xy(from),[u,v]=xy(to);return Math.abs(x-u)+Math.abs(y-v)===1&&!state.closed.has(e(from,to));}
export function edgeCost(state,from,to){return state.slow.has(e(from,to))?3:1;}
export function newMission(index=0){if(!Number.isInteger(index)||index<0||index>=MISSIONS.length)throw Error('mission index');const m=MISSIONS[index];return {index,position:m.start,remaining:m.budget,moves:0,elapsed:0,cargo:false,status:'active',closed:new Set(m.closures),slow:new Set(m.slow),history:[m.start],events:['Dispatch: collect '+m.cargo.toLowerCase()+'.']};}
export function tick(s,dir){if(s.status!=='active')return s;const n=neighbor(s.position,dir);if(!n||!available(s,s.position,n))return {...s,events:[...s.events,'Road unavailable. Choose another route.']};const m=MISSIONS[s.index],cost=edgeCost(s,s.position,n);if(s.remaining<cost)return {...s,status:'failed',events:[...s.events,'Shift ended before arrival.']};let q={...s,position:n,remaining:s.remaining-cost,elapsed:s.elapsed+cost,moves:s.moves+1,history:[...s.history,n],events:[...s.events],closed:new Set(s.closed)};if(m.tide&&q.elapsed>=m.tide.after&&!q.closed.has(m.tide.edge)){q.closed.add(m.tide.edge);q.events.push('Radio: rising tide closed a road.');}if(!q.cargo&&n===m.pickup){q.cargo=true;q.events.push('Cargo collected. Destination: '+LOCATIONS[m.drop]+'.');}if(q.cargo&&n===m.drop){q.status='complete';q.events.push('Delivery accepted.');}else if(q.remaining===0){q.status='failed';q.events.push('Shift ended before arrival.');}return q;}
export function target(s){const m=MISSIONS[s.index];return s.cargo?m.drop:m.pickup;}
export function plan(s,to=target(s)){const start=s.position;const d=new Map([[start,0]]),prev=new Map(),unvisited=new Set(nodes.keys());while(unvisited.size){let cur=null,min=Infinity;for(const n of unvisited){if((d.get(n)??Infinity)<min){cur=n;min=d.get(n);}}if(!cur)break;unvisited.delete(cur);if(cur===to){const path=[];for(let n=cur;n!==start;){let p=prev.get(n);path.unshift({dir:p.dir,node:n});n=p.from;}return {cost:min,path};}for(const [dx,dy,dir] of directions){const [x,y]=xy(cur),n=key(x+dx,y+dy);if(!unvisited.has(n)||!available(s,cur,n))continue;const alt=min+edgeCost(s,cur,n);if(alt<(d.get(n)??Infinity)){d.set(n,alt);prev.set(n,{from:cur,dir});}}}return null;}
export function solve(index){let s=newMission(index);for(let n=0;n<100&&s.status==='active';n++){const p=plan(s);if(!p||!p.path.length)break;s=tick(s,p.path[0].dir);}return s;}
export function grade(s){if(s.status!=='complete')return 0;const m=MISSIONS[s.index];return Math.round(1000*(.6+.4*s.remaining/m.budget));}
export const mapNodes=()=>Array.from(nodes.values());
