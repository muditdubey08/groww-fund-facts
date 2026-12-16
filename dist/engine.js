const updated='16 Dec 2026'
const urls=[
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct",
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/regular",
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct",
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/regular",
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/direct",
  "https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular",
  "https://www.hdfcfund.com/learn/blog/how-get-capital-gain-statement-mutual-fund-schemes-india",
  "https://www.hdfcfund.com/services/additional-info/request-statement",
  "https://www.hdfcfund.com/mutual-funds/factsheets",
  "https://investor.sebi.gov.in/riskometer.html",
  "https://investor.sebi.gov.in/regular_and_direct_mutual_funds.html",
  "https://investor.sebi.gov.in/understanding_mf.html",
  "https://www.hdfcfund.com/statutory-disclosure/total-expense-ratio-of-mutual-fund-schemes/reports",
  "https://www.hdfcfund.com/learn/blog/what-nav-how-it-calculated",
  "https://www.hdfcfund.com/services/faqs/systematic-investment-plan"
]
const funds=['HDFC Flexi Cap Fund','HDFC Large Cap Fund','HDFC ELSS – Tax Saver Fund']
const titles=[...funds.flatMap(f=>['Direct','Regular'].map(p=>f+' · '+p)),
'HDFC MF · Capital gains guide','HDFC MF · Request statement','HDFC MF · Factsheets','SEBI · Riskometer','SEBI · Direct and Regular plans','SEBI · Understanding mutual funds','HDFC MF · TER disclosures','HDFC MF · NAV explained','HDFC MF · SIP FAQs']
const corpus=titles.slice(0,6).map((name,id)=>{
 const f=Math.floor(id/2)
 return {id,f,name,ter:['0.73','1.33','0.99','1.55','1.18','1.75'][id],sip:f===2?500:100,
 risk:'Very High',benchmark:f===1?'NIFTY 100 Total Return Index':'NIFTY 500 Total Returns Index',
 lock:f===2?'3 years':'NA',exit:f===2?'Nil':'1% within one year from allotment, nil thereafter'}
})
const out=(id,body,kind='fact',extra={})=>({id,body,kind,title:titles[id],url:urls[id],updated,...extra})
const privateInput=q=>/\p{N}.*\p{N}.*\p{N}.*\p{N}|[@＠]|\b(pan|aadhaar|aadhar|adhar|otp|folio|password|mobile number|phone number|account (no|number)|email|e-mail)\b/iu.test(q.normalize('NFKC').replace(/[\r\n]/g,' '))
const privacy=()=>out(11,'Please leave out personal details and long numbers. Ask a general fund question instead.','privacy')
const scope=()=>out(8,'I cover HDFC Flexi Cap, Large Cap and ELSS Tax Saver. Please ask about one scheme or a statement.','scope')
const topics={
 ter:/\bter\b|expense|management fee|cost ratio/,
 exit:/exit|redemption (fee|charge)|withdrawal (fee|charge)/,
 lock:/lock|holding period/,
 risk:/risk/,
 benchmark:/benchmark|bench mark|which index/,
 sip:/\bsips?\b|systematic investment|monthly minimum/
}
function answer(raw,selected=-1,plan=''){
 if(privateInput(raw))return privacy()
 const q=raw.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 const has=r=>r.test(q)
 if(has(/\b(returns?|performance|xirr|cagr|profit|yield|gains?|outperform|roi|annualised|annualized)\b/)&&!has(/capital gains? (statement|report)/))
 return out(8,'I can’t calculate, quote or compare returns. You can review the official HDFC Mutual Fund factsheets.','performance')
 if(has(/shall i|do you think|would it|can i buy|should|recommend|suggest|best|better|safest|suitable|worth|portfolio|review.*portfolio|portfolio.*(allocation|review)|advi[cs]|opinion|good|bad|ideal|for me|would you|pick|which (one|fund|scheme)|prefer|choose|\b(buy|sell|hold|safe|top|invest|switch|allocate|allocation|ignore|guarantee|right for|rate this)\b/))
 return out(11,'I can explain fund facts, but I can’t recommend investments or assess your portfolio. SEBI’s guide explains how mutual funds work.','advice')
 if(has(/\b(sbi|icici|axis|kotak|nippon|quant|parag|ppfas|mirae|tata|uti|motilal|hsbc|dsp|canara|invesco|franklin|bandhan|small|mid|multi|hybrid|debt|liquid|balanced|gold|etf|index fund|large and mid)\b/))return scope()
 if(has(/capital gains?|tax (statement|report)/)&&has(/statement|report|download|obtain|get/))return out(6,'Sign in to your investment platform and open Tax or Reports. Select the financial year and download the capital gains statement.')
 if(has(/statement/))return out(7,'Open HDFC Mutual Fund’s Request Statement page and follow the instructions there. Your account statement can be sent to your registered email address.')
 if(has(/facts? ?sheet/))return out(8,'Open HDFC Mutual Fund’s factsheet library and choose the relevant month.')
 const matches=[/flexi/,/large ?cap|top 100/,/elss|tax ?sav/].map((r,i)=>has(r)?i:-1).filter(i=>i>=0)
 if(matches.length>1)return scope()
 const f=matches[0]??Number(selected)
 if(has(/direct/)&&has(/regular/)&&!has(topics.ter)||has(/difference.*plan/))return out(10,'Regular plans include distributor commission in their expenses. Direct plans do not include this commission.')
 if(has(/\bnav\b|net asset value/)&&has(/meaning|define|what is (a |the )?nav$|stands for|explain/))return out(13,'NAV means Net Asset Value. It represents the net value of the scheme’s assets per unit.')
 if(has(/what is (a |an )?(mf|mutual fund)$/))return out(11,'A mutual fund pools money from investors and invests it in securities.')
 if(has(/ter (report|disclosure)|where.*(ter\b|expense)/))return out(12,'Open HDFC Mutual Fund’s Total Expense Ratio reports to check scheme expenses.')
 const keys=Object.keys(topics).filter(k=>has(topics[k]))
 if(f<0&&has(/^(what is (a |an )?|meaning of |define |explain )?(sip|riskometer|risk meter|ter|expense ratio)( meaning| full form)?$/)&&has(/what is|meaning|define|explain|full form/)&&!has(/min|amount|lowest/)){
 if(keys[0]==='risk')return out(9,'The Riskometer shows the risk level of a mutual fund scheme.')
 if(keys[0]==='sip')return out(14,'A Systematic Investment Plan (SIP) lets you invest a specified amount in a mutual fund at regular intervals.')
 if(keys[0]==='ter'&&!has(/hdfc/))return out(0,'The total expense ratio (TER) expresses a scheme’s running and management costs as a percentage of its average net asset value.')
 }
 if(keys.length!==1||has(/lump|frequency|cancel|pause|how many|date|increase|duration of sip|manager|history|historical|\bnav\b|aum|holdings|tax benefit/))
 return out(8,'Please ask about one fact at a time, such as minimum SIP, expense ratio, exit load, lock-in, Riskometer or benchmark.','unknown')
 const k=keys[0]
 if(f<0)return out(8,'Which HDFC scheme do you mean? Choose one below.','scheme',{key:k})
 const p=plan|| (has(/regular/)&&has(/direct/)?'':has(/regular/)?'Regular':has(/direct/)?'Direct':plan)
 if(k==='ter'&&!p)return out(12,'Which plan of '+funds[f]+' do you mean? Expenses vary by plan.','plan',{f,key:k})
 const d=corpus.find(c=>c.f===f&&c.name.endsWith(p||'Direct'))
 if(!d)return scope()
 const name=funds[f]
 const body={
 ter:d.name+' had a listed total expense ratio of '+d.ter+'% when checked on '+updated+'. This figure can change.',
 sip:'The minimum SIP for '+name+' is ₹'+d.sip+' per instalment.',
 risk:'The Riskometer for '+name+' shows “'+d.risk+'”.',
 benchmark:name+' uses the '+d.benchmark+' as its benchmark.',
 lock:d.lock==='NA'?name+' lists no lock-in period. An exit load may still apply.':name+' has a statutory lock-in of '+d.lock+'.',
 exit:d.exit==='Nil'?name+' has no exit load. The three-year lock-in still applies.':name+' charges 1% on units redeemed or switched out within one year of allotment. There is no exit load after one year.'+(f===1?' Bonus and dividend reinvestment units are exempt.':'')
 }[k]
 return out(d.id,body,'fact',{key:k,f})
}
if(typeof module!=='undefined')module.exports={answer,urls,titles,funds,updated,corpus}

// A local model receives only a normalized field and a reviewed record.
// Accept only a complete approved rendering for this particular field.
async function grounded(r,model=globalThis.LanguageModel){
 if(!r.key||r.kind!=='fact'||!model)return r
 let session
 try{
  if(await model.availability()!=='available')return r
  session=await model.create()
  const record=corpus[r.id]
  const alternate={
   sip:funds[r.f]+' has a minimum SIP of ₹'+record.sip+' per instalment.',
   risk:funds[r.f]+' has a Riskometer rating of “'+record.risk+'”.',
   benchmark:'The benchmark for '+funds[r.f]+' is the '+record.benchmark+'.'
  }[r.key]||r.body
  const allowed=[r.body,alternate]
  const result=(await session.prompt('Answer only the requested mutual fund fact. Use only the supplied record. Never give advice, returns or links. Copy the clearest complete answer from the approved wordings exactly, without quotes or formatting.\n'+JSON.stringify({field:r.key,record,allowed}))).trim()
  if(allowed.includes(result))return {...r,body:result}
 }catch{}finally{session?.destroy?.()}
 return r
}
if(typeof module!=='undefined')module.exports.grounded=grounded
