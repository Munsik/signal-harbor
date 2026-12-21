// Practice text is translated at the view boundary. SQL, log samples, product
// identifiers, scoring indices and query strings are shared with the English UI.
if(ko){
 const cards=[
 ['등대에 다시 불을','폭풍이 지나간 뒤 항구 대시보드가 멈췄어요. 다음 배가 오기 전에 등대 로그를 다시 띄워 주세요.','구성 요소를 섬으로 끌어다 놓으세요. 카드를 누르면 노란 자리에 들어가요.','등대에서 Elastic Agent가 로그를 수집해요. Elasticsearch가 색인하고 Kibana가 결과를 보여 줘요.','로그 120건 수집 · 120건 색인 · 120건 조회',['등대 로그 수집','검색할 수 있게 색인','Kibana에서 확인']],
 ['부두 40곳에 정책 배포','지금은 부두마다 Agent를 따로 관리해요. 로그는 계속 Elasticsearch로 보내면서 Fleet으로 정책을 관리할 수 있게 해 주세요.','정책을 전달할 서비스를 고르세요. 체크인 수와 로그 건수를 따로 확인하세요.','Agent는 Fleet Server에 체크인해 정책을 받아요. 이벤트를 보내는 경로는 별도로 설정해요.','Agent 40대 체크인 완료 · 직접 전송 유지',['정책 전달 서비스 추가','이벤트 직접 전송 유지']],
 ['안개 너머로','7번 부두에서는 중계 서버에만 연결할 수 있어요. 중계 서버는 클러스터에 접근할 수 있어요. 관리 경로는 유지한 채 로그를 전송해 주세요.','Agent의 이벤트를 받아 Elasticsearch로 보낼 수 있는 중계 도구를 찾으세요.','여기서는 Agent가 Logstash로 데이터를 보내고 Logstash가 Elasticsearch로 전달해요. 체크인은 계속 Fleet Server에서 처리해요.','7번 부두 · 중계 서버로 120건 전송',['데이터 경로에 중계 서버 추가','기존 관리 경로 유지']],
 ['사라진 로그','지금은 UTC 10시예요. Discover에 폭풍 기록이 한 건도 안 보여요. 120건을 모두 볼 수 있는 가장 짧은 시간 범위를 찾으세요.','슬라이더를 움직여 보세요. 밝은 막대가 조회 범위에 들어온 기록이에요.','첫 기록은 9시 10분이에요. 10시부터 50분 전까지 보면 돼요. 이 화면은 색인 시각 대신 @timestamp를 기준으로 조회해요.','09:10–10:00 UTC · 120건 모두 확인'],
 ['고장 난 부두 찾기','부두마다 오류가 몇 건인지 집계하세요. 오류가 가장 많은 부두 한 곳만 결과에 남기면 돼요.','실행할 순서대로 명령을 고르세요. 고른 명령을 다시 누르면 그 단계부터 취소돼요.','WHERE로 오류를 추리고 STATS로 부두별 건수를 구해요. 큰 수부터 정렬하고 첫 행을 남기면 7번 부두가 나와요.'],
 ['정전 대비','곧 A섬에 전기가 끊겨요. 기본 샤드 P0와 P1의 복제본을 각각 다른 노드에 놓으세요. 세 노드를 모두 써야 해요.','R0 또는 R1을 누른 뒤 섬을 고르세요. 배치를 마치면 A의 전원을 끊어 확인하세요.','마스터 선출에 필요한 노드 수가 유지되면 동기화된 P0의 복제본이 기본 샤드로 승격될 수 있어요.','정전 후에도 두 샤드 모두 사용 가능'],
 ['밀물','여객선이 제때 도착해야 해요. 이벤트가 몰리면 데이터 노드를 늘리고 한산할 때 줄이세요.','노드 한 대당 한 턴에 1크레딧을 써요. 8턴이 끝날 때 대기열을 비우세요.','이 게임에서는 노드당 처리량을 일정하게 정했어요. 실제로는 부하와 샤드가 어떻게 분산되는지 측정해야 해요.'],
 ['야간 근무','보관용 기록은 검색에 조금 늦게 보여도 돼요. 같은 예산으로 더 많이 처리할 수 있게 refresh 간격을 조절하세요.','노드 한 대당 한 턴에 1크레딧을 써요. 8턴 안에 모두 처리하세요.','refresh 간격을 늘리면 색인 부담이 줄 수 있지만 새 데이터가 검색에 늦게 나타날 수 있어요.'],
 ['태풍의 눈','구조팀이 5턴과 6턴에 최신 기록을 확인해야 해요. 두 턴은 refresh를 1초로 맞추고 대기열을 관리하세요.','노드 한 대당 한 턴에 1크레딧을 써요. 8턴 안에 모두 처리하세요.','검색에 반영돼야 하는 시간이 다르면 작업을 나눠서 측정하세요. refresh 간격만으로 전체 지연 시간을 보장할 수는 없어요.']
 ]
 cards.forEach(([title,story,tip,take,proof,goals],i)=>{
  Object.assign(missions[i],{title,story,tip,take})
  if(proof)missions[i].proof=proof
  if(goals)missions[i].goals=goals
  if(i>=6)Object.assign(levels[i-6],{name:title,story})
 })
 desc.splice(0,5,'서버에서 로그와 메트릭을 수집해 지정된 곳으로 보내요.','문서를 저장하고 색인해요. 검색과 집계도 실행해요.','Discover에서 데이터를 살펴보고 대시보드를 만들 수 있어요.','이벤트를 받아 가공하고 목적지로 전달해요.','Agent의 등록과 체크인을 처리하고 정책을 전달해요.')
 const quizKo=[
 ['Agent가 Elasticsearch로 바로 데이터를 보낼 때 Kibana가 그 데이터 경로에 있나요?',['예','아니요'],'데이터는 Agent에서 Elasticsearch로 바로 가요. Kibana는 Elasticsearch에 저장된 데이터를 읽어요.'],
 ['Fleet UI는 새 agent policy를 어디에 저장하나요?',['Kibana에','Elasticsearch에'],'Fleet UI는 정책을 Elasticsearch의 Fleet 인덱스에 저장하고, Fleet Server가 이를 Agent에 보내요.'],
 ['이제 부두에서 직접 전송할 수 있어요. Logstash가 꼭 필요한가요?',['아니요','예'],'Agent에서 Elasticsearch 출력을 직접 사용할 수 있어요.'],
 ['9시 59분에 들어온 이벤트의 @timestamp는 9시 12분이에요. 10시에 최근 15분을 조회하면 보일까요?',['예','아니요'],'이 화면에서는 이벤트가 발생한 시각으로 필터링해요.'],
 ['오류가 가장 많은 부두를 찾으려면 어떤 순서로 실행해야 할까요?',['LIMIT 다음 SORT','SORT 다음 LIMIT'],'전체 결과를 정렬한 뒤 첫 행을 남겨야 해요.'],
 ['기본 샤드는 모두 할당됐지만 복제본 하나가 빠졌어요. 어떤 상태일까요?',['Yellow','Red'],'기본 샤드가 미할당이면 Red, 복제본만 미할당이면 Yellow예요.'],
 ['테스트에서 잘 맞았던 샤드 구성이 운영 환경에서도 똑같이 확장될까요?',['예','아니요'],'한 환경에서 잘 맞는 구성이 다른 환경에서는 확장되지 않을 수 있어요. 운영 데이터로 벤치마크해 보세요.'],
 ['색인한 문서를 검색 결과에 보이게 하는 작업은?',['Refresh','Snapshot'],'스냅샷은 백업에 쓰고 refresh는 최근 변경 사항을 검색에 반영해요.'],
 ['새 보관 데이터는 30초 뒤에 검색돼도 괜찮아요. 색인 속도에 도움이 될 수 있는 설정은?',['쓰기마다 refresh','30s처럼 refresh 간격 늘리기'],'refresh를 덜 하면 색인에 쓸 자원이 늘어요. 대신 새 문서가 검색되기까지 더 오래 걸려요.']
 ]
 quizKo.forEach(([q,a,e],i)=>{quizzes[i][0]=q;quizzes[i][1]=a;quizzes[i][3]=e})
 const phrasesKo={
 "First light":"등대에 다시 불을","How to sail":"운항 방법","Storm rules":"운항 규칙","How to play":"조작 방법","Missions":"임무 목록","Field guide":"현장 안내서","Harbor master":"항만 관제 책임자","Harbor Architect":"항만 설계자","Operator":"운영 담당","Engineer":"기관사","Captain":"선장","BEACON BAY":"등대만","SHARD ISLES":"샤드 군도","STORM STRAIT":"폭풍 해협",
 "Explore":"탐색","Components":"구성 요소","Discover · time filter":"Discover · 시간 범위","ES|QL commands":"ES|QL 명령","Replica placement":"복제본 배치","Engine room":"기관실","New run":"새 게임","Retry":"재도전","Reset":"다시 시작","Test signal":"신호 확인","Confirm window":"범위 확인","Run query":"쿼리 실행","Cut power to A":"A 전원 끄기","Complete":"완료","Live signal":"실시간 현황","Collected":"수집","Indexed":"색인","Visible":"조회","Check-ins":"체크인","Relayed":"중계","Relay":"중계","Policy":"정책","Control":"관리","Data":"데이터","Next mission":"다음 임무","Next voyage":"다음 항해","View results":"결과 보기","Last":"최근 ","09:00 · 60 min ago":"09:00 · 60분 전","10:00 · Now":"10:00 · 지금","Live preview":"결과 미리 보기","Command error":"명령 오류","BUILD MODE":"구성 중","CONTROL PATH":"관리 경로","DATA PATH":"데이터 경로","INVESTIGATION":"조사 중","QUERY LAB":"쿼리 실습","Choose a component for":"구성 요소를 고르세요. ","before testing.":"먼저 선택하세요.","Add a component at":"구성 요소를 추가할 위치를 확인하세요. ","Tap a site to replace its component or drag a card directly to it.":"섬을 선택하거나 카드를 섬으로 끌어다 놓으세요.",
 "After failover":"장애 조치 후","Before replica recovery":"복제본 복구 전","Allocation plan":"배치 계획","Game rule · use all three nodes.":"세 노드를 모두 사용하세요.","P = primary · R = replica":"P는 기본 샤드, R은 복제본이에요.","Place the other replica. A different node protects each shard.":"남은 복제본도 배치하세요. 기본 샤드와 다른 노드를 고르세요.","Both copies are assigned. Simulate a node loss to check your design.":"두 복제본을 모두 배치했어요. 이제 A의 전원을 끊어 보세요.","Both replicas are assigned, but C is empty. Move a replica to C to balance the load.":"C가 비어 있어요. 복제본 하나를 C로 옮겨 주세요.",
 "Run wave":"운항 시작","Retry wave":"다시 운항","Data nodes":"데이터 노드","Traffic forecast":"예상 유입량","Gold = 1s":"금색 구간은 1초","8 beats":"8턴","Queue":"대기열","Credits left":"남은 크레딧","Incoming":"유입","Capacity":"처리 한도","Delivered":"전송 완료","Step":"한 턴 진행","Rules":"규칙","Beat":"턴","Nodes":"노드","In":"유입","Out":"전송","Review each beat":"턴별 기록","Safe passage":"무사히 도착했어요!","Search target! Switch to 1s for this beat.":"이번 턴은 refresh를 1초로 바꾸세요.","Overflow predicted. Add capacity before the next beat.":"대기열이 넘칠 수 있어요. 다음 턴 전에 노드를 늘리세요.","Insufficient credits. Reduce the node count.":"크레딧이 부족해요. 노드를 줄이세요.","Increase capacity to empty the queue before docking.":"입항 전에 대기열이 비도록 처리량을 늘리세요.","Use Step to play at your pace. Each node costs 1 credit per beat. Clear the queue by beat 8.":"한 턴씩 진행해 보세요. 노드 한 대당 한 턴에 1크레딧을 써요. 8턴 안에 대기열을 비우세요.","Escort the ship through a new forecast. Earn points for each delivery and every credit saved. A failed voyage ends the streak.":"매번 유입량이 달라져요. 전송한 만큼 점수를 받고 남은 크레딧에는 보너스가 붙어요. 실패하면 연속 기록이 끝나요.",
 "Choose a node count for the next beat. Each node costs one credit per beat. Extra events wait in the queue. Finish with zero waiting.":"다음 턴의 노드 수를 정하세요. 노드 한 대에 한 턴당 1크레딧이 들어요. 처리하지 못한 이벤트는 대기열에 남아요. 마지막에는 대기열을 비워야 해요.","gives 45 events per node.":" 설정에서는 노드 한 대가 45건을 처리해요. ","gives 60 but delays search visibility. Set 1s for every gold beat. Use Step for manual control or Run for a beat every 3 seconds.":" 설정에서는 60건을 처리하지만 검색 반영이 늦어져요. 금색 구간에서는 1초로 맞추세요. 한 턴씩 진행하거나 운항 시작을 눌러 3초마다 진행할 수 있어요.","These are fictional rates. Production scaling and refresh behavior vary. Changing nodes instantly is a game shortcut.":"처리량과 노드 증설 시간은 게임용 설정이에요. 실제 성능은 환경에 따라 달라져요.","Indexing and refresh guidance":"색인 성능과 refresh 공식 문서","Read the Elastic documentation":"Elastic 공식 문서","Mission complete":"임무 완료","Optional radio call · +25 XP":"추가 무전 · +25 XP","★ Radio star · 25 XP":"★ 무전 성공 · 25 XP",
 "Restore Beacon Bay in nine missions. Drag cards to islands or select an open site and tap a card. Follow Captain Mira’s clues, then test your solution.":"아홉 가지 임무를 완수해 등대만을 복구하세요. 카드를 섬으로 끌어다 놓거나 빈 섬과 카드를 차례로 누르세요. 미라 선장의 안내를 따라 구성을 확인하세요.","Each new mission earns 100 XP. Solve its optional radio question for another 25 XP. Your best progress stays in this browser when local storage is available.":"처음 임무를 완수하면 100 XP를 받아요. 추가 무전까지 맞히면 25 XP를 더 받아요. 저장이 가능하면 이 브라우저에 기록이 남아요.","Try Storm Run at any time for a randomized challenge. All events and rates are simulated.":"Storm Run에서는 매번 유입량이 달라져요. 데이터와 처리량은 게임용 예시예요.","Explore the Elastic Stack":"Elastic Stack 살펴보기",
 "I · Build the harbor":"1 · 항구 건설","II · Investigate & recover":"2 · 원인 조사와 복구","III · Survive the storm":"3 · 폭풍을 뚫고","Signal Rush":"Signal Rush","Arcade · ES|QL":"추가 훈련 · ES|QL","Left":"왼쪽","Center":"가운데","Right":"오른쪽","Catch the matching packet":"조건에 맞는 이벤트 받기","Intercept the events that match a live ES|QL filter. One of the three incoming packets matches each wave.":"한 번에 이벤트가 세 개씩 내려와요. ES|QL 조건에 맞는 이벤트 하나를 핍으로 받으세요.","12 waves · 3 shields · 3 filters":"총 12라운드 · 보호막 3개 · 조건 3개","Move Pip with the arrow keys, 1–3, or tap a lane. You can change lanes until the packets cross the gold line. The filter changes every four waves.":"방향키나 숫자 키 1~3을 쓰거나 이동할 곳을 누르세요. 금색 선을 지날 때까지 움직일 수 있어요. 네 라운드마다 조건이 바뀌어요.","Play Signal Rush":"훈련 시작","Read the WHERE clause. Move Pip under the only matching event before the three packets cross the gold line.":"WHERE 조건을 읽고 금색 선을 지나기 전에 핍을 알맞은 이벤트 아래로 옮기세요.","Tap a lane, use 1–3 or the left and right keys. The rule changes after waves 4 and 8.":"화면을 누르거나 숫자 키 1~3, 좌우 방향키를 쓰세요. 4라운드와 8라운드가 끝나면 조건이 바뀌어요.","A packet crossing the wrong lane costs a shield. Streaks earn extra points.":"틀릴 때마다 보호막이 하나씩 줄어요. 연속으로 맞히면 추가 점수를 받아요.","This game tests a simulated filter. A WHERE clause filters query results without deleting events.":"이 게임은 필터 동작을 단순화했어요. WHERE는 원본을 지우지 않고 조회 결과만 걸러요.","All waves cleared!":"12라운드 모두 성공!","Shields down":"보호막 소진","Play again":"다시 하기","Practice in Star Dome":"관측소에서 연습하기"
 }
 for(const [key,value] of Object.entries(phrasesKo))lexicon.set(key,value)
}

