# Milkyway Mongolia 대만 사이트

몽골 여행사 고객용 사이트(중국어 번체, zh-TW). 일본 사이트 코드를 복사해 2027-01-01 에 시작했다. 디자인은 일본 사이트와 같게 유지한다.

- **이 저장소는 공개다.** 비밀번호 · 키 · 고객 정보 · 개인 메일 · 데이터베이스 내용을 절대 올리지 않는다. 비밀 값은 Cloudflare 설정의 환경 변수에만 둔다.
- 데이터베이스(D1)와 사진 창고(R2)는 대만 전용이다. 일본 사이트의 것을 연결하지 않는다.
- 고객 화면 글은 대만식 번체. 일본어 · 중국 대륙 용어를 쓰지 않는다. 관리자 화면은 한국어.
- 글꼴: Pretendard(한글 · 영문 · 숫자) + Noto Sans TC(한자) + Montserrat(금액 등 숫자).
- 기간 표기는 「4天3夜」. 코드가 이 모양을 읽으므로 바꾸지 말 것(productTitle.ts, autoRoute.ts, matesData.ts).
- 사진: 우리 창고에 없으면 `functions/api/images/[...path].ts` 가 일본 사이트의 공개 사진을 한 번 읽어 와 저장한다.
- 공개 전이라 `public/robots.txt` 가 검색을 막고 있다. 사이트 주소는 `milkywaymongolia-tw.com`(아직 연결 전, 시험 주소는 `milkyway-tw.pages.dev`).
- 화면을 추가하면 `functions/lib/appRoutes.json` 에도 넣는다(`npm run build` 가 검사).
