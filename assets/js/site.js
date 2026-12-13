/* ==========================================================================
   CURTAIN CALL STUDIO — site script (v2)
   1) KR·EN·JP dictionary        2) header / mobile menu
   3) hero & feature film toggle 4) in-view video playback
   5) still hover frames         6) email copy      7) scroll reveal
   ========================================================================== */

/* ------------------------------- 1. 사전 ---------------------------------- */
const DICT = {
  ko: {
    "standby.jump": "방송 대기 화면 보기",
    "standby.title": "맞춤 라이브 방송 대기 화면",
    "standby.desc": "본인 사진이나 기존 아바타를 바탕으로, 방송 콘셉트에 어울리는 캐릭터와 배경을 한 장면에 담습니다. 닉네임과 안내 문구를 넣어 방송 시작 대기나 자리비움 화면으로 제작할 수 있습니다.",
    "standby.note": "가상 아바타로 제작한 9:16 정지 시안입니다. 반복 영상과 가로 규격, MCN 단체 제작은 편수와 사용 환경을 확인한 뒤 견적을 안내합니다.",
    "standby.quote": "대기 화면 견적 문의",
    "standby.morning-cafe": "아침 카페",
    "standby.neon-studio": "네온 작업실",
    "standby.cloud-garden": "구름 정원",
    "standby.midnight-garage": "심야 개러지",
    "standby.retro-arcade": "레트로 아케이드",
    "standby.alpine-station": "설산 관측소",
    "a11y.skip": "본문으로 바로 가기",
    "a11y.menu": "메뉴",
    "brand.sub": "스튜디오 · 에이디엔뮤직",

    "nav.tiktok": "라이브 리액션",
    "nav.wedding": "웨딩 모션",
    "nav.pricing": "단가",
    "nav.process": "진행 과정",
    "nav.faq": "FAQ",
    "nav.contact": "견적 문의",

    "hero.label": "PORTFOLIO 2026 · 커튼콜 스튜디오",
    "hero.t1": "당신이 필요한 모든 영상 제작,",
    "hero.t2": "감사도 고마움도 행복도",
    "hero.t3": "커튼콜과 함께해요.",
    "hero.lead": "틱톡 후원 영상·틱톡 MVP 영상, 치지직·숲(SOOP) 후원 영상, 라방 대기 영상부터 AI 웨딩 영상·모바일 청첩장 영상까지 한 곳에서 완성합니다.",
    "hero.cta1": "작업물 보기",
    "hero.cta2": "단가 보기",
    "hero.meta1": "10년+ 현업 스튜디오 엔지니어·프로듀서",
    "new.mcn": "최신 후원 감사영상",
    "new.wed": "최신 웨딩 영상",
    "new.older": "기존 샘플 보기",
    "new.note": "움직임과 장면 전환을 비교하기 쉽도록 같은 유형의 샘플에는 공통 배경음악을 사용했습니다. 영상마다 방송 분위기나 웨딩 스토리에 맞춘 음악도 제작할 수 있습니다.",
    "new.m02": "천룡강림",
    "new.m01": "황제의 귀환",
    "new.m03": "불멸의 불사조",
    "new.m04": "천사의 축복",
    "new.m05": "다이아몬드 퀸",
    "new.m06": "심해의 지배자",
    "new.m07": "우주의 탄생",
    "new.m08": "마왕의 각성",
    "new.w01": "너를 처음 만난 날",
    "new.w02": "우리의 사계절",
    "new.w03": "어느 영화처럼",
    "new.w04": "오래된 사진첩",
    "new.w05": "오늘, 우리",
    "hero.meta2": "감사·웨딩 샘플 24편",
    "hero.meta3": "9:16 · 16:9 동시 대응",
    "hero.meta4": "전자세금계산서 발행",
    "hero.cap.k": "SELECTED WORK",
    "hero.cap.v": "TIKTOK MVP 04–10 · WEDDING 01–04 납품 스틸",
    "hero.pause": "영상 일시정지",
    "hero.play": "영상 재생",

    "why.label": "WHY CURTAIN CALL",
    "why.title": "같은 AI로도 결과가 갈리는 건, 프롬프트를 짜는 사람과 마지막 소리를 다듬는 사람이 다르기 때문입니다.",
    "why.body": "작곡·편곡·믹싱·마스터링을 해 온 스튜디오 엔지니어가 프롬프트를 설계하고, 스튜디오에서 사운드를 마감합니다. 3D 연출부터 자막 위치까지 라이브 화면 기준으로 확인한 뒤 납품합니다.",
    "p1.t": "사운드가 다릅니다",
    "p1.d": "작곡·편곡·믹싱·마스터링을 해 온 엔지니어가 직접 프롬프트를 설계하고, 스튜디오에서 사운드를 마감합니다.",
    "p2.t": "라이브 화면에 바로",
    "p2.d": "OBS·틱톡 라이브 스튜디오에 바로 띄우는 9:16 세로 규격. 닉네임과 자막이 잘리지 않는 위치에 배치합니다.",
    "p3.t": "프리셋 10종, 빠른 회전",
    "p3.d": "베이직은 완성된 프리셋 10종 중 하나를 고르고 닉네임·문구만 교체해 여러 편을 빠르게 돌릴 수 있습니다.",

    "badge.sample": "SAMPLE · CURTAIN CALL",
    "tk.label": "LIVE REACTION",
    "tk.title": "후원도 구독도,<br>화면이 먼저 반응합니다.",
    "tk.desc": "후원 규모와 채널 성격에 맞춰 콘셉트를 고릅니다. 틱톡 후원 영상(틱톡 MVP 영상)은 9:16 세로, 치지직·숲(SOOP)·트위치·유튜브 라이브 후원 영상은 16:9 가로로 맞춰 같은 방식으로 제작합니다. 방송 전후 화면에 쓰는 라방 대기 영상도 같은 규격으로 납품합니다.",
    "tk.where": "어디에 쓰나요?",
    "tk.badge1": "TikTok LIVE · 9:16 세로",
    "tk.badge2": "SOOP · 치지직 · Twitch · 16:9",
    "tk.badge3": "OBS · PRISM 실시간 송출",
    "tk.badge4": "방송 후 릴스 · 쇼츠 · 클립 박제",
    "tk.c1.n": "네온 보스", "tk.c1.s": "15초 · 3컷 · 시티 네온",
    "tk.c2.n": "로열 프린세스", "tk.c2.s": "15초 · 3컷 · 궁전 세레모니",
    "tk.c3.n": "기프트 폭격", "tk.c3.s": "15초 · 3컷 · 선물·트로피",
    "tk.c4.n": "불사조 피닉스", "tk.c4.s": "15초 · 3컷 · 화염 부활",
    "tk.c5.n": "해적왕 보물섬", "tk.c5.s": "15초 · 3컷 · 보물 상자",
    "tk.c6.n": "천사날개 수호신", "tk.c6.s": "15초 · 3컷 · 성광 날개",
    "tk.c7.n": "슈퍼스타 콘서트", "tk.c7.s": "15초 · 3컷 · 스타디움 조명",
    "tk.more.label": "CUSTOM",
    "tk.more.text": "채널 색에 맞는 콘셉트는 새로 제작합니다. 원하는 분위기와 방송 화면에 맞춰 연출을 설계합니다.",
    "tk.more.link": "시안 요청하기",

    "wd.label": "WEDDING MOTION",
    "wd.title": "사진 한 장,<br>그날의 공기로 돌아옵니다.",
    "wd.desc": "스냅 사진에 미세한 모션과 카메라 무빙을 입혀 다음 장면으로 자연스럽게 넘기는 웨딩 모션 영상. AI 웨딩 영상과 웨딩 식전 영상, 모바일 청첩장 영상으로 쓰이며, 스드메·본식스냅·플래너 업체 납품용으로 제작합니다.",
    "wd.c1.n": "리빙 스냅", "wd.c1.s": "20초 · 실사 스냅 미세 모션",
    "wd.c2.n": "아날로그 웨딩 필름", "wd.c2.s": "20초 · 필름 그레인 감성",
    "wd.c3.n": "시네마틱 로맨스", "wd.c3.s": "20초 · 영화적 카메라 무빙",
    "wd.c4.n": "3D 동화 웨딩", "wd.c4.s": "20초 · 동화풍 3D 모션",

    "pr.label": "PRICE",
    "pr.title": "단가와 구성",
    "pr.desc": "1편 기준, 무료 수정 횟수 포함. 표시된 모든 금액은 부가세 별도이며 전자세금계산서를 발행합니다.",
    "pr.pick": "MOST PICKED",
    "pr.vat": "표시된 모든 금액은 부가세 별도 · 전자세금계산서 발행 가능",
    "vat": "(부가세 별도)",

    "tkA.name": "A · 라이브 후원·구독 리액션",
    "tkA.sub": "TikTok · SOOP · 치지직 · Twitch · YouTube Live",
    "tkA.r1.n": "베이직", "tkA.r1.s": "15초(3컷) · 프리셋 10종 중 택 1 · 닉네임·문구 교체", "tkA.r1.r": "수정 1회 무료 · 추가 15,000원 (부가세 별도)", "tkA.r1.p": "49,000원",
    "tkA.r2.n": "스탠다드", "tkA.r2.s": "15초(3컷) · 맞춤 연출", "tkA.r2.r": "수정 2회 무료 · 추가 20,000원 (부가세 별도)", "tkA.r2.p": "79,000원",
    "tkA.r3.n": "프리미엄", "tkA.r3.s": "25초(5컷) · 풀커스텀 · AI 맞춤 BGM 포함", "tkA.r3.r": "수정 5회 무료 · 추가 25,000원 (부가세 별도)", "tkA.r3.p": "119,000원",
    "tkA.ext.k": "길이 연장 · +5초(1컷)당", "tkA.ext.v": "15,000원",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "에이전시 B2B 10편 패키지",
    "tkB2B.desc": "스탠다드(15초 맞춤) 10편 기준 · 정가 79,000원에서 25% 할인 (편당 59,000원, 부가세 별도)",
    "tkB2B.alt": "베이직 10편 390,000원 · 프리미엄 10편 890,000원 별도 협의 · 수정 1회 기준(추가 수정 별도) — 전 금액 부가세 별도",
    "tkB2B.price": "590,000원",
    "tkB2B.cap": "10편 기준",

    "snd.c1.k": "AI 맞춤 BGM · 라이트", "snd.c1.v": "19,000원",
    "snd.c2.k": "AI 맞춤 BGM · 표준", "snd.c2.v": "29,000원",
    "snd.c3.k": "보컬 훅 테마송", "snd.c3.v": "49,000원",
    "snd.c4.k": "사연 작사 보컬곡", "snd.c4.v": "79,000원",
    "snd.note": "베이직·스탠다드에 AI 맞춤 BGM 추가 +29,000원 · 프리미엄은 AI 맞춤 BGM 무료 포함 · 사연 작사 보컬곡은 프리미엄 +49,000원 (전 금액 부가세 별도)",

    "wdA.name": "B · 웨딩 AI 모션",
    "wdA.sub": "16:9 가로 · 20~45초",
    "wdA.r1.n": "베이직", "wdA.r1.s": "20초 · 사진 6장 · 프리셋 10종", "wdA.r1.r": "수정 1회 무료 · 추가 15,000원 (부가세 별도)", "wdA.r1.p": "49,000원",
    "wdA.r2.n": "스탠다드", "wdA.r2.s": "30초 · 6컷", "wdA.r2.r": "수정 2회 무료 · 추가 20,000원 (부가세 별도)", "wdA.r2.p": "99,000원",
    "wdA.r3.n": "프리미엄", "wdA.r3.s": "45초 · 9컷 + 스토리 + 가로·세로 2종 + AI 맞춤 BGM", "wdA.r3.r": "수정 5회 무료 · 추가 25,000원 (부가세 별도)", "wdA.r3.p": "159,000원",
    "wdA.ext.k": "길이 연장 · AI 모션 +5초(1컷)", "wdA.ext.v": "25,000원",
    "wdA.ext2.k": "감성 슬라이드 컷 추가", "wdA.ext2.v": "10,000원",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "웨딩업체 B2B 제휴 납품",
    "wdB2B.desc": "월 5편 이상 제작 시 · 시안 확정 후 수정 1회 포함. 금액은 편당, 부가세 별도.",
    "wdB2B.l1.k": "베이직 B2B", "wdB2B.l1.d": "20초 · AI 모션 2컷 + 감성 스냅 4컷", "wdB2B.l1.p": "69,000원",
    "wdB2B.l2.k": "스탠다드 B2B", "wdB2B.l2.d": "30초 · AI 모션 6컷", "wdB2B.l2.p": "85,000원",
    "wdB2B.l3.k": "프리미엄 B2B", "wdB2B.l3.d": "45초 · AI 모션 9컷 + 맞춤 BGM", "wdB2B.l3.p": "129,000원",

    "pr2.label": "PROCESS",
    "pr2.title": "결제부터 최종 납품까지,<br>여섯 단계.",
    "st1.t": "결제", "st1.d": "주문·결제 완료",
    "st2.t": "소통·자료 수령", "st2.d": "사진·닉네임·문구",
    "st3.t": "스토리보드 시안 3개", "st3.d": "세 가지 연출 제안",
    "st4.t": "고객 컨펌", "st4.d": "한 가지 시안 확정",
    "st5.t": "본 영상 제작", "st5.d": "생성·편집·사운드 마감",
    "st6.t": "수정·최종 납품", "st6.d": "무료 수정 후 전달",

    "faq.label": "FAQ",
    "faq.title": "자주 묻는 질문",
    "faq.note": "더 궁금한 점은 메일로 물어보세요. 영업일 기준 하루 안에 회신드립니다.",
    "f1.q": "저작권과 초상권은 어떻게 되나요?",
    "f1.a": "납품받은 영상은 해당 제작 건에 대해 자유롭게 사용하실 수 있습니다. 포트폴리오 게재는 별도 동의를 받은 건만 사용합니다.",
    "f2.q": "수정은 몇 번까지 가능한가요?",
    "f2.a": "티어별로 무료 수정 횟수가 정해져 있습니다(1·2·5회). 초과 수정은 회당 15,000~25,000원이며, 추가 수정 단가는 티어별로 다릅니다(부가세 별도).",
    "f3.q": "어떤 파일로 받나요?",
    "f3.a": "MP4 원본과 라이브 송출용 세로(9:16)·가로(16:9) 규격, 썸네일 이미지를 함께 전달합니다.",
    "f4.q": "제작 기간은 얼마나 걸리나요?",
    "f4.a": "스토리보드 시안을 확정한 뒤 제작에 들어가며, 티어와 편수에 따라 일정을 먼저 안내드립니다.",
    "f5.q": "환불은 어떻게 되나요?",
    "f5.a": "작업 착수 전에는 전액 환불, 착수 후에는 진행 단계에 따라 부분 환불로 산정합니다.",
    "f6.q": "세금계산서 발행이 되나요?",
    "f6.a": "사업자등록을 마친 사업자로 전자세금계산서를 발행합니다. 전 금액 부가세 별도입니다.",

    "ct.label": "CONTACT",
    "ct.title": "B2B 제안서와<br>견적 요청은 메일로.",
    "ct.desc": "에이전시·웨딩업체 제휴는 편수와 일정을 함께 보내주시면 회신드립니다.",
    "ct.copy": "주소 복사",
    "ct.copied": "복사되었습니다",
    "ct.b1.k": "플랫폼", "ct.b1.v": "틱톡·릴스·유튜브",
    "ct.b2.k": "희망 콘셉트", "ct.b2.v": "시안 번호 또는 무드",
    "ct.b3.k": "편수와 납기", "ct.b3.v": "주 단위 일정",
    "ct.b4.k": "세금계산서", "ct.b4.v": "발행 필요 여부",
    "ct.biz.name": "상호", "ct.biz.namev": "커튼콜 스튜디오 (운영: 에이디엔뮤직)",
    "ct.biz.ceo": "대표", "ct.biz.ceov": "염창준",
    "ct.biz.no": "사업자등록번호",
    "ct.biz.mail": "이메일",
    "ct.biz.vat": "결제 조건", "ct.biz.vatv": "전 금액 부가세 별도 · 전자세금계산서 발행 가능",

    "ft.tagline": "틱톡 라이브 리액션 · 웨딩 AI 모션 영상 스튜디오",
    "ft.biz": "커튼콜 스튜디오 (운영: 에이디엔뮤직) · 대표 염창준 · 사업자등록번호 156-38-00645 · 경기 구리시 장자대로1번길 8-9 B1 (교문동)",
    "ft.vat": "전 금액 부가세 별도 · 전자세금계산서 발행 가능",
    "ft.areas": "틱톡 후원·MVP 영상 · 치지직·숲(SOOP) 후원 영상 · 라방 대기 영상 · AI 웨딩 영상·웨딩 식전 영상 · 모바일 청첩장 영상 · 스냅 사진 모션 영상 · 운영 에이디엔뮤직(ADN MUSIC STUDIO)",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "맨 위로"
  },

  en: {
    "standby.jump": "View stream screen samples",
    "standby.title": "Custom livestream standby screens",
    "standby.desc": "We build a scene around your photo or existing avatar, with a mascot and backdrop that fit your channel. Add your handle and a message for a starting-soon or be-right-back screen.",
    "standby.note": "These 9:16 stills show fictional avatars. For loops, landscape screens or agency orders, tell us how many creators you need and where the assets will be used.",
    "standby.quote": "Request a standby screen quote",
    "standby.morning-cafe": "Morning Café",
    "standby.neon-studio": "Neon Studio",
    "standby.cloud-garden": "Cloud Garden",
    "standby.midnight-garage": "Midnight Garage",
    "standby.retro-arcade": "Retro Arcade",
    "standby.alpine-station": "Alpine Station",
    "a11y.skip": "Skip to content",
    "a11y.menu": "Menu",
    "brand.sub": "Studio · ADN Music",

    "nav.tiktok": "Live reaction",
    "nav.wedding": "Wedding",
    "nav.pricing": "Pricing",
    "nav.process": "Process",
    "nav.faq": "FAQ",
    "nav.contact": "Enquire",

    "hero.label": "PORTFOLIO 2026 · CURTAIN CALL STUDIO",
    "hero.t1": "Every video you need —",
    "hero.t2": "gratitude, appreciation, and joy,",
    "hero.t3": "with Curtain Call.",
    "hero.lead": "From TikTok tip clips and TikTok MVP clips to CHZZK and SOOP live tip clips, pre-show standby clips and AI wedding films — finished in one studio.",
    "hero.cta1": "See the work",
    "hero.cta2": "View pricing",
    "hero.meta1": "10+ years in working studios",
    "new.mcn": "New supporter thank-you videos",
    "new.wed": "New wedding films",
    "new.older": "See earlier samples",
    "new.note": "Samples in each category share a soundtrack so you can compare motion and transitions. We can compose a custom track for your channel or wedding story.",
    "new.m02": "Heavenly Dragon",
    "new.m01": "Return of the Emperor",
    "new.m03": "Immortal Phoenix",
    "new.m04": "Angel’s Blessing",
    "new.m05": "Diamond Queen",
    "new.m06": "Ruler of the Deep",
    "new.m07": "Birth of the Cosmos",
    "new.m08": "Awakening of the Dark King",
    "new.w01": "The Day We Met",
    "new.w02": "Our Four Seasons",
    "new.w03": "Like a Film",
    "new.w04": "An Old Photo Album",
    "new.w05": "Today, Together",
    "hero.meta2": "24 reaction and wedding samples",
    "hero.meta3": "9:16 and 16:9 covered",
    "hero.meta4": "Korean VAT invoices",
    "hero.cap.k": "SELECTED WORK",
    "hero.cap.v": "MVP 04–10 TikTok stills · WED 01–04 wedding frames",
    "hero.pause": "Pause film",
    "hero.play": "Play film",

    "why.label": "WHY CURTAIN CALL",
    "why.title": "The same AI gives different results depending on who writes the prompt and who shapes the last layer of sound.",
    "why.body": "A studio engineer who has composed, arranged, mixed and mastered designs the prompts and finishes the audio in the room. From 3D direction to caption placement, everything is checked against a live canvas before delivery.",
    "p1.t": "Sound that carries",
    "p1.d": "Engineers who have composed, arranged, mixed and mastered design the prompts themselves and finish the audio inside the studio.",
    "p2.t": "Ready for the live canvas",
    "p2.d": "Cut in 9:16 for OBS and TikTok LIVE Studio, with the nickname and captions placed where nothing gets cropped.",
    "p3.t": "Ten presets, fast turnaround",
    "p3.d": "Basic ships from ten finished presets: swap the nickname and copy, and several clips can run back to back.",

    "badge.sample": "SAMPLE · CURTAIN CALL",
    "tk.label": "LIVE REACTION",
    "tk.title": "A tip or a new sub,<br>the screen reacts first.",
    "tk.desc": "Pick the concept that fits the size of the tip and the tone of the channel. TikTok tip clips (the ones made for TikTok MVP moments) are cut 9:16 vertical, while CHZZK, SOOP, Twitch and YouTube Live tip clips are cut 16:9 landscape — the same process either way. Standby clips that run before and after a stream use the same specs.",
    "tk.where": "Where does it run?",
    "tk.badge1": "TikTok LIVE · 9:16 vertical",
    "tk.badge2": "SOOP · CHZZK · Twitch · 16:9",
    "tk.badge3": "OBS · PRISM live output",
    "tk.badge4": "Reels · Shorts · clip archives",
    "tk.c1.n": "Neon Boss", "tk.c1.s": "15s · 3 cuts · city neon",
    "tk.c2.n": "Royal Princess", "tk.c2.s": "15s · 3 cuts · palace ceremony",
    "tk.c3.n": "Gift Barrage", "tk.c3.s": "15s · 3 cuts · gifts and trophies",
    "tk.c4.n": "Phoenix", "tk.c4.s": "15s · 3 cuts · rebirth in fire",
    "tk.c5.n": "Pirate King's Treasure", "tk.c5.s": "15s · 3 cuts · treasure chest",
    "tk.c6.n": "Guardian Angel", "tk.c6.s": "15s · 3 cuts · wings and light",
    "tk.c7.n": "Superstar Concert", "tk.c7.s": "15s · 3 cuts · stadium lights",
    "tk.more.label": "CUSTOM",
    "tk.more.text": "A concept that matches your channel can be built from scratch — beyond the eleven finished options, direction is designed to order.",
    "tk.more.link": "Request a concept",

    "wd.label": "WEDDING MOTION",
    "wd.title": "One photograph,<br>back to the air of that day.",
    "wd.desc": "Delicate motion and camera movement layered onto snap photos, flowing into the next frame — made as AI wedding films, pre-ceremony wedding films and mobile invitation videos, for delivery through wedding studios, snap photographers and planners.",
    "wd.c1.n": "Living Snap", "wd.c1.s": "20s · subtle motion on live snaps",
    "wd.c2.n": "Analog Wedding Film", "wd.c2.s": "20s · film grain mood",
    "wd.c3.n": "Cinematic Romance", "wd.c3.s": "20s · cinematic camera moves",
    "wd.c4.n": "3D Fairytale Wedding", "wd.c4.s": "20s · storybook 3D motion",

    "pr.label": "PRICE",
    "pr.title": "Pricing and scope",
    "pr.desc": "Per clip, free revisions included. Every amount shown excludes VAT; Korean electronic tax invoices are issued.",
    "pr.pick": "MOST PICKED",
    "pr.vat": "All amounts exclude VAT · Korean electronic tax invoice available",
    "vat": "(VAT excluded)",

    "tkA.name": "A · Live tip and sub reactions",
    "tkA.sub": "TikTok · SOOP · CHZZK · Twitch · YouTube Live",
    "tkA.r1.n": "Basic", "tkA.r1.s": "15s (3 cuts) · one of ten presets · nickname and copy swap", "tkA.r1.r": "1 free revision · +₩15,000 after (VAT excluded)", "tkA.r1.p": "₩49,000",
    "tkA.r2.n": "Standard", "tkA.r2.s": "15s (3 cuts) · custom direction", "tkA.r2.r": "2 free revisions · +₩20,000 after (VAT excluded)", "tkA.r2.p": "₩79,000",
    "tkA.r3.n": "Premium", "tkA.r3.s": "25s (5 cuts) · full custom · AI-scored BGM included", "tkA.r3.r": "5 free revisions · +₩25,000 after (VAT excluded)", "tkA.r3.p": "₩119,000",
    "tkA.ext.k": "Extra length · per +5s (one cut)", "tkA.ext.v": "₩15,000",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "Agency pack, ten clips",
    "tkB2B.desc": "Ten Standard clips (15s, custom), 25% off the ₩79,000 list price — ₩59,000 per clip, VAT excluded.",
    "tkB2B.alt": "Basic ×10 ₩390,000 · Premium ×10 ₩890,000 by separate agreement · one revision included (further revisions billed) — all amounts exclude VAT",
    "tkB2B.price": "₩590,000",
    "tkB2B.cap": "Ten clips",

    "snd.c1.k": "AI BGM · Light", "snd.c1.v": "₩19,000",
    "snd.c2.k": "AI BGM · Standard", "snd.c2.v": "₩29,000",
    "snd.c3.k": "Vocal hook theme song", "snd.c3.v": "₩49,000",
    "snd.c4.k": "Custom lyric vocal track", "snd.c4.v": "₩79,000",
    "snd.note": "Add AI-scored BGM to Basic or Standard for +₩29,000 · included on Premium · custom lyric vocal track on Premium for +₩49,000 (all amounts exclude VAT)",

    "wdA.name": "B · Wedding AI motion",
    "wdA.sub": "16:9 · 20–45s",
    "wdA.r1.n": "Basic", "wdA.r1.s": "20s · 6 photos · ten presets", "wdA.r1.r": "1 free revision · +₩15,000 after (VAT excluded)", "wdA.r1.p": "₩49,000",
    "wdA.r2.n": "Standard", "wdA.r2.s": "30s · 6 cuts", "wdA.r2.r": "2 free revisions · +₩20,000 after (VAT excluded)", "wdA.r2.p": "₩99,000",
    "wdA.r3.n": "Premium", "wdA.r3.s": "45s · 9 cuts + story + landscape and portrait versions + AI-scored BGM", "wdA.r3.r": "5 free revisions · +₩25,000 after (VAT excluded)", "wdA.r3.p": "₩159,000",
    "wdA.ext.k": "Extra length · AI motion per +5s (one cut)", "wdA.ext.v": "₩25,000",
    "wdA.ext2.k": "Emotional slide cut, added", "wdA.ext2.v": "₩10,000",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "Rates for wedding business partners",
    "wdB2B.desc": "Five or more clips a month · one revision included after storyboard approval. Rates are per clip, VAT excluded.",
    "wdB2B.l1.k": "Basic B2B", "wdB2B.l1.d": "20s · 2 AI motion cuts + 4 emotional snap cuts", "wdB2B.l1.p": "₩69,000",
    "wdB2B.l2.k": "Standard B2B", "wdB2B.l2.d": "30s · 6 AI motion cuts", "wdB2B.l2.p": "₩85,000",
    "wdB2B.l3.k": "Premium B2B", "wdB2B.l3.d": "45s · 9 AI motion cuts + custom BGM", "wdB2B.l3.p": "₩129,000",

    "pr2.label": "PROCESS",
    "pr2.title": "From payment to delivery,<br>six steps.",
    "st1.t": "Payment", "st1.d": "Order and payment complete",
    "st2.t": "Brief and assets", "st2.d": "Photos, nickname, copy",
    "st3.t": "Three storyboard options", "st3.d": "Three directions to choose from",
    "st4.t": "Your approval", "st4.d": "One direction locked",
    "st5.t": "Production", "st5.d": "Generation, edit, sound finishing",
    "st6.t": "Revisions and delivery", "st6.d": "Free revisions, then final files",

    "faq.label": "FAQ",
    "faq.title": "Questions we get asked",
    "faq.note": "Anything else, just email us. We reply within one business day.",
    "f1.q": "Who owns the footage and the likeness rights?",
    "f1.a": "You can use the delivered clip freely for that project. Portfolio use only happens with separate consent.",
    "f2.q": "How many revisions are included?",
    "f2.a": "Each tier includes 1, 2 or 5 free revisions. Extra revisions run ₩15,000 to ₩25,000 each, depending on the tier (VAT excluded).",
    "f3.q": "What files do I receive?",
    "f3.a": "The MP4 master, delivery versions in 9:16 and 16:9 for live playback, and thumbnail images.",
    "f4.q": "How long does production take?",
    "f4.a": "Production starts once the storyboard is approved; we confirm the schedule up front based on tier and volume.",
    "f5.q": "What is the refund policy?",
    "f5.a": "Full refund before work starts. After that, a partial refund based on the stage reached.",
    "f6.q": "Can you issue a tax invoice?",
    "f6.a": "Yes — we are a registered business and issue Korean electronic tax invoices. All prices exclude VAT.",

    "ct.label": "CONTACT",
    "ct.title": "Send partnership briefs<br>and quote requests by email.",
    "ct.desc": "For agency and wedding-industry partnerships, include volume and dates and we will reply with terms.",
    "ct.copy": "Copy address",
    "ct.copied": "Copied",
    "ct.b1.k": "Platform", "ct.b1.v": "TikTok · Reels · YouTube",
    "ct.b2.k": "Concept", "ct.b2.v": "Sample number or mood",
    "ct.b3.k": "Volume and deadline", "ct.b3.v": "Weekly schedule",
    "ct.b4.k": "Tax invoice", "ct.b4.v": "Needed or not",
    "ct.biz.name": "Business", "ct.biz.namev": "Curtain Call Studio (operated by ADN Music)",
    "ct.biz.ceo": "CEO", "ct.biz.ceov": "Yeom Chang-jun",
    "ct.biz.no": "Registration No.",
    "ct.biz.mail": "Email",
    "ct.biz.vat": "Terms", "ct.biz.vatv": "VAT excluded · Korean electronic tax invoice available",

    "ft.tagline": "TikTok live reactions · wedding AI motion films",
    "ft.biz": "Curtain Call Studio (operated by ADN Music) · CEO Yeom Chang-jun · Business Registration No. 156-38-00645 · 8-9 Jangja-daero 1beon-gil, B1, Guri-si, Gyeonggi-do, Korea",
    "ft.vat": "All prices exclude VAT · Korean electronic tax invoice available",
    "ft.areas": "TikTok tip and MVP clips · CHZZK and SOOP live tip clips · stream standby clips · AI wedding and pre-ceremony films · mobile invitation videos · snap-photo motion films · operated by 에이디엔뮤직 (ADN MUSIC STUDIO)",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "Back to top"
  },

  ja: {
    "standby.jump": "配信待機画面のサンプルを見る",
    "standby.title": "オーダーメイドの配信待機画面",
    "standby.desc": "ご本人の写真や既存のアバターをもとに、配信の雰囲気に合うキャラクターと背景を一つのシーンに仕上げます。名前や案内文を入れ、配信開始前や離席中の画面を制作できます。",
    "standby.note": "下記は架空のアバターを使った縦型9:16の静止画サンプルです。ループ動画、横型画面、事務所単位のご依頼は、点数や配信環境を伺ってお見積もりします。",
    "standby.quote": "待機画面の見積もりを相談",
    "standby.morning-cafe": "朝のカフェ",
    "standby.neon-studio": "ネオンの制作室",
    "standby.cloud-garden": "雲の庭園",
    "standby.midnight-garage": "深夜のガレージ",
    "standby.retro-arcade": "レトロアーケード",
    "standby.alpine-station": "雪山の観測所",
    "a11y.skip": "本文へスキップ",
    "a11y.menu": "メニュー",
    "brand.sub": "スタジオ · ADNミュージック",

    "nav.tiktok": "ライブリアクション",
    "nav.wedding": "ウェディング",
    "nav.pricing": "料金",
    "nav.process": "制作の流れ",
    "nav.faq": "FAQ",
    "nav.contact": "お見積り",

    "hero.label": "PORTFOLIO 2026 · カーテンコールスタジオ",
    "hero.t1": "あなたに必要なすべての映像制作、",
    "hero.t2": "感謝も喜びも幸せも、",
    "hero.t3": "カーテンコールとともに。",
    "hero.lead": "TikTokの投げ銭動画・TikTok MVP動画、CHZZK・SOOPの投げ銭動画、配信前後の待機動画から、AIウェディング動画・モバイル招待状動画まで一か所で仕上げます。",
    "hero.cta1": "作品を見る",
    "hero.cta2": "料金を見る",
    "hero.meta1": "現役プロスタジオ歴10年以上",
    "new.mcn": "新作の投げ銭お礼動画",
    "new.wed": "新作のウェディング映像",
    "new.older": "過去のサンプルを見る",
    "new.note": "動きや場面転換を比較しやすいよう、同じ種類のサンプルには共通BGMを使用しています。配信や結婚式のストーリーに合わせた楽曲制作も可能です。",
    "new.m02": "天龍降臨",
    "new.m01": "皇帝の帰還",
    "new.m03": "不滅のフェニックス",
    "new.m04": "天使の祝福",
    "new.m05": "ダイヤモンド・クイーン",
    "new.m06": "深海の支配者",
    "new.m07": "宇宙の誕生",
    "new.m08": "魔王の覚醒",
    "new.w01": "初めて出会った日",
    "new.w02": "ふたりの四季",
    "new.w03": "映画のように",
    "new.w04": "古いアルバム",
    "new.w05": "今日、ふたりで",
    "hero.meta2": "感謝・ウェディングサンプル24本",
    "hero.meta3": "9:16・16:9 両対応",
    "hero.meta4": "電子税金計算書 発行可",
    "hero.cap.k": "SELECTED WORK",
    "hero.cap.v": "TikTok MVP 04〜10・ウェディング 01〜04 納品スチル",
    "hero.pause": "映像を一時停止",
    "hero.play": "映像を再生",

    "why.label": "WHY CURTAIN CALL",
    "why.title": "同じAIでも仕上がりが分かれるのは、プロンプトを組む人と、最後の音を整える人が違うからです。",
    "why.body": "作曲・編曲・ミックス・マスタリングを手がけてきたスタジオエンジニアがプロンプトを設計し、スタジオで音を仕上げます。3D演出から字幕の位置まで、ライブ画面を基準に確認してから納品します。",
    "p1.t": "音が違います",
    "p1.d": "作曲・編曲・ミックス・マスタリングを手がけてきたエンジニアがプロンプトを設計し、スタジオで音を仕上げます。",
    "p2.t": "ライブ画面にそのまま",
    "p2.d": "OBS・TikTok LIVE Studioにすぐ出せる9:16縦サイズ。ニックネームと字幕が切れない位置に配置します。",
    "p3.t": "プリセット10種で回転が速い",
    "p3.d": "ベーシックは完成済みプリセット10種から選択。ニックネームと文言を差し替えるだけで複数本を回せます。",

    "badge.sample": "SAMPLE · CURTAIN CALL",
    "tk.label": "LIVE REACTION",
    "tk.title": "投げ銭もサブスクも、<br>画面が先に反応します。",
    "tk.desc": "投げ銭の規模とチャンネルの雰囲気に合わせてコンセプトを選べます。TikTokの投げ銭動画（TikTok MVP動画）は9:16縦、CHZZK・SOOP・Twitch・YouTube Liveの投げ銭動画は16:9横に合わせ、同じ作り方で制作します。配信前後に流す待機動画も同じ規格でお届けします。",
    "tk.where": "どこで使えますか？",
    "tk.badge1": "TikTok LIVE・9:16 縦",
    "tk.badge2": "SOOP・CHZZK・Twitch・16:9",
    "tk.badge3": "OBS・PRISM ライブ出力",
    "tk.badge4": "配信後のリール・ショート・クリップ保存",
    "tk.c1.n": "ネオン・ボス", "tk.c1.s": "15秒・3カット・シティネオン",
    "tk.c2.n": "ロイヤルプリンセス", "tk.c2.s": "15秒・3カット・宮殿セレモニー",
    "tk.c3.n": "ギフト爆撃", "tk.c3.s": "15秒・3カット・ギフトとトロフィー",
    "tk.c4.n": "フェニックス", "tk.c4.s": "15秒・3カット・炎の復活",
    "tk.c5.n": "海賊王の宝島", "tk.c5.s": "15秒・3カット・宝箱",
    "tk.c6.n": "天使の守護神", "tk.c6.s": "15秒・3カット・翼と光",
    "tk.c7.n": "スーパースター・コンサート", "tk.c7.s": "15秒・3カット・スタジアム照明",
    "tk.more.label": "CUSTOM",
    "tk.more.text": "チャンネルの色に合わせたコンセプトは新規制作します。ご要望と配信画面に合わせて演出を設計します。",
    "tk.more.link": "コンセプトを相談する",

    "wd.label": "WEDDING MOTION",
    "wd.title": "写真一枚が、<br>あの日の空気に戻ります。",
    "wd.desc": "スナップ写真に繊細なモーションとカメラワークを加え、次のカットへ自然につなぐウェディングモーション動画。AIウェディング動画・挙式前上映動画・モバイル招待状動画として仕上げ、式場・フォトスタジオ・プランナー様への納品向けに制作します。",
    "wd.c1.n": "リビングスナップ", "wd.c1.s": "20秒・実写スナップの微細モーション",
    "wd.c2.n": "アナログ・ウェディングフィルム", "wd.c2.s": "20秒・フィルムグレインの質感",
    "wd.c3.n": "シネマティック・ロマンス", "wd.c3.s": "20秒・映画的なカメラワーク",
    "wd.c4.n": "3Dフェアリーテール", "wd.c4.s": "20秒・絵本調3Dモーション",

    "pr.label": "PRICE",
    "pr.title": "料金と構成",
    "pr.desc": "1本あたり、無料修正回数込み。表示価格はすべて税別で、韓国電子税金計算書を発行します。",
    "pr.pick": "MOST PICKED",
    "pr.vat": "表示価格はすべて税別 · 韓国電子税金計算書の発行可",
    "vat": "（税別）",

    "tkA.name": "A · 投げ銭・サブスクのリアクション",
    "tkA.sub": "TikTok・SOOP・CHZZK・Twitch・YouTube Live",
    "tkA.r1.n": "ベーシック", "tkA.r1.s": "15秒（3カット）・プリセット10種から1つ・ニックネームと文言の差し替え", "tkA.r1.r": "無料修正1回・追加15,000ウォン（税別）", "tkA.r1.p": "49,000ウォン",
    "tkA.r2.n": "スタンダード", "tkA.r2.s": "15秒（3カット）・カスタム演出", "tkA.r2.r": "無料修正2回・追加20,000ウォン（税別）", "tkA.r2.p": "79,000ウォン",
    "tkA.r3.n": "プレミアム", "tkA.r3.s": "25秒（5カット）・フルカスタム・AI BGM込み", "tkA.r3.r": "無料修正5回・追加25,000ウォン（税別）", "tkA.r3.p": "119,000ウォン",
    "tkA.ext.k": "尺延長・+5秒（1カット）ごと", "tkA.ext.v": "15,000ウォン",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "代理店向け 10本パッケージ",
    "tkB2B.desc": "スタンダード（15秒カスタム）10本・定価79,000ウォンから25%割引（1本59,000ウォン、税別）",
    "tkB2B.alt": "ベーシック10本390,000ウォン・プレミアム10本890,000ウォンは別途相談・修正1回込み（追加修正は別途）— 表示価格はすべて税別",
    "tkB2B.price": "590,000ウォン",
    "tkB2B.cap": "10本基準",

    "snd.c1.k": "AI BGM・ライト", "snd.c1.v": "19,000ウォン",
    "snd.c2.k": "AI BGM・スタンダード", "snd.c2.v": "29,000ウォン",
    "snd.c3.k": "ボーカルフックのテーマ曲", "snd.c3.v": "49,000ウォン",
    "snd.c4.k": "エピソード作詞のボーカル曲", "snd.c4.v": "79,000ウォン",
    "snd.note": "ベーシック・スタンダードにAI BGM追加 +29,000ウォン・プレミアムはAI BGM込み・エピソード作詞ボーカル曲はプレミアム +49,000ウォン（表示価格はすべて税別）",

    "wdA.name": "B · ウェディングAIモーション",
    "wdA.sub": "16:9横・20〜45秒",
    "wdA.r1.n": "ベーシック", "wdA.r1.s": "20秒・写真6枚・プリセット10種", "wdA.r1.r": "無料修正1回・追加15,000ウォン（税別）", "wdA.r1.p": "49,000ウォン",
    "wdA.r2.n": "スタンダード", "wdA.r2.s": "30秒・6カット", "wdA.r2.r": "無料修正2回・追加20,000ウォン（税別）", "wdA.r2.p": "99,000ウォン",
    "wdA.r3.n": "プレミアム", "wdA.r3.s": "45秒・9カット＋ストーリー＋横・縦2種＋AI BGM", "wdA.r3.r": "無料修正5回・追加25,000ウォン（税別）", "wdA.r3.p": "159,000ウォン",
    "wdA.ext.k": "尺延長・AIモーション +5秒（1カット）", "wdA.ext.v": "25,000ウォン",
    "wdA.ext2.k": "スライドカット追加", "wdA.ext2.v": "10,000ウォン",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "式場・フォトスタジオ向け提携価格",
    "wdB2B.desc": "月5本以上のご依頼で・絵コンテ確定後 修正1回込み。金額は1本あたり、税別。",
    "wdB2B.l1.k": "ベーシック B2B", "wdB2B.l1.d": "20秒・AIモーション2カット＋スナップ4カット", "wdB2B.l1.p": "69,000ウォン",
    "wdB2B.l2.k": "スタンダード B2B", "wdB2B.l2.d": "30秒・AIモーション6カット", "wdB2B.l2.p": "85,000ウォン",
    "wdB2B.l3.k": "プレミアム B2B", "wdB2B.l3.d": "45秒・AIモーション9カット＋BGM", "wdB2B.l3.p": "129,000ウォン",

    "pr2.label": "PROCESS",
    "pr2.title": "お支払いから納品まで、<br>6ステップ。",
    "st1.t": "ご注文・お支払い", "st1.d": "注文と決済の完了",
    "st2.t": "ヒアリング・素材受領", "st2.d": "写真・ニックネーム・文言",
    "st3.t": "絵コンテ3案", "st3.d": "3つの演出案をご提案",
    "st4.t": "ご確認", "st4.d": "1案に決定",
    "st5.t": "本制作", "st5.d": "生成・編集・サウンド仕上げ",
    "st6.t": "修正・納品", "st6.d": "無料修正ののち納品",

    "faq.label": "FAQ",
    "faq.title": "よくあるご質問",
    "faq.note": "その他のご質問はメールでどうぞ。営業日1日以内に返信します。",
    "f1.q": "著作権・肖像権はどうなりますか？",
    "f1.a": "納品した動画は当該案件で自由にご利用いただけます。ポートフォリオ掲載は別途ご同意をいただいた案件のみです。",
    "f2.q": "修正は何回まで可能ですか？",
    "f2.a": "プランごとに無料修正回数（1・2・5回）を設定しています。超過分は1回15,000〜25,000ウォンです（税別）。",
    "f3.q": "どのようなファイルで受け取れますか？",
    "f3.a": "MP4のマスターに加え、配信用の縦（9:16）・横（16:9）版とサムネイル画像をお渡しします。",
    "f4.q": "制作期間はどれくらいですか？",
    "f4.a": "絵コンテ確定後に制作に入ります。プランと本数に応じたスケジュールを先にご案内します。",
    "f5.q": "返金規定はありますか？",
    "f5.a": "着手前は全額返金、着手後は進行段階に応じた一部返金となります。",
    "f6.q": "税金計算書は発行できますか？",
    "f6.a": "事業者登録済みのため韓国電子税金計算書を発行します。表示価格はすべて税別です。",

    "ct.label": "CONTACT",
    "ct.title": "提携のご提案と<br>お見積りはメールで。",
    "ct.desc": "代理店・ウェディング業界のご提携は、本数とスケジュールを添えてお送りください。",
    "ct.copy": "アドレスをコピー",
    "ct.copied": "コピーしました",
    "ct.b1.k": "プラットフォーム", "ct.b1.v": "TikTok・リール・YouTube",
    "ct.b2.k": "希望コンセプト", "ct.b2.v": "サンプル番号または雰囲気",
    "ct.b3.k": "本数と納期", "ct.b3.v": "週単位のスケジュール",
    "ct.b4.k": "税金計算書", "ct.b4.v": "発行の要否",
    "ct.biz.name": "商号", "ct.biz.namev": "カーテンコールスタジオ（運営：ADNミュージック）",
    "ct.biz.ceo": "代表", "ct.biz.ceov": "ヨム・チャンジュン",
    "ct.biz.no": "事業者登録番号",
    "ct.biz.mail": "メール",
    "ct.biz.vat": "お支払い条件", "ct.biz.vatv": "表示価格はすべて税別・韓国電子税金計算書の発行可",

    "ft.tagline": "TikTokライブリアクション・ウェディングAIモーションスタジオ",
    "ft.biz": "カーテンコールスタジオ（運営：ADNミュージック）・代表 ヨム・チャンジュン・事業者登録番号 156-38-00645・京畿道九里市チャンジャ大路1番ギル8-9 B1",
    "ft.vat": "表示価格はすべて税別 · 韓国電子税金計算書の発行可",
    "ft.areas": "TikTok投げ銭・MVP動画 · CHZZK・SOOP投げ銭動画 · 配信待機動画 · AIウェディング動画・挙式前上映動画 · モバイル招待状動画 · スナップ写真モーション動画 · 運営 에이디엔뮤직（ADN MUSIC STUDIO）",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "ページ上部へ"
  }
};

