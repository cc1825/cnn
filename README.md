# 데일리 모닝 CNN — 오늘의 다섯 가지 (영어공부 웹앱)

CNN 팟캐스트 **5 Things**의 실제 에피소드 오디오와 전체 대본으로 만든 영어 학습 웹앱입니다.
종이 신문 에디토리얼 톤(크림색 지면 · 홍색 번호 · Bodoni/Hahmlet)을 그대로 쓰고, 문장마다 실제 앵커 목소리로
구간 재생되고, 청크 단위로 영·한이 같은 색으로 켜지고, 모든 단어를 탭해 뜻을 보고 단어장에 담을 수 있습니다.
날짜 양옆 `◀` `▶`로 지난 에피소드까지 오갑니다. 홈 화면에 추가하면 **데일리 모닝 CNN**으로 열립니다(PWA).

## 에피소드 (실제 소스)

`data.js`의 `window.EPISODES`에 **최신순 3편**이 들어 있습니다.

| 항목 | 2026-12-08 (최신) | 2026-12-07 | 2026-12-04 |
|---|---|---|---|
| 프로그램 | CNN 5 Things (CNN Podcasts) | 〃 | 〃 |
| 에피소드 | **AOC Sets Her Sights on the Senate** | **Musk’s Mega-Merger Talks Fall Through** | **The US Lost 6,000 Jobs in November. What Happened?** |
| 발행 | 2026-12-08 (화) 16:44 UTC | 2026-12-07 (월) 22:24 UTC | 2026-12-04 (금) 17:07 UTC |
| 길이 | 8분 38초 (518.1s, 브라우저 수신본) | 9분 50초 (590.1s) | 7분 48초 (468.2s) |
| 진행 | David Rind (게스트: David Goldman / 인터뷰 녹음: Ocasio-Cortez, Zelensky) | Afoma DK (게스트: John Fritze, David Goldman / 인터뷰 녹음: Chris McCatton 외) | David Rind (게스트: Rana Foroohar, Claire Sebastian / 인터뷰 녹음: Trump) |
| 구성 | 6섹션·58문장·159청크 | 6섹션·67문장·203청크 | 6섹션·57문장·141청크 |
| 오디오 | `…traffic.megaphone.fm/WMHY5536284173.mp3` | `…traffic.megaphone.fm/WMHY4615456001.mp3` | `…traffic.megaphone.fm/WMHY6003992776.mp3` |
| 폴백 오디오 | `https://dcs-cached.megaphone.fm/WMHY5536284173.mp3` | `https://dcs-cached.megaphone.fm/WMHY4615456001.mp3` | `https://dcs-cached.megaphone.fm/WMHY6003992776.mp3` |
| 원본 페이지 | https://www.cnn.com/audio/podcasts/5-things/episodes/aoc-sets-her-sights-on-the-senate-1 | https://www.cnn.com/audio/podcasts/5-things/episodes/5d56c8a2-b04d-11f0-a7a7-d368d3494ea3 | https://www.cnn.com/audio/podcasts/5-things/episodes/a88e6a32-b04d-11f0-b754-b7a1a78b6b2c |
| RSS | https://feeds.megaphone.fm/WMHY2007701094 | 〃 | 〃 |

오디오 URL은 리다이렉트되지만 **`Accept-Ranges: bytes` + `Access-Control-Allow-Origin: *`** 로 응답해
`<audio>` 로드·`duration`·구간 `seek` 가 모두 브라우저에서 그대로 동작합니다(프록시 불필요).

