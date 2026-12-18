// Orthographic miniature. All coordinates are in site units, Y up.
(()=>{
const canvas=document.getElementById('works'),ctx=canvas.getContext('2d')
if(!ctx)return
const sin=Math.sin,cos=Math.cos,pi=Math.PI
let group=0,mesh=[],angle=-.52,aim=angle,openness=0,goal=0,drag,frame=0,visible=false
const shade=(rgb,f)=>{const col=n=>Math.min(255,Math.round((rgb>>n&255)*f));return (255<<24)|(col(0)<<16)|(col(8)<<8)|col(16)}
function face(c,f,...points){mesh.push([points,shade(c,f),group])}
function box(x,y,z,w,h,d,c){
 let l=x-w/2,r=x+w/2,b=z-d/2,t=z+d/2,u=y+h
 let A=[l,y,b],B=[r,y,b],C=[r,y,t],D=[l,y,t],E=[l,u,b],F=[r,u,b],G=[r,u,t],H=[l,u,t]
 face(c,1.1,E,F,G,H);face(c,.94,D,C,G,H);face(c,.76,A,D,H,E);face(c,.65,B,C,G,F);face(c,.83,A,B,F,E)
}
function pole(x,y,z,r,h,c,top=r,n=10){
 const p=(i,R,Y)=>[x+R*cos(i*2*pi/n),Y,z+R*sin(i*2*pi/n)]
 for(let i=0;i<n;i++){
  const a=p(i,top,y+h),b=p(i+1,top,y+h)
  face(c,.81+.21*sin(i*2*pi/n-.55),p(i,r,y),p(i+1,r,y),b,a)
  if(top)face(c,1.1,[x,y+h,z],a,b)
 }
}
const red=0xc43a2a,cream=0xf4dab3,trim=0xffecd1,iron=0x3a464a,glass=0x496274,amber=0xffb851
box(0,-.45,0,12,.38,8.6,0x9c7658);box(0,-.07,0,12,.07,8.6,0xdecab1)
box(0,.005,2.94,11.97,.01,2.61,0x787574)
for(let x=-5;x<=5;x++)box(x,.018,3.45,.54,.01,.048,trim)
for(let z of [-3.61,1.32])box(0,.01,z,11.85,.08,.48,0xb8ad85)
for(let x of [-5.46,5.46])box(x,.02,-1.25,1,.06,5.18,0x95985a)
function tree(x,z,h){
 pole(x,.06,z,.095,h*.7,0x73533c)
 for(let k=0;k<3;k++)pole(x,h*(.26+k*.19),z,h*(.26-k*.048),h*.42,[0x4a5e3e,0x687a43,0x8e9956][k],0,7)
}
for(let i=0;i<5;i++)for(let side of [-1,1])tree(5.43*side,i*1.05-3.52,1.25+(i%3)*.36)
for(let x of [-5.4,-4.4,4.6,5.55])tree(x,1.48,1.56)
// Main shell with open bays
box(0,0,-1,9.65,.2,4.62,0xc4a98b)
box(0,.2,-3.23,9.6,2.8,.16,cream)
for(let x of [-4.72,-1.58,1.58,4.72]){
 box(x,.2,-1,.15,2.8,4.5,cream)
 box(x,.1,1.2,.24,3,.26,trim)
 box(x,.13,1.21,.29,.48,.3,0x866d58)
}
for(let x of [-4.822,4.822])for(let z=-2.7;z<1;z+=.87){
 box(x,.85,z,.075,1.49,.7,glass);box(x,1.66,z,.08,.06,.74,trim);box(x,2.33,z,.12,.09,.8,trim)
}
for(let x=-4.4;x<4.7;x+=.8)box(x,.88,-3.33,.58,1.42,.06,glass)
box(0,2.76,1.18,9.65,.25,.23,trim)
for(let x of [-3.15,0,3.15]){
 box(x,2.5,-3.11,2.8,.18,.14,amber)
 box(x,2.68,1.34,1.2,.09,.21,amber)
 for(let j=0;j<6;j++)box(x,.2,-2.9+j*.72,3.01,.014,.022,0x9c856e)
}
// Two storey office
box(-3.14,1.45,-1,3.08,.13,4.48,trim)
for(let y of [.22,1.59]){
 for(let z of [-2.26,-.23]){
 box(-3.1,y,z,2.27,.49,.68,0xa57245);box(-3.1,y+.49,z,2.39,.07,.78,trim)
 for(let x of [-3.66,-2.55]){
 box(x,y+.56,z,.1,.12,.12,iron);box(x,y+.68,z,.59,.37,.065,glass);box(x,y+.29,z-.52,.58,.56,.12,iron)
 }}
 for(let x=-4.4;x<-1.7;x+=.72){box(x,y,1.12,.056,1.2,.08,iron);box(x+.28,y+.14,1.12,.53,.13,.05,glass)}
}
box(-3.15,1.44,1.41,3.11,.1,.74,red)
// Assembly line, racking and freight
for(let x of [-.94,.94]){
 box(x,.23,-1,.63,.53,3.75,iron)
 for(let z=-2.77;z<1;z+=.27)box(x,.76,z,.66,.08,.19,0xbfbfba)
 for(let z of [-2.4,-1.27,.18])box(x,.85,z,.43,.35,.4,0xb9783d)
}
for(let z of [-2.05,-.25]){
 pole(0,.2,z,.35,.27,glass);box(0,.47,z,.39,.85,.38,amber);box(.24,1.28,z,.83,.23,.3,amber);box(.61,1.14,z,.19,.39,.17,iron)
}
for(let z of [-2.68,-1.42,.05])for(let y of [.22,.94,1.66]){
 box(3.13,y,z,2.45,.08,.8,iron)
 for(let x of [2.35,3.13,3.91]){box(x,y+.08,z,.69,.56,.66,0xd69d5c);box(x,y+.09,z+.34,.14,.48,.02,trim)}
}
for(let x of [1.91,4.35])box(x,.22,-1.25,.09,2.35,.09,amber)
box(2.78,.033,2.4,4.21,.01,1.49,0x555352)
box(2.72,.22,2.46,3.6,.27,1.17,iron)
box(2.22,.49,2.46,2.56,1.28,1.25,trim)
box(2.22,.8,3.1,2.56,.14,.025,red)
box(4.05,.47,2.46,.95,1.05,1.21,red);box(4.09,.98,2.46,.89,.39,1.24,glass)
box(4.55,.54,2.46,.04,.29,.74,iron)
for(let z of [1.98,2.9])box(4.56,.68,z,.04,.13,.21,amber)
for(let i=0;i<4;i++)box(4.58,.56+i*.058,2.46,.025,.023,.57,0xb9ada0)
for(let x of [1.48,3.98])for(let z of [1.88,3.06])for(let k=0;k<8;k++){
 let a=k*pi/4,b=a+pi/4
 face(0x252528,1,[x,.33,z],[x+.31*cos(a),.33+.31*sin(a),z],[x+.31*cos(b),.33+.31*sin(b),z])
 face(trim,.85,[x,.33,z+.01],[x+.13*cos(a),.33+.13*sin(a),z+.01],[x+.13*cos(b),.33+.13*sin(b),z+.01])
}
// Retractable corrugated roof modules
group=1
for(let x of [-3.15,0,3.15]){
 for(let z of [-3.31,1.34])face(cream,.98,[x-1.6,3,z],[x,3.96,z],[x+1.6,3,z])
 for(let s of [-1,1]){
 const p=(t,z)=>[x+s*t,4-.57*t,z]
 face(red,s<0?1.09:.78,p(0,-3.52),p(1.68,-3.52),p(1.68,1.55),p(0,1.55))
 for(let z=-3.51;z<1.56;z+=.24)face(0xe6593a,s<0?1:.8,p(0,z),p(1.68,z),p(1.68,z+.03),p(0,z+.03))
 face(0x853126,1,p(0,1.56),p(1.68,1.56),[x+s*1.68,2.93,1.56],[x,3.9,1.56])
 }
 box(x,3.96,-1,.16,.11,5.12,red)
 pole(x,3.98,-2.22,.19,.42,0x998774);pole(x,4.4,-2.22,.25,.08,trim)
}
let W,H,pixels,depth,img,under
function size(){
 W=Math.min(1080,Math.max(450,Math.round(canvas.clientWidth*1.65)));H=Math.round(W*.78)
 canvas.width=W;canvas.height=H;img=ctx.createImageData(W,H);pixels=new Uint32Array(img.data.buffer);depth=new Float32Array(W*H);under=new Uint32Array(W*H)
}
function tri(a,b,c,col){
 const x=b[0]-a[0],y=b[1]-a[1],u=c[0]-a[0],v=c[1]-a[1],det=x*v-y*u
 if(Math.abs(det)<.001)return
 const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0]))),x1=Math.min(W-1,Math.floor(Math.max(a[0],b[0],c[0]))),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1]))),y1=Math.min(H-1,Math.floor(Math.max(a[1],b[1],c[1])))
 const du=v/det,dv=-y/det
 for(let j=y0;j<=y1;j++){
 let f=((x0-a[0])*v-(j-a[1])*u)/det,g=((j-a[1])*x-(x0-a[0])*y)/det
 for(let i=x0;i<=x1;i++,f+=du,g+=dv){
 if(f<-.00001||g<-.00001||f+g>1.00001)continue
 let k=j*W+i,z=a[2]+f*(b[2]-a[2])+g*(c[2]-a[2])
 if(z>=depth[k]-.00001){pixels[k]=col;depth[k]=z}
 }}
}
function draw(){
 pixels.fill(0);depth.fill(-100)
 const ca=cos(angle),sa=sin(angle),pitch=.48+openness*.23,sp=sin(pitch),cp=cos(pitch),scale=W/(15.4+openness*1.45)
 let backed=false
 for(const [points,col,roof] of mesh){
 if(roof&&openness>.001&&!backed&&openness<.995){under.set(pixels);backed=true}
 if(roof&&openness>.995)continue
 const projected=points.map(([x,y,z])=>{
 const d=z*ca-x*sa,h=y+roof*openness*2.35
 return [W*.5+(x*ca+z*sa)*scale,H*.59+(d*sp-h*cp)*scale,d*cp+h*sp]
 })
 const color=roof?(col&0xffffff)|((255*(1-openness**2))<<24):col
 tri(projected[0],projected[1],projected[2],color)
 if(points.length===4)tri(projected[0],projected[2],projected[3],color)
 }
 if(backed){
 const f=openness**2
 for(let k=0;k<pixels.length;k++){
 const a=pixels[k],b=under[k]
 if(!b||a===b)continue
 pixels[k]=0xff000000|(((a&255)*(1-f)+(b&255)*f)|0)|((((a>>8)&255)*(1-f)+((b>>8)&255)*f)<<8)|((((a>>16)&255)*(1-f)+((b>>16)&255)*f)<<16)
 }}
 ctx.putImageData(img,0,0)
}
let last=0
function animate(t){
 frame=0
 if(!visible)return
 let k=reduce.matches?1:1-Math.exp(-Math.min(48,t-last)/125)
 last=t;angle+=(aim-angle)*k;openness+=(goal-openness)*k
 draw()
 if(Math.abs(angle-aim)>.001||Math.abs(goal-openness)>.001)refresh()
}
function refresh(){if(!frame&&visible)frame=requestAnimationFrame(animate)}
function roof(open){goal=open?1:0;$('#roof').textContent=open?'Close roof':'Open roof';refresh()}
$('#roof').onclick=()=>roof(!goal)
function rotate(n){aim+=n;refresh()}
$('#left').onclick=()=>rotate(-pi/6);$('#right').onclick=()=>rotate(pi/6)
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowLeft'?-.27:.27)}}
canvas.onpointerdown=e=>{drag=[e.clientX,aim];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){aim=drag[1]+(e.clientX-drag[0])*.012;refresh()}}
canvas.onlostpointercapture=()=>drag=null
all('.tabs [data-i]').forEach(b=>b.addEventListener('click',()=>{let i=+b.dataset.i;aim=[-.52,.53,.04][i];roof(i===2);refresh()}))
new ResizeObserver(()=>{size();refresh()}).observe(canvas)
let first=true
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&first){first=false;if(!reduce.matches)angle=-1.33}refresh()}).observe(canvas)
size();draw();canvas.parentElement.classList.add('ready')
})()
