// Text only. Product names, code and identifiers are shared by the two locales.
const englishRadio=Object.fromEntries(Object.entries(radioLines).map(([k,v])=>[k,v[1]]))
const radioKo=[
['배에 있는 서버에서 로그를 수집하려면 무엇을 설치해야 할까요?','Elastic Agent는 서버에서 이벤트를 수집해 지정한 곳으로 보내요.'],
['수집한 로그를 어디에서 색인하고 검색하나요?','Elasticsearch가 로그를 저장하고 검색할 수 있게 색인해요.'],
['구조 요청 현황을 대시보드로 보려면 어떤 앱을 열어야 할까요?','Kibana에서 Elasticsearch 데이터를 대시보드로 시각화해요.'],
['Fleet으로 관리하는 Agent는 어디에 체크인하나요?','Fleet Server가 정책을 전달해요. 이벤트 전송 경로는 따로 설정해요.'],
['Elasticsearch에 직접 연결할 수 없다면 어디로 로그를 보낼까요?','두 네트워크에 모두 닿는 Logstash를 중계 지점으로 쓸 수 있어요.'],
['Discover는 시간으로 걸러요. 대부분 어떤 필드를 기준으로 할까요?','대부분 data view에 지정한 시간 필드를 기준으로 걸러요.'],
['복제본 한 개만 할당되지 않았습니다. 클러스터 상태는?','기본 샤드는 모두 할당됐고 복제본 일부만 빠졌다면 Yellow예요.'],
['A 노드에 기본 샤드가 있습니다. B도 사용 가능하다면 복제본은 어디에 둘까요?','Elasticsearch는 복제본을 기본 샤드와 같은 노드에 두지 않아요.'],
['새 로그가 검색에 늦게 보여도 괜찮습니다. 색인 속도를 높이려면?','refresh 간격을 늘리면 색인 부담이 줄 수 있지만 새 문서가 검색되기까지 더 오래 걸려요.'],
['부표 ID ‘B-17’을 값 하나로 그대로 검색하려면 어떤 타입을 써야 할까요?','keyword는 기본적으로 ID 전체를 값 하나로 색인해요.'],
['항해 일지에서 단어를 검색하려면 어떤 타입이 좋을까요?','text는 분석기를 거쳐 검색할 수 있는 단어 단위로 나뉘어요.'],
['ISO 형식의 시각을 저장하고 기간별로 조회하려면 어떤 타입이 좋을까요?','date 필드로 시간 범위 검색과 날짜 연산을 할 수 있어요.'],
['‘east 93 HOT’처럼 형식이 일정한 로그를 나눌 프로세서는?','dissect는 패턴과 구분자에 맞춰 필드를 추출해요.'],
['문자열 “93”을 정수로 바꿀 프로세서는?','convert에서 type을 integer로 지정하면 정수로 바뀌어요.'],
['EAST와 East를 모두 east로 바꿔 주는 프로세서는?','lowercase로 색인 전에 대소문자를 통일해요.'],
['온도 t가 70 이상인 행만 남기려면?','WHERE는 조건에 맞는 행만 남겨요. >=는 기준값 70도 포함해요.'],
['STATS n = COUNT(*) 뒤에 무엇을 붙이면 구역별로 집계할까요?','BY zone으로 같은 구역끼리 묶어서 개수를 세요.'],
['건수 n이 가장 많은 구역부터 보려면?','건수 n을 내림차순(DESC)으로 정렬하면 가장 큰 값이 먼저 나와요.'],
['keyword 필드에서 ID가 정확히 일치하는 문서를 찾는 쿼리는?','term은 색인된 값과 정확히 일치하는지 봐요. exists는 값이 있는지만 확인해요.'],
['text 필드를 검색할 때 입력한 검색어를 분석하는 쿼리는?','match는 text 필드를 검색할 때 입력한 검색어를 분석해요. term은 분석하지 않아요.'],
['항구 이름 전체로 묶어 집계하려면 어떤 필드를 쓸까요?','port.keyword에는 항구 이름 전체가 들어 있어서 이름 단위로 집계할 수 있어요.'],
['Agent가 체크인할 때 새 정책을 전달하는 서비스는?','Fleet Server가 체크인한 Agent에 새 정책을 보내요.'],
['Agent와 Elasticsearch 사이에서 이벤트를 전달할 수 있는 도구는?','Logstash를 서로 다른 네트워크 사이의 중계 지점으로 쓸 수 있어요.'],
['Agent의 출력을 Elasticsearch로 설정하면 로그는 어디로 갈까요?','이벤트는 Elasticsearch로 가고 체크인은 Fleet Server가 맡아요.'],
['피해 규모가 큰 순서로 정렬했습니다. 첫 항구만 남기려면?','LIMIT 1은 첫 행만 남겨요. KEEP은 열을 고르는 명령이에요.'],
['고온 이벤트만 세려면 STATS 앞에 어떤 명령을 쓸까요?','WHERE로 먼저 행을 거른 뒤 STATS로 집계해요.'],
['기본 샤드 한 개가 할당되지 않았습니다. 클러스터 상태는?','기본 샤드가 하나라도 할당되지 않으면 Red예요. 복제본만 빠졌다면 Yellow예요.']
]
const optionKo={'Data view time field':'data view 시간 필드','Indexing time':'색인된 시각','Agent start time':'Agent 시작 시각','Last hour':'최근 1시간','Last 15 min':'최근 15분','Last 30 min':'최근 30분','Node B':'B 노드','Node A':'A 노드','No replica allowed':'복제 불가','Refresh less often':'refresh 간격 늘리기','Refresh more often':'refresh 간격 줄이기','Refresh on every write':'쓰기마다 refresh'}
const captions={mayday:'메이데이! 메이데이! 여기는 여객선 7호. 배에 물이 들어옵니다!',launch:'7호, 들립니다! 조금만 버티세요!',night:'메이데이! 불이 다 꺼졌어요. 들리나요?',last:'메이데이! 방파제가 무너졌어요! 살려 주세요!',ready:'배가 보입니다. 조금만 버티세요!',up:'위쪽에 뗏목이 보여요!',mid:'가운데에 뗏목이 있어요!',low:'아래쪽에 뗏목이 보여요!',reef:'암초다! 방향 전환!',rocks:'바위 조심!',cell:'에너지 셀을 잡아요!',winch:'줄을 잡았어요!',aboard:'구조 성공! 계속 가요!',safe:'한 명 구조했어요!',miss:'잠깐만요! 돌아와요!',close:'파도가 코앞이에요! 부스트!',hit:'충돌했어요!',charge:'부스트 준비 완료!',bridge:'연결 복구!',wrong:'연결이 끊어졌어요!',storm:'충격에 대비하세요!',final:'거의 다 왔어요!',win:'해냈군요! 고맙습니다!',fail:'연락이 끊겼습니다. 구조 2호, 응답하라.',return:'항구로 돌아와요. 한 번 더 출동해야 합니다.',alert3:'메이데이! 협만이 얼어붙고 있어요!',alert4:'메이데이! 화산재가 배 위로 쏟아져요!',alert5:'메이데이! 물이 차올라요!',alert6:'메이데이! 안개 속에서 선단을 놓쳤어요!',alert7:'메이데이! 암초가 바로 앞이에요!',alert8:'메이데이! 마지막 여객선이 갇혔어요!',ring:'금빛 링을 통과해요!',crate:'보급 상자! 잡아요!',wall:'큰 파도다! 지금 부스트!',ace:'해안 전역이 정상입니다. 돌아오신 걸 환영합니다, 선장님!'}
if(ko){
 calls.forEach((c,i)=>{
  ;[c[0],c[4]]=radioKo[i];for(let j=1;j<=3;j++)c[j]=optionKo[c[j]]||c[j]
  captions['q'+i]=c[0]
 })
 for(let k of Object.keys(captions))radioLines[k][1]=captions[k]
 Object.assign(patrolExtra,{crate:'상자',ring:'링',wall:'파도 돌파',mix:'상자 · 링 · 파도'})
 ranks.splice(0,6,'훈련생','갑판원','항해사','일등 항해사','구조대장','선장')
 patrolBadges.splice(0,9,'생명줄','불꽃 문장','얼음 나침반','은빛 별','통신 휘장','네온 해도','안개 렌즈','산호 열쇠','태양 왕관')
}
function localIsles(list,voice){
 const data=[
 ['관측탑에 드론 보내기','Elastic Agent가 어떤 로그를 읽을지는 입력 설정에서, 어디로 보낼지는 출력 설정에서 정합니다.','관측탑에 다가가 구역과 기온, 상태가 함께 적힌 로그를 찾으세요. 탑마다 파일 이름이 달라요.','기상 관측값은 이벤트로 기록됩니다. Agent는 메트릭도 수집할 수 있지만 CPU 사용량으로 외부 기온을 알 수는 없습니다.','어떤 작업을 하면 관측탑에서 기상 로그를 더 이상 수집할 수 없을까요?',['기상 로그 입력 비활성화','Kibana 대시보드 닫기','차트 색상 변경']],
 ['파이프라인 조립하기','Elasticsearch의 수집 파이프라인은 색인 전에 프로세서를 순서대로 실행합니다. 앞 단계의 결과를 다음 단계에서 사용합니다.','먼저 dissect로 필드를 나누세요. 그다음에는 온도와 구역 중 어느 쪽부터 바꿔도 돼요.','dissect는 필드를 추출하고 convert는 타입을 바꿉니다. lowercase를 적용하면 EAST와 East가 같은 구역으로 집계됩니다.','첫 단계에서 temp_c를 정수로 바꾸면 왜 실패할까요?',['온도가 너무 높다','아직 temp_c 필드가 없다','Kibana가 열려 있어야 한다']],
 ['얼어붙은 금고 열기','JSON 레코드 하나가 문서 하나가 됩니다. 인덱스에는 문서가 저장되고 매핑은 필드를 색인하고 검색하는 방법을 정합니다.','시간 범위는 date, 정수 온도는 integer, 구역별 집계는 keyword, 메시지 본문은 text를 쓰세요.','매핑은 필드의 구조와 타입을 정의합니다. 이 실습에서는 인덱스 생성 전에 설정을 검사하므로 다시 선택할 수 있습니다.','관측소 이름을 단어로 나누지 않고 집계하려면 어떤 필드를 쓸까요?',['text 설명 필드','date 필드','keyword 필드']],
 ['고온 지역 찾기','Kibana는 화면을 제공하고 Elasticsearch가 쿼리를 실행합니다. FROM으로 데이터를 고르고 WHERE로 필터링한 뒤 STATS로 집계합니다.','temp_c >= 70 조건으로 구역별로 집계한 뒤 그래프에서 막대가 가장 높은 구역을 고르세요.','여기서는 WHERE를 STATS 앞에 사용해 70°C 이상만 집계했습니다. Discover에서 원본을 바꾸지 않고 결과를 살펴볼 수 있습니다.','Discover에서 시간 범위를 줄이면 무엇이 달라질까요?',['화면에 보이는 결과','저장된 문서','Agent 정책']],
 ['중계소 복구하기','Agent는 Fleet Server에 체크인해 정책을 받습니다. 이벤트는 설정된 출력으로 보내며 여기서는 Elasticsearch에 직접 전송합니다.','이벤트 출력은 Elasticsearch, 정책 체크인은 Fleet Server에 연결하세요. 관리 경로를 끊어 양쪽을 비교하고 다시 연결하세요.','이미 실행 중인 Agent는 데이터 경로가 정상이라면 Fleet Server가 중단돼도 기존 설정으로 데이터를 보낼 수 있습니다. 새 정책은 연결 후 전달됩니다.','등록된 Agent에서 로그는 도착하지만 새 정책을 받지 못합니다. 먼저 확인할 경로는?',['대시보드','Agent → Fleet Server','메시지 분석기']]
 ]
 data.forEach(([a,b,c,d,e,f],i)=>{let m=list[i];m[3]=a;m[5]=b;m[6]=c;m[7]=d;m[9]=e;m[10]=f})
 ;['숲에서 기상 기록이 안 들어와요. 관측탑 세 곳을 돌아보죠!','로그가 한 줄로 붙어 있어요. 온도만 따로 꺼내 볼까요?','금고 문이 꼼짝도 안 해요. 필드 타입을 맞추고 색인을 시작해 보세요.','어느 구역이 가장 위험할까요? Discover에서 고온 경보를 확인해 보세요.','모래 폭풍에 통신이 끊겼어요! 두 회선을 연결하고 하나씩 점검해 보죠.','아홉 건 모두 도착했어요! 하나씩 살펴보죠.','성공이에요! 이제 온도를 숫자로 비교할 수 있어요.','아홉 건 모두 색인했어요. 어디가 가장 뜨거운지 찾아보죠!','맞아요, 그 구역이에요. 냉각팀이 출발했어요!','다시 연결됐어요! 사막 쪽은 이제 안심해도 돼요.','조심하세요! 폭풍이 다가옵니다.','임무 완료! 마지막으로 확인해 보세요.','정전이 번지고 있어요! 비상 전력이 다하기 전에 다섯 곳을 복구하세요.','전력 복구! 모든 관측소가 응답합니다.'].forEach((v,i)=>voice[i]=v)
}
function localFaults(f){
 const data=[
 ['새 관측탑에 weather.log가 있지만 수집되지 않습니다.','Agent 로그 입력 켜기','Kibana data view 만들기','인덱스 복제본 수 변경','Agent는 로그 입력에 지정된 파일의 새 줄을 수집합니다.'],
 ['기상 로그 입력을 켰지만 CPU 지표만 들어옵니다. 무엇을 확인할까요?','로그 입력 파일 경로','인덱스 refresh 간격','Elasticsearch 출력 호스트','입력이 센서 파일을 가리켜야 합니다.'],
 ['“west 93 HOT” 문자열에서 필드 3개를 추출하려면?','dissect로 분리','message를 zone으로 rename','zone부터 소문자로 변환','dissect는 패턴을 이용해 텍스트를 나눕니다.'],
 ['대소문자를 구분하는 keyword 필드에서 NORTH와 North가 구분됩니다. 새 데이터에 어떤 처리를 할까요?','zone을 소문자로 변환','zone을 정수로 변환','zone을 Zone으로 rename','색인 전에 lowercase로 표기를 통일합니다.'],
 ['@timestamp로 시간 범위를 검색할 때 필드 타입은?','date','integer','text','시각에는 date 매핑을 사용합니다.'],
 ['정수 온도를 숫자 범위로 검색할 필드 타입은?','integer','keyword','text','integer는 정수 범위 검색을 지원합니다.'],
 ['70°C 이상만 선택할 필터는?','WHERE temp_c >= 70','WHERE temp_c > 70','WHERE temp_c <= 70','>=는 70도 포함합니다.'],
 ['구역별 이벤트 수를 집계하는 단계는?','STATS n = COUNT(*) BY zone','STATS n = COUNT(*)','WHERE zone == "east"','BY zone으로 구역별로 묶어 집계합니다.'],
 ['관측값은 오지만 모든 Agent가 이전 정책을 사용합니다. 어느 서비스에 체크인하는지 확인해 볼까요?','Fleet Server','Logstash','ingest 노드','Fleet Server가 체크인과 정책 배포를 담당합니다.'],
 ['Fleet 체크인은 정상입니다. 이 구성에서 관측값을 직접 받는 곳은?','Elasticsearch','Fleet Server','Kibana','이 구성에서 관측값은 Elasticsearch로 전송합니다.']
 ]
 f.forEach((v,i)=>v.splice(1,5,...data[i]))
}
const lexicon=new Map(`Helm|조종
Upper|위
Middle|가운데
Lower|아래
Winch|구조줄
⚡ Boost|⚡ 부스트
Surge!|돌파!
Lock in|확정
Perfect!|완벽!
Wave gap|파도까지
To harbor|항구까지
LIVE|실시간
Pause|일시 정지
How to play|조작 방법
Patrol paused|잠시 멈췄어요
Resume|계속하기
Return to port|항구로 복귀
Tap the sea or use ↑ ↓ to steer|화면 터치 또는 ↑ ↓ 로 이동
YOU|나
Play distress call|구조 요청 듣기
Stop radio|무전 끄기
Skip call|건너뛰기
Incoming call|수신 중
Captain Mira|미라 선장
We’ve got a distress call. Get ready!|구조 요청입니다. 출동 준비!
Launching rescue…|출동 준비 중…
Take the helm|조종 시작
Listening…|수신 대기 중…
Crew|구조
Calls|무전
SAFE IN PORT|항구 도착
RESCUE FAILED|구조 실패
Crew ashore!|무사히 도착했습니다!
Mission incomplete|목표 미달성
Caught by the wave|파도에 휩쓸렸습니다
Try again|재도전
The wave caught us. Boost to gain distance or break through a reef.|파도가 따라잡았습니다. 부스트로 거리를 벌리거나 암초를 돌파하세요.
We missed too many calls. Pick an answer before each timer runs out.|무전 목표에 미달했습니다. 시간이 끝나기 전에 정답 항로를 고르세요.
We reached shore without enough crew. Follow the orange SOS rafts.|구조 인원이 부족합니다. 주황색 SOS 뗏목을 따라가세요.
Recover the crate, sail through the ring and boost through the wave wall.|상자를 획득하고 링을 통과한 뒤 부스트로 큰 파도를 돌파하세요.
Use Boost just before a wave wall reaches the bow.|파도벽이 배에 닿기 직전에 부스트를 쓰세요.
Steer through the center of the gold rings.|금빛 링의 가운데로 통과하세요.
Sail into the floating supply crates.|보급 상자를 통과해 회수하세요.
Surge active!|부스트 작동 중!
BOOST NOW!|지금 부스트!
Wave wall · Get ready|큰 파도 접근 중
Approaching harbor|항구 접근 중
Wave closing · Boost!|파도 접근 · 부스트!
HIT|충돌
Reef ahead! Change lanes or use boost to punch through.|앞에 암초예요! 피하거나 부스트로 뚫고 가세요.
Incoming radio fault. Choose the fix. Lock in early to reveal a bonus cell, or hold your lane until timeout.|답을 고르고 확정하세요. 빨리 맞히면 보너스 셀이 나와요!
Grab the lightning cell to recharge your boost and gain sea room.|번개 셀을 잡아 부스트를 충전하고 파도와 거리를 벌리세요.
Crew aboard! Keep moving.|구조 성공! 계속 전진하세요.
We passed the raft. Align the bow with the next SOS.|뗏목을 놓쳤습니다. 다음엔 SOS 표시와 같은 줄로 이동하세요.
Battery full. Boost is ready!|충전 완료! 부스트를 쓸 수 있습니다.
Hull struck! The wave is closer. Try boosting.|충돌했어요! 파도가 따라붙기 전에 부스트를 쓰세요.
Emergency battery engaged. Boost restored.|비상 배터리 가동. 부스트 충전 완료.
Orca absorbed the impact. Hull guard spent.|Orca가 충돌을 막았습니다. 보호막을 소모했습니다.
Boost recharged! Wait for the wave wall to get close, then hit Boost.|충전 완료! 큰 파도가 가까워질 때 부스트를 누르세요.
Steer into the gold ring to advance the mission.|금빛 링을 통과하세요.
Steer into the purple crate to advance the mission.|보라색 상자를 획득하세요.
Elastic Stack 9.x · Unofficial learning game|Elastic Stack 9.x · 비공식 학습 게임
Harbor Captain|선장
Ranger log|대원 정보
Captain’s log|선장 기록
Choose a call sign|호출 부호 선택
Special skill|특수 능력
Absorb the first impact on each crossing.|출동할 때마다 첫 충돌을 막아 줍니다.
Recharge Boost two seconds faster.|부스트를 2초 더 빨리 쓸 수 있습니다.
Reach rafts 0.65 sailing seconds earlier.|구조줄을 0.65초 먼저 던질 수 있습니다.
Start each patrol 6 m farther from the wave.|파도와의 초기 거리 6m 증가
Boost recharges 0.5 seconds faster.|부스트 재충전 0.5초 단축
Extend winch range by 0.25 seconds.|구조줄을 0.25초 먼저 던질 수 있습니다.
Use an emergency battery once below 20 m.|파도가 20m 이내로 접근하면 비상 배터리 1회 사용
Fly the crown flag on a gold cutter.|황금 구조선에 왕관 깃발 장착
Rescue patches|구조 휘장
Clear five islands, nine patrols and Blackout to earn your gold cutter and captain badge. Each clear grants 100 XP. Bonus stars add 25 XP once. Your log stays in this browser.|아홉 번의 구조 임무를 마치고 섬 다섯 곳과 항구의 전력까지 복구하면 황금 구조선과 선장 배지를 받습니다. 임무마다 100 XP, 별 하나당 25 XP를 처음 한 번만 받습니다. 기록은 이 브라우저에 저장됩니다.
Golden cutter equipped on every patrol.|이제 어느 항로에서든 황금 구조선을 타고 출동해요.
Make captain certificate|선장 인증서 만들기
All stations are back online|모든 관측소가 다시 연결됐어요!
Nine stages. Fifteen missions. One coast reunited.|스테이지 9개, 임무 15개를 완수해 해안 전체를 복구했습니다.
“You got everyone home. Look at those lights, Captain.” — Mira|“모두 무사히 돌아왔어요. 저 불빛 좀 보세요, 선장님.” — 미라
Your golden cutter is ready for its first rescue. Earn more stars to update your badge.|이제 황금 구조선을 타고 출동할 수 있어요. 앞으로 모으는 별도 선장 배지에 표시됩니다.
Back|돌아가기
Field guide|현장 안내서
Pip · Field radio|핍 · 현장 무전
Hint|힌트
Reset|다시 시작
Trace event|이벤트 추적
Call signs|호출 부호
OFFLINE|연결 끊김
✓ ONLINE|✓ 연결됨
Tap a tower to send Pip over.|탑을 누르면 핍이 이동합니다.
Try the arrow keys or tap the sky. Avoid the electric orbs.|방향키나 터치로 번개를 피하세요.
Fly close to a tower to configure the Agent. Each tower has three weather records.|탑을 누르면 핍이 날아가요. 탑마다 기상 기록이 3건씩 있어요.
Fly to any offline tower. Use arrow keys or tap a destination.|연결이 끊긴 탑을 누르거나 방향키로 이동하세요.
Emergency recharge! Your connected towers are still online.|비상 충전! 이미 연결된 탑은 유지됩니다.
Choose another tower.|다른 탑으로 이동하세요.
CPU is a host metric. The temperature is in a log file.|CPU 사용량은 호스트 지표입니다. 기온은 로그 파일에 있습니다.
Check the sample, not the file name. Find the line with a zone, degrees and HOT or OK.|파일 내용을 살펴보세요. 구역과 기온 옆에 HOT 또는 OK가 적혀 있어요.
3 Elastic Agents · 9 events collected.|Elastic Agent 3개에서 이벤트 9건 수집 완료
Incoming message|수신 메시지
Next sample|다음 샘플
Install three processors in order|프로세서 세 개를 순서대로 배치하세요
split message|메시지 분리
Run pipeline|파이프라인 실행
Empty|빈 칸
Tap processors or drag them onto the line. Tap an installed processor to remove it. Aim for a lowercase zone and a numeric temp_c.|프로세서를 누르거나 끌어서 배치하세요. 다시 누르면 빠져요. zone은 소문자로, temp_c는 숫자로 바꾸세요.
Missing field. Inspect which processor needs an earlier step.|필드가 없습니다. 어느 프로세서를 먼저 실행해야 할까요?
The crate jammed. Extract zone and temp_c from message before processing them. Remove a processor to reorder.|먼저 message에서 zone과 temp_c를 추출하세요. 항목을 눌러 빼고 순서를 바꿀 수 있습니다.
9 / 9 documents transformed. All temperatures are integers.|문서 9건 모두 변환 완료. 모든 기온이 정수입니다.
Tap each dial to change its mapping type.|다이얼을 눌러 필드 타입을 변경하세요.
Check mapping & index|매핑 검사 후 색인
Group by zone. Compare whole degrees. Search message words. Filter by event time. Change the four dials before you index.|구역별로 묶고 온도를 정수로 비교하세요. 메시지 단어 검색과 시간 필터도 가능하도록 네 필드 타입을 설정하세요.
Index forest-readings · 9 documents stored.|forest-readings 인덱스에 문서 9건 저장 완료
Count readings of|구역별로
70°C or higher|70°C 이상
per zone.|인 관측값을 세세요.
Minimum °C|최저 온도 °C
Group by|집계 기준
Run|실행
Each event is a row. Change the filter and grouping, run the query and compare the counts.|이벤트 하나가 한 행입니다. 필터와 집계 기준을 바꾸고 실행해 건수를 비교하세요.
Run to see the matching events.|실행하면 조건에 맞는 결과가 나옵니다.
The safety rule includes 70°C. Set the minimum to exactly 70.|70°C도 포함됩니다. 최저 온도를 70으로 지정하세요.
Grouping by status shows how many are hot, but not where. Group by zone.|status로는 장소를 알 수 없습니다. zone으로 집계하세요.
Compare the bars. Dispatch a crew to the zone with the highest count.|막대 높이를 비교해 건수가 가장 많은 구역으로 출동하세요.
Where should we send the crew?|어느 구역에 파견할까요?
A high reading alone is not enough. Look for the largest count of hot events.|고온 관측 횟수가 가장 많은 구역을 찾으세요.
Connect the two ports|Agent의 두 경로 연결
Choose the Agent port on the left, then a destination on the right. The two links serve different purposes.|왼쪽 Agent 포트를 누르고 오른쪽에서 목적지를 고르세요. 두 경로의 역할이 다릅니다.
Event output|이벤트 출력
Policy check-in|정책 체크인
Offline|연결 끊김
Select port|포트 선택
Indexes events|이벤트 색인
Manages Agents|Agent 관리
Test both paths|두 경로 테스트
Simulate Fleet Server outage|Fleet Server 장애 재현
Reconnect & check in|재연결 후 체크인
Finish|완료
This Agent needs a direct Elasticsearch output. Fleet Server handles its check-ins. Rewire the ports.|이벤트는 Elasticsearch에 직접 전송하고 체크인은 Fleet Server에 연결하세요.
Both links work. Cut only the management link and watch the next event.|두 경로 모두 정상입니다. 관리 경로만 끊고 다음 이벤트를 보세요.
Policy v3 cannot arrive yet. The enrolled Agent still ships readings with v2. Reconnect the policy link.|v3를 받지 못해도 기존 v2 정책으로 전송합니다. 관리 경로를 다시 연결하세요.
Cable connected. Pair both ports, then test the two paths.|연결했습니다. 양쪽을 모두 연결하고 테스트하세요.
Agent checked in. Policy v3 delivered. The data path stayed up.|체크인 완료. 정책 v3를 받았고 데이터 전송도 유지됐습니다.
Mission complete|임무 완료
Review & continue|복습 후 계속
★ Correct! +25 XP|★ 정답! +25 XP
★ Correct! Star already collected.|★ 정답! 이미 별을 획득했습니다.
Blackout|정전 복구
Backup power|비상 전력
Restore each system. Every second saved is worth 10 points.|설비 5개를 복구하세요. 남은 시간 1초당 10점입니다.
Power restored!|전력 복구 완료!
Time ran out|시간 초과
All fuses blown|퓨즈 소진
Play again|다시 도전
Captain rewards|최종 보상
Continue campaign|계속하기
Follow one event|이벤트 추적
Next event|다음 이벤트
Collect|수집
Parse|파싱
Index|색인
Query|조회
Next step|다음 단계
Done|완료
Follow one event from a host to a chart.|호스트에서 차트까지 이벤트 하나를 따라가 보세요.
Where does Logstash fit?|Logstash는 어디에 쓰나요?
Logstash is an optional processing or routing service. An Agent can send events through it to Elasticsearch. This expedition uses a direct output and an Elasticsearch ingest pipeline.|Logstash로 이벤트를 가공하거나 전송 경로를 지정할 수 있습니다. Agent가 Logstash를 통해 Elasticsearch로 데이터를 보낼 수도 있습니다. 여기서는 직접 출력과 Elasticsearch 수집 파이프라인을 사용합니다.
What is real in this simulation?|어떤 환경에서 실행되나요?
All events are local examples. The pipeline and query builder model a small set of operations. No agent, live cluster or real sensors are connected.|모든 이벤트는 예시 데이터입니다. 파이프라인과 쿼리는 일부 동작을 모사합니다. 실제 Agent나 클러스터, 센서에 연결되지 않습니다.`.split('\n').map(v=>v.split('|')))
const phrases=[
 ['Avoid reef','암초 조심'],['GUARD!','방어!'],['RESERVE +','비상 전력 +'],['PERFECT! +','완벽 구조! +'],['Winched +','구조 성공 +'],['Saved +','구조 성공 +'],['Fixed +','정답 +'],['Charged +','충전 +'],['Clear +','회피 +'],['Breakthrough +','돌파 +'],['BOOST +','부스트 +'],['Rescue SOS','구조 요청'],['Boost cell','부스트 셀'],['Cross ring','링 통과'],['Take crate','상자 회수'],['Upper','위'],['Middle','가운데'],['Lower','아래'],['Link restored ·','정답 ·'],['Missed ·','정답'],['Best chain','최고 연속 성공'],['Perfect saves','완벽 구조'],[' / 9 events',' / 9건 수집'],[' / 3 towers reporting',' / 3곳 연결'],['Which file contains the weather readings?','어느 파일에 기온이 기록돼 있나요?'],['3 events shipped','이벤트 3건 전송 완료'],['Agent reads the configured file and ships each log line as an event. Sample:','Agent가 지정된 파일의 각 줄을 이벤트로 보냅니다. 예시'],['processors installed','개 배치'],['field requirements met','개 조건 충족'],['investigation steps','단계 조사'],['Hot records isolated','고온 기록 추출'],['of 9 readings match','건 일치 (전체 9건)'],['received the cooling crew. Its 3 hot readings led the count.','구역 파견 완료. 고온 기록 3건으로 가장 많습니다.'],['network checks','회선 검사'],['Bonus check','보너스 문제'],['Try again.','다시 시도하세요.'],['★ Earned','★ 획득'],['Replay complete','재도전 완료'],['more to reach','회 더 완료하면 진급 →'],['bonus stars','보너스 별'],['Rank upgrades','진급 혜택'],['clears','회 완료'],['Promoted to','진급 ·'],['New best!','신기록!'],['Best ','최고 '],['cleared','완료'],['Earned ·','획득 ·'],['Retained ·','보유 ·'],['Fuses','퓨즈'],[' / 5 online',' / 5 복구'],['Systems online','설비 복구'],['Stage 0','스테이지 0'],[' Grab the bonus cell!',' 보너스 셀을 잡으세요!']
]
function localText(x){
 if(!ko||!/[A-Za-z]/.test(x))return x
 const s=x.trim()
 if(lexicon.has(s))return x.replace(s,lexicon.get(s))
 if(typeof drillText==='function'){let txt=drillText(s);if(s!==txt)return x.replace(s,txt)}
 if(/^Save \d people$/.test(s))return s[5]+'명 구조'
 if(/^Answer \d correctly$/.test(s))return '무전 정답 '+s[7]+'개'
 if(/^SOS on the /.test(s))return ({upper:'위쪽',middle:'가운데',lower:'아래쪽'})[s.split(' ')[3]]+'에 뗏목이 있어요! 가까이 오면 구조줄을 던지세요.'
 if(/^[\d .:+%]+(s|m|pts|XP)?$/.test(s))return x
 return phrases.reduce((r,[a,b])=>r.replaceAll(a,b),x)
}
// Only presentation strings pass through this layer. Code, data samples and option values are immutable.
if(ko){
 const translateNode=n=>{
  if(n.nodeType===3){
   if(!n.parentElement||n.parentElement.closest('script,style,code,pre,option,svg,.terminal,.proof'))return
   const value=localText(n.data);if(value!==n.data)n.data=value
  }else if(n.nodeType===1)n.childNodes.forEach(translateNode)
 }
 translateNode(document.body)
 new MutationObserver(list=>{
  for(const m of list)if(m.type==='characterData')translateNode(m.target);else m.addedNodes.forEach(translateNode)
 }).observe(document.body,{childList:true,subtree:true,characterData:true})
}
