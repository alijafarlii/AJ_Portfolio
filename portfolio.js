document.querySelector('form').onsubmit=async e=>{
 e.preventDefault()
 const f=e.target, out=f.querySelector('output'), button=f.querySelector('button')
 button.disabled=true
 out.value='Sending…'
 try{
 await emailjs.send('service_u6d54pg','template_ef89t5q',Object.fromEntries(new FormData(f)),{publicKey:'XfEkSJ_W-bUfLmbWo'})
 f.reset()
 out.value='Thanks! Message sent.'
 }catch{out.value='Couldn’t send. Please use the email link.'}
 finally{button.disabled=false}
}
// Project a tubular trefoil, drawing the far faces first.
const ctx=document.querySelector('canvas').getContext('2d')
const {sin,cos,PI}=Math
function point(t,u){
 const r=2+.88*cos(3*t), x=r*cos(2*t), y=r*sin(2*t)
 const a=-2*y-2.64*sin(3*t)*cos(2*t), b=2*x-2.64*sin(3*t)*sin(2*t), c=2.64*cos(3*t)
 const d=Math.hypot(a,b),l=Math.hypot(d,c)
 const X=x+.78*(-b*cos(u)/d-a*c*sin(u)/d/l)
 const Y=y+.78*(a*cos(u)/d-b*c*sin(u)/d/l)
 const Z=.88*sin(3*t)+.78*d*sin(u)/l
 return [510+139*(X*.94-Y*.342),520+139*(Y*.94+X*.342)*.94+47*Z,Z*.94-.34*(Y*.94+X*.342)]
}
const faces=[]
for(let i=0;i<240;i++)for(let j=0;j<48;j++){
 const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>point(a*PI/120,b*PI/24))
 faces.push({corners,z:corners.reduce((s,p)=>s+p[2]/4,0)})
}
ctx.strokeStyle='#112ddb'
ctx.lineWidth=1.65
for(const {corners,z} of faces.sort((a,b)=>a.z-b.z)){
 ctx.beginPath()
 for(const [x,y] of corners)ctx.lineTo(x,y)
 ctx.closePath()
 ctx.fillStyle='hsl(232 100% '+(75+12*z)+'%)'
 ctx.fill()
 ctx.stroke()
}
