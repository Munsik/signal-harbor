// Six outer-coast panoramas. Cache the terrain and draw moving weather each frame.
sunX.push(308,106,214,362,164,285)
oceanColors.push(
 ['#081c54','#1f718f','#83f4ce','#cffff8','#359dc6','#155a90','#101f4e'],
 ['#210d46','#891e48','#ff6a27','#ffd555','#be4c51','#712f54','#251d42'],
 ['#190e44','#652778','#e93b9f','#ffa8d2','#5343a1','#1c3c83','#140e42'],
 ['#284665','#79a49f','#f0d4ab','#ffd389','#64959b','#34677b','#14293d'],
 ['#087dba','#24d5dc','#a3fff7','#fffed9','#00b7bb','#007b94','#122d5b'],
 ['#362a91','#df5176','#ffa943','#fff69e','#308db0','#2c5080','#141b48']
)
function poly(k,...p){
 c.fillStyle=k;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()
}
function remoteShore(i,s){
 for(let n=0;n<112;n++)rect(R(W),R(68),R(2)+1,1,'#fff6c79c')
 glow(s,56,63,'#ffe0a133')
 const r=[19,30,34,18,21,36][i-3]
 ell(s,54,r,r,i===3?'#cbffff':i===5?'#ff99ba':'#fff7c1')
 if(i===5||i===8)for(let j=0;j<7;j++)rect(s-r,53+j*6,r*2,1+j*.37,i===5?'#8f328c':'#fa936e')
 if(i===3){
  for(let j=0;j<480;j++){
   const y=28+12*Math.sin(j*.022)+6*Math.sin(j*.05)
   rect(j,y-18,1,39+R(14),'#59edb21c');rect(j,y+10,1,R(13),'#9bffbc55')
  }
  for(let j=0;j<13;j++){
   let x=R(490),y=26+R(52)
   poly('#8ad9e2',[x-73,96],[x,y],[x+60,96])
   poly('#3982af',[x,96],[x,y],[x+60,96])
   poly('#ecffff',[x-20,y+19],[x,y],[x+18,y+21],[x+1,y+11],[x-7,y+21])
  }
  for(let j=0;j<48;j++){let x=R(480),h=R(22);rect(x,96-h,15,h,'#377797');rect(x,96-h,4,h,'#b8fff6');rect(x,95-h,15,3,white)}
 }
 if(i===4){
  for(let j=0;j<9;j++){let x=R(490);poly('#82243b',[x-70,96],[x,52+R(36)],[x+55,96])}
  poly('#412040',[141,96],[270,33],[305,33],[439,96])
  poly('#693045',[149,96],[270,33],[287,33],[243,67],[241,96])
  for(let j=0;j<8;j++){
   let x=270+R(35),y=33
   for(let k=0;k<9;k++){let v=x+(x<286?-1:1)*R(15);line(x,y,v,y+7,'#dd4922',4);line(x+1,y,v+1,y+7,'#ffa044');x=v;y+=7}
  }
  for(let j=0;j<23;j++)ell(284+R(43)-16,R(29),R(17)+10,7,'#562545')
  glow(285,34,32,'#ff5734ef')
  for(let j=0;j<75;j++){let x=R(480);ell(x,96,R(28)+4,R(12)+2,'#281d34');rect(x,99,8,1,'#fca234')}
 }
 if(i===5){
  for(let j=0;j<3;j++)for(let x=0;x<490;){
   const w=7+R(24),y=18+j*21+R(35)
   if(Math.abs(x-s)>57-j*17){
    rect(x,y,w,96-y,['#742c78','#332261','#161736'][j])
    const neon=R(2)?'#54f0ff':'#f978e9'
    rect(x,y,2,96-y,neon);rect(x+3,y-4,1,4,neon)
    for(let yy=y+3;yy<94;yy+=5)for(let xx=x+4;xx<x+w-1;xx+=4)if(R(3)===1)rect(xx,yy,2,2,neon)
    for(let k=0;k<14;k++)rect(x+R(11),98+R(58),R(9),1,neon+'55')
   } x+=w+R(7)
  }
  rect(0,88,W,4,'#2b153f');rect(0,88,W,1,'#ffbadd')
 }
 if(i===6||i===8){
  for(let j=0;j<3;j++)for(let x=0;x<480;x++){
   let h=17+Math.sin(x*.037+j*5)*9+Math.cos(x*.019)*9+R(5)
   rect(x,96-h,1,h,(i===6?['#587c86','#39536d','#1f354f']:['#c7545b','#703357','#33234c'])[j])
  }
  for(let x of [91,312]){
   rect(x,27,6,70,i===6?'#203f53':'#923a4e')
   rect(x,38,5,4,'#ffeda6')
   for(let d of [-1,1])for(let j=0;j<111;j++){
    let y=30+39*(1-(1-j/111)**2)
    rect(x+d*j,y,2,2,'#253850');if(j%11===0)rect(x+d*j,y,1,71-y,'#2e4157')
   }
  }
  rect(0,71,480,5,'#1a2e4b');rect(0,71,480,1,'#ffdca1')
  if(i===8){c.save();c.translate(410,85);c.scale(.69,.69);beacon(0,0);c.restore()}
 }
 if(i===7){
  for(let x of [0,85,288,438]){
   ell(x,95,76,17,'#067a74');ell(x,96,72,8,'#ffe698')
   for(let j=0;j<3;j++){
    let a=x-45+R(84),h=22+R(35)
    line(a,87,a+10,90-h,'#653747',4)
    for(let k=-3;k<=3;k++){
     let b=a+10,y=90-h
     for(let f=0;f<18;f++){rect(b+k*f*.53,y-f+f*f*.055+Math.abs(k)*f*.15,5,4,k%2?'#006455':'#099464')}
    }
   }
  }
 }
 for(let j=0;j<200;j++)rect(R(W),96+R(190),2+R(22),1,'#07213a22')
}
function liveShore(g,t){
 const i=stageOrder[g.index]
 if(i===1)for(let j=0;j<4;j++){
  let x=485-(t*14+100*j)%580,y=15+j*13
  line(x,y,x+22,y-7,'#a0e5ff77');rect(x,y,2,2,white)
 }
 if(i===2)for(let x of [95,154,233]){
  rect(x,55,3,40,'#d6e4ec');for(let j=0;j<3;j++){let a=t*2+j*2*Math.PI/3;line(x,55,x+Math.cos(a)*20,55+Math.sin(a)*20,'#f6fbf7',2)}
 }
 if(i===3||i===4){
  for(let j=0;j<94;j++){
   let u=(t*(j%26+19)+j*57)%290,x=(j*41+7*Math.sin(t+j)+480)%480
   rect(x,i===3?u:290-u,1+j%2,2,i===3?'#e1ffffbc':'#ffb441c9')
  }
 }
 if(i===5||i===8){let x=(t*56+90)%620-110;for(let n=0;n<5;n++){rect(x+n*22,65,21,6,'#27416a');rect(x+n*22+2,66,16,2,'#ffe699')}}
 if(i===6)for(let j=0;j<22;j++)ell((j*113+t*12)%650-80,65+j*7%45,79,6,'#e6f7ff20')
 if(i===7||i===8){
  let u=(t*.53)%4
  if(u<1)for(let n=0;n<3;n++){
   let x=418-u*162+n*24,y=145-32*Math.sin(u*Math.PI)+3*n
   ell(x,y,8,3,'#82e9fa');poly('#61c3df',[x,y],[x+5,y-8],[x+5,y]);line(x+6,y,x+12,y-3,'#7aceef',2)
  }
 }
}
function jobSprite(x,y,t,type){
 if(type==='wall'){
  for(let j=95;j<286;j+=3){
   const d=x+5*Math.sin(j*.14+t*4)
   rect(d-15,j,16,3,'#2479bd');rect(d-4,j,6,3,'#7beffe');rect(d,j,4,3,white)
  }
  for(let j=0;j<3;j++)for(let k=0;k<2;k++){
   line(x-16+k*8,laneY(j)-9,x-8+k*8,laneY(j),gold,3)
   line(x-8+k*8,laneY(j),x-16+k*8,laneY(j)+9,gold,3)
  }
 }else if(type==='ring'){
  glow(x,y,32,'#ffdf6f77')
  for(let j=0;j<3;j++){
   c.beginPath();c.ellipse(x,y-4,14+j,22+j,0,0,2*Math.PI);c.strokeStyle=[ink,gold,white][j];c.lineWidth=3-j;c.stroke()
  }
  rect(x+14*Math.sin(t*5),y-4+22*Math.cos(t*5),4,4,white)
 }else{
  glow(x,y-4,29,'#e6a2ff99');box(x-14,y-19,28,24,'#a448d4')
  rect(x-14,y-18,28,4,'#e6b0fe');rect(x-13,y-9,26,3,white);rect(x-2,y-18,4,23,white)
  rect(x-4,y-11,8,8,gold);rect(x-20,y+6,40,2,'#aaffee')
 }
}