const META = {
  ko: {
    title: "커튼콜 스튜디오 (Curtain Call Studio) | 틱톡 후원·MVP 영상 · 치지직·SOOP 후원 영상 · AI 웨딩 식전영상",
    desc: "커튼콜 스튜디오(Curtain Call Studio) — 틱톡 후원 영상·틱톡 MVP 영상, 치지직·숲(SOOP) 후원 영상, 라방 대기 영상과 AI 웨딩 영상·웨딩 식전 영상·모바일 청첩장 영상·스냅 사진 모션 영상을 제작합니다. 라이브는 9:16·16:9 규격으로 납품하고, 에이디엔뮤직 스튜디오 엔지니어가 사운드까지 마감합니다. 웨딩업체·에이전시 B2B 제휴."
  },
  en: {
    title: "Curtain Call Studio — TikTok tip and MVP clips, CHZZK and SOOP live tip clips, wedding AI films",
    desc: "Fifteen seconds that own the stream. TikTok tip and MVP clips, CHZZK and SOOP live tip clips, pre-show standby clips (9:16 and 16:9), plus AI wedding films, pre-ceremony wedding films, mobile invitation videos and snap-photo motion films — designed and finished by ADN Music Studio engineers with ten years in the room."
  },
  ja: {
    title: "カーテンコールスタジオ — TikTok投げ銭・MVP動画、CHZZK・SOOP投げ銭動画・ウェディングAI動画",
    desc: "投げ銭が弾ける瞬間、配信を圧倒する15秒。TikTokの投げ銭・MVP動画、CHZZK・SOOPの投げ銭動画、配信待機動画（9:16・16:9）に加え、AIウェディング動画・挙式前上映動画・モバイル招待状動画・スナップ写真モーション動画を、現役10年以上のADN MUSIC STUDIOエンジニアが制作します。"
  }
};

