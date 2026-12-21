# Signal Harbor

[Read in English](README.md)

여객선이 암초에 부딪혀 두 동강 났습니다. 주황색 뗏목을 찾아 조난자를 구조하고, 항구에서 걸려 오는 무전에 답하세요. 큰 파도가 덮치기 전에 모두를 태우고 돌아와야 합니다.

Signal Harbor는 구조선을 몰며 Elastic Stack을 배우는 웹 게임입니다. 아홉 개 항로를 따라가며 다섯 개 섬에서 임무를 수행하고, 마지막 항구에서는 정전을 복구합니다. 섬에서는 기상 관측 기록이 로그 파일에서 대시보드까지 어떻게 전달되는지 살펴보고, 관측소에 새 정책이 도착하지 않는 이유도 찾아봅니다. 게임에는 예제 데이터를 사용합니다. 브라우저만 있으면 플레이할 수 있습니다.

## 내 컴퓨터에서 실행하기

저장소 최상위 폴더에서 Python 3으로 미리보기 서버를 실행합니다.

```sh
python3 tests/pages.py --serve
```

[한국어](http://127.0.0.1:8781/signal-harbor/?lang=ko) 또는 [영어](http://127.0.0.1:8781/signal-harbor/?lang=en) 화면을 여세요. 위 주소로 접속해야 브라우저가 무전 음성을 정상적으로 불러올 수 있습니다. 별도의 빌드 과정이나 Elastic 계정은 필요 없습니다.

- 화면에서 이동할 곳을 누르거나 숫자 키 **1**, **2**, **3**으로 배를 조종합니다. 무전이 오면 같은 방법으로 답을 고릅니다.
- **E**를 누르면 구조줄을 던지거나 선택한 답을 확정합니다. **스페이스 바**는 부스트, **P**는 일시 정지입니다. 터치 화면에서는 게임 안의 버튼을 사용하세요.
- 처음이라면 **연습**을 선택해 보세요. 조작할 시간이 더 주어지고 틀린 문제는 해설을 볼 수 있습니다.
- 항로마다 무전 119문제 중 세 문제가 나옵니다. 첫 출동에서는 그 항로의 세 가지 주제를 하나씩 묻고, 문제 버전은 매번 달라집니다. 다시 출동하면 틀린 주제가 다른 문제로 먼저 나오고, 그다음 아직 안 본 문제, 오래전에 본 문제 순으로 나옵니다. 오답 보기도 바뀝니다. 처음 받는 무전에는 NEW가 붙고, ★ 표시가 붙은 고난도 문제는 맞히면 150점을 더 줍니다.
- **무전 도감**에서 주제별로 발견하고 해결한 문제와 아직 받지 못한 문제가 어느 단계에 있는지 확인할 수 있습니다. 한 주제를 모두 풀면 메달을 받습니다. **오늘의 당직**은 날짜마다 바뀌는 5문제를 문제당 15초 안에 푸는 모드입니다. 연속으로 맞히면 점수 배율이 최대 2배까지 오르고, 5문제를 모두 맞히면 보너스를 받습니다. 같은 날에는 모두 같은 문제를 풀고, 최고 기록, 연속 출석, 결과 복사를 지원합니다.
- 무전 해설, 무전 도감, 섬 퀴즈의 모든 정답에는 근거가 되는 Elastic 공식 문서 문장과 링크를 함께 보여 줍니다.
- 1단계를 마치면 **무한 항해**가 열립니다. 항구 없이 구간이 계속 이어지고, 구간마다 전체 문제 중 하나가 무전으로 옵니다. 물살은 점점 빨라지고, 정답과 오답이 파도와의 거리를 크게 바꿉니다. 최고 점수와 최장 구간이 기록되고 결과를 복사할 수 있습니다.
- 섬 다섯 곳은 각각 레벨이 3개입니다. 목표 카드에 만들어야 할 결과와 푸는 순서가 나오고, 기준 시간과 겨루는 시계가 돌아갑니다. 레벨을 깨면 별을 받고, 실수와 힌트 없이 끝내면 하나, 기준 시간 안에 끝내면 하나를 더 받습니다. 레벨을 깨면 다음 레벨이 열립니다. Lv 2와 3에서는 로그 입력 paths 패턴, 오답 프로세서가 섞인 긴 파이프라인, 필드 8개 매핑, 여러 단계의 ES|QL 쿼리, Logstash 브리지를 낀 장애 훈련이 나옵니다. 항로 화면에서 섬별로 모은 별을 볼 수 있습니다.
- 키 입력은 키보드 배열과 관계없이 동작합니다. 한글 입력 상태에서도 E, P, W, S, 숫자 키가 그대로 먹힙니다.
- 15개 임무를 모두 마치면 이름, 정답률, 해결한 문제 수, 주제별 진행률이 들어간 선장 인증서를 만들 수 있습니다. 전체 문제의 60%를 해결하면 함대장, 모두 해결하면 제독 등급이 됩니다. 마지막 화면과 게임 정보 창에는 더 깊이 알고 싶은 분을 위해 [Engineering Notes](https://munsik.github.io/engineering-notes/elastic/) 링크가 있습니다.

진행 기록과 언어, 소리 설정은 사용 중인 브라우저에 저장됩니다. 접속 도메인이나 브라우저 프로필이 바뀌면 기록이 이어지지 않습니다. 기기에 한국어 음성이 설치돼 있으면 게임 정보에서 한국어 안내를 켤 수 있습니다. 지원하지 않는 환경에서는 영어 무전과 한국어 자막으로 진행합니다.

## GitHub Pages에 공개하기

게임 실행에 필요한 파일은 모두 [docs/](docs/)에 들어 있습니다. 시작 파일은 [docs/index.html](docs/index.html)입니다. 이미지와 음성은 상대 경로로 불러오고, `.nojekyll`을 두어 정적 파일을 그대로 제공합니다. 테스트 코드, 이미지 제작 기록, 음성 생성 도구는 배포 폴더 밖에 있습니다.

**비공개로 개발하는 동안에는 Pages를 꺼 두세요.** 비공개 저장소에서도 Pages 사이트가 외부에 공개될 수 있습니다. 저장소를 공개하는 작업과 Pages를 켜는 작업은 별개입니다.

1. 저장소를 공개하기 전에 소스와 커밋 이력을 확인합니다.
2. 공개 전환 후 [Settings → Pages](https://github.com/Munsik/signal-harbor/settings/pages)를 엽니다. **Build and deployment**에서 **Deploy from a branch**를 고르고, **main**과 **/docs**를 선택한 뒤 **Save**를 누릅니다.
3. 배포가 끝나면 로그아웃한 브라우저에서 두 언어로 접속합니다. 구조 임무를 시작하고 무전이 들리는지 확인합니다.

저장소 관리자는 공개 전환 후 2단계 대신 GitHub CLI에 로그인한 상태에서 `sh scripts/enable-pages.sh --enable`을 실행해도 됩니다. `--check`를 사용하면 현재 상태만 조회합니다. 이 스크립트는 저장소 공개 범위를 변경하지 않으며, 기존 Pages 설정이 있으면 그대로 둡니다.

설정을 마치면 이후에는 `main`에 올린 변경 사항이 게임에 자동으로 반영됩니다. 첫 배포가 성공한 뒤 Engineering Notes에서 연결할 때는 다음 주소를 사용하세요.

| 언어 | 예상 Pages 주소 |
| --- | --- |
| 영어 | `https://munsik.github.io/signal-harbor/?lang=en` |
| 한국어 | `https://munsik.github.io/signal-harbor/?lang=ko` |

[GitHub Pages 게시 원본 설정](https://docs.github.com/ko/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages API](https://docs.github.com/en/rest/pages/pages#create-a-github-pages-site)

## 변경 사항 확인하기

Node.js 22 이상, Python 3.10 이상, FFmpeg를 준비하고 저장소 최상위 폴더에서 실행합니다.

```sh
node tests/pairings.cjs
node tests/campaign.cjs
node tests/replays.cjs
node tests/bank.cjs
node tests/endless.cjs
node tests/islands.cjs      # jsdom 필요: npm install --no-save jsdom
python3 tests/pages.py
python3 tests/release.py
```

한영 문제와 정답의 연결, 문제마다 붙은 공식 문서 근거, 실제 페이지에서 끝까지 플레이한 섬 레벨 15개, 재출동 출제 순서, 오늘의 당직, 스테이지 진행, 재도전 보상, 하위 경로에서의 파일 로딩, 이미지 체크섬, 음성 디코딩을 확인합니다. `tests/`에 있는 브라우저 테스트 두 개를 추가로 실행하려면 Playwright와 Chrome이 필요합니다.

워크숍용 HTML 파일 하나로 묶으려면 `python3 offline.py signal-harbor-offline.html`을 실행합니다. 게임과 음성이 모두 포함됩니다. 외부 문서 링크를 열려면 인터넷에 연결해야 합니다.

## 제작 정보

개인이 만든 학습용 게임입니다. 게임을 완료해도 Elastic 공식 자격증이 발급되지는 않습니다. 실제 제품의 동작은 [Elastic 공식 문서](https://www.elastic.co/docs/)에서 확인하세요.

영어 음성은 [CMU Flite](https://github.com/festvox/flite)로 합성했습니다. 음성 생성 코드는 [sound/](sound/)에 있습니다. 문제를 추가한 뒤에는 `python3 sound/mix.py --bank`로 새 무전 음성만 만들 수 있습니다. 지도와 섬 배경, 드론 이미지는 이 게임을 위해 생성했습니다. [art/provenance.json](art/provenance.json)에 프롬프트와 파일 체크섬을 기록했습니다. 각 제품의 상표권은 해당 권리자에게 있습니다. [Elastic 상표 사용 지침](https://www.elastic.co/legal/trademarks)도 참고하세요.

코드는 [MIT License](LICENSE)로 공개합니다.
