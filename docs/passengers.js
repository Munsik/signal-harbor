// Everyone you can pull out of the water. Each raft reveals one of them.
// [id, tier, English name, English line, Korean name, Korean line, look]
const passengers=[
 ['chef',0,'Noodle chef','Save me first. The noodles can wait two minutes.','라면 셰프','면은 아직 안 불었어요. 저부터 구해 주세요!',{hat:'chef',shirt:'#f6f1e4',bg:'#c8553d'}],
 ['newdev',0,'New developer','My first day, and the ship sank. It wasn’t my commit, right?','신입 개발자','첫 출근인데 배가 가라앉았어요. 제 커밋 때문은 아니겠죠?',{hair:'#3a2a25',glasses:1,shirt:'#4cc3a5',bg:'#30557f'}],
 ['oncall',0,'On-call engineer','For once, it wasn’t an alert that woke me at 3 a.m.','당직 엔지니어','새벽 3시에 저를 깨운 게 알림이 아닌 건 처음이에요.',{hair:'#24262f',tired:1,shirt:'#5a6b8c',bg:'#27304f'}],
 ['accordion',0,'Accordion player','I played to the very end. Encore on dry land!','아코디언 연주자','마지막 곡까지 연주했어요. 앙코르는 육지에서 할게요!',{hair:'#8a4b2a',beard:'#8a4b2a',shirt:'#b8323c',bg:'#7a5a2b'}],
 ['grandma',0,'Grandma','You look hungry. Have a sweet potato.','할머니','고생이 많네. 고구마 하나 들고 가요.',{hair:'#e8e6ea',bun:1,glasses:1,shirt:'#b074b8',bg:'#56774d'}],
 ['newlywed',0,'Newlywed','They did promise us an unforgettable honeymoon.','신혼부부','평생 못 잊을 신혼여행이라더니, 정말이네요.',{hair:'#5b3322',shirt:'#22252e',tie:'#eb5250',bg:'#d98a9c'}],
 ['angler',0,'Angler','It got away. It was bigger than this boat!','낚시꾼','다 잡은 걸 놓쳤어요. 이 배보다 컸는데!',{hat:'bucket',hatColor:'#7d8f4e',beard:'#9a9a94',shirt:'#c79a4b',bg:'#2d7f86'}],
 ['pm',0,'Project manager','Any chance we can bring the rescue forward by ten minutes?','프로젝트 매니저','혹시 구조 일정을 10분만 당길 수 있을까요?',{hair:'#20202a',shirt:'#e9edf4',tie:'#2f6fd0',bg:'#86703f'}],
 ['diver',0,'Diver','Actually, I work down here.','잠수부','저는 원래 여기서 일하는 사람인데요.',{hat:'mask',shirt:'#1f2f3f',bg:'#1c7fa0'}],
 ['streamer',0,'Streamer','Chat, we are getting rescued. This is not a bit.','스트리머','여러분, 지금 진짜로 구조되고 있어요. 연출 아니에요!',{hair:'#d85fd0',headset:1,shirt:'#3b2a66',bg:'#5b3fa0'}],
 ['dba',0,'Database admin','I backed up everything except my shoes.','DBA','백업은 다 해 뒀어요. 신발만 빼고요.',{hair:'#7a4a2c',glasses:1,shirt:'#3b7a5a',bg:'#a0683a'}],
 ['security',0,'Security officer','Rescue team? I’ll need to see some ID first.','보안 담당자','구조대 맞으시죠? 신분증부터 확인할게요.',{hat:'cap',hatColor:'#1d2740',shirt:'#1d2740',shades:1,bg:'#8a96a8'}],
 ['cat',1,'Ship’s cat','Meow. (You’re late.)','선내 고양이','야옹. (늦었잖아.)',{kind:'cat',bg:'#e0a24a'}],
 ['penguin',1,'Penguin','I can swim. I just wanted a ride.','펭귄','헤엄칠 줄 알아요. 그냥 타 보고 싶었어요.',{kind:'penguin',bg:'#7cc4e0'}],
 ['magician',1,'Magician','And for my next trick, I made the ship vanish.','마술사','배가 사라지는 마술, 보셨죠?',{hat:'top',beard:'#1a1420',shirt:'#2a1a38',tie:'#ffc24c',bg:'#8c2f5c'}],
 ['sre',1,'SRE with a server','Take the server first. It has 1,000 days of uptime.','서버를 안은 SRE','저보다 이 서버부터요. 업타임이 1,000일이에요!',{kind:'server',bg:'#235374'}],
 ['pirate',1,'Retired pirate','I once ruled these… never mind. Got a blanket?','은퇴한 해적','한때는 이 바다가 내… 됐고, 담요 있소?',{hat:'pirate',patch:1,beard:'#3a2320',shirt:'#7d1f2b',bg:'#3c5b4a'}],
 ['astronaut',2,'Astronaut','Splashdown was slightly off target.','우주비행사','착수 지점이 살짝 빗나갔네요.',{kind:'astronaut',bg:'#141a3c'}],
 ['mermaid',2,'Mermaid','That was my raft, you know. Fine, I’ll come along.','인어','그거 제 뗏목인데요. 뭐, 태워 준다면야.',{hair:'#2fc7a8',long:1,crown:1,shirt:'#ee7fb0',bg:'#155a90'}],
 ['ghost',2,'Friendly ghost','First rescue in 200 years. I could cry, if I had tears.','바다 유령','200년 만에 구조됐어요. 눈물이 날 것 같은데 눈물이 없네요.',{kind:'ghost',bg:'#3b2d63'}]
]
const tierNames=[['Passenger','승객'],['Rare','희귀'],['Legend','전설']]
const passengerName=p=>T(p[2],p[4]),passengerLine=p=>T(p[3],p[5])