const LANG_KEY = "cc.lang";
const SUPPORTED = ["ko", "en", "ja"];
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------- 2. 언어 ---------------------------------- */
function applyLang(lang, persist) {
  if (!SUPPORTED.includes(lang)) lang = "ko";
  const dict = DICT[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const value = dict[key];
    if (typeof value === "string") el.innerHTML = value;
  });

  document.documentElement.lang = lang;

  const meta = META[lang] || META.ko;
  document.title = meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", meta.desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", meta.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", meta.desc);
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute("content", { ko: "ko_KR", en: "en_US", ja: "ja_JP" }[lang]);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });

  document.querySelectorAll(".media-toggle").forEach((btn) => {
    const playing = btn.getAttribute("aria-pressed") === "true";
    const label = btn.querySelector(".media-toggle__label");
    const text = dict[playing ? "hero.pause" : "hero.play"];
    if (label) label.textContent = text;
    btn.setAttribute("aria-label", text);
  });

  const copyBtn = document.getElementById("copyMail");
  if (copyBtn) {
    copyBtn.classList.remove("is-done");
    const label = copyBtn.querySelector(".copy-btn__label");
    if (label) label.textContent = dict["ct.copy"];
  }

  if (persist) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* 저장 불가 환경 */ }
  }
}

/* ------------------------------ 3. 헤더/메뉴 ------------------------------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  const header = document.querySelector(".site-header");
  if (!btn || !menu) return;

  const setOpen = (open) => {
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (header) header.classList.toggle("is-menu", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  btn.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1100) setOpen(false); });
}

function initLang() {
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* noop */ }
  applyLang(saved && SUPPORTED.includes(saved) ? saved : "ko", false);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });
}