**광고 구성은 기기마다, 몇 시간 단위로 바뀝니다.** 같은 URL이라도 프리롤·중간·엔딩 광고가 달라져 전체 길이와 본문 위치가 이동합니다
(2026-12-09 실측: 12-08은 프리롤 30.3초·중간 33.6초, 12-07은 프리롤 1.4초·중간 62.1초, 12-04는 프리롤 0.9초·중간 62.6초 — 회차마다·기기마다 다르다).
그래서 **`data.js`의 문장 시각은 광고를 뺀 본문 기준**입니다(`preBase`·`midBase`·`midAt`·`midAfterSec` 로 기준 음원의 광고 구조를 함께 적어 둡니다).
앱은 실행 중에 실제 받은 음원에서 **본문 첫 문장과 중간 광고 뒤 첫 문장의 소리 지문**(`align.anchors`, 4초 RMS)을 찾아
`pre`(프리롤 길이)·`mid`(중간 광고 길이)를 구하고, 그 차이만큼 문장 시각을 옮깁니다(`index.html`의 `ensureAds`/`realTime`/`bodyTime`).
지문은 `x-megaphone-payload-2` 헤더 대신 씁니다 — CORS `Access-Control-Expose-Headers` 가 없어 브라우저 JS 가 그 헤더를 읽을 수 없습니다(2026-12-09 확인).
프리롤은 약 0.7MB, 중간 광고는 필요할 때 한 번 더 받아 `localStorage` 에 변형(duration)별로 남기므로 같은 변형에서는 다시 계산하지 않습니다.
지문을 못 찾으면(네트워크·디코드 실패) `preBase`/`midBase` 기준으로 재생합니다.

### 대본과 타임스탬프를 만든 방법

1. 공개된 에피소드 대본(팟캐스트 트랜스크립트 아카이브)으로 **문장 내용**을 잡았습니다.
2. 실제 MP3를 받아 **faster-whisper(small.en)로 단어 단위 타임스탬프**를 뽑고, 작성한 문장을
   ASR 단어열에 정렬(difflib)해 **문장별 start/end 초**를 계산했습니다.
3. **문장 시작은 발화 시작 0.30초 앞**으로 잡습니다(직전 문장과 겹치지 않게, 붙어 있는 문장은 직전 문장의 끝을 살짝 당겨 자리를 만듭니다 — 플레이어가 `end+0.3`초에서 멈추므로 직전 문장 꼬리는 그대로 들립니다). 세 편 모두 0.28~0.30초 여유임을 `score_starts.py`로 확인했습니다.
   VAD를 켠 whisper는 첫 단어를 100~250ms 늦게 잡는 일이 있어 그대로 쓰면 `▶ 듣기`에서 첫 음절이 잘립니다. 이 규칙은 `build/align_ep3.py` 안에 있습니다.
4. 청크(의미 덩어리)별 시각은 문장 구간 안에서 글자 길이 비례로 배분합니다(±0.3초 수준).
5. 광고는 대본에서 제외하고, 기준 음원의 광고 경계를 `preBase`·`midBase`·`midAt`·`midAfterSec` 로만 남겼습니다. 앱이 기기별 실제 광고 길이를 찾아 자동으로 건너뜁니다.
6. **광고는 받는 클라이언트마다 다르게 삽입됩니다.** 그래서 타임스탬프는 기준 음원(브라우저 UA로 받은 파일)에서 만들고, 앱이 실행 중에 그 기기가 받은 음원에서 지문을 찾아 보정합니다. 기준 음원과 다른 변형이 와도 본문 위치는 지문으로 정확히 잡힙니다(2026-12-09 실측: 세 회차 모두 0.05초 이내).

전체 대본은 에피소드마다 **6개 섹션**(오프닝 00 + 뉴스 01–05)입니다.
- 2026-12-08: 58문장 — 오카시오-코르테스의 상원 출마 선언, 마이크로소프트의 AI 금지 경고(데이비드 골드먼), 트럼프의 셧다운 위협에 대한 젤렌스키의 답, 벨기에 하렌 교도소 탈옥, 마라이어 캐리의 슈퍼볼 애국가.
- 2026-12-07: 67문장 — 대법원 부모 권리, 테슬라–스페이스X 합병, 샌안토니오 ICE 총격, 브루클린 지하철 살인 사건, MH370 재수색.
- 2026-12-04: 57문장 — 11월 고용보고서(라나 포루하르), 존 볼턴 선고, 트럼프의 젠슨 황 발언, 러시아 사로프 연구소 사고(클레어 세바스티안), 중국 휴머노이드 로봇 윤리 규칙.