// 20 x 20 portraits, drawn with the same pixel helpers as the rest of the harbor.
function portrait(p){
 const k=p[6],skin='#ffc49a',eye='#1a2338'
 rect(0,0,20,20,k.bg);rect(0,14,20,6,'#00000022')
 if(k.kind==='cat'){
  rect(5,3,3,4,'#f7f1e6');rect(12,3,3,4,'#f7f1e6');rect(6,4,1,2,'#ff9db0');rect(13,4,1,2,'#ff9db0')
  rect(4,6,12,9,'#f7f1e6');rect(4,6,4,3,'#d9793a');rect(12,6,4,3,'#4a3f45')
  rect(6,9,2,2,eye);rect(12,9,2,2,eye);rect(9,11,2,1,'#ff7f95');rect(8,12,1,1,eye);rect(11,12,1,1,eye)
  rect(1,11,3,1,white);rect(16,11,3,1,white);rect(5,15,10,5,'#f7f1e6');rect(5,15,10,2,red);rect(9,16,2,2,gold);return
 }
 if(k.kind==='penguin'){
  rect(5,2,10,18,'#1b2740');rect(3,9,2,7,'#1b2740');rect(15,9,2,7,'#1b2740')
  rect(6,5,3,4,white);rect(11,5,3,4,white);rect(7,6,1,2,eye);rect(12,6,1,2,eye)
  rect(8,8,4,2,'#ff9a3c');rect(7,11,6,9,white);rect(5,10,10,1,red);rect(12,11,2,4,red);return
 }
 if(k.kind==='ghost'){
  rect(6,2,8,2,'#eef4ff');rect(4,4,12,13,'#eef4ff')
  for(const x of [4,8,12])rect(x,17,3,2,'#eef4ff')
  rect(6,7,2,4,eye);rect(12,7,2,4,eye);rect(9,12,2,2,eye);rect(5,11,2,1,'#ffb3c6');rect(13,11,2,1,'#ffb3c6');return
 }
 if(k.kind==='astronaut'){
  rect(4,2,12,12,'#eef1f7');rect(3,4,14,8,'#eef1f7');rect(5,5,10,6,'#243a63');rect(6,6,5,1,'#8fd8ff');rect(6,7,2,1,'#8fd8ff')
  rect(3,14,14,6,'#dfe4ee');rect(8,15,4,3,'#2f6fd0');rect(8,15,1,1,red);rect(1,1,1,1,white);rect(18,3,1,1,white);rect(17,16,1,1,white);return
 }
 const server=k.kind==='server'
 // Head, eyes and shoulders shared by all human passengers.
 if(k.long)rect(3,5,14,13,k.hair)
 rect(3,16,14,4,k.shirt||'#e0803a');rect(8,14,4,2,'#e9a57c')
 rect(5,5,10,9,skin);rect(4,8,1,3,skin);rect(15,8,1,3,skin)
 rect(7,9,1,2,eye);rect(12,9,1,2,eye);rect(8,12,4,1,'#b5563f')
 if(k.hair||server){const h=k.hair||'#2e2a33';rect(5,3,10,3,h);rect(4,4,2,4,h);rect(14,4,2,4,h);if(k.bun)rect(8,1,4,3,h)}
 if(k.glasses){for(const x of [6,11]){rect(x-1,8,4,4,'#4a5878');rect(x,9,2,2,'#eaf7ff');rect(x+(x>9),9,1,2,eye)}rect(9,9,1,1,'#4a5878')}
 if(k.tired){rect(6,11,3,1,'#c58b76');rect(11,11,3,1,'#c58b76');rect(6,8,3,1,skin);rect(6,9,3,1,eye);rect(11,9,3,1,eye)}
 if(k.shades)rect(5,8,10,3,'#0c1424')
 if(k.beard){rect(5,12,10,2,k.beard);rect(6,14,8,1,k.beard);rect(8,12,4,1,'#b5563f')}
 if(k.patch){rect(5,7,10,1,eye);rect(11,8,3,3,eye)}
 if(k.tie){rect(9,16,2,4,k.tie)}
 if(k.headset){rect(4,2,12,1,'#11182b');rect(3,3,2,8,'#11182b');rect(15,3,2,8,'#11182b');rect(5,12,3,1,'#11182b')}
 if(k.crown){rect(6,2,8,2,gold);for(const x of [6,9,13])rect(x,1,1,1,gold)}
 if(k.hat==='chef'){rect(5,3,10,3,white);rect(4,0,12,3,white);rect(5,5,10,1,'#d6cfbf')}
 if(k.hat==='bucket'){rect(5,2,10,3,k.hatColor);rect(3,5,14,2,k.hatColor)}
 if(k.hat==='cap'){rect(5,2,10,4,k.hatColor);rect(4,6,12,1,'#0b1020');rect(9,3,2,2,gold)}
 if(k.hat==='top'){rect(6,0,8,5,'#15101c');rect(4,5,12,1,'#15101c');rect(6,3,8,1,red)}
 if(k.hat==='pirate'){rect(4,2,12,4,'#17161f');rect(2,5,16,1,'#17161f');rect(9,3,2,2,white)}
 if(k.hat==='mask'){rect(4,2,12,4,'#1f2f3f');rect(5,7,10,5,ink);rect(6,8,8,3,'#7fe3f5');rect(16,2,1,9,'#ff8a3c')}
 if(server){rect(4,13,12,7,'#2c3850');for(let j=0;j<3;j++){rect(5,14+j*2,10,1,'#8fa3c0');rect(13,14+j*2,1,1,['#55e2c3','#55e2c3',gold][j])}rect(2,15,3,3,skin);rect(15,15,3,3,skin)}
}
const portraitCache={}
function passengerFace(id){
 if(!portraitCache[id]){
  const face=document.createElement('canvas'),prev=c;face.width=face.height=20
  c=face.getContext('2d');portrait(passengers.find(p=>p[0]===id));c=prev
  portraitCache[id]=face.toDataURL()
 }
 return portraitCache[id]
}
