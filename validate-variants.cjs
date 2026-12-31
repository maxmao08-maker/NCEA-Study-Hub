// Run with Node from the repository root. No network or packages required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const load=f=>fs.readFileSync(f,'utf8')
const {makeVariant,checkPilotNumber,questionBank}=vm.runInNewContext(
 load('questions.js')+load('variants.js')+';({makeVariant,checkPilotNumber,questionBank})')
assert.equal(questionBank.length,25)
const original=JSON.stringify(questionBank)
const ids=new Set()
function rounded(n,d){
  const scaled=BigInt(Math.abs(n))*100n, divisor=BigInt(d)
  let result=scaled/divisor
  if(2n*(scaled%divisor)>=divisor) result++
  return Math.sign(n)*Number(result)/100
}
for(const [id,as,level,unit] of [['qs-102','91267','Core','%'],['qs-103','91267','Applied',''],['qs-121','91171','Core','kg·m/s'],['qs-123','91171','Applied','N']]){
 const tuples=new Set(),scenes=new Set(),prompts=new Set()
 let min=Infinity,max=-Infinity
 for(let seed=0;seed<4096;seed++){
  const q=makeVariant(id,seed)
  assert.deepEqual(q,makeVariant(id,seed))
  assert(!ids.has(q.id));ids.add(q.id)
  tuples.add(JSON.stringify(q.parameters));scenes.add(q.scene);prompts.add(q.prompt)
  assert(q.level===2&&q.standard===as&&q.difficulty===level&&q.type==='calculation'&&q.reviewStatus==='internally-checked')
  const p=q.parameters,steps=q.steps.join(' ')
  const contains=(...parts)=>parts.forEach(s=>assert(steps.includes(String(s)),q.id+' '+s))
  const data=(...parts)=>parts.forEach(s=>assert(q.prompt.includes(String(s)),q.id+' '+s))
  let expected
  if(id==='qs-102'){
   assert(0<p.count&&p.count<p.total&&p.other>p.total)
   expected=rounded(100*p.total-100*(p.total-p.count),p.total)
   data(p.total,p.count,p.other);contains(p.count+'/'+p.total,(100*p.count)+'/'+p.total)
   assert(q.mistake.includes(String(p.total+p.other)))
  }else if(id==='qs-103'){
   assert(p.n>p.x&&p.x>0&&p.m>p.y&&p.y>0&&p.n!==p.m)
   expected=rounded(p.m*p.x,p.y*p.n)
   assert(Math.abs(expected-(p.x/p.n)/(p.y/p.m))<=.005000001&&expected>1)
   data(p.x,p.n,p.y,p.m);contains(p.x+'/'+p.n,p.y+'/'+p.m,(p.m*p.x)+'/'+(p.y*p.n))
  }else if(id==='qs-121'){
   assert(p.mass>0&&p.velocity!==0)
   expected=Number((p.mass*p.velocity).toFixed(2))
   data(p.mass,Math.abs(p.velocity),p.velocity<0?'left':'right')
   contains(p.mass+' kg',p.velocity+' m/s')
  }else{
   assert(p.mass>0&&p.time>0&&Math.abs(p.u)>Math.abs(p.v)&&p.u*p.v>0)
   const impulse=Number((p.mass*p.v-p.mass*p.u).toFixed(2))
   expected=Number((impulse/p.time).toFixed(2))
   assert(p.u*expected<0)
   data(p.mass,p.u,p.v,p.time)
   contains((p.v-p.u)+' m/s',impulse+' kg·m/s',impulse+' ÷ '+p.time)
  }
  assert.equal(q.answer,expected,q.id)
  assert(q.steps.at(-1).endsWith(expected.toFixed(2)+(unit==='%'?'%':unit?' '+unit:'')+'.'))
  assert(checkPilotNumber(q,String(expected)+' '+unit))
  assert(checkPilotNumber(q,String(expected+.004)))
  assert(!checkPilotNumber(q,String(expected-.006)))
  assert(!checkPilotNumber(q,String(-expected)))
  assert.equal(checkPilotNumber(q,expected+' kg'),null)
  min=Math.min(min,expected);max=Math.max(max,expected)
 }
 for(const bad of [-1,4096,NaN,'1',0.2,null])assert.throws(()=>makeVariant(id,bad))
 assert.equal(tuples.size,4096);assert.equal(prompts.size,4096);assert.equal(scenes.size,4)
 console.log(id,tuples.size,min,max)
}
assert.throws(()=>makeVariant('qs-106',1))
assert.equal(JSON.stringify(questionBank),original)
console.log(ids.size,'unique, all passed')
