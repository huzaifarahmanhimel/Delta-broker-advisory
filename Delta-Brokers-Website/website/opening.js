(()=>{
const root=document.documentElement
const scene=document.getElementById('opening')
const replay=document.getElementById('replay')
const skip=document.getElementById('skip')
const logo=document.getElementById('signature')
const target=document.querySelector('header .logo img')
const paper=scene.querySelector('.paper')
const city=scene.querySelector('.panorama')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const key='delta-intro-v1'
let active=false,run=0,timer,returnFocus
const others=[...document.body.children].filter(el=>el!==scene && el.tagName!=='SCRIPT')
function finish(){
 if(!active)return
 active=false
 clearTimeout(timer)
 root.classList.remove('showing')
 scene.getAnimations({subtree:true}).forEach(a=>a.cancel())
 document.querySelectorAll(".intro>*,.city").forEach(el=>el.getAnimations().forEach(a=>a.finish()))
 others.forEach(el=>el.inert=false)
 if(returnFocus || document.activeElement===skip)target.parentElement.focus({preventScroll:true})
}
function play(manual){
 if(active||reduced.matches||!logo.animate)return
 active=true
 const id=++run
 returnFocus=manual
 try{sessionStorage.setItem(key,'1')}catch{}
 timer=setTimeout(finish,3200)
 window.scrollTo({top:0,behavior:'instant'})
 root.classList.add('showing')
 others.forEach(el=>el.inert=true)
 if(manual)skip.focus({preventScroll:true})
 const from=logo.getBoundingClientRect(),to=target.getBoundingClientRect()
 const end='translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px) scale('+(to.width/from.width)+')'
 const ease='cubic-bezier(.65,0,.15,1)'
 const open='cubic-bezier(.16,.72,.18,1)'
 logo.animate([{clipPath:'polygon(0 100%,0 100%,0 115%,0 115%)',opacity:0},{clipPath:'polygon(0 -20%,115% -20%,115% 115%,0 115%)',opacity:1}],{duration:830,easing:open,fill:'both'})
 city.animate([{clipPath:'inset(0 100% 0 0)',translate:'0 22px'},{clipPath:'inset(0 0 0 0)',translate:'0 0'}],{delay:160,duration:1210,fill:'both',easing:open})
 city.animate([{opacity:1},{opacity:0}],{delay:1480,duration:620,easing:ease,fill:'forwards'})
 skip.animate([{opacity:1},{opacity:0}],{delay:1510,duration:310,fill:'forwards'})
 paper.animate([{opacity:1},{opacity:0}],{delay:1760,duration:640,easing:ease,fill:'forwards'})
 document.querySelectorAll(".intro>*,.city").forEach((el,i)=>{el.getAnimations().forEach(a=>a.finish());el.animate([{opacity:0,transform:"translateY(20px)"},{opacity:1,transform:"none"}],{delay:1700+i*60,duration:650,easing:open})})
 const flight=logo.animate([{transform:'none'},{transform:end}],{delay:1530,duration:880,easing:ease,fill:'forwards'})
 flight.onfinish=()=>{if(run===id)finish()}
}
skip.onclick=finish
replay.onclick=()=>play(true)
addEventListener('keydown',e=>{if(e.key==='Escape')finish()})
addEventListener('pagehide',finish)
addEventListener('orientationchange',finish)
reduced.addEventListener('change',finish)
let seen=false
try{seen=sessionStorage.getItem(key)==='1'}catch{}
if(!seen&&!location.hash)play(false)
})()
