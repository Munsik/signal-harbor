// A tiny pixel renderer for the harbor and its inventory.
const $=id=>document.getElementById(id)
let c,seed=103
const R=n=>{seed=(seed*16807)%2147483647;return Math.floor(seed*n/2147483647)}
const ink='#102a4a',white='#fff7dd',gold='#ffc24c',red='#eb5250',blue='#238abd'
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function box(x,y,w,h,k){rect(x-1,y-1,w+2,h+2,ink);rect(x,y,w,h,k)}
function ell(x,y,w,h,k){for(let j=-h;j<=h;j++){let t=Math.round(w*Math.sqrt(1-j*j/h/h));rect(x-t,y+j,2*t+1,1,k)}}
function line(x,y,x1,y1,k,w=1){let n=Math.max(Math.abs(x1-x),Math.abs(y1-y),1);for(let i=0;i<=n;i++)rect(x+(x1-x)*i/n,y+(y1-y)*i/n,w,w,k)}
function sprite(a,x,y,p){a.split('/').forEach((s,j)=>[...s].forEach((b,i)=>{if(p[b])rect(x+i,y+j,1,1,p[b])}))}
function icon(id,size=56){
 let a=document.createElement('canvas');a.width=a.height=28;a.style.width=size+'px';a.setAttribute('aria-hidden','true')
 let old=c;c=a.getContext('2d')
 const pal={x:ink,w:white,g:gold,o:'#e68b34',r:red,s:'#a53c4e',b:'#41608c',d:'#25436a',t:'#32ded0',u:'#138ca4',p:'#a090fb',l:'#ede5ff',m:'#643eae',a:'#ffac77',h:'#763e39'}
 if(id===0){ // radar
 for(let j=0;j<3;j++)for(let i of [-1,1]){
 let x=14+i*(5+j*3);line(x,9,x-i*2,6-j, j===2?'#a7fff2':'#42ded2',2);line(x,10,x-i*2,13+j,'#42ded2',2)}
 box(13,10,3,12,'#bdf9fd');line(12,14,8,23,ink,3);line(16,14,20,23,ink,3);line(12,14,8,22,'#38bdcf',2);line(16,14,20,22,'#38bdcf',2);box(6,23,18,2,'#237ca7');ell(14,10,4,4,ink);ell(14,10,3,3,gold);rect(13,8,2,2,white)
 }else if(id===1){
 for(let j=0;j<3;j++){let y=3+j*8;box(5,y,18,6,'#008b9c');rect(5,y,18,2,'#78f2ce');rect(7,y+3,9,2,ink);rect(19,y+3,2,2,gold)}
 }else if(id===2){box(3,4,22,16,'#955ec7');box(5,6,18,11,'#373261');rect(7,12,3,4,'#4de7c0');rect(12,10,3,6,'#fe8ca0');rect(17,8,3,8,gold);box(12,21,4,2,'#c8bcff');box(8,24,12,1,'#e2cdff')
 }else if(id===3){for(let z=0;z<3;z++){let y=4+7*z;box(4,y,20,4,'#91531a');rect(4,y,20,2,'#f89943');box(6+((z+1)%2)*10,y-1,5,6,gold);rect(7+((z+1)%2)*10,y,3,2,white)}}
 else if(id===4){for(let i of [6,22]){line(i,20,14,8,'#aadeff',2);box(i-4,17,8,7,blue);rect(i-3,18,6,3,'#aafaff')}box(9,2,11,9,'#489ff5');rect(11,4,7,4,white);rect(13,5,3,3,'#4171e4')}
 else if(id===5){sprite('.......xxxx/......xggggx/......xgwwgx/.......xggx/.......xrrx/......xrrrrx/.....xrrrsssx/....xxxxxxxxxx/.....xwgggwbx/.....xwgggwbx/.....xwgggwbx/....xxxxxxxxxx/....xrrrrrrssx/.....xwwwwbbx/.....xwwdwwbx/.....xwwdwwbx/....xrrrrrrssx/....xrrrrrrssx/....xrrrrrrssx/....xwwwwwwbbx/...xwwwdddwwbbx/...xwwwdgdwwbbx/..xxxxxxxxxxxxxx/.xttttttuuuuuuuux/..xxxxxxx..xxxxxx',5,1,pal)}
 else if(id===6){sprite('..........xxxxxxxx/.......xxxwwwwwwwwxxx/......xwwwwwwwwwwwwbbx/.....xwwwwwwwwwwwwwwbx/....xwwwwwwxxggxxwwwwbx/....xwwwwwbxggggxbwwbbx/.....xbbbbbxggggxbbbbx/.....xxxxxxxxxxxxxxxxx/.....xdddbbbbbbbddddddxx/....xhxxxxxxxxxxxxxxxxx/....xhhhaaaaaaaaaaahhx/....xhhhaawwwwaawwawhx/....xhhwaxxxaaaaxxxahx/...xhhhaaaaaaaaaaaaahx/...xhahahaxxaaaxxaaahx/...xhahaawxxaaawxxaahx/...xhhhaaaaaaaaaaaahhx/..xhhhhharrraaaaarrhhx/..xhhhhhaaaaaxxxaaahhhx/..xhhhhhhhaaaaaaahhhhhx/...xhhxgghhhaaaahhgghhx/....xxgggxdhrrrhxdgggxx/....xgggggxdwwwxdgggggx/...xggxggggxdwdxggggxggx/..xggooxggggxdxggggxooggx/..xggooxgggggxgggggxooggx/.xgggooxgggggxgggggxoogggx/.xxxxxxxgggggxgggggxxxxxxx',0,0,pal)}
 else {sprite('......ggg/......gwg/.....ggwgg/.....gwwwg/ggggggwwwgggggg/ogwwwwwwwwwwwgo/.oggwwwwwwwggo/..oggwwwwwggo/...ogggggggo/...ggggggggg/..oggggoggggo/..oggo...oggo/..oo.......oo',6,7,pal)}
 c=old;return '<img alt="" style="width:'+size+'px" src="'+a.toDataURL()+'">'
}
const map=$('scene'),a=document.createElement('canvas')
a.width=map.width=400;a.height=map.height=238;c=a.getContext('2d')
function gradient(y,h,colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));rect(0,y,400,h,g)}
function cloud(x,y,w){
 for(let i=0;i<8;i++){let u=R(w),h=2+R(3)+Math.floor(Math.sin(u/w*Math.PI)*w/7);ell(x+u,y-h/2,h,h,'#fff8dd')}
 rect(x-4,y,w+10,4,'#fff8dd');rect(x,y+3,w+3,2,'#b3ebf2');rect(x-7,y+6,w/2,1,'#dbf7ee')
}
function tree(x,y,h){
 rect(x-1,y-h/2,2,h/2,'#633f48')
 for(let i=0;i<h*.86;i++){
 let k=Math.floor(i*.25+(i%(h/4))*.22);rect(x-k,y-h+i,2*k+1,1,'#0e4350');rect(x-k,y-h+i,Math.max(1,1.3*k),1,i%6<3?'#117060':'#14806a');rect(x-k,y-h+i,k*.53+1,1,'#44ba70')
 }}
