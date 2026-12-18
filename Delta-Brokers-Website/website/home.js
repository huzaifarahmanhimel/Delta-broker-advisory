(()=>{
const path=$('#airpath'),plane=$('#jet'),len=path.getTotalLength(),phases=[...all('.phase')],pages=all('.sheet')
let current=-1,busy=false
function update(){
 busy=false
 const line=innerHeight*.52
 const active=phases.reduce((index,el,i)=>el.getBoundingClientRect().top<line?i:index,0)
 if(active!==current){
  current=active
  phases.forEach((el,i)=>{el.classList.toggle('current',i===active);pages[i].classList.toggle('front',i===active);pages[i].classList.toggle('past',i<active)})
 }
 const progress=reduce.matches?1:Math.min(1,.68+scrollY/(innerHeight*1.7))
 const point=path.getPointAtLength(progress*len),prev=path.getPointAtLength(progress*len-2)
 plane.setAttribute('transform','translate('+point.x+' '+point.y+') rotate('+(Math.atan2(point.y-prev.y,point.x-prev.x)*180/Math.PI+8)+')')
 path.style.clipPath='inset(0 '+(100-point.x/4.5)+'% 0 0)'
}
function schedule(){if(!busy){busy=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update()
})()
