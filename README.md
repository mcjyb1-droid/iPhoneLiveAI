# iPhone Live AI

iPhone + AirPods로 쓰는 실시간 통역 웹앱 (Gemini Live API)

- **대면 통역**: 차례 버튼 없이 양방향 자동 통역. 상대 말은 내 언어로 AirPods에, 내 말의 번역은 화면에 크게 표시
- **방송 번역**: TV·강연 소리를 계속 듣고 원래 언어를 자동으로 알아내 번역해서 AirPods로 + 자막
- **Gemini Live**: 말로 대화, 끼어들기 가능, 구글 검색 옵션

## 사용
1. https://mcjyb1-droid.github.io/iPhoneLiveAI/ 를 iPhone Safari로 열기 (공유 → 홈 화면에 추가 권장)
2. ⚙︎ 설정에 Gemini API 키 입력 (aistudio.google.com)
3. AirPods 연결 → 탭 선택 → 시작 → 마이크 허용

## 마이크 모드 (대면 통역·방송 번역)
- 공통: iPhone 통화용 음성 처리는 끄고(녹음 끊김 방지) 앱에서 필터·압축 처리
- **표준**: 목소리 대역 + 압축 — 조용한 곳 대화
- **소음 많은 곳**: 좁은 목소리 대역 + 강한 압축 — 식당·거리
- **원음**: 넓은 대역 + 증폭(⚙︎에서 배수 조절) — TV·스피커·먼 소리
- 각 화면의 **마이크 테스트**로 5초 녹음 후 재생해 확인

## 모델
- 대면 통역(기본): `gemini-4-live` 연결 1개로 양방향 통역 / 선택: `gemini-4-live-translate` 연결 2개
- 방송: `gemini-4-live-translate`
- 대화: `gemini-4-live`
- 설정에서 모델 이름 변경 가능

## 파일
- `index.html` 앱 전체
- `worklet.js` 마이크 소리를 16kHz PCM으로 변환
- `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `manifest.webmanifest` 홈 화면 아이콘·앱 정보

Code & Design by mcjyb1@gmail.com 20261212