function house(x,y,k=red){box(x-7,y-11,14,11,white);rect(x+3,y-10,4,10,'#db9c66');rect(x-4,y-7,4,7,ink);rect(x+2,y-7,3,4,blue);box(x+3,y-19,2,7,'#ae6045');for(let j=0;j<7;j++){rect(x-5-j,y-17+j,11+j*2,2,ink);rect(x-4-j,y-17+j,9+j*2,1,k);rect(x+2-j,y-17+j,5+2*j,1,'#b34245')}}
function island(x,y,w){
 ell(x,y+4,w+6,15,'#1686a5');ell(x,y+2,w+4,14,'#3cd6cf');ell(x,y,w+2,13,'#bbfff1')
 for(let i=-w;i<w;i+=3){
 let d=Math.sqrt(1-i*i/(w*w)),b=y+10*d+R(3)-2,h=12+R(4)
 rect(x+i,b-h,4,h,ink);rect(x+i,b-h,3,h-2,['#406080','#293f61','#556583'][R(3)])
 rect(x+i,b-h,4,h/2,'#886352');rect(x+i,b-h,3,4,'#d1915c')
 }
 ell(x,y-14,w,11,'#368c4e');ell(x,y-16,w,11,'#86c747');ell(x-3,y-18,w-4,9,'#b5d957')
 for(let i=0;i<90;i++)rect(x+R(w*1.7)-w*.85,y-21+R(11),R(3)+1,1,['#76b94f','#ffdf66','#529e40','#fffbad'][R(4)])
 for(let i=0;i<8;i++){let z=i<4?-1:1;tree(x+z*(w-5-R(14)),y-18-R(6),14+R(18))}
 for(let i=0;i<5;i++){let u=x+R(w*2)-w,v=y+11+R(4);rect(u,v,2+R(7),1,'#b3fcf5')}
}
function beacon(x,y){
 for(let i=0;i<47;i++){let w=6+Math.floor(i/8);rect(x-w-1,y-46+i,w*2+3,1,ink);let b=(i+3)%24<12;rect(x-w,y-46+i,w*2+1,1,b?'#fff8d8':red);rect(x+2,y-46+i,w-1,1,b?'#9fc6d4':'#b73548');rect(x-w,y-46+i,2,1,b?'white':'#ff8a60')}
 for(let i=0;i<3;i++)box(x-3,y-42+i*12,2,4,blue)
 box(x-4,y-9,6,9,'#78413c');rect(x,y-5,1,1,gold)
 box(x-10,y-49,21,3,'#355175')
 for(let j=-10;j<11;j+=4)rect(x+j,y-54,1,5,ink)
 rect(x-11,y-54,23,1,ink)
 box(x-6,y-61,13,11,gold);rect(x-4,y-60,7,8,'#fffec0');rect(x+3,y-61,2,11,'#f08b2b');rect(x-1,y-76,2,12,ink);rect(x+1,y-76,9,4,red);rect(x+8,y-75,5,4,'#bd3349')
 for(let j=0;j<8;j++){rect(x-j-1,y-69+j,2*j+3,2,ink);rect(x-j,y-69+j,j+1,1,'#ff6951');rect(x+1,y-69+j,j,1,'#b6384e')}
}
function hub(x,y){
 for(let j of [-1,1,0]){let u=x+j*18,v=y-Math.abs(j)*7,H=j?25:43
 box(u-9,v-H,18,H,'#51799a');rect(u-8,v-H,11,H,'#c4e0da');rect(u-7,v-H+2,2,H-2,white)
 for(let k=1;k<4;k++){box(u-6,v-H+3+k*5,12,2,ink);rect(u-5,v-H+3+k*5,7,2,'#44f5d4');rect(u+4,v-H+3+k*5,2,2,gold)}
 box(u-11,v-H-2,22,5,'#007c8c');rect(u-11,v-H-2,21,2,'#61f9d9')
 if(!j){box(u-5,v-11,10,11,ink);rect(u-4,v-9,8,9,'#286382');rect(u,v-9,1,9,ink);rect(u-2,v-H-16,2,14,ink);box(u-3,v-H-17,4,3,red);box(u-7,v-H-7,14,4,'#609cad');rect(u-6,v-H-7,10,2,white)}
 }
}
function dome(x,y){
 box(x-19,y-24,38,24,'#7374a0');rect(x-18,y-24,24,24,'#fff3cd')
 for(let i=0;i<5;i++)box(x-16+i*7,y-17,4,7,'#2570a7')
 box(x-5,y-8,8,8,ink)
 ell(x,y-25,21,21,ink);ell(x,y-25,20,20,'#5e519d');ell(x-4,y-28,15,16,'#9476e7');ell(x-8,y-32,9,10,'#d6beff')
 for(let i=-6;i<=6;i++){line(x+i,y-29,x+20+i,y-48,ink,4)}
 line(x+2,y-29,x+22,y-48,'#4a6096',6);line(x-3,y-31,x+17,y-50,'#f3f9ee',5);line(x+11,y-53,x+26,y-38,ink,5);line(x+13,y-53,x+27,y-39,'#ffb434',3)
 box(x-22,y-24,44,5,'#6b5195');rect(x-21,y-24,39,2,'#ccaeff')
}
function dock(x,y,z){for(let i=0;i<18;i+=3){rect(x+z*i,y-4,3,7,ink);rect(x+z*i,y-4,2,5,'#dc8b52');rect(x+z*i,y-4,2,1,'#ffdf8a')}for(let i=0;i<2;i++)box(x+z*14,y-6+i*6,2,4,'#a55540')}
function paint(){
 gradient(0,85,['#238de2','#53c6f2','#9fe5f5','#ffefba'])
 ell(286,40,22,22,'#ffffdd42');ell(286,40,17,17,'#fff9bf')
 for(let q of [[-10,32,50],[85,22,36],[106,30,60],[218,35,24],[320,20,48],[360,33,55],[255,53,52],[28,50,52]])cloud(...q)
 for(let j=0;j<3;j++)for(let x=0;x<400;x++){
 let h=Math.floor((.52+.24*Math.sin(x*.082+j*5)+.21*Math.cos(x*.15+j*2))*(36-j*8))+R(j===2?5:2)
 rect(x,85-h,x%3+1,h+1,['#80bdd9','#599ec4','#2877a1'][j])
 }
 gradient(85,153,['#6edee0','#2cb5d3','#147fb7','#155791'])
 for(let i=0;i<1150;i++){let x=R(400),y=R(153);rect(x,85+y,R(8)+1,1,Math.abs(x-286)<7+y*.24&&R(3)==1?'#fffacc77':['#f3ffff50','#00559225','#63f4ff55'][R(3)])}
 for(let z of [0,400]){ell(z,91,35,5,'#165e78');for(let j=0;j<13;j++)tree(z+(z?-1:1)*R(32),91,10+R(20))}
 for(let [x,y,w] of [[64,137,43],[200,162,48],[336,133,44]]){island(x,y,w);dock(x-w+5,y-1,-1);dock(x+w-5,y-1,1)}
 house(85,122);beacon(58,122);hub(200,145);house(307,118);dome(339,118)
 for(let z of [0,400]){island(z,247,47);for(let i=0;i<7;i++)tree(z+(z?-1:1)*R(42),238,24+R(40))}
}
paint()
function boat(x,y){
 ell(x,y+3,15,2,'#0c5988');rect(x-18,y+2,28,1,'#c5f7f5');rect(x-2,y-23,1,22,ink)
 for(let i=0;i<18;i++){rect(x,y-21+i,i*.57+1,1,i>14?red:white);if(i>3)rect(x-4-i*.4,y-21+i,1+i*.4,1,'#ffe9a6')}
 rect(x-7,y-23,6,3,red);for(let i=0;i<5;i++)rect(x-13+i,y-3+i,27-i*2,1,[ink,'#ff8051',red,'#882c3f',ink][i])
}
function wire(x,y,X,Y,k,t,live){
 for(let j=0;j<=100;j++){
 let b=j/100,u=x+(X-x)*b,v=y+(Y-y)*b+6*Math.sin(b*Math.PI)
 if(live||j%15<9){rect(u-1,v-1,3,3,'#11507e');rect(u,v,1,1,k)}
 if(live&&Math.abs(j-(t*30)%100)<3)rect(u-1,v-1,3,3,'#fff8b4')
 }}