function drillText(s){
 if(!ko)return s
 if(lexicon.has(s))return lexicon.get(s)
 return s.replace(/^MISSION (\d+) \/ 09$/,'임무 $1 / 09').replace(/^VOYAGE (\d+)$/,'항해 $1')
  .replace(/^Wave (\d+)/,'$1라운드').replace(/^Beat (\d+) · (\d+) incoming, (\d+) processed, (\d+) waiting. Cost (\d+) credits./,'$1턴 · 유입 $2건, 처리 $3건, 대기 $4건 · 비용 $5크레딧')
  .replace(' Too few credits for later beats.',' 다음 턴 예산이 부족해요.').replace(/^Beat (\d+) \/ 8$/,'$1 / 8턴')
  .replace(/^Query editor · /,'쿼리 편집 · ').replace(/^Node ([ABC])$/,'노드 $1').replace(/^([0-9]+) min$/,'$1분').replace(/^([0-9]+) OF 120$/,'120건 중 $1건')
  .replace(/^([0-9]+) events$/,'$1건').replace(/^P(\d) already lives here.*$/,'여기에는 P$1이 있어요. 다른 노드에 복제본을 놓으세요.')
  .replace(' · Agent check-in via ',' · Agent 체크인 → ').replace(' · Place',' · 배치').replace(' · Node ',' · 노드 ').replace(' · Unassigned',' · 미할당')
  .replace(/^P0 promoted on (.)$/,'$1의 복제본이 P0로 승격').replace('P1 active on B','B에서 P1 동작 중').replace('Health · Yellow','상태 · Yellow')
  .replace('Game rates · 1s = 45 events/node','게임 설정 · 1초는 노드당 45건').replace('10s = 60 events/node','10초는 60건').replace('10s unlocks next mission','10초는 다음 임무에서 사용 가능')
  .replace('Out of credits. Scale down during quieter beats to save credits for the surge.','크레딧을 다 썼어요. 한산할 때 노드를 줄여 보세요.').replace('The crew missed its search target. Set the refresh interval to 1s before each marked beat.','금색으로 표시된 턴이 시작되기 전에 refresh를 1초로 맞추세요.')
  .replace(/The queue would reach (\d+) events. It holds (\d+). Increase capacity before the spike./,'대기열에 $1건이 쌓이면 한도인 $2건을 넘어요. 미리 노드를 늘리세요.').replace(/(\d+) events are still waiting at the dock. Reserve capacity for the final beat./,'$1건이 남았어요. 마지막 턴에 노드를 더 늘려 보세요.')
  .replace(/Run ended at (\d+) points./,'최종 점수 $1점').replace(/(\d+) delivered · (\d+)\/(\d+) credits spent/,'$1건 전송 · 크레딧 $2/$3 사용')
  .replace(/Voyage (\d+) complete. (\d+) points for events and (\d+) for spare credits. Best run · (\d+)/,'$1차 항해 성공! 전송 점수 $2점, 남은 크레딧 보너스 $3점 · 최고 기록 $4점')
  .replace(' Try again.',' 다시 골라 보세요.').replace(' pts · Best ','점 · 최고 기록 ').replace(/^Best · (\d+) pts$/,'최고 기록 $1점')
  .replace(/(\d+) \/ (\d+) matching events caught. Best streak: (\d+)./,'$2건 중 $1건 성공 · 최장 연속 기록 $3회')
  .replace('Matched · ','성공 · ').replace('Needed · ','정답 · ').replace('✓ MATCH ×','✓ 연속 성공 ×').replace('−1 SHIELD','보호막 −1')
  .replace(/^0 collected. The lighthouse needs a host collector..*$/,'수집한 로그가 없어요. 등대 서버에 설치할 수집 도구를 고르세요.')
  .replace(/^120 collected, 0 indexed..*$/,'120건을 수집했지만 색인이 안 됐어요. 검색 엔진을 고르세요.')
  .replace(/^120 indexed, 0 displayed..*$/,'120건을 색인했어요. 대시보드를 표시할 도구를 골라 보세요.')
  .replace(/^Logs still arrive, but 0 agents can check in..*$/,'로그는 들어오는데 체크인이 안 돼요. Agent에 정책을 전달하는 서비스를 고르세요.')
  .replace(/^40 agents check in, but Pier 7 delivers 0 events..*$/,'체크인은 정상이지만 7번 부두에서 데이터가 오지 않아요. 이벤트를 중계할 도구가 필요해요.')
  .replace(/^Radio stars · (\d+) .+$/,'무전 별 $1 / 9개 · 임무에 다시 도전해 놓친 별을 모으세요.')
}
if(ko){
 for(const [a,b] of Object.entries({
  'Drag a replica to a node or tap a replica and then its destination.':'복제본을 노드로 끌어다 놓거나 복제본과 노드를 차례로 누르세요.',
  'The first storm event is outside the window. Count back from 10:00 to 09:10.':'첫 이벤트가 범위 밖에 있어요. 10시부터 9시 10분까지 몇 분일까요?',
  'All 120 events are visible. Narrow the window to the first event at 09:10.':'120건이 다 보여요. 첫 기록이 들어온 9시 10분까지만 범위를 좁혀 보세요.',
  'A went dark. No active copy of shard 0 survived. Power restored. Place R0 on B or C.':'A의 전원이 꺼지면 샤드 0을 잃게 돼요. R0을 B나 C에 놓으세요.',
  'Shard 0 survived, but shard 1 still needs its own replica.':'샤드 0은 괜찮아요. 샤드 1에도 복제본이 필요해요.',
  'Both shard groups survived. Move one replica to C to meet the load balancing goal.':'두 샤드 모두 살아남았어요. 부하를 분산하려면 복제본 하나를 C로 옮기세요.',
  'Filter raw events by log.level before counting them.':'먼저 log.level로 오류 기록만 추리세요.',
  'Group the filtered rows by pier and calculate the count before sorting.':'정렬 전에 부두별 건수부터 구하세요.',
  'Sort all groups before taking the first result.':'첫 행을 고르기 전에 모든 그룹을 정렬하세요.',
  'Column errors is missing. Create it with STATS.':'errors 열이 없어요. STATS로 만들어 보세요.',
  'STATS removed log.level. Filter the raw events first.':'집계 후에는 log.level이 없어요. 먼저 원본을 필터링하세요.',
  'All ships are home. You rebuilt the data path, investigated a storm and kept the harbor online.':'마지막 배도 돌아왔어요. 데이터 경로를 복구하고 폭풍 속에서도 항구를 지켜냈어요.',
  'Enter Storm Run':'폭풍 해협으로','Return to campaign':'임무로 돌아가기','Try ES|QL with real sample data':'예제 데이터로 ES|QL 실습하기',
  'PLANNING':'준비 중','STRANDED':'좌초','SAILING':'운항 중','DELIVERED':'전송 완료','Replay complete':'재도전 성공',
  'Discover and ES|QL':'Discover와 ES|QL','Primary and replica':'기본 샤드와 복제본','Capacity and refresh':'처리량과 refresh',
  'Check the time field first. Filter with WHERE, aggregate with STATS and order groups before limiting results.':'시간 필드부터 확인하세요. WHERE로 걸러내고 STATS로 집계한 뒤, 결과를 정렬하고 행 수를 제한하세요.',
  'A replica is another copy of a shard. It must live on a different node from its primary. Red means a missing primary. Yellow means only replicas are missing.':'복제본은 기본 샤드와 다른 노드에 배치해요. 기본 샤드가 미할당이면 Red, 복제본만 미할당이면 Yellow예요.',
  'A longer refresh interval may speed indexing but delay search visibility. More data nodes help only when work can spread across them.':'refresh 간격을 늘리면 색인은 빨라져도 검색 반영은 늦어질 수 있어요. 노드 증설은 부하를 분산할 수 있을 때 효과가 있어요.'
 }))lexicon.set(a,b)
}

if(ko){
 const trainingLabels={
  'Harbor build sites':'항구 시설 배치','Harbor with a lighthouse, storage center and observatory':'등대, 저장소, 관측소가 있는 항구',
  'Remove node':'노드 줄이기','Add node':'노드 늘리기','Lookback in minutes':'조회 범위(분)','empty':'비어 있음',
  'Missions':'임무 목록','Field guide':'현장 안내서','Storm rules':'운항 규칙','World map':'항로 지도'
 }
 function localizeControl(node){
  for(const attr of ['aria-label','title']){
   const raw=node.getAttribute(attr)
   if(!raw)continue
   const label=raw.split(' · ').map(x=>trainingLabels[x]||lexicon.get(x)||x).join(' · ')
   if(label!==raw)node.setAttribute(attr,label)
  }
 }
 const controlsIn=node=>{
  if(node.nodeType!==1)return
  localizeControl(node)
  node.querySelectorAll('[aria-label],[title]').forEach(localizeControl)
 }
 ;['levels','guide','worldBtn','training'].forEach(i=>controlsIn($(i)))
 new MutationObserver(changes=>{
  for(const m of changes)m.addedNodes.forEach(controlsIn)
 }).observe($('training'),{childList:true,subtree:true})
}

