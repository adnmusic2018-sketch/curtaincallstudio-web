# CURTAIN CALL STUDIO — 공식 웹사이트

커튼콜 스튜디오(운영: 에이디엔뮤직)의 공식 홈페이지입니다.
틱톡 라이브 9:16 실시간 리액션 영상과 웨딩 AI 모션 영상 두 트랙을 소개하고, 단가·제작 과정·B2B 제휴 문의를 한 페이지에 담았습니다.

## 구성

```
index.html                 한 페이지 사이트 (KR 기본)
assets/css/style.css       디자인 (오프화이트 · 딥잉크 · 브릭 포인트)
assets/js/site.js          KR·EN·JP 사전 전환 + 헤더·카드 호버·복사·리빌
assets/img/                포트폴리오 프레임(WebP) · OG 이미지 · 파비콘
robots.txt, sitemap.xml
```

- 폰트: Pretendard(jsDelivr) · Noto Serif KR/JP(Google Fonts) — CDN이 막히면 시스템 폰트로 대체됩니다.
- 이미지: 최종 렌더 mp4에서 프레임을 뽑아 WebP로 최적화(약 1.1MB). 모든 작업물에 `SAMPLE · CURTAIN CALL` 표기.
- 다국어: 헤더 우측 `KR | EN | JP`. 선택값은 localStorage에 저장되고 `<html lang>`, `<title>`, `meta description`, `og:*`도 함께 바뀝니다.

## 로컬 확인

`index.html`을 브라우저로 열면 됩니다. (별도 빌드 없음)

## GitHub Pages

Pages는 **`gh-pages` 브랜치(root)** 를 배포 소스로 사용합니다.
(`gh-pages` 브랜치 푸시로 자동 활성화됨 — GitHub 앱 토큰에 `pages` 권한이 없어 API로는 켤 수 없었습니다.)

수정 사항을 반영할 때:

    git push origin main
    git push origin main:gh-pages

또는 Settings → Pages에서 Source를 `Deploy from a branch` → `main` / `/ (root)`로 바꿔도 됩니다.

- 현재 주소: https://adnmusic2018-sketch.github.io/curtaincallstudio-web/
- **CNAME 파일은 넣지 않았습니다.** 도메인 연결 시점에 추가하세요.

## 도메인(curtaincallstudio.com) 연결 시 할 일

1. 도메인 등록업체 DNS에 GitHub Pages 레코드 추가
   - A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME: `www` → `adnmusic2018-sketch.github.io`
2. 저장소에 `curtaincallstudio.com` 내용의 `CNAME` 파일 추가 (또는 Settings → Pages → Custom domain)
3. `Enforce HTTPS` 체크
4. 아래 값을 새 도메인으로 교체
   - `index.html`의 `link rel=canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`·`image`
   - `robots.txt`의 `Sitemap:`, `sitemap.xml`의 `loc`
5. 도메인 구매 시 Framer(adnmusic.framer.website) → 새 사이트로 링크 교체

## 단가 기준

`work/curtaincall_pamphlet/build.py` · `커튼콜스튜디오_세팅_요약_20261128.md`(확정 단가 #6035)와 동일하게 맞췄습니다.
금액을 바꿀 때는 `index.html`(기본 KR 문구)과 `assets/js/site.js`의 `ko`/`en`/`ja` 사전을 함께 고쳐 주세요.
