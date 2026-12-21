// Motion and particles share the time step of the ocean renderer.
function kick(g,power){g.kick=Math.max(g.kick||0,power)}
function splash(g,x,y,size,kind){
 if(still.matches)return
 g.spray=g.spray||[]
 for(let n=0;n<size;n++){
 let a=Math.random()*Math.PI,v=24+Math.random()*95
 g.spray.push({x,y,vx:v*Math.cos(a)-29,vy:-v*Math.sin(a),age:0,lifetime:.27+Math.random()*.46,
 color:(kind==='hit'?['#ffc055','#ff7040','#f8e8c6']:kind==='collect'?['#fff8a9','#4cfad6','#d1ffff']:['#c2efff','#7ae9ff','#ffffff'])[n%3]})
 }
}
function impactFX(kind,e){
 let g=ride
 if(kind==='hit'||kind==='smash'){
 kick(g,kind==='hit'?5:3);splash(g,bowX+26,laneY(g.y),52,kind);marineFX(kind)
 }else if(kind==='collect'){
 splash(g,bowX+12,laneY(g.y),e.perfect?56:26,kind)
 if(e.pulled){marineFX('spray');kick(g,2)}
 if(e.perfect){g.perfects=(g.perfects||0)+1;g.shine=1.1;g.cool=0}
 if(g.chain>0&&g.chain%3===0){g.rush=2.65;g.boost=Math.max(g.boost,2.65);g.gap=Math.min(100,g.gap+8);marineFX('boost');g.shine=1.7}
 }
}
function motionStep(g,dt){
 if(g.spray){
 for(let p of g.spray){p.x+=p.vx*dt;p.y+=p.vy*dt;p.age+=dt;p.vy+=206*dt}
 g.spray=g.spray.filter(p=>p.age<p.lifetime)
 }
 for(let k of ['rush','shine','thunder'])if(g[k])g[k]=Math.max(0,g[k]-dt)
 g.kick=Math.max(0,(g.kick||0)-dt*13)
 let delta=g.lane-g.y
 g.roll=(g.roll||0)+(clamp(delta,-1,1)*.23-(g.roll||0))*Math.min(1,dt*14)
 if(Math.abs(delta)>.1)splash(g,bowX-24,laneY(g.y),2,'spray')
 g.oceanSpeed=(g.oceanSpeed||0)+dt*(g.boost?275:g.state==='ready'?22:62)
 if(g.state==='sailing'&&g.t>=(g.squall||[13.5,7.5,5.5][g.index%3])){
 g.squall=g.t+12+Math.random()*5
 g.thunder=1.3;marineFX('storm')
 }
}
function coastAction(g,t){
 let speed=g.oceanSpeed||0
 if(still.matches)return
 // A second coastal layer and the passing harbor fleet convey forward motion.
 for(let i=0;i<3;i++){
 let x=540-((speed*.3+i*209)%640)
 let y=98+i%2*3
 rect(x-24,y-3,43,4,'#152545');rect(x-22,y,37,2,'#122443')
 rect(x+6,y-11,8,8,'#1a3156');rect(x+5,y-10,7,2,'#f9c584')
 rect(x+14,y-16,1,13,'#1a2842')
 for(let j=0;j<3;j++)rect(x-20+8*j,y-7,7,4,['#984655','#385481','#225677'][j])
 rect(x-22,y+2,38,1,'#a8e7ff77')
 }
 for(let i=0;i<16;i++){
 let x=562-((speed*.36+i*91)%690)
 let y=103+((i*61)%161)
 rect(x,y,15+Math.round(7*Math.sin(t+i)),1,'#9ef8ff42')
 }
 // Search helicopter, rotors, navigation light and swinging spotlight.
 let phase=(t*39+270)%780
 let x=phase-80,y=56+Math.sin(t*1.9)*4
 if(x<525){
 beam(x+8,y+5,x+32+Math.sin(t*1.45)*34,131,17,'#fff6ac39')
 ell(x+32+Math.sin(t*1.45)*34,131,17,3,'#ffef953b')
 rect(x-22,y-2,22,2,'#152746');rect(x-21,y-6,2,6,'#152746')
 rect(x-19,y-3,1,3,white);rect(x-15,y-3,2,3,'#fa7543')
 box(x-6,y-5,14,9,'#ec5634');rect(x+1,y-4,7,6,'#162e52');rect(x+3,y-3,5,2,'#7aebfc')
 rect(x-3,y-4,2,7,white);rect(x-5,y-2,6,2,white)
 rect(x,y-9,1,6,ink);let r=4+Math.abs(Math.sin(t*31))*15
 rect(x-r,y-9,2*r,1,ink);rect(x-7,y+7,17,1,ink);rect(x-3,y+4,1,3,ink);rect(x+5,y+4,1,3,ink)
 if(Math.sin(t*6)>0){glow(x-21,y-6,8,'#ffb660af');rect(x-22,y-7,2,2,white)}
 }
 if(g.thunder>1.08){
 let x=332+(g.index%3)*34
 for(let j=0;j<6;j++){let a=x-(j%2)*10-j*5,b=x-((j+1)%2)*10-(j+1)*5
 line(a,j*14,b,j*14+14,'#fffdca',2)}
 glow(x-12,49,60,'#ece1fc73')
 }
 if(g.boost>0){
 for(let i=0;i<28;i++){let x=520-(i*37+speed*1.8)%630,y=102+i*47%180
 rect(x,y,14+i%25,1,g.rush?'#ffef8cbb':'#60ffec96')}
 }
}
function drawTackle(g,t){
 const y=laneY(g.y)
 if(g.cable){
 let u=(g.t-g.cable.time)/.62
 if(u<1){
 let v=Math.max(0,Math.min(1,(u-.13)/.87)),x=g.cable.x*(1-v)+v*(bowX+16),ty=g.cable.y*(1-v)+v*y
 line(bowX+15,y-8,x,ty-3,g.cable.time%2>1?'#ffdb5e':'#fff1b2',2)
 c.save();c.translate(Math.floor(x),Math.floor(ty));let shrink=1-v*.7;c.scale(shrink,shrink);raft(0,0,t);c.restore()
 }
 }
 if(g.state==='sailing'){
 let target=actionTarget(g)
 if(target?.type==='raft'){
 let left=target.at-g.t,x=bowX+left*g.spec.speed,ty=laneY(raftLane(target,g))
 let r=19+left*9
 c.lineWidth=2;c.strokeStyle=left<=.68?'#ffde56':'#94ffea'
 c.beginPath();c.ellipse(x,ty-6,r,r*.7,0,0,Math.PI*2);c.stroke()
 if(left<=.68)glow(x,ty,27,'#ffd77760')
 }
 }
 for(let p of g.spray||[])rect(p.x,p.y,1+2*(1-p.age/p.lifetime),2,p.color)
}
