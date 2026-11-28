# CURTAIN CALL STUDIO — 공식 웹사이트 (v2)

커튼콜 스튜디오(운영: 에이디엔뮤직)의 공식 홈페이지입니다.
틱톡 라이브 9:16 실시간 리액션 영상과 웨딩 AI 모션 영상을 소개하고, 작품·단가·제작 과정·B2B 문의를 한 페이지에 담았습니다.

## v2 디자인 방향 — "cinema first"

v1의 오프화이트 종이·브릭 레드 바·표 나열 느낌을 버리고, 실제 영상 프로덕션 스튜디오(Buck, Ordinary Folk, NotReal, Dylan Simpson Films)를 벤치마크해
**무빙 이미지가 먼저 나오는 다크 시네마 사이트**로 다시 만들었습니다. 자세한 벤치마크 포인트는 `work/cc_v2/benchmark.md` 참고.

- 팔레트: `#0A0A0B` 잉크 · `#F3EFE8` 본 · `#D8492F` 커튼 레드 · `#C9A176` 웨딩 앰버
- 디스플레이: KR/JP `Noto Serif KR·JP`, EN `Cormorant Garamond` (html[lang]에 따라 자동 전환)
- 본문: Pretendard, 라벨은 자간 넓은 대문자
- 구성: 히어로 필름 → 마퀴 → WHY → 01 TikTok → 02 Wedding → 03 Price → 04 Process → 05 FAQ → 06 Contact

## 구성

```
index.html                 한 페이지 사이트 (KR 기본)
assets/css/style.css       다크 시네마 디자인 시스템
assets/js/site.js          KR·EN·JP 사전 전환 + 영상 재생 관리 + 복사 + 리빌
assets/video/              무음 오토플레이 루프 클립 5개 (합계 2.4MB)
assets/img/poster/         각 클립의 포스터 프레임(WebP)
assets/img/work/           작품 스틸(WebP) · wall/ 히어로 보조 컷
assets/img/og.jpg          OG 이미지(1200×630)
robots.txt, sitemap.xml
```

### 영상 클립

| 파일 | 원본 | 길이/규격 | 용량 |
|---|---|---|---|
| `hero.mp4` | 커튼콜_WED01_리빙스냅_수정본_20초 | 7초 · 1280×720 | 0.89MB |
| `tt-neon.mp4` | 커튼콜_MVP04_네온보스_15초 | 4.6초 · 540×960 | 0.42MB |
| `tt-royal.mp4` | 커튼콜_MVP05_로열프린세스_15초 | 4.6초 · 540×960 | 0.38MB |
| `tt-gift.mp4` | 커튼콜_MVP06_기프트폭격_15초 | 4.6초 · 540×960 | 0.39MB |
| `wed-cinematic.mp4` | 커튼콜_WED03_시네마틱로맨스_수정본_20초 | 6초 · 960×540 | 0.47MB |

- 모두 무음 · 루프 · `playsinline`이며, 화면에 들어올 때만 재생되고 벗어나면 멈춥니다(IntersectionObserver).
- 히어로/웨딩 필름에는 일시정지 버튼이 있고, `prefers-reduced-motion` 환경에서는 자동재생을 끄고 포스터만 보여줍니다.
- 화면 위에는 항상 `SAMPLE · CURTAIN CALL` 배지가 올라갑니다.
- 클립을 다시 만들 때: 원본 mp4에서 `ffmpeg -ss {시작} -t {길이} -an -vf scale=... -crf 30 -movflags +faststart` (포스터는 같은 시점 프레임을 WebP로).

## 가격 표기 규칙

**모든 금액 바로 옆에 `(부가세 별도)`**를 붙입니다. `data-i18n="vat"` span이 그 역할을 하며 EN은 `(VAT excluded)`, JP는 `（税別）`.
금액이 문장 안에 들어가는 경우(수정 추가금, B2B 정가·편당가, 옵션 안내문)도 문장 끝에 `(부가세 별도)`를 명시합니다.
금액을 바꿀 때는 `index.html`(기본 KR 문구)과 `assets/js/site.js`의 `ko`/`en`/`ja` 사전을 함께 고쳐 주세요.

## 로컬 확인

`index.html`을 브라우저로 열면 됩니다. (별도 빌드 없음)

## GitHub Pages

Pages는 **`gh-pages` 브랜치(root)** 를 배포 소스로 사용합니다.

    git push origin main
    git push origin main:gh-pages

- 현재 주소: **https://curtaincallstudio.com/** (Cloudflare Registrar 등록 · 2026-11-28, 만료 2027-11-28)

## 도메인 연결 상태 (2026-11-28 완료)

- DNS (Cloudflare, 두 레코드 모두 **DNS only / 프록시 OFF**)
   - A `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME `www` → `adnmusic2018-sketch.github.io`
- 저장소 `CNAME` 파일 = `curtaincallstudio.com` (푸시하면 Pages 커스텀 도메인이 그 값으로 설정됨)
- Pages: Custom domain `curtaincallstudio.com`, DNS check successful, **Enforce HTTPS ON**, 인증서(Let's Encrypt) 발급 완료
- canonical·og:url·og:image·twitter:image·JSON-LD, `robots.txt`, `sitemap.xml` 모두 `https://curtaincallstudio.com/` 기준으로 교체됨
- `www` 접속과 `http` 접속은 각각 `https://curtaincallstudio.com/`로 301
- 남은 것: Framer(adnmusic.framer.website) 등 외부 링크 교체

## 단가 기준

`work/curtaincall_pamphlet/build.py` · `커튼콜스튜디오_세팅_요약_20261128.md`(확정 단가 #6035)와 동일하게 맞췄습니다.
