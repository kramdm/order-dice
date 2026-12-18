const assert=require('node:assert/strict')
const code=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={}
const document={getElementById:id=>elements[id]??={value:'',showModal(){}}}
const localStorage={getItem(){return null},setItem(k,v){JSON.parse(v)}}
eval(code+`
assert.equal(total(R()),3000)
assert.equal(dice(R()),30)
assert.deepEqual(R().ps.map(subtotal),[891,415,682,244,434,334])
assert.deepEqual(check(R()),[])
assert.deepEqual(validate(copy(R())),R())
assert.throws(()=>validate({...R(),ps:[{}]}))
duplicate();assert.equal(total(R()),3149);assert.equal(dice(R()),31);back()
toggle(1);assert.equal(total(R()),2985);back()
selectP(4);addUnit(10);assert.equal(cost(U()),90);toggle(0);assert.equal(cost(U()),100)
removeUnit();assert.equal(total(R()),3000)
fork();removeUnitTest()
function removeUnitTest(){selectP(0);addUnit(0);assert.equal(total(data.list[0]),3000);assert.equal(total(R()),3030)}
for(const q of ['105','leFH','гаубица','Medium Artillery']){$('query').value=q;catalog();assert.ok($('cat').innerHTML.includes('leFH'))}
settings(true);platoon();exportsMenu()
console.log('OK')
`)
