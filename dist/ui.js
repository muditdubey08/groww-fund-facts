const $=selector=>document.querySelector(selector)
const icon=path=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
for(let x=340;x<520;x+=8){
 const h=(x-300)*(.003+Math.abs(Math.sin(x))*.005)
 $('#trees').innerHTML+='<use href="#pine" transform="translate('+x+' '+(211-(x-340)*.37-45*h)+') scale('+h+')"/>'
}
const q=$('input'), select=$('select'), box=$('article'), modal=$('dialog')
$('#sources').innerHTML=icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')+$('#sources').textContent
$('#ask').innerHTML+=icon('M5 12h14m-7-7 7 7-7 7')
$('section').insertAdjacentHTML('afterbegin',icon('M6 10h12v11H6zM8 10V7a4 4 0 018 0v3m-4 5v2'))
function link(id){
 const a=document.createElement('a')
 a.href=urls[id];a.target='_blank';a.rel='noopener noreferrer'
 a.textContent=titles[id]+' →'
 return a
}
titles.forEach((_,i)=>$('#links').append(link(i)))
funds.forEach((f,i)=>select.add(new Option(f,i)))
$('#sources').onclick=()=>modal.showModal()
$('dialog button').onclick=()=>modal.close()
const examples=['What’s the minimum SIP for HDFC Flexi Cap?','How long is the ELSS lock-in period?','How do I download a capital gains statement?']
const paths=['M3 7h18v14H3zM3 11h18M8 4v5m8-5v5m-8 6h2m4 0h2m-8 3h2','M5 10h14v11H5zM8 10V7a4 4 0 018 0v3m-4 5v2','M5 3h10l4 4v14H5zM14 3v6h5m-7 2v7m-3-3 3 3 3-3']
examples.forEach((question,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<i>'+icon(paths[i])+'</i>'+question+icon('M5 19 19 5M6 5h13v13')
 b.onclick=()=>{select.value=-1;q.value=question;ask()}
 $('aside').append(b)
})
function show(r){
 box.hidden=false
 box.innerHTML='<div class="line"><h2>'+(r.kind==='fact'?'Fund facts':'FAQ assistant')+'</h2><button id="close" aria-label="Clear answer">×</button></div><p></p><div id="choices"></div><div class="line"><small>Last updated from sources: '+updated+'</small></div>'
 $('#close').onclick=()=>{box.hidden=true;q.value='';q.focus()}
 $('article p').textContent=r.body
 $('article .line:last-child').prepend(link(r.id))
 const options=r.kind==='plan'?['Direct','Regular']:r.kind==='scheme'?funds:[]
 options.forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{select.value=r.kind==='scheme'?i:r.f;ask(r.kind==='plan'?name:'')}
 $('#choices').append(b)
 })
}
function ask(plan=''){
 const r=answer(q.value,select.value,plan)
 if(r.kind==='privacy')q.value=''
 if(r.f!=null)select.value=r.f
 show(r)
 const target=$("article p");grounded(r).then(a=>{target.textContent=a.body})
}
$('form').onsubmit=e=>{e.preventDefault();ask()}
select.onchange=()=>{box.hidden=true;q.value='';q.focus()}
q.oninput=()=>{box.hidden=true;if(privateInput(q.value)){q.value='';show(privacy())}}
q.onpaste=e=>{if(privateInput(e.clipboardData.getData('text'))){e.preventDefault();q.value='';show(privacy())}}
window.onpagehide=()=>{q.value=''}
