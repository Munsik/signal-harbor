[English](README.md) · **한국어**

# Signal Harbor

![큰 파도를 피해 구조선을 조종하는 게임 화면](docs/share.jpg)

여객선이 암초에 부딪혀 두 동강 났습니다. 주황색 뗏목을 찾아 조난자를 구조하고, 항구에서 오는 무전에 답하세요. 큰 파도가 덮치기 전에 모두를 태우고 돌아와야 합니다.

Signal Harbor는 구조선을 몰며 Elastic Stack을 배우는 웹 게임입니다. 아홉 개 항로를 따라가며 다섯 개 섬에서 임무를 수행하고, 마지막 항구에서는 정전을 복구합니다. 섬에서는 기상 관측 기록이 로그 파일에서 대시보드까지 어떻게 전달되는지 살펴보고, 관측소에 새 정책이 도착하지 않는 이유도 찾아봅니다. 게임에는 예제 데이터를 사용합니다. 브라우저만 있으면 플레이할 수 있습니다.

## 플레이하기

[한국어](https://munsik.github.io/signal-harbor/?lang=ko) 또는 [영어](https://munsik.github.io/signal-harbor/?lang=en)로 바로 플레이할 수 있습니다. 회원 가입이나 Elastic 계정은 필요 없습니다.

### 조작법

- 이동할 곳을 누르거나 숫자 키 **1**, **2**, **3**으로 배를 조종합니다. 무전이 오면 같은 방법으로 답을 고릅니다.
- **E**는 구조줄 던지기와 답 확정, **스페이스 바**는 부스트, **P**는 일시 정지입니다. 터치 화면에는 버튼이 나옵니다.
- 한글 입력 상태에서도 키가 그대로 동작합니다.
- 처음이라면 **연습**을 선택하세요. 시간이 더 주어지고 틀린 문제는 해설을 볼 수 있습니다.

### 무전 문제

- 항로마다 119문제 중 세 문제가 나옵니다. 다시 출동하면 틀렸던 주제가 먼저 나오고, 그다음에 아직 안 본 문제가 나옵니다.
- 처음 받는 문제에는 **NEW**가 붙습니다. ★ 표시는 고난도 문제이고 맞히면 150점을 더 줍니다.
- 모든 정답에는 근거가 되는 Elastic 공식 문서 문장과 링크가 함께 나옵니다.
- **무전 도감**에서 주제별로 푼 문제와 아직 못 받은 문제를 확인할 수 있습니다. 한 주제를 모두 풀면 메달을 받습니다.

### 모드

- **오늘의 당직**에서는 그날의 다섯 문제를 하나에 15초 안에 풉니다. 문제는 모두에게 똑같이 나옵니다. 연속으로 맞히면 점수 배율이 2배까지 올라갑니다.
- **무한 항해**는 1단계를 마치면 열립니다. 물살이 점점 빨라지고 구간마다 무전이 옵니다.
- **섬** 다섯 곳에는 레벨이 3개씩 있습니다. 레벨을 깨면 별 하나, 실수와 힌트 없이 끝내면 하나, 기준 시간 안에 끝내면 하나를 더 받습니다. 레벨 2와 3에서는 긴 파이프라인, 필드 8개 매핑, 여러 단계의 ES|QL 쿼리, 장애 훈련이 나옵니다.
- 임무 15개를 모두 마치면 이름과 결과가 들어간 선장 인증서를 만들 수 있습니다. 전체 문제의 60%를 풀면 함대장, 모두 풀면 제독이 됩니다.

더 깊이 알고 싶은 주제가 있으면 마지막 화면이나 게임 정보 창에서 [Engineering Notes](https://munsik.github.io/engineering-notes/elastic/)로 이동하세요.

진행 기록과 언어, 소리 설정은 브라우저에 저장됩니다. 다른 브라우저나 다른 주소로 접속하면 이어지지 않습니다. 무전은 영어 음성과 한국어 자막으로 나옵니다. 기기에 한국어 음성이 설치되어 있으면 게임 정보에서 한국어 안내를 켤 수 있습니다.

## 내 컴퓨터에서 실행하기

저장소 최상위 폴더에서 Python 3으로 미리보기 서버를 실행합니다.

```sh
python3 tests/pages.py --serve
```

[한국어](http://127.0.0.1:8781/signal-harbor/?lang=ko) 또는 [영어](http://127.0.0.1:8781/signal-harbor/?lang=en) 화면을 여세요. 위 주소로 접속해야 브라우저가 무전 음성을 정상적으로 불러올 수 있습니다. 별도의 빌드 과정은 필요 없습니다.

공개 사이트는 `main` 브랜치의 [docs/](docs/) 폴더를 GitHub Pages로 배포합니다. `main`에 올린 변경 사항은 게임에 자동으로 반영됩니다. 시작 파일은 [docs/index.html](docs/index.html)입니다. 이미지와 음성은 상대 경로로 불러오고, `.nojekyll`을 두어 정적 파일을 그대로 제공합니다. 테스트 코드, 이미지 제작 기록, 음성 생성 도구는 `docs/` 밖에 있습니다.

## 변경 사항 확인하기

Node.js 22 이상, Python 3.10 이상, FFmpeg를 준비하고 저장소 최상위 폴더에서 실행합니다.

```sh
node tests/pairings.cjs
node tests/campaign.cjs
node tests/replays.cjs
node tests/bank.cjs
node tests/endless.cjs
npm install --no-save jsdom@26.1.0    # 섬 테스트에 필요
node tests/islands.cjs en
node tests/islands.cjs ko
python3 tests/pages.py
python3 tests/release.py
```

한국어와 영어 문제의 정답, 문제마다 붙은 공식 문서 근거, 섬 레벨 15개, 출제 순서, 오늘의 당직, 단계 진행과 보상, 파일 로딩, 이미지 체크섬, 음성 파일을 확인합니다. 브라우저 테스트 `field.cjs`와 `rush.cjs`를 실행하려면 Playwright와 Chrome이 필요합니다.

워크숍용 HTML 파일 하나로 묶으려면 `python3 offline.py signal-harbor-offline.html`을 실행합니다. 게임과 음성이 모두 포함됩니다. 외부 문서 링크를 열려면 인터넷에 연결해야 합니다.

## 제작 정보

개인이 만든 학습용 게임입니다. 게임을 완료해도 Elastic 공식 자격증이 발급되지는 않습니다. 실제 제품의 동작은 [Elastic 공식 문서](https://www.elastic.co/docs/)에서 확인하세요.

영어 음성은 [CMU Flite](https://github.com/festvox/flite)로 합성했습니다. 음성 생성 코드는 [sound/](sound/)에 있습니다. 문제를 추가한 뒤에는 `python3 sound/mix.py --bank`로 새 무전 음성만 만들 수 있습니다. 지도와 섬 배경, 드론 이미지는 이 게임을 위해 생성했습니다. [art/provenance.json](art/provenance.json)에 프롬프트와 파일 체크섬을 기록했습니다. 각 제품의 상표권은 해당 권리자에게 있습니다. [Elastic 상표 사용 지침](https://www.elastic.co/legal/trademarks)도 참고하세요.

코드는 [MIT License](LICENSE)로 공개합니다.