let last=-100
function animate(ms){
 requestAnimationFrame(animate)
 if(window.atSea||!$("academy").hidden||ms-last<80)return
 last=ms
 let t=matchMedia('(prefers-reduced-motion: reduce)').matches?0:ms/1000
 c=map.getContext('2d');c.drawImage(a,0,0)
 for(let i=0;i<85;i++){let x=(i*569)%400,y=90+(i*47)%145;if(y<180&&Math.abs((x+4)%136-68)<60&&y>101)continue
 rect(x,y,2+Math.sin(i+t*2)*2,1,'#aff8ff99')}
 for(let i=0;i<4;i++){let x=(146+i*11+t*3)%420-10,y=39+i%2*5+Math.sin(t+i)*2,h=Math.round(Math.sin(t*3+i)*1.6);line(x-3,y-h,x,y,ink);line(x,y,x+3,y-h,ink)}
 if(!w)boat(289+Math.sin(t/6)*10,204+Math.sin(t*1.5));boat(121+Math.cos(t/6)*7,100+Math.cos(t*2))
 for(let [x,y] of [[58,65],[199,86],[363,72]]){
 let r=5+Math.floor(2*Math.sin(t*3));ell(x,y,r,r,'#ffec7c33');rect(x-1,y-1,3,3,'#fffec0')}
 if(level===2){wire(107,138,112,201,'#ffea82',t,slots[3]===3);wire(112,201,148,162,'#ffea82',t,slots[3]===3)}
 else wire(116,137,146,161,'#fff4b4',t,slots[0]===0&&slots[1]===1)
 wire(284,133,252,160,'#cdfcff',t,slots[1]===1&&slots[2]===2)
 if(level===1){wire(98,145,112,201,'#ebb5ff',t,slots[3]===4);wire(112,201,173,169,'#ebb5ff',t,slots[3]===4)}
 if(level===5&&(passed||performance.now()-flash<650&&flash))rect(0,0,123,184,'#0a123780')
 if(w){
 rect(0,0,400,238,['#24305050','#36205368','#19174780'][runMode?Math.min(round-1,2):level-6])
 if(!passed){
 for(let i=0;i<85;i++){let x=(i*83+400-(t*37)%400)%400,y=(i*37+t*120)%238;line(x,y,x-2,y+6,'#d6eeff66')}
 if(w.running&&t%7<.1)rect(0,0,400,238,'#ffefcb44')
 }
 let u=55+w.beat*36,v=213+2*Math.sin(t*2)
 for(let i=1;i<24;i++){rect(u-14-i,v+Math.floor(3*Math.sin(t*4+i)),2,1,'#befbf4')}
 for(let j=0;j<6;j++)rect(u-18+j,v-5+j,37-j*2,1,[ink,red,red,ink,ink,ink][j])
 box(u-12,v-12,12,6,white);rect(u-11,v-11,9,3,blue);box(u-9,v-17,4,4,ink);rect(u-9,v-17,4,2,red)
 for(let j=0;j<w.nodes;j++)box(u+1+6*(j%2),v-10-5*Math.floor(j/2),5,4,[gold,'#63fbbe','#ff9471','#99abff'][j])
 for(let i=0;i<3;i++)ell(u-11-i*4,v-22-i*4+Math.round(Math.sin(t*3+i)),2+i,2+i,'#d8f4ff88')
 for(let i=0;i<9;i++)rect(55+i*36,223,4,2,i<=w.beat?'#fbd67e':'#accde1')
 for(let j=0;j<Math.ceil(w.queue/5);j++)box(30+j*5,172,3,3,'#ffa73f')
 }else if(progress>0){
 let x=236,y=202
 rect(x,y-13,2,16,ink);rect(x-3,y,8,3,gold);rect(x+2,y-13,9,6,progress>=6?'#ffb735':'#28eab6');rect(x+10,y-12,3,5,red)
 }
 if(flash&&performance.now()-flash<220)rect(0,0,400,238,'#ff666628')
}
