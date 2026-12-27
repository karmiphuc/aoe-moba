const fs=require('fs'),assert=require('node:assert/strict')
function load(file){
 const s=fs.readFileSync(file,'utf8');
 const f=s.slice(s.indexOf('  function along(line, s)'),s.indexOf('  const lineLength =',s.indexOf('  function along(line, s)')));
 const start=s.indexOf('  const R = 14;',s.indexOf('  function along(line, s)'));
 const g=s.slice(start,s.indexOf('  Object.assign(FR, { makeLand',start));
 return Function('const W=216,H=124,FOREST=1,WALL=3,clamp=(s,l,h)=>Math.min(h,Math.max(l,s));'+f+g+';return {Sight,along}')();
}
const a=load(process.argv[2]),b=load('index.html');
const land={kind:Uint8Array.from({length:216*124},(_,i)=>i%13===0?1:0)};
const line=Array.from({length:96},(_,i)=>[i*2.5,Math.sin(i/6)*7]);
line.segmentLengths=Float64Array.from(line,([x,z],i)=>i?Math.hypot(x-line[i-1][0],z-line[i-1][1]):0);
for(const test of [x=>{const v=new x.Sight(land);let c=0;for(let i=0;i<land.kind.length;i+=11)c+=v.from(i).cells.length;return c},x=>{let c=0;for(let i=0;i<80000;i++)c+=x.along(line,(i%2500)/10).x;return c}]){
 let old=[],next=[],val;
 for(let i=0;i<10;i++)for(const x of i%2?[b,a]:[a,b]){
 const t=performance.now(),v=test(x),ms=performance.now()-t;val??=v;assert.equal(v,val);if(i>1)(x===a?old:next).push(ms)}
 const median = a => {a.sort((x,y)=>x-y);return (a[3]+a[4])/2};
 console.log('Median ms, baseline and candidate',median(old),median(next));
}
