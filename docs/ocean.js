// Parallax pixel scenery, with all art drawn at the internal resolution.
const ocean=$('water'), W=480,H=286,bowX=138
ocean.width=W;ocean.height=H
const seaCtx=ocean.getContext('2d'),back=document.createElement('canvas')
back.width=W;back.height=H
const laneY=n=>126+62*n
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
const still=matchMedia('(prefers-reduced-motion: reduce)')
const sunX=[304,335,269],oceanColors=[
 ['#273069','#ab5792','#ff8766','#ffd181','#438fbc','#164578','#10294e'],
 ['#0a153b','#343682','#7057aa','#fc9a9b','#266ab1','#113e76','#0d1c43'],
 ['#173d73','#288fba','#ffb27f','#ffdd93','#2eacbc','#13668b','#0c3558']
]
function ramp(y,h,...colors){
 let g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));rect(0,y,W,h,g)
}
function coastalSky(idx){
 const prev=c;c=back.getContext('2d');seed=273+idx*311
 let cols=oceanColors[idx],x=sunX[idx]
 ramp(0,96,...cols.slice(0,4));ramp(96,190,...cols.slice(4))
 if(idx>=3){remoteShore(idx,x);c=prev;return}
 for(let j=0;j<67;j++)rect(R(480),R(49),R(2)+1,1,'#ffe3e483')
 for(let i=0;i<3;i++)ell(x,58,54-i*9,54-i*9,'#ffd89219')
 ell(x,58,27,27,idx===1?'#cdedff':'#fff7bd')
 if(idx===1)ell(x-10,49,22,22,'#4b478a')
 for(let j=0;j<50;j++)rect(x-50+R(100),58+R(30),2+R(28),1,'#ff887348')
 for(let i=0;i<17;i++){
 let X=R(490)-10,Y=R(37)+12
 if(Math.abs(x-X)<46)continue
 for(let j=0;j<5;j++)ell(X+R(35),Y-R(5),R(19)+7,R(7)+1,idx===1?'#313675':'#994d86')
 rect(X-10,Y+4,34+R(35),1,idx===1?'#766db8':'#ffae85')
 }
 for(let i=0;i<3;i++)for(let j=0;j<480;j++){
 let h=Math.floor(5+(1+Math.cos(j*.049+i)+.55*Math.sin(j*.131+i))*(12-i*4))+R(3)
 h=Math.max(1,Math.floor(h*Math.min(1,Math.abs(j-x)/77)))
 rect(j,96-h,1,h,['#745089','#514478','#293967'][i])
 }
 for(let i=0;i<64;i++){
 let X=R(480),h=R(14)+2,w=R(8)+4
 if(Math.abs(X-x)<55)continue
 rect(X,96-h,w,h,'#27335e')
 if(i%5===0)rect(X+2,91-h,1,6,'#26315b')
 for(let b=0;b<6;b++)rect(X+R(w),96-R(h),1,1,R(2)?'#ffbd68':'#ffc27988')
 }
 for(let x of (idx===0?[55,166,451]:[])){
 rect(x,62,3,32,'#1c2d57');rect(x-9,64,30,2,'#243565');line(x,57,x+20,64,'#21305a');rect(x+17,66,1,9,'#243661');rect(x+15,74,5,3,'#1e375e');rect(x,60,2,2,'#ff8164')
 }
 for(let i=0;i<130;i++){let j=R(480);rect(j,94-R(3),R(7)+2,3,'#192d54')}
 for(let i=0;i<34;i++){let j=R(480);rect(j,93,2,2,'#ffdf81');rect(j,98,2,R(7), '#ffda713d')}
 for(let i=0;i<29;i++){let j=R(79)+391;ell(j,91,R(17)+4,R(10)+4,'#132c4b');if(i%2)tree(j,87,12+R(15))}
 c.save();c.translate(410,85);c.scale(.69,.69);beacon(0,0);c.restore()
 for(let i=0;i<200;i++){let y=98+R(188);rect(R(480),y,2+R(13),1,'#071f4b22')}
 c=prev
}
function glow(x,y,r,color){
 let grad=c.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,color);grad.addColorStop(1,'transparent')
 rect(x-r,y-r,r*2,r*2,grad)
}
function beam(x,y,X,Y,w,col){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y-w);c.lineTo(X,Y+w);c.closePath();c.fillStyle=col;c.fill()
}
function breaker(g,t){
 let p=clamp(1-g.gap/100,0,1),edge=6+p*94
 for(let y=0;y<286;y+=2){
 let j=(y-100)*.055+t*2
 let x=edge+9*Math.sin(j)+5*Math.sin(2*j+t)+3*Math.sin(j*6)
 if(y<96){let u=(96-y)/96;x-=u*u*edge}
 let offset=12*Math.sin(y*.03+t*1.7)
 rect(0,y,Math.max(0,x),2,'#0a2247')
 if(x>0){
 rect(x-27+offset,y,26-offset,2,'#103960')
 rect(x-16,y,16,2,'#15678a')
 rect(x-9,y,11,2,'#20a4be')
 rect(x-2,y,4,2,'#acecf5')
 }
 if(y%6===0&&x>0){ell(x,y,4+Math.floor(2*Math.sin(j*4)),4,'#c9f9fd');rect(x+3+Math.sin(j*7)*9,y-4,3,2,'#e9ffff')}
 }
 for(let i=0;i<46;i++){
 let y=(i*79+t*18)%286
 rect(edge-33+(i*13)%58,y,2,2,'#b0f6ff9a')
 }
 // Curl at the head of the surge.
 let x=edge+15,y=74+3*Math.sin(t*1.2)
 for(let j=0;j<4;j++){
 let k=['#10385c','#116391','#28abc8','#d2ffff'][j]
 for(let b=0;b<40;b++){
 let u=b/40
 rect(x-32+u*50,y+34*u*u+j*-4,3,5,k)
 }
 }
 for(let i=0;i<25;i++)rect(x-27+i*2, y+34*(i/25)**2-14-6*Math.sin(t*2+i),3,3,'#d6ffff')
}
function raft(x,y,t){
 ell(x,y+4,18,4,'#092546ae');ell(x,y+2,16,4,'#87e3e5')
 box(x-14,y-5,28,7,'#ec5732');rect(x-13,y-5,26,3,'#ffae42')
 for(let u of [-10,6])rect(x+u,y-5,4,6,white)
 box(x-5,y-12,10,6,'#ffa11a');box(x-4,y-19,8,7,'#ffba84')
 rect(x-5,y-20,10,3,ink);rect(x-6,y-18,7,2,ink);rect(x+2,y-16,1,2,ink);rect(x-3,y-16,1,2,ink)
 line(x+4,y-9,x+10,y-13,'#ffe788',2);line(x+10,y-13,x+10+Math.sin(t*6)*4,y-20,'#ffbd7a',3)
 box(x-12,y-28,1,23,'#ffecd7')
 rect(x-23,y-29,12,7,red);rect(x-18,y-28,2,5,white);rect(x-20,y-26,6,2,white)
 glow(x-12,y-30,13,'#ff7436bb');rect(x-13,y-32,3,3,white)
}
function rock(x,y,t){
 ell(x,y+3,25,5,'#cff9ff');ell(x,y+2,23,4,'#276c98')
 for(let j of [-1,1,0]){
 let u=x+j*11,h=j?12:23
 for(let i=0;i<h;i++){
 let d=2+Math.floor(i*.47)
 rect(u-d,y-h+i,d*2+1,2,'#0c1d38');rect(u-d+1,y-h+i,d,1,'#47587d');rect(u-d+1,y-h+i,3,1,'#8287a5')
 }}
 rect(x-25,y+3,11,2,'#d0f9ff');rect(x+9,y+1,15,2,'#ddf4ff')
 glow(x,y-24,12,'#ff513f99');rect(x-2,y-26,4,4,'#ff7363')
}
function scoreStar(x,y,t){
 glow(x,y,31,'#ffc349ad')
 c.save()
 c.translate(x,y);c.rotate(still.matches?0:.15*Math.sin(t*5));c.beginPath()
 for(let j=0;j<10;j++){
  const a=j*Math.PI/5,r=j%2?7:15
  c.lineTo(Math.sin(a)*r,-Math.cos(a)*r)
 }
 c.closePath();c.lineWidth=4;c.strokeStyle='#402047';c.stroke();c.fillStyle='#ffcc44';c.fill()
 ell(-2,-3,3,2,'#fff6ad');c.restore()
}
function charge(x,y,t){
 glow(x,y,29,'#47ffcc99')
 ell(x,y,11,11,ink);ell(x,y,10,10,'#67fcd6');ell(x,y,8,8,'#18526a')
 sprite('....yy/...yy/..yy/.yyy/yyyyyyy/...yyy/...yy/..yy/.yy',x-3,y-4,{y:gold})
}
function cutter(x,y,t,g){
 let rush=g.boost>0,hull=g.gilded?'#ffc143':specialties[g.pilot][3]
 for(let i=0;i<75;i++){
 let age=(i*.243+t*2)%1
 let xx=x-19-age*112,yy=y+2+(i%2?-1:1)*age*(12+i%13)+Math.sin(i+t*7)*2
 rect(xx,yy,3+(i%9),1+i%2,rush?'#86fff0':'#bfeaff91')
 }
 ell(x,y+5,39,7,'#0819368c')
 if(rush){glow(x,y,48,'#46ffeb88');rect(x-61,y-4,44,6,'#faff96')}
 if(g.hurt&&Math.floor(t*12)%2)return
 beam(x+19,y-10,x+95,y+1,12,'#ffe58716')
 for(let i=0;i<13;i++){
 let w=39-i
 rect(x-32+i*.45,y-9+i,2*w-i*.15,1,ink)
 rect(x-30+i*.5,y-9+i,2*w-5,1, i<3?'#fff4d2':i<8?hull:i<10?'#97364a':'#183756')
 }
 rect(x-29,y-3,57,2,'#ffab4e');rect(x-14,y-6,8,8,white);rect(x-11,y-5,2,6,red);rect(x-13,y-3,6,2,red)
 box(x-16,y-21,35,11,'#fcede0');box(x-11,y-30,23,10,white)
 for(let j=0;j<3;j++){rect(x-9+j*7,y-28,6,6,'#114769');rect(x-9+j*7,y-28,6,2,'#58def8')}
 for(let j=0;j<3;j++)box(x-12+j*8,y-18,4,3,'#feb847')
 box(x-13,y-33,27,3,hull)
 box(x-4,y-45,1,11,'#ebf5fa')
 rect(x-16,y-44,12,5,hull);if(g.gilded){for(let j=0;j<3;j++)rect(x-16+5*j,y-48,2,5,gold);glow(x-10,y-44,16,'#ffda6075')};rect(x-16,y-42,12,1,'#ffc375')
 for(let n=0;n<Math.min(g.rank,4);n++)rect(x+4+n*5,y-6,3,3,gold)
 if(g.shield){c.strokeStyle='#72fff8a1';c.lineWidth=1.5;c.beginPath();c.arc(x+7,y-8,43,-.83,.41);c.stroke()}
 box(x+6,y-37,5,3,'#7ceefa');if(Math.sin(t*7)>0)glow(x+8,y-36,12,'#4cfaffc9')
 box(x-28,y-18,7,8,'#235374');rect(x-28,y-18,7,2,gold)
 for(let i=0;i<4;i++){let u=(t*1.5+i*.25)%1;ell(x-23-u*25,y-20-u*18,2+Math.floor(u*4),2,'#e0f3ff40')}
 for(let i=0;i<24;i++)rect(x+27-i*2,y+4+Math.sin(i*.72+t*8)*(i%5),i%6+1,2,'#ecfbff')
}
function drawOcean(g,t){
 let prev=c;c=seaCtx
 if(still.matches)t=0
 let idle=g.state==='ready'||g.state==='call',idx=stageOrder[g.index],sx=sunX[idx],distance=g.t*g.spec.speed
 c.save()
 if(!still.matches){
 const shake=g.kick||0
 const zoom=g.state==='call'?1.14-.13*Math.min(1,g.openTime/g.openLength):1.015+shake*.009+(g.boost?.042:0)
 c.translate(bowX+shake*Math.sin(t*111),150+shake*Math.cos(t*143));c.scale(zoom,zoom);c.translate(-bowX,-150)
 }
 c.drawImage(back,0,0)
 liveShore(g,t);coastAction(g,t)
 if(idx<3||idx===8){beam(410,46,260,35+Math.sin(t*.8)*35,14,'#fff6bc2b');glow(410,46,19,'#ffe8a5ba')}
 for(let i=0;i<54;i++){
 let h=(i*19)%140
 rect(sx+Math.sin(i*3.91+t*.8)*(12+h*.27),99+h,3+i%13,1,idx===1?'#addbff50':'#ffd49252')
 }
 for(let i=0;i<185;i++){
 let y=97+i*43%188
 let x=((i*113-(t*16+distance+(still.matches?0:(g.oceanSpeed||0)))*(.55+y/450))%504+504)%504
 rect(x,y+2*Math.sin(i+t*2),5+i%14,1,i%3?'#9ee7ff3d':'#071a435c')
 }
 for(let j=0;j<6;j++){let x=473-((j*9+t*9+352)%465),y=48+Math.sin(t+j)*4+j*3
 line(x-3,y,x,y+Math.sin(t*4+j)*2,ink);line(x,y+Math.sin(t*4+j)*2,x+3,y,ink)}
 for(let i of [157,219])for(let j=0;j<17;j++)rect(j*32-(distance%32),i,15,1,'#bffaff50')
 let yy=laneY(g.y)
 if(!idle)rect(75,laneY(g.lane)-30,405,60,'#92f8fd0e')
 watchScene(g,t)
 breaker(g,t)
 if(idle){
 raft(289+Math.sin(t)*3,125+Math.sin(t*2)*2,t)
 rock(380,249+Math.cos(t*2),t)
 if(g.spec.job)jobSprite(354,191,t,g.spec.job==='mix'?'ring':g.spec.job);else charge(332,181+Math.sin(t*3)*2,t)
 }else{
 for(let e of g.events){
 if(e.type==='gate')continue
 let x=bowX+(e.at-g.t)*g.spec.speed
 if(x>512||x<8||e.done&&e.taken)continue
 let y=laneY(raftLane(e,g))+Math.sin(t*3+e.at)*2
 if(e.drift!=null&&!e.done&&e.at-g.t<3.3){
  let v=laneY(e.lane)
  c.save();c.setLineDash([4,4]);c.beginPath();c.moveTo(x,y);c.lineTo(bowX+10,v);c.strokeStyle='#80f8fcde';c.lineWidth=2;c.stroke();c.restore()
  glow(bowX+6,v,20,'#40f2df82')
 }
 if(e.breaker&&!e.done){glow(x,y,23,'#f28f485c');rect(x-4,y-29,8,4,'#ffde75')}
 if(e.type==='reef'){rock(x,y,t);if(e.other!=null)rock(x,laneY(e.other),t)}
 else if(extraEvent(e))jobSprite(x,y,t,e.type);else if(e.type==='raft')raft(x,y,t)
 else {charge(x,y-6,t);if(e.starLane!=null&&!e.done)scoreStar(x,laneY(e.starLane)+Math.sin(t*4)*2,t)}
 }
 if(g.spec.end-g.t<2.75){
 let x=bowX+(g.spec.end-g.t)*125
 for(let y=96;y<286;y+=8)rect(x,y,6,8,y%16?white:ink)
 }
 }
 drawTackle(g,t)
 c.save();c.translate(bowX,yy)
 if(!still.matches)c.rotate((g.roll||0)+.039*Math.sin(t*4.6)-(g.boost?.105:0))
 cutter(0,Math.sin(t*4)*2,t,g);c.restore()
 if(idx!==3&&idx!==4&&(!idle&&g.gap<45||idx===2||g.thunder>0||g.state==='call')){
 for(let i=0;i<58;i++){let x=(i*83+480-(t*64)%480)%480,y=(i*37+t*146)%286;line(x,y,x-3,y+7,'#c4e9ff66')}
 }
 if(!still.matches&&g.hurt>.3)rect(0,0,W,H,'#ff5a3938')
 c.restore();c=prev
}
function drawFinish(g,elapsed){
 if(still.matches)return
 const prev=c;c=seaCtx
 if(g.state==='won'){
 for(let i=0;i<5;i++){
 const age=elapsed-i*.54
 if(age<0||age>1.5)continue
 let u=[83,356,202,391,115][i],v=[70,51,39,81,44][i]
 let k=['#ffdf80','#64ffe5','#ffa588','#fffbd2','#61dfff'][i]
 if(age<.25){rect(u,v+80-320*age,2,9,k);continue}
 let t=age-.25
 c.globalAlpha=Math.max(0,1-t*.8)
 for(let j=0;j<28;j++){
 let alpha=j*Math.PI/14,r=(23+(j%3)*9)*(1-Math.exp(-4*t))
 let x=u+Math.cos(alpha)*r,y=v+Math.sin(alpha)*r+23*t*t
 rect(x,y,2,2,k);rect(x-Math.cos(alpha)*3,y-Math.sin(alpha)*3,1,1,white)
 }
 c.globalAlpha=1
 }
 }else if(g.gap<=0){
 let edge=Math.min(480,elapsed*380+96)
 for(let j=0;j<286;j+=2){
 let u=edge+Math.sin(elapsed*8+j/18)*13+Math.sin(j*.7)*3
 rect(0,j,u,2,'#083659ce');rect(u,j,18,2,'#1c86a2')
 rect(u+16,j,6,2,'#c7fcff')
 }
 }
 c=prev
}
