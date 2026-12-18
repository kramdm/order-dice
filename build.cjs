// Public static data API. Runs only during a build. No player data is read.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync('index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
const elements={}
const env={document:{getElementById:id=>elements[id]??={value:'',showModal(){}}},localStorage:{getItem:()=>null,setItem(){}},TextEncoder,Response,Blob,CompressionStream,DecompressionStream,btoa,atob,clearTimeout,setTimeout,confirm:()=>true}
const api=vm.runInNewContext(code+'\n;({db,meta,countries,make,cost,check,validate,profile,sample,total,dice,encodeList,decodeList,affect,R,nextTurn,grades,battle,play:()=>{playing=true;battle()}})',env)
async function run(){
 const {db,meta,countries,make,cost,check,validate,profile,sample,total,dice,encodeList,decodeList,affect,R,nextTurn,grades}=api
 const r=sample()
 assert.equal(total(r),3000);assert.equal(dice(r),30)
 assert.equal(check(r).length,0)
 api.play();affect(0,0,'pins',3);affect(0,0,'lost',1);affect(0,0,'order',1);affect(0,1,'out')
 assert.equal(total(R()),3000);nextTurn(false)
 assert.equal(R().ps[0].units[0].game.order,0)
 assert.equal(R().ps[0].units[0].game.pins,3)
 assert.equal(R().ps[0].units[1].game.out,true)
 R().ps[0].units[0].note='PRIVATE'
 const decoded=await decodeList(await encodeList(R()))
 assert.equal(total(decoded),3000);assert(!JSON.stringify(decoded).includes('PRIVATE'));assert(!decoded.ps[0].units[0].game)
 await assert.rejects(decodeList('not valid'))
 assert.throws(()=>validate({...r,country:'__proto__'}))
 assert.throws(()=>validate({...r,year:-1}))
 r.ps[0].units.push(make(10));assert(check(r).length>=2)
 const manifest={version:'0.5',total:db.length,armies:[]},dir='dist/api/v1/'
 fs.mkdirSync(dir,{recursive:true})
 const save=(n,x)=>fs.writeFileSync(dir+n+'.json',JSON.stringify(x,null,2)+'\n')
 for(const [key,label] of Object.entries(countries)){
  const rows=[]
  for(const [id,[name,subtitle,platoon,base,options]] of db.entries()){
   const m=meta[id];if(m.c!==key)continue
   const u=make(id)
   assert.equal(cost(u),base)
   const x=sample();x.country=key;x.ps[0].units=[u];validate(x)
   const prices={}
   m.prices.forEach((v,k)=>{if(v!=null){assert(Number.isInteger(v)&&v>0);u.quality=grades[k];validate(x);assert.equal(cost(u),v);prices[grades[k]]=v}})
   rows.push({id,name,subtitle,role:m.role,yearFrom:m.y||null,prices,options:options||{},...profile(u)})
  }
  assert(rows.length>0)
  manifest.armies.push({key,label,count:rows.length,path:key+'.json'})
  save(key,rows)
 }
 assert.equal(manifest.armies.reduce((n,a)=>n+a.count,0),db.length)
 save('index',manifest)
 save('sample',{format:'orderdice-5',roster:sample()})
 fs.writeFileSync('dist/index.html',html)
 fs.writeFileSync('dist/.nojekyll','')
 console.log('Validated '+db.length+' profiles, '+manifest.armies.length+' army lists, legacy save, battle and private share link')
}
run().catch(err=>{console.error(err);process.exitCode=1})
