const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),host='https://www.deltabrokers.org',reduce=matchMedia('(prefers-reduced-motion: reduce)');
const choices=[
['We prepare your financials, approach qualified buyers privately and negotiate terms that reflect what matters to you.','Explore selling','sell'],
['We narrow your search by industry, location and budget, then examine how each company earns money and where it depends on its owner.','Start a buyer search','buy'],
['See how your earnings, equipment and customer relationships affect value. Rio Grande Valley owners can request a free assessment.','Request a valuation','valuation']]
function choose(i){
 const [copy,label,path]=choices[i]
 $('#copy').textContent=copy;$('#next').textContent=label;$('#next').href=path==='valuation'?'contact.html?topic=Valuation#inquiry':path+'.html'
 all('button[data-i]').forEach(b=>{const on=b.dataset.i==i;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)})
 if(!reduce.matches){
 $('#copy').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:430})
 }
}
if($("#next"))choose(0);all('[data-i]').forEach(b=>b.onclick=()=>choose(b.dataset.i))
function menu(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>menu(false);onkeydown=e=>{if(e.key==='Escape')menu(false)}
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.09})
all('.reveal').forEach(el=>io.observe(el))
const skyline=$('.city img')
function move(){if(skyline&&!reduce.matches)skyline.style.setProperty('--shift',Math.min(scrollY*.09,innerWidth*.033)+'px')}
addEventListener('scroll',move,{passive:true});move()
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2})
if($('.art')&&!reduce.matches){
 const art=$('.art')
 function depth(){art.style.translate='0 '+Math.min(scrollY*.08,36)+'px'}
 addEventListener('scroll',depth,{passive:true});depth()
}
if($('#done')){
 const boxes=all('.checklist input')
 function update(){const n=all('.checklist input:checked').length;$('progress').value=n;$('#done').textContent=n+' of 4 ready'}
 boxes.forEach(b=>b.onchange=update)
 $('#clear').onclick=()=>{boxes.forEach(b=>b.checked=false);update()};update()
}
if($('#price')){
 const input=$('#price'), slider=$('#slider')
 let buying=false
 function calc(){
 let raw=input.value.trim().replace(/^\$/,'').replaceAll(',','').toLowerCase()
 let amount=/^\d+(\.\d+)?[km]?$/.test(raw)?Math.round(parseFloat(raw)*(raw.endsWith('k')?1000:raw.endsWith('m')?1e6:1)*100)/100:0
 const valid=amount>0&&amount<1e12, fee=Math.max(10000,Math.round(amount*10)/100)
 input.setAttribute('aria-invalid',!valid)
 if(valid)slider.value=amount
 $('#basis').textContent=buying?'Purchase price ($)':'Total sale consideration ($)'
 $('#fee').textContent=valid?money(fee):'—'
 $('#rate').textContent=!valid?'Enter a positive amount under $1 trillion.':amount<100000?'Minimum applies · '+(fee/amount*100).toFixed(1)+'% effective rate':'10% effective rate'
 $('#balance').textContent=buying?'Price plus buyer fee':'Sale proceeds after fee'
 $('#net').textContent=valid?money(amount+(buying?fee:-fee)):'—'
 $('#caveat').textContent=buying?'For a separate buyer engagement. Excludes financing fees and other closing costs.':'Before taxes, debt repayment and other closing costs.'
 }
 slider.oninput=()=>{input.value=Number(slider.value).toLocaleString('en-US');calc()}
 input.oninput=calc
 for(let b of [$('#buyer'),$('#seller')])b.onclick=()=>{buying=b.id==='buyer';$('#buyer').setAttribute('aria-pressed',buying);$('#seller').setAttribute('aria-pressed',!buying);calc()}
 calc()
}
if($('#letter')){
 const f=$('#letter'),topic=new URLSearchParams(location.search).get('topic'),statusEl=$('#status')
 if([...f.topic.options].some(o=>o.value===topic))f.topic.value=topic
 const draft=()=>f.topic.value+' inquiry\n\n'+f.message.value.trim()+'\n\n'+f.person.value.trim()+'\n'+f.email.value
 f.onsubmit=e=>{e.preventDefault();statusEl.textContent='If your email app didn’t open, copy the message and email inquiries@greenridgegroup.org.';location.href='mailto:inquiries@greenridgegroup.org?subject='+encodeURIComponent(f.topic.value+' inquiry')+'&body='+encodeURIComponent(draft())}
 $('#copyMail').onclick=async()=>{if(!f.reportValidity())return;try{await navigator.clipboard.writeText(draft());statusEl.textContent='Copied. Email the message to inquiries@greenridgegroup.org.'}catch{const t=document.createElement('textarea');t.value=draft();statusEl.replaceChildren(t);t.select()}}
}
