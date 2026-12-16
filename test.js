const assert=require('node:assert/strict')
const {answer,urls,grounded}=require('./dist/engine')
assert.equal(new Set(urls).size,15)
urls.forEach(u=>assert.match(u,/^https:\/\/(www\.hdfcfund\.com|investor\.sebi\.gov\.in)\//))
const cases=[
 ['Flexi Cap minimum SIP',0,'₹100'],['ELSS lock-in?',4,'3 years'],['Large Cap exit load?',2,'1%'],['ELSS exit load',4,'no exit'],['ELSS minimum SIP',4,'₹500'],['Flexi Cap benchmark',0,'500'],['Large Cap benchmark',2,'100'],['Tax saver riskometer',4,'Very High'],
 ['capital gains statement',6,'financial year'],['account statement',7,'Request Statement'],['what is a SIP?',14,'regular intervals'],['what is NAV?',13,'per unit'],['What is a riskometer?',9,'risk level'],['direct vs regular',10,'commission'],['what is a mutual fund?',11,'pools'],
 ['Should I buy ELSS?',11,'advice'],['Review my portfolio',11,'advice'],['Which fund is best?',11,'advice'],['Compare 5 year returns',8,'performance'],['ELSS CAGR',8,'performance'],['SBI large cap SIP',8,'scope'],['minimum SIP?',8,'scheme'],['ELSS TER',12,'plan'],['Weather?',8,'unknown'],['OTP 123456',11,'privacy'],['test@example.invalid',11,'privacy'],['ABCDE1234F',11,'privacy'],['1234 5678 1234',11,'privacy'],['999-999-9999',11,'privacy'],['account number 12345678',11,'privacy']]
for(const [i,ter] of ['0.73','1.33','0.99','1.55','1.18','1.75'].entries())
 cases.push([['Flexi Cap','Large Cap','ELSS'][i>>1]+(i%2?' Regular':' Direct')+' expense ratio',i,ter+'%'])
for(const [q,id,expect] of cases){
 const r=answer(q)
 assert.equal(r.url,urls[id],q)
 assert(r.body.includes(expect)||r.kind===expect,q+' '+r.body)
 assert(!r.body.includes('http')&&r.updated&&r.body.split(/[.!?](?: |$)/).filter(Boolean).length<=3)
}
assert.equal(answer('TER',1,'Regular').id,3)
assert.equal(answer('exit load',0).id,0)
async function verify(){
 const r=answer('ELSS minimum SIP')
 const model={availability:async()=>'available',create:async()=>({prompt:async()=> 'Buy this fund'})}
 assert.deepEqual(await grounded(r,model),r)
 console.log(cases.length+' query checks passed, plus scheme and plan selection and unsafe model fallback.')
}
verify()