## 파일

```
index.html        앱 전체 (화면·플레이어·단어장 로직이 한 파일 안에) + PWA 메타·manifest 링크
data.js           에피소드 아카이브 — window.EPISODES = [ … ] (최신순 3편 · 6섹션 58/67/57문장 · 1,207단어 사전)
manifest.webmanifest  홈 화면 앱 설정 (이름 데일리 모닝 CNN · standalone · 테마 #CC0000)
icon-180.png · icon-192.png · icon-512.png   앱 아이콘 (CNN 톤 빨강 #CC0000 + 흰색 CNN 레터링)
sheets-sync.js    내 단어장 ↔ Google 시트 동기화 (GitHub Pages 판 전용, 미니앱에는 없음)
build/            콘텐츠 소스와 생성 스크립트 (저장소에는 올리지 않음)
  transcript.py   〃 2026-12-07 대본·청크·한국어 직독직해 원본
  transcript_1204.py  2026-12-04 대본·청크·한국어 직독직해 원본
  transcript_1208.py  2026-12-08 대본·청크·한국어 직독직해 원본
  words_a_l.py, words_m_z.py, words_1204.py, words_1208.py   단어 사전(품사·뜻·문맥)
  align.py, align_ep.py   ASR 단어열 정렬 → aligned*.json (align_ep은 모듈·파일 인자)
  make_data.py, make_data2.py, make_data3.py   data.js 생성 (사전 누락 검사 포함 · EPISODES 배열)
  asr_small.json, asr_1204.json   ASR 단어 타임스탬프
  asr_ep1204.py   whisper(단어 단위) ASR 실행 스크립트
  sync_miniapp.py data.js·index.html → 미니앱 판(외부 링크·Google 시트 블록 제거, 오디오 episode.mp3)
test_mobile.py    Playwright 390×844 검증 (날짜 화살표·에피소드 전환·단어장 오디오 포함)
test_local.py     다섯 가지 개선 로컬 검증 (말하기 섹션·뜻 수정·스와이프 닫기·바 간격·자동 정렬)
test_align.py     음원 자동 정렬 검증 (미사용 섹션 지문과 적용 오프셋 대조)
shots_live.py     라이브/로컬 스크린샷과 `▶ 듣기` seek 확인 (390×844 · 1280×800)
build/align_ep3.py   문장 정렬 (광고 끼임·뭉개진 인터뷰 대응 + 앞머리 여유 0.3초)
build/make_data6.py  data.js 생성 (본문 기준 시각 · preBase/midBase/midAt · 지문 2개)
build/asr_chunked.py  겹쳐 자른 창으로 단어 타임스탬프를 뽑는다(긴 대화에서 whisper가 10~30초를 통째로 빠뜨리는 것 방지)
build/verify_starts.py  문장 시작을 ASR 두 벌과 대조 · 겹침 0건 확인
build/probeAnchor 함수 (index.html)  실제 받은 음원에서 임의 지문 위치를 재는 진단용
build/make_idioms.py   숙어·구동사·관용표현 목록 생성 (에피소드당 10~15개, 문장 안 존재 검사)
build/score_starts.py  정렬 결과를 ASR 단어 시각과 대조해 오차 보고
test_desktop.py   Playwright 1280×800 검증
test_sheets.py    Playwright Google 시트 동기화 검증 (가짜 GIS·Drive·Sheets 응답 · drive.file 단독 스코프 확인)
live_check2.py    2편 날짜 탐색·교차 에피소드 단어장 재생 검증 (라이브 URL 인자)
test_miniapp.py   미니앱 판 검증 (외부 요청 0 · episode.mp3 재생·구간 이동)
shot-home.png / shot-study.png / shot-vocab.png   모바일 스크린샷
shot-desktop-home.png / shot-desktop-study.png    데스크톱 스크린샷
```

