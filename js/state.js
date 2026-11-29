export const PREFIX='FOGUANG1.';
export function experience(profile,rules){
  if(!profile)return 0;
  let total=profile.visited.length*rules.firstVisit+profile.stamps.length*rules.firstClear+profile.firstTrades.length*rules.firstTrade;
  const seen=new Set();for(const a of profile.answers){if(a.correct){total+=seen.has(a.q)?rules.repeatCorrect:rules.firstCorrect;seen.add(a.q);}}return total;
}
export function level(exp){if(exp<30)return 1;if(exp<80)return 2;if(exp<150)return 3;if(exp<250)return 4;return 5+Math.floor((exp-250)/120);}
export function newProfile(alias,avatar=0){return {alias,avatar,visited:['center'],answers:[],best:{},stamps:[],island:'center',firstTrades:[],bag:{shell:3,apple:0,flower:0,leaf:0,postcard:0},sightings:[],finalPassed:false};}
function checksum(text){let value=2166136261;for(const c of text){value^=c.charCodeAt(0);value=Math.imul(value,16777619);}return (value>>>0).toString(36);}
export function encode(profile){const text=JSON.stringify(profile);return PREFIX+btoa(Array.from(new TextEncoder().encode(text),b=>String.fromCharCode(b)).join(''))+'.'+checksum(text);}
export function validateProfile(p,data){
  const islandIds=data.islands.map(i=>i.id),questionIds=data.questions.map(q=>q.id),tradeIds=data.trades.map(t=>t.id),animalIds=data.animals.map(a=>a.id);
  const strings=(list,allowed,max)=>Array.isArray(list)&&list.length<=max&&new Set(list).size===list.length&&list.every(s=>typeof s==='string'&&allowed.includes(s));
  if(!p||typeof p.alias!=='string'||[...p.alias.trim()].length<2||[...p.alias].length>12||!Number.isInteger(p.avatar)||p.avatar<0||p.avatar>2)throw Error('冒險者代號或造型格式不正確。');
  if(!strings(p.visited,islandIds,5)||!strings(p.stamps,islandIds.slice(1),4)||!strings(p.firstTrades,tradeIds,10)||!strings(p.sightings,animalIds,11)||!islandIds.includes(p.island))throw Error('存檔的島嶼或收集資料不正確。');
  if(!Array.isArray(p.answers)||p.answers.length>20000||!p.answers.every(a=>a&&questionIds.includes(a.q)&&typeof a.correct==='boolean'))throw Error('答題紀錄格式不正確。');
  if(!p.best||typeof p.best!=='object'||Array.isArray(p.best)||!Object.entries(p.best).every(([k,n])=>islandIds.slice(1).includes(k)&&Number.isInteger(n)&&n>=0&&n<=3))throw Error('最佳成績格式不正確。');
  if(!p.bag||!Object.keys(data.items).every(k=>Number.isInteger(p.bag[k])&&p.bag[k]>=0&&p.bag[k]<=100000)||typeof p.finalPassed!=='boolean')throw Error('背包或證書狀態格式不正確。');
  // Only known fields enter storage; imported object prototypes and extra keys are discarded.
  return {...newProfile(p.alias,p.avatar),visited:[...p.visited],answers:p.answers.map(a=>({q:a.q,correct:a.correct})),best:Object.fromEntries(Object.entries(p.best)),stamps:[...p.stamps],island:p.island,firstTrades:[...p.firstTrades],bag:Object.fromEntries(Object.keys(data.items).map(k=>[k,p.bag[k]])),sightings:[...p.sightings],finalPassed:p.finalPassed};
}
export function decode(code,data){if(typeof code!=='string'||code.length>2e6||!code.trim().startsWith(PREFIX))throw Error('這不是佛光永續島的接關碼。');try{const body=code.trim().slice(PREFIX.length),dot=body.lastIndexOf('.'),text=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(body.slice(0,dot)),c=>c.charCodeAt(0)));if(checksum(text)!==body.slice(dot+1))throw Error('校驗失敗');return validateProfile(JSON.parse(text),data);}catch{throw Error('接關碼不完整或已損壞，請重新複製。');}}