/* --------------------------- 4. 영상 재생 관리 ----------------------------- */
const manualPaused = new WeakSet();

function playVideo(video, toggle) {
  const p = video.play();
  if (p && typeof p.catch === "function") {
    p.then(() => { if (toggle) setToggle(toggle, true); }).catch(() => {
      if (toggle) setToggle(toggle, false);
    });
  } else if (toggle) {
    setToggle(toggle, true);
  }
}

function setToggle(toggle, playing) {
  toggle.setAttribute("aria-pressed", playing ? "true" : "false");
  const dict = DICT[document.documentElement.lang] || DICT.ko;
  const label = toggle.querySelector(".media-toggle__label");
  const text = dict[playing ? "hero.pause" : "hero.play"];
  if (label) label.textContent = text;
  toggle.setAttribute("aria-label", text);
}

function initVideos() {
  const wedToggle = document.getElementById("wedToggle");
  const wedVideo = document.getElementById("wedVideo");

  if (wedVideo && wedToggle) {
    if (reduceMotion()) {
      wedVideo.removeAttribute("autoplay");
      wedVideo.pause();
      setToggle(wedToggle, false);
      wedToggle.hidden = true;
    } else {
      wedVideo.addEventListener("pause", () => setToggle(wedToggle, false));
      wedVideo.addEventListener("play", () => setToggle(wedToggle, true));

      wedToggle.addEventListener("click", () => {
        if (wedVideo.paused) {
          manualPaused.delete(wedVideo);
          playVideo(wedVideo, wedToggle);
        } else {
          manualPaused.add(wedVideo);
          wedVideo.pause();
          setToggle(wedToggle, false);
        }
      });
    }
  }

  // Work clips: play only while on screen.
  const clips = Array.from(document.querySelectorAll("video[data-autoplay]"));

  if (reduceMotion() || !("IntersectionObserver" in window)) {
    clips.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          playVideo(video, null);
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "120px 0px", threshold: 0.15 }
  );

  clips.forEach((video) => io.observe(video));

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      [wedVideo, ...clips].forEach((v) => v && !v.paused && v.pause());
    } else {
      if (wedVideo && isOnScreen(wedVideo) && !manualPaused.has(wedVideo)) playVideo(wedVideo, wedToggle);
      clips.forEach((v) => { if (isOnScreen(v)) playVideo(v, null); });
    }
  });
}