미니앱 판은 `../cnn-daily-miniapp/`(index.html · data.js · episode.mp3)에 있고, `python3 build/sync_miniapp.py`로 다시 만든다.

## 로컬 실행

```bash
cd work/cnn-5things-app
python3 -m http.server 8099
# http://127.0.0.1:8099/index.html
```

빌드 도구·번들러가 없는 정적 파일이므로 서버 없이 `index.html`을 열어도 대부분 동작합니다
(오디오는 외부 URL, 단어장은 localStorage).

## 배포 (GitHub Pages)

**라이브: https://cc1825.github.io/cnn/** — `cc1825/cnn` 저장소 `main` 브랜치 루트, GitHub Pages(main · `/`).

저장소에는 정적 프로덕션 파일만 올립니다.

```
index.html  data.js  sheets-sync.js  manifest.webmanifest  icon-180.png  icon-192.png  icon-512.png  README.md  .nojekyll
```

`build/`·테스트 스크립트·스크린샷은 저장소에 넣지 않습니다(로컬 작업 폴더에만 있음).
빌드 명령이 없는 정적 사이트라 푸시하면 그대로 서빙되고, `main`에 푸시할 때마다 자동으로 다시 배포됩니다.

## 기능

- **에피소드 아카이브 (날짜 탐색)**: 마스트헤드 날짜 양옆의 `◀` `▶` 세모 버튼으로 지난/다음 날짜 에피소드로 넘어갑니다.
  현재 **2편**(2026-12-07 최신 · 2026-12-04 직전)이 들어 있어 첫 화면은 `◀`만 켜지고, 직전 에피소드에서는 `▶`만 켜집니다.
  날짜·부제·토픽·음원(`src`)이 한 번에 바뀌고 `2 / 2` 위치가 표시됩니다. `data.js`의 `window.EPISODES` 배열(최신순)에 객체를 더하면 그대로 늘어납니다. 지난 날짜의 `들은 토픽`은 따로 기록됩니다.
