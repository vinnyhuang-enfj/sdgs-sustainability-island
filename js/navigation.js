// Shared collision-safe walking paths for the adventurer and delivery residents.
export function findPath(start,end,walkable,blocked,step=.7){
  const key=(x,z)=>`${x},${z}`,point=(x,z)=>({x:x*step,z:z*step}),valid=(x,z)=>{const p=point(x,z);return walkable(p)&&!blocked(p);};
  function nearest(p){const x=Math.round(p.x/step),z=Math.round(p.z/step);if(valid(x,z))return [x,z];for(let r=1;r<=5;r++)for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++)if(Math.abs(dx)===r||Math.abs(dz)===r)if(valid(x+dx,z+dz))return [x+dx,z+dz];return null;}
  const segment=(a,b)=>{const n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.025);for(let k=0;k<=n;k++){const t=n?k/n:0,p={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};if(!walkable(p)||blocked(p))return false;}return true;};
  const a=nearest(start),b=nearest(end);if(!a||!b)return [];
  const queue=[a],previous=new Map([[key(...a),null]]),directions=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  let found=false;
  for(let cursor=0;cursor<queue.length&&cursor<16000;cursor++){
    const [x,z]=queue[cursor];if(x===b[0]&&z===b[1]){found=true;break;}
    for(const [dx,dz] of directions){const nx=x+dx,nz=z+dz,k=key(nx,nz);if(previous.has(k)||!valid(nx,nz)||!segment(point(x,z),point(nx,nz)))continue;if(dx&&dz&&(!valid(x+dx,z)||!valid(x,z+dz)))continue;previous.set(k,[x,z]);queue.push([nx,nz]);}
  }
  if(!found)return [];
  const route=[];let current=b;while(current){route.push(point(...current));current=previous.get(key(...current));}route.reverse();
  const visible=segment;
  const result=[walkable(start)&&!blocked(start)?{x:start.x,z:start.z}:point(...a)];let cursor=0;while(cursor<route.length-1){let next=cursor+1;while(next+1<route.length&&visible(result.at(-1),route[next+1]))next++;result.push(route[next]);cursor=next;}
  if(visible(result.at(-1),end))result.push({x:end.x,z:end.z});return result;
}