function isOnScreen(el) {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight;
}

/* ------------------------------ 5. 카드 호버 ------------------------------- */
function initHoverFrames() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine) return;

  document.querySelectorAll(".work").forEach((work) => {
    const main = work.querySelector(".media__img");
    const altSrc = main && main.getAttribute("data-alt");
    if (!main || !altSrc) return;

    let alt = null;
    const enter = () => {
      if (!alt) {
        alt = document.createElement("img");
        alt.className = "media__img media__img--alt";
        alt.alt = "";
        alt.decoding = "async";
        alt.src = altSrc;
        alt.addEventListener("load", () => work.classList.add("is-hover"));
        main.parentNode.appendChild(alt);
      } else {
        work.classList.add("is-hover");
      }
    };
    work.addEventListener("mouseenter", enter);
    work.addEventListener("mouseleave", () => work.classList.remove("is-hover"));
  });
}

/* ------------------------------- 6. 복사 ---------------------------------- */
function initCopy() {
  const btn = document.getElementById("copyMail");
  if (!btn) return;
  const email = "adnmusic2018@gmail.com";

  const done = () => {
    const label = btn.querySelector(".copy-btn__label");
    const dict = DICT[document.documentElement.lang] || DICT.ko;
    btn.classList.add("is-done");
    if (label) label.textContent = dict["ct.copied"];
    window.setTimeout(() => {
      btn.classList.remove("is-done");
      if (label) label.textContent = (DICT[document.documentElement.lang] || DICT.ko)["ct.copy"];
    }, 2000);
  };

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      done();
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { /* noop */ }
      document.body.removeChild(ta);
    }
  });
}