- **홈 화면 앱(PWA)**: `manifest.webmanifest`(이름/짧은 이름 **데일리 모닝 CNN**, `standalone`, `start_url: ./`, 테마 `#CC0000`, 배경 `#faf7f2`)와
  `apple-mobile-web-app-*` 메타·`apple-touch-icon`·PNG 아이콘(180/192/512)으로 홈 화면에 추가해 앱처럼 열립니다. 아이콘은 CNN 톤의 빨강(#CC0000) 바탕에 흰 CNN 레터링입니다.
- **미니 플레이어(하단 고정)**: 재생/일시정지, −5초/+5초, 배속 0.8x·1.0x·1.2x, 진행바(클릭 seek), 현재/전체 시간.
  첫 재생 시 프리롤 광고(0:32)는 자동으로 건너뜁니다. 마지막 위치는 기기에 저장돼 이어 듣습니다.
- **문장별 `▶ 듣기`**: 해당 문장 시작 지점으로 이동해 재생하고 문장 끝에서 자동 정지.
  문장 시작은 **발화 시작 0.30초 앞**(실측 0.28~0.30초)이라 첫 음절이 잘리지 않습니다.
  재생 중인 문장은 종이색 음영과 붉은 번호로 표시되고, 청크가 시간에 따라 차례로 켜집니다.
- **말하기 연습(Nuance Labs)**: 오늘의 에피소드에서 가장 내용이 많은 토픽 4개를 골라(그 토픽에서만 자주 쓰인 단어 TF-IDF 순) 핵심 단어·뜻 4개씩 보여 주고,
  `Nuance Labs에서 말하기 연습 →`(https://app.nuancelabs.ai/) 버튼과 `주제·단어 복사` 버튼을 둘다. 다 들었는지에 따라 안내 문구가 바뀝니다.
- **숙어는 한 덩어리로**: `set off`, `fall through`, `on the run` 처럼 숙어로 쓰인 구간은 단어로 쪼개지 않고 하나의 탭 대상으로 그립니다(옅은 밑줄 + `∗`). 누르면 그 숙어의 뜻만 뜨고 `이 숙어 담기`로 통째로 단어장에 들어갑니다. 에피소드당 10~15개만 골라 화면을 어지럽히지 않습니다(`build/make_idioms.py`).
- **문맥 뜻 보강**: 기본 사전 뜻이 그 문장과 어긋나는 단어는 에피소드별 `ctx` 뜻으로 보여 줍니다. 그래도 다르면 `내 단어장` 카드에서 뜻을 눌러 고칠 수 있습니다(시트 `mean` 열까지 동기화).
- **단어 시트 스와이프 닫기**: 시트를 아래로 끌어(70px 이상) 닫습니다. 닫기 버튼·바깥 탭, 손잡이 마우스 드래그도 그대로 동작합니다.
- **하단 바 간격 0**: 재생 바와 탭 바를 `.docks` 한 덩어리로 묶어 화면 아래에 딱 붙입니다(중간에 뜨는 틈 없음).
- **광고 자동 스킵 + 기기별 시점 보정**: 실제 받은 음원에서 프리롤·중간 광고 길이를 지문으로 찾아, 시작 광고는 재생하자마자 건너뛰고 중간 광고는 재생 중에 자동으로 넘깁니다. 문장 시각·단어장 `▶ 문장 듣기`도 그 기기의 광고 길이를 더해 정확한 발음 지점에서 시작합니다(위 ⬛ 참고).
- **청크 1:1 색 연동**: 영어 청크 막대(▍)와 한국어 청크가 같은 팔레트(8색)를 쓰고, 어느 쪽을 눌러도
  양쪽이 동시에 켜집니다. 한국어 청크에는 옅은 색 밑줄이 늘 깔려 있어 짝이 바로 보입니다.
  재생이 문장을 지나가거나 멈추면 그 문장의 자동 하이라이트는 꺼지고, 일시정지 상태에서 직접 탭한 청크만 남습니다.
- **모든 단어 탭 → 뜻풀이 시트**: 두 에피소드의 고유 단어 **914개**(12-07: 573 · 12-04에서 341개 추가) 전부에 품사·한국어 뜻·문맥 설명. 예문은 그 단어가 나온 문장.
  사전에 없는 표기가 0건임을 빌드 검사와 테스트로 확인합니다(`window.__dictMiss` 비어 있음).
- **내 단어장(localStorage)**: 카드 오른쪽 위에 수집 날짜(`2026.12.08`), `공부 중`/`외움` 필터와 개수,
  `외웠어요 ✓`/`다시 공부`, 삭제, `뜻 가리기` 플래시카드 토글(카드를 누르면 열림), 예문 포함.
  단어를 담을 때 그 에피소드의 음원(`audio`)과 문장 구간(`t0`,`t1`)을 함께 저장하므로, 다른 날짜를 보다가도
  `▶ 문장 듣기`를 누르면 그 단어가 나온 원 방송 구간이 재생됩니다(다른 음원이면 `<audio>`의 `src`를 바꿔 재생).
- **Google 시트 동기화 (선택)**: `내 단어장` 위 `Google 시트 연결` 버튼 → Google 로그인 → 내 드라이브에
  `CNN 5 Things 단어장` 스프레드시트를 찾거나 만들어 단어를 표로 저장합니다.
  단어 추가·`외웠어요/다시 공부`·삭제 때 잠시 뒤 자동으로 병합·저장되고, 다른 기기에서 로그인하면 시트의 단어를 받아
  이 기기 단어장과 합칩니다(같은 단어는 `updatedAt`이 새 쪽, 지운 단어는 `_deleted` 탭의 표시로 되살아나지 않음).
  표 열: `word·display·pos·mean·note·ex·audio·t0·t1·added·status·updatedAt`. 수동 `지금 동기화`·`시트 열기`·`연결 해제` 제공.
  한 번 연결하면 그 사실(`sheetId`·마지막 저장)을 `localStorage`에 남기고, 새로고침·1시간 토큰 만료 뒤에는 GS `prompt:''`로 창 없이 토큰을 다시 받아 잇습니다.
  API가 401을 돌려주면 토큰을 버리고 조용히 새로 받아 같은 요청을 한 번 더 보냅니다. 그마저 막힐 때만 `Google 다시 연결` 버튼이 나옵니다.
- **광고 안내**: 중간 광고 뒤 첫 토픽(04) 상단에 그 기기 음원의 중간 광고 구간과 `광고 건너뛰기 →` 버튼을 보여 줍니다(길이는 기기마다 달라 실행 중에 채워집니다).

## 검증 결과 (Playwright, 최종 실행 ALL PASS)

390×844 모바일 · 1280×800 데스크톱 · 390×844 미니앱 판 · Google 시트 동기화(가짜 응답):

- `NEWS IN FIVE, LEARNED IN ENGLISH` 줄이 DOM·화면 어디에도 없음
- 날짜 양옆 `◀` `▶` 버튼: 390/1280 모두 날짜와 겹침·넘침 없이 같은 줄에 놓이고, 첫 화면(2026-12-07)은 `◀` 활성·`▶` 비활성
- `◀` 클릭 → 날짜·부제·토픽·음원(`WMHY6003992776.mp3`)이 즉시 바뀌고 `▶` 활성·`◀` 비활성, `2 / 2` 표시
- 2026-12-04 음원: readyState 4, duration 469.7s, 문장 `▶ 듣기`가 그 문장 시작(341.26s)으로 seek해 재생
- 직전 에피소드에서 담은 단어가 `ep=2026-12-04`·그 에피소드 음원·`t0/t1`을 저장 → 12-07로 돌아와 단어장에서 `▶ 문장 듣기`를 누르면 `src`가 12-04 음원으로 바뀌어 그 구간(349.52s~)을 재생
- 실제 MP3 `<audio>` readyState 4, 재생·구간 이동 정상, 배속 0.8/1.0/1.2 전환 정상
- 문장 `▶ 듣기` → 해당 초로 seek(±2s) 후 재생, 문장 끝 자동 정지
- 청크 클릭 시 영어/한국어 동일 인덱스 활성, 한국어 청크 클릭도 영어 청크를 켬
- 재생 중인 문장만 자동 하이라이트되고, 다음 문장으로 넘어가거나 문장이 끝나 멈추면 사라짐(일시정지 중 직접 탭한 청크는 유지)
- 6개 토픽 전환 + 총 67문장, 모든 단어 뜻 조회 성공(미해결 0)
- 단어장: 담기 → `ep`·`audio`·`t0`·`t1` 저장 → `2026.12.08` 표시 → `외움` 이동/복귀 → 필터 → 뜻 가리기/열기 → 새로고침 후 유지
- 단어장 `▶ 문장 듣기`: 같은 에피소드면 기존 `<audio>`로, 다른 날짜를 보는 중이면 `src`를 그 에피소드 음원으로 바꿔 `t0~t1` 재생 (2편 실데이터로 12-04 ↔ 12-07 양방향 확인)
- Google 시트: 권한 요청이 `drive.file` 하나뿐임을 확인(`PASS OAuth scope is drive.file only`) · 연결 → `CNN 5 Things 단어장` 생성(`단어장` 탭 + 숨김 `_deleted` 탭, 머리글 12열) → 단어 추가·`외움` 전환·다른 기기 단어 끌어오기·삭제(행 제거 + tombstone)까지 시트 값으로 확인
- 미니앱 판: 외부 요청 0건, `episode.mp3`(589.7s) 재생·구간 이동 정상, Google 시트 UI 없음
- 콘솔 에러 0건, 가로 넘침 0(`scrollWidth == innerWidth`)

## 메모

- **앱 이름**: 홈 화면(PWA)과 탭 제목은 **데일리 모닝 CNN**입니다(`<title>`·`apple-mobile-web-app-title`·manifest). 에피소드를 열면 제목이 `데일리 모닝 CNN — 2026.12.04 · 오늘의 다섯 가지`처럼 날짜를 붙입니다.
- 아이콘은 CNN 공식 로고를 복제한 것이 아니라 같은 톤(빨강 #CC0000 + 흰 굵은 CNN 레터링)으로 새로 그린 것입니다. iOS가 모서리를 알아서 둥글게 잘라 풀블리드 사각형으로 두었습니다.
- 대본은 학습 목적의 개인 사용을 전제로 앱 안에만 담았습니다. 외부 공개 배포 시 CNN 대본 인용 범위를 확인하세요.
- 고유명사 표기는 음성 기준(예: Isaguirre Cardoza, Liang Jie Tai, Chris McCatton)이며, 공식 표기와 다를 수 있습니다.
- **오디오 길이**: 팟캐스트 CDN이 요청마다 엔딩 광고를 동적으로 붙여 전체 길이가 달라집니다(12-07: 589.7↔612.5s, 12-04: 469.7s 안팎).
  12-07은 뉴스 본문 구간이 두 파일에서 초 단위로 같음을(10–530초 교차상관 0.0s) 확인했으므로 문장 타임스탬프는 그대로 유효하고,
  플레이어의 전체 시간만 실제 음원 길이(10:12 등)로 표시됩니다.
- **Google 시트 동기화**: Client ID는 다국어 놀이터와 같은 것을 쓰고(`cc1825.github.io` 승인됨), 권한은 `drive.file` 하나만 요청합니다(앱이 직접 만든 스프레드시트는 `drive.file`만으로 Sheets API 읽기/쓰기가 됩니다 — 추가 인증 요구를 피하려고 `spreadsheets` 스코프를 뺐습니다).
  실제 로그인은 승인된 출처에서만 되므로 로컬 `127.0.0.1` 테스트에서는 가짜 GIS·API 응답으로 흐름만 검증했습니다.
  OAuth 동의 화면이 '테스트' 상태면 등록한 테스트 사용자만 로그인됩니다.
- **에피소드 추가하기**: 새 날짜 대본을 `build/transcript_<날짜>.py`로 쓰고(청크 영·한 1:1), MP3를 브라우저 UA로 받아(`build/fetch_ep.py`)
  `python3 build/asr_ep1204.py <mp3> build/asr_<날짜>.json`로 단어 타임스탬프를 뽑은 뒤
  `python3 build/align_ep3.py transcript_<날짜> build/asr_<날짜>.json build/aligned_<날짜>.json`로 정렬합니다(앞머리 0.3초 여유가 여기서 붙습니다).
  새 단어는 `build/words_1204.py` 같은 모듈에 (품사, 뜻, 문맥)으로 채우고 `build/make_data6.py`에 에피소드를 넣어
  `python3 build/make_data6.py <audio_map.json>`로 `data.js`를 다시 만듭니다(본문 기준 시각 + 프리롤/중간 광고 구조 + 지문 2개까지 한 번에).
  정렬 결과는 `python3 build/score_starts.py ../data.js <asr...>`로 ASR 단어 시각과 대조해 확인합니다(기대값: 모든 문장 +0.28~+0.30초).
- 콘텐츠를 고칠 때: `build/transcript.py` 수정 → `python3 build/align_ep3.py ... && python3 build/make_data6.py ...`
- 정렬 확인: `python3 build/verify_starts.py build/aligned_<날짜>_final.json build/asr_<날짜>.json build/asr_<날짜>_64.json` (겹침 0, 1초 이상 어긋남 0).