/* ------------------------------- 7. 리빌 ---------------------------------- */
function initReveal() {
  if (!("IntersectionObserver" in window) || reduceMotion()) return;

  const targets = document.querySelectorAll(
    ".sec-head, .work, .pillar, .tier, .b2b, .opt, .step, .faq-item, .custom-tile, .why-head, .wed-feature, .contact-inner > *, .mail-tips li, .biz > div"
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min(i % 5, 4) * 55}ms`;
    io.observe(el);
  });
}

/* --------------------------------- 부트 ----------------------------------- */
function boot() {
  initHeader();
  initMenu();
  initLang();
  initVideos();
  initHoverFrames();
  initCopy();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

/* ---------- hero brand lockup: pointer tilt ---------- */
(() => {
  const brand = document.querySelector('.hero .b3');
  if (!brand) return;
  const obj = brand.querySelector('[data-b3]');
  const hero = brand.closest('.hero');
  if (!obj || !hero) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const base = getComputedStyle(brand);
  const rx0 = parseFloat(base.getPropertyValue('--rx')) || 7;
  const ry0 = parseFloat(base.getPropertyValue('--ry')) || -11;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

  const frame = () => {
    cx += (tx - cx) * 0.075;
    cy += (ty - cy) * 0.075;
    brand.style.setProperty('--ry', (ry0 + cx * 6).toFixed(2) + 'deg');
    brand.style.setProperty('--rx', (rx0 - cy * 5).toFixed(2) + 'deg');
    if (Math.abs(tx - cx) > 0.0015 || Math.abs(ty - cy) > 0.0015) raf = requestAnimationFrame(frame);
    else raf = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    kick();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
})();
