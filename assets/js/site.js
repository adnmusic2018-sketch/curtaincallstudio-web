/* ==========================================================================
   CURTAIN CALL STUDIO — site script
   1) 다국어(KR·EN·JP) 사전 전환  2) 헤더·메뉴  3) 카드 호버 프레임
   4) 이메일 복사  5) 스크롤 리빌
   ========================================================================== */

/* ------------------------------- 1. 사전 ---------------------------------- */
const DICT = {
  ko: {
    "a11y.skip": "본문으로 바로 가기",
    "a11y.menu": "메뉴",
    "brand.sub": "커튼콜 스튜디오 · 에이디엔뮤직",

    "nav.tiktok": "틱톡 리액션",
    "nav.wedding": "웨딩 모션",
    "nav.pricing": "단가",
    "nav.process": "진행 과정",
    "nav.faq": "자주 묻는 질문",
    "nav.contact": "문의",

    "hero.label": "틱톡 라이브 · 웨딩 AI 모션",
    "hero.t1": "후원이 터지는 순간,",
    "hero.t2": "방송을 압도하는 15초.",
    "hero.lead": "라이브 도중 고액 후원과 MVP 랭킹 갱신에 맞춰 OBS·틱톡 라이브 스튜디오 화면에 즉시 송출하는 실시간 리액션 영상. 방송이 끝난 뒤 틱톡·릴스 감사 박제로도 그대로 씁니다.",
    "hero.cta1": "작업물 보기",
    "hero.cta2": "단가표 보기",
    "hero.meta1": "10년+ 현업 스튜디오 엔지니어·프로듀서",
    "hero.meta2": "완성 콘셉트 11종 보유",
    "hero.meta3": "9:16 · 16:9 동시 대응",
    "hero.meta4": "전자세금계산서 발행",
    "hero.wallnote": "MVP 04–10 · 3D 리액션 3편 — 실제 납품 영상에서 추출한 프레임",

    "sig.label": "WHY CURTAIN CALL",
    "sig.title": "10년 이상 현업 프로 스튜디오 엔지니어·프로듀서가 직접 설계하는 프롬프트 & 스튜디오 믹싱·마스터링 마감 오리지널 사운드",
    "sig.support": "같은 AI 도구를 써도 결과가 갈리는 이유는 프롬프트를 짜는 사람과, 마지막 사운드를 다듬는 사람입니다.",
    "p1.t": "사운드가 다릅니다",
    "p1.d": "작곡·편곡·믹싱·마스터링을 해 온 엔지니어가 직접 프롬프트를 설계하고, 스튜디오에서 사운드를 마감합니다.",
    "p2.t": "라이브 화면에 바로",
    "p2.d": "OBS·틱톡 라이브 스튜디오에 바로 띄우는 9:16 세로 규격. 닉네임과 자막이 잘리지 않는 위치에 배치합니다.",
    "p3.t": "프리셋 10종, 빠른 회전",
    "p3.d": "베이직은 완성된 프리셋 10종 중 하나를 고르고 닉네임·문구만 교체해 여러 편을 빠르게 돌릴 수 있습니다.",

    "tk.label": "TRACK A · TIKTOK LIVE",
    "tk.title": "9:16 라이브 리액션, 7가지 콘셉트",
    "tk.desc": "후원 규모와 채널 성격에 맞춰 콘셉트를 고릅니다. 모든 작업물에는 무단 도용 방지용 샘플 표기가 들어갑니다.",
    "tk.c1.n": "네온 보스", "tk.c1.s": "15초 · 3컷 · 시티 네온",
    "tk.c2.n": "로열 프린세스", "tk.c2.s": "15초 · 3컷 · 궁전 세레모니",
    "tk.c3.n": "기프트 폭격", "tk.c3.s": "15초 · 3컷 · 선물·트로피",
    "tk.c4.n": "불사조 피닉스", "tk.c4.s": "15초 · 3컷 · 화염 부활",
    "tk.c5.n": "해적왕 보물섬", "tk.c5.s": "15초 · 3컷 · 보물 상자",
    "tk.c6.n": "천사날개 수호신", "tk.c6.s": "15초 · 3컷 · 성광 날개",
    "tk.c7.n": "슈퍼스타 콘서트", "tk.c7.s": "15초 · 3컷 · 스타디움 조명",
    "tk.more.label": "CUSTOM",
    "tk.more.text": "채널 색에 맞는 콘셉트는 새로 제작합니다. 보유 시안 11종 외에도 요청에 따라 연출을 설계합니다.",
    "tk.more.link": "시안 요청하기",

    "wd.label": "TRACK B · WEDDING MOTION",
    "wd.title": "사진 한 장, 그날의 공기로 돌아옵니다.",
    "wd.desc": "스냅 사진에 미세한 모션과 카메라 무빙을 입혀 다음 장면으로 자연스럽게 넘기는 웨딩 모션 영상. 스드메·본식스냅·플래너 업체 납품용으로 제작합니다.",
    "wd.c1.n": "리빙 스냅", "wd.c1.s": "20초 · 실사 스냅 미세 모션",
    "wd.c2.n": "아날로그 웨딩 필름", "wd.c2.s": "20초 · 필름 그레인 감성",
    "wd.c3.n": "시네마틱 로맨스", "wd.c3.s": "20초 · 영화적 카메라 무빙",
    "wd.c4.n": "3D 동화 웨딩", "wd.c4.s": "20초 · 동화풍 3D 모션",

    "pr.label": "PRICE",
    "pr.title": "단가와 구성",
    "pr.note": "1편 기준 · 수정 횟수 포함 · 전 금액 부가세 별도",
    "pr.vat": "전 금액 부가세 별도 · 전자세금계산서 발행 가능",
    "th.item": "상품", "th.spec": "구성", "th.rev": "수정", "th.price": "가격",

    "tkA.name": "A · 틱톡 라이브 리액션",
    "tkA.sub": "9:16 세로 · 15~25초",
    "tkA.r1.n": "베이직", "tkA.r1.s": "15초(3컷) · 프리셋 10종 중 택 1 · 닉네임·문구 교체", "tkA.r1.r": "수정 1회 무료 · 추가 15,000원", "tkA.r1.p": "49,000원",
    "tkA.r2.n": "스탠다드", "tkA.r2.s": "15초(3컷) · 맞춤 연출", "tkA.r2.r": "수정 2회 무료 · 추가 20,000원", "tkA.r2.p": "79,000원",
    "tkA.r3.n": "프리미엄", "tkA.r3.s": "25초(5컷) · 풀커스텀 · AI 맞춤 BGM 포함", "tkA.r3.r": "수정 5회 무료 · 추가 25,000원", "tkA.r3.p": "119,000원",
    "tkA.ext": "길이 연장 · +5초(1컷)당 +15,000원",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "에이전시 B2B 10편 패키지",
    "tkB2B.desc": "스탠다드(15초 맞춤) 10편 기준 · 정가 79,000원에서 25% 할인 (편당 59,000원)",
    "tkB2B.alt": "베이직 10편 390,000원 · 프리미엄 10편 890,000원 별도 협의 · 수정 1회 기준(추가 수정 별도)",
    "tkB2B.price": "590,000원",
    "tkB2B.cap": "10편 · 부가세 별도",

    "snd.title": "사운드 옵션",
    "snd.sub": "10년 차 프로 스튜디오 엔지니어의 AI 맞춤 사운드",
    "snd.c1.k": "AI 맞춤 BGM · 라이트", "snd.c1.v": "19,000원",
    "snd.c2.k": "AI 맞춤 BGM · 표준", "snd.c2.v": "29,000원",
    "snd.c3.k": "보컬 훅 테마송", "snd.c3.v": "49,000원",
    "snd.c4.k": "사연 작사 보컬곡", "snd.c4.v": "79,000원",
    "snd.note": "베이직·스탠다드에 AI 맞춤 BGM 추가 +29,000원 · 프리미엄은 AI 맞춤 BGM 무료 포함 · 사연 작사 보컬곡은 프리미엄 +49,000원",

    "wdA.name": "B · 웨딩 AI 모션",
    "wdA.sub": "16:9 가로 · 20~45초",
    "wdA.r1.n": "베이직", "wdA.r1.s": "20초 · 사진 6장 · 프리셋 10종", "wdA.r1.r": "수정 1회 무료 · 추가 15,000원", "wdA.r1.p": "49,000원",
    "wdA.r2.n": "스탠다드", "wdA.r2.s": "30초 · 6컷", "wdA.r2.r": "수정 2회 무료 · 추가 20,000원", "wdA.r2.p": "99,000원",
    "wdA.r3.n": "프리미엄", "wdA.r3.s": "45초 · 9컷 + 스토리 + 가로·세로 2종 + AI 맞춤 BGM", "wdA.r3.r": "수정 5회 무료 · 추가 25,000원", "wdA.r3.p": "159,000원",
    "wdA.ext": "길이 연장 · AI 모션 +5초(1컷) +25,000원 · 감성 슬라이드 컷 +10,000원",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "웨딩업체 B2B 제휴 납품",
    "wdB2B.desc": "월 5편 이상 제작 시 · 시안 확정 후 수정 1회 포함",
    "wdB2B.l1.k": "베이직 B2B", "wdB2B.l1.d": "20초 · AI 모션 2컷 + 감성 스냅 4컷", "wdB2B.l1.p": "69,000원",
    "wdB2B.l2.k": "스탠다드 B2B", "wdB2B.l2.d": "30초 · AI 모션 6컷", "wdB2B.l2.p": "85,000원",
    "wdB2B.l3.k": "프리미엄 B2B", "wdB2B.l3.d": "45초 · AI 모션 9컷 + 맞춤 BGM", "wdB2B.l3.p": "129,000원",

    "pr2.label": "PROCESS",
    "pr2.title": "결제부터 최종 납품까지 6단계",
    "st1.t": "결제", "st1.d": "주문·결제 완료",
    "st2.t": "소통·자료 수령", "st2.d": "사진·닉네임·문구",
    "st3.t": "스토리보드 시안 3개", "st3.d": "세 가지 연출 제안",
    "st4.t": "고객 컨펌", "st4.d": "한 가지 시안 확정",
    "st5.t": "본 영상 제작", "st5.d": "생성·편집·사운드 마감",
    "st6.t": "수정·최종 납품", "st6.d": "무료 수정 후 전달",

    "faq.label": "FAQ",
    "faq.title": "자주 묻는 질문",
    "f1.q": "저작권과 초상권은 어떻게 되나요?",
    "f1.a": "납품받은 영상은 해당 제작 건에 대해 자유롭게 사용하실 수 있습니다. 포트폴리오 게재는 별도 동의를 받은 건만 사용합니다.",
    "f2.q": "수정은 몇 번까지 가능한가요?",
    "f2.a": "티어별로 무료 수정 횟수가 정해져 있습니다(1·2·5회). 초과 수정은 회당 15,000~25,000원이며, 추가 수정 단가는 티어별로 다릅니다.",
    "f3.q": "어떤 파일로 받나요?",
    "f3.a": "MP4 원본과 라이브 송출용 세로(9:16)·가로(16:9) 규격, 썸네일 이미지를 함께 전달합니다.",
    "f4.q": "제작 기간은 얼마나 걸리나요?",
    "f4.a": "스토리보드 시안을 확정한 뒤 제작에 들어가며, 티어와 편수에 따라 일정을 먼저 안내드립니다.",
    "f5.q": "환불은 어떻게 되나요?",
    "f5.a": "작업 착수 전에는 전액 환불, 착수 후에는 진행 단계에 따라 부분 환불로 산정합니다.",
    "f6.q": "세금계산서 발행이 되나요?",
    "f6.a": "사업자등록을 마친 사업자로 전자세금계산서를 발행합니다. 전 금액 부가세 별도입니다.",

    "ct.label": "CONTACT",
    "ct.title": "B2B 제안서와 견적 요청은 메일로 받습니다.",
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
    "ft.biz": "커튼콜 스튜디오 (운영: 에이디엔뮤직)  |  대표 염창준  |  사업자등록번호 156-38-00645",
    "ft.vat": "전 금액 부가세 별도 · 전자세금계산서 발행 가능",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "맨 위로"
  },

  en: {
    "a11y.skip": "Skip to content",
    "a11y.menu": "Menu",
    "brand.sub": "Curtain Call Studio · ADN Music",

    "nav.tiktok": "TikTok",
    "nav.wedding": "Wedding",
    "nav.pricing": "Pricing",
    "nav.process": "Process",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",

    "hero.label": "TikTok LIVE · Wedding AI motion",
    "hero.t1": "The moment a tip storm hits,",
    "hero.t2": "fifteen seconds that own the stream.",
    "hero.lead": "Real-time reaction clips built for the second a big tip lands or an MVP ranking updates, pushed straight to your OBS or TikTok LIVE Studio canvas. They double as thank-you posts for TikTok and Reels after the stream ends.",
    "hero.cta1": "See the work",
    "hero.cta2": "View pricing",
    "hero.meta1": "10+ years, working studio engineers & producers",
    "hero.meta2": "11 finished concepts ready",
    "hero.meta3": "9:16 and 16:9, both covered",
    "hero.meta4": "Korean VAT invoices issued",
    "hero.wallnote": "MVP 04–10 · 3 reaction films — frames pulled from delivered masters",

    "sig.label": "WHY CURTAIN CALL",
    "sig.title": "Original sound designed and finished in-studio by producers and engineers with more than ten years in the room — prompts, mixing and mastering included.",
    "sig.support": "The same AI tool gives different results depending on who writes the prompt and who shapes the last layer of sound.",
    "p1.t": "Sound that carries",
    "p1.d": "Engineers who have composed, arranged, mixed and mastered design the prompts themselves and finish the audio inside the studio.",
    "p2.t": "Ready for the live canvas",
    "p2.d": "Cut in 9:16 for OBS and TikTok LIVE Studio, with the nickname and captions placed where nothing gets cropped.",
    "p3.t": "Ten presets, fast turnaround",
    "p3.d": "Basic ships from ten finished presets: swap the nickname and copy, and several clips can run back to back.",

    "tk.label": "TRACK A · TIKTOK LIVE",
    "tk.title": "Seven concepts for 9:16 live reactions",
    "tk.desc": "Choose the concept that fits the size of the tip and the tone of the channel. Every portfolio clip carries a sample mark so it cannot be reused as-is.",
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

    "wd.label": "TRACK B · WEDDING MOTION",
    "wd.title": "One photograph, back to the air of that day.",
    "wd.desc": "Delicate motion and camera movement layered onto snap photos, flowing into the next frame. Made for delivery through wedding studios, snap photographers and planners.",
    "wd.c1.n": "Living Snap", "wd.c1.s": "20s · subtle motion on live snaps",
    "wd.c2.n": "Analog Wedding Film", "wd.c2.s": "20s · film grain mood",
    "wd.c3.n": "Cinematic Romance", "wd.c3.s": "20s · cinematic camera moves",
    "wd.c4.n": "3D Fairytale Wedding", "wd.c4.s": "20s · storybook 3D motion",

    "pr.label": "PRICE",
    "pr.title": "Pricing and scope",
    "pr.note": "Per clip · revisions included · VAT excluded",
    "pr.vat": "All prices exclude VAT · Korean electronic tax invoice available",
    "th.item": "Package", "th.spec": "Scope", "th.rev": "Revisions", "th.price": "Price",

    "tkA.name": "A · TikTok live reaction",
    "tkA.sub": "9:16 vertical · 15–25s",
    "tkA.r1.n": "Basic", "tkA.r1.s": "15s (3 cuts) · one of ten presets · nickname and copy swap", "tkA.r1.r": "1 free revision · +₩15,000 after", "tkA.r1.p": "₩49,000",
    "tkA.r2.n": "Standard", "tkA.r2.s": "15s (3 cuts) · custom direction", "tkA.r2.r": "2 free revisions · +₩20,000 after", "tkA.r2.p": "₩79,000",
    "tkA.r3.n": "Premium", "tkA.r3.s": "25s (5 cuts) · full custom · AI-scored BGM included", "tkA.r3.r": "5 free revisions · +₩25,000 after", "tkA.r3.p": "₩119,000",
    "tkA.ext": "Extra length · +₩15,000 per 5s (one cut)",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "Agency pack, ten clips",
    "tkB2B.desc": "Ten Standard clips (15s, custom), 25% off the ₩79,000 list price — ₩59,000 per clip",
    "tkB2B.alt": "Basic ×10 ₩390,000 · Premium ×10 ₩890,000 by separate agreement · one revision included (further revisions billed)",
    "tkB2B.price": "₩590,000",
    "tkB2B.cap": "10 clips · VAT excluded",

    "snd.title": "Sound options",
    "snd.sub": "AI-scored sound from a studio engineer with ten years in the chair",
    "snd.c1.k": "AI BGM · Light", "snd.c1.v": "₩19,000",
    "snd.c2.k": "AI BGM · Standard", "snd.c2.v": "₩29,000",
    "snd.c3.k": "Vocal hook theme song", "snd.c3.v": "₩49,000",
    "snd.c4.k": "Custom lyric vocal track", "snd.c4.v": "₩79,000",
    "snd.note": "Add AI-scored BGM to Basic or Standard for +₩29,000 · included on Premium · custom lyric vocal track on Premium for +₩49,000",

    "wdA.name": "B · Wedding AI motion",
    "wdA.sub": "16:9 · 20–45s",
    "wdA.r1.n": "Basic", "wdA.r1.s": "20s · 6 photos · ten presets", "wdA.r1.r": "1 free revision · +₩15,000 after", "wdA.r1.p": "₩49,000",
    "wdA.r2.n": "Standard", "wdA.r2.s": "30s · 6 cuts", "wdA.r2.r": "2 free revisions · +₩20,000 after", "wdA.r2.p": "₩99,000",
    "wdA.r3.n": "Premium", "wdA.r3.s": "45s · 9 cuts + story + landscape and portrait versions + AI-scored BGM", "wdA.r3.r": "5 free revisions · +₩25,000 after", "wdA.r3.p": "₩159,000",
    "wdA.ext": "Extra length · AI motion +₩25,000 per 5s (one cut) · emotional slide cut +₩10,000",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "Rates for wedding business partners",
    "wdB2B.desc": "Five or more clips a month · one revision included after storyboard approval",
    "wdB2B.l1.k": "Basic B2B", "wdB2B.l1.d": "20s · 2 AI motion cuts + 4 emotional snap cuts", "wdB2B.l1.p": "₩69,000",
    "wdB2B.l2.k": "Standard B2B", "wdB2B.l2.d": "30s · 6 AI motion cuts", "wdB2B.l2.p": "₩85,000",
    "wdB2B.l3.k": "Premium B2B", "wdB2B.l3.d": "45s · 9 AI motion cuts + custom BGM", "wdB2B.l3.p": "₩129,000",

    "pr2.label": "PROCESS",
    "pr2.title": "Six steps from payment to final delivery",
    "st1.t": "Payment", "st1.d": "Order and payment complete",
    "st2.t": "Brief and assets", "st2.d": "Photos, nickname, copy",
    "st3.t": "Three storyboard options", "st3.d": "Three directions to choose from",
    "st4.t": "Your approval", "st4.d": "One direction locked",
    "st5.t": "Production", "st5.d": "Generation, edit, sound finishing",
    "st6.t": "Revisions and delivery", "st6.d": "Free revisions, then final files",

    "faq.label": "FAQ",
    "faq.title": "Questions we get asked",
    "f1.q": "Who owns the footage and the likeness rights?",
    "f1.a": "You can use the delivered clip freely for that project. Portfolio use only happens with separate consent.",
    "f2.q": "How many revisions are included?",
    "f2.a": "Each tier includes 1, 2 or 5 free revisions. Extra revisions run ₩15,000 to ₩25,000 each, depending on the tier.",
    "f3.q": "What files do I receive?",
    "f3.a": "The MP4 master, delivery versions in 9:16 and 16:9 for live playback, and thumbnail images.",
    "f4.q": "How long does production take?",
    "f4.a": "Production starts once the storyboard is approved; we confirm the schedule up front based on tier and volume.",
    "f5.q": "What is the refund policy?",
    "f5.a": "Full refund before work starts. After that, a partial refund based on the stage reached.",
    "f6.q": "Can you issue a tax invoice?",
    "f6.a": "Yes — we are a registered business and issue Korean electronic tax invoices. All prices exclude VAT.",

    "ct.label": "CONTACT",
    "ct.title": "Send partnership briefs and quote requests by email.",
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
    "ft.biz": "Curtain Call Studio (operated by ADN Music)  |  CEO Yeom Chang-jun  |  Business Registration No. 156-38-00645",
    "ft.vat": "All prices exclude VAT · Korean electronic tax invoice available",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "Back to top"
  },

  ja: {
    "a11y.skip": "本文へスキップ",
    "a11y.menu": "メニュー",
    "brand.sub": "カーテンコールスタジオ · ADNミュージック",

    "nav.tiktok": "TikTokリアクション",
    "nav.wedding": "ウェディング",
    "nav.pricing": "料金",
    "nav.process": "制作の流れ",
    "nav.faq": "よくあるご質問",
    "nav.contact": "お問い合わせ",

    "hero.label": "TikTokライブ · ウェディングAIモーション",
    "hero.t1": "投げ銭が弾ける瞬間、",
    "hero.t2": "配信を圧倒する15秒。",
    "hero.lead": "ライブ中に高額投げ銭やMVPランキングの更新が起きた瞬間、OBS・TikTok LIVE Studioの画面へすぐに映せるリアルタイム・リアクション動画。配信後のTikTok・リールの御礼投稿にもそのまま使えます。",
    "hero.cta1": "作品を見る",
    "hero.cta2": "料金を見る",
    "hero.meta1": "現役プロスタジオ歴10年以上のエンジニア・プロデューサー",
    "hero.meta2": "完成コンセプト11種",
    "hero.meta3": "9:16・16:9 両対応",
    "hero.meta4": "韓国電子税金計算書の発行可",
    "hero.wallnote": "MVP 04–10・3Dリアクション3本 — 納品済みマスターから抽出したフレーム",

    "sig.label": "WHY CURTAIN CALL",
    "sig.title": "現役プロスタジオで10年以上のエンジニア・プロデューサーが自ら設計するプロンプトと、スタジオでのミックス・マスタリング仕上げによるオリジナルサウンド。",
    "sig.support": "同じAIツールでも仕上がりが分かれるのは、プロンプトを組む人と、最後の音を整える人が違うからです。",
    "p1.t": "音が違います",
    "p1.d": "作曲・編曲・ミックス・マスタリングを手がけてきたエンジニアがプロンプトを設計し、スタジオで音を仕上げます。",
    "p2.t": "ライブ画面にそのまま",
    "p2.d": "OBS・TikTok LIVE Studioにすぐ出せる9:16縦サイズ。ニックネームと字幕が切れない位置に配置します。",
    "p3.t": "プリセット10種で回転が速い",
    "p3.d": "ベーシックは完成済みプリセット10種から選択。ニックネームと文言を差し替えるだけで複数本を回せます。",

    "tk.label": "TRACK A · TIKTOK LIVE",
    "tk.title": "9:16ライブリアクション、7つのコンセプト",
    "tk.desc": "投げ銭の規模とチャンネルの雰囲気に合わせてコンセプトを選べます。作品には無断転用防止のサンプル表記が入ります。",
    "tk.c1.n": "ネオン・ボス", "tk.c1.s": "15秒・3カット・シティネオン",
    "tk.c2.n": "ロイヤルプリンセス", "tk.c2.s": "15秒・3カット・宮殿セレモニー",
    "tk.c3.n": "ギフト爆撃", "tk.c3.s": "15秒・3カット・ギフトとトロフィー",
    "tk.c4.n": "フェニックス", "tk.c4.s": "15秒・3カット・炎の復活",
    "tk.c5.n": "海賊王の宝島", "tk.c5.s": "15秒・3カット・宝箱",
    "tk.c6.n": "天使の守護神", "tk.c6.s": "15秒・3カット・翼と光",
    "tk.c7.n": "スーパースター・コンサート", "tk.c7.s": "15秒・3カット・スタジアム照明",
    "tk.more.label": "CUSTOM",
    "tk.more.text": "チャンネルの色に合わせたコンセプトは新規制作します。完成済み11種に加え、ご要望に合わせて演出を設計します。",
    "tk.more.link": "コンセプトを相談する",

    "wd.label": "TRACK B · WEDDING MOTION",
    "wd.title": "写真一枚が、あの日の空気に戻ります。",
    "wd.desc": "スナップ写真に繊細なモーションとカメラワークを加え、次のカットへ自然につなぐウェディングモーション動画。式場・フォトスタジオ・プランナー様への納品向けに制作します。",
    "wd.c1.n": "リビングスナップ", "wd.c1.s": "20秒・実写スナップの微細モーション",
    "wd.c2.n": "アナログ・ウェディングフィルム", "wd.c2.s": "20秒・フィルムグレインの質感",
    "wd.c3.n": "シネマティック・ロマンス", "wd.c3.s": "20秒・映画的なカメラワーク",
    "wd.c4.n": "3Dフェアリーテール", "wd.c4.s": "20秒・絵本調3Dモーション",

    "pr.label": "PRICE",
    "pr.title": "料金と構成",
    "pr.note": "1本あたり・修正回数込み・表示価格はすべて税別",
    "pr.vat": "表示価格はすべて税別 · 韓国電子税金計算書の発行可",
    "th.item": "商品", "th.spec": "構成", "th.rev": "修正", "th.price": "料金",

    "tkA.name": "A · TikTokライブリアクション",
    "tkA.sub": "9:16縦・15〜25秒",
    "tkA.r1.n": "ベーシック", "tkA.r1.s": "15秒（3カット）・プリセット10種から1つ・ニックネームと文言の差し替え", "tkA.r1.r": "無料1回・追加15,000ウォン", "tkA.r1.p": "49,000ウォン",
    "tkA.r2.n": "スタンダード", "tkA.r2.s": "15秒（3カット）・カスタム演出", "tkA.r2.r": "無料2回・追加20,000ウォン", "tkA.r2.p": "79,000ウォン",
    "tkA.r3.n": "プレミアム", "tkA.r3.s": "25秒（5カット）・フルカスタム・AI BGM込み", "tkA.r3.r": "無料5回・追加25,000ウォン", "tkA.r3.p": "119,000ウォン",
    "tkA.ext": "尺延長・+5秒（1カット）ごとに+15,000ウォン",

    "tkB2B.label": "AGENCY PACKAGE",
    "tkB2B.title": "代理店向け 10本パッケージ",
    "tkB2B.desc": "スタンダード（15秒カスタム）10本・定価79,000ウォンから25%割引（1本59,000ウォン）",
    "tkB2B.alt": "ベーシック10本390,000ウォン・プレミアム10本890,000ウォンは別途相談・修正1回込み（追加修正は別途）",
    "tkB2B.price": "590,000ウォン",
    "tkB2B.cap": "10本・税別",

    "snd.title": "サウンドオプション",
    "snd.sub": "現役10年以上のスタジオエンジニアによるAIサウンド",
    "snd.c1.k": "AI BGM・ライト", "snd.c1.v": "19,000ウォン",
    "snd.c2.k": "AI BGM・スタンダード", "snd.c2.v": "29,000ウォン",
    "snd.c3.k": "ボーカルフックのテーマ曲", "snd.c3.v": "49,000ウォン",
    "snd.c4.k": "エピソード作詞のボーカル曲", "snd.c4.v": "79,000ウォン",
    "snd.note": "ベーシック・スタンダードにAI BGM追加 +29,000ウォン・プレミアムはAI BGM込み・エピソード作詞ボーカル曲はプレミアム +49,000ウォン",

    "wdA.name": "B · ウェディングAIモーション",
    "wdA.sub": "16:9横・20〜45秒",
    "wdA.r1.n": "ベーシック", "wdA.r1.s": "20秒・写真6枚・プリセット10種", "wdA.r1.r": "無料1回・追加15,000ウォン", "wdA.r1.p": "49,000ウォン",
    "wdA.r2.n": "スタンダード", "wdA.r2.s": "30秒・6カット", "wdA.r2.r": "無料2回・追加20,000ウォン", "wdA.r2.p": "99,000ウォン",
    "wdA.r3.n": "プレミアム", "wdA.r3.s": "45秒・9カット＋ストーリー＋横・縦2種＋AI BGM", "wdA.r3.r": "無料5回・追加25,000ウォン", "wdA.r3.p": "159,000ウォン",
    "wdA.ext": "尺延長・AIモーション +5秒（1カット）+25,000ウォン・スライドカット +10,000ウォン",

    "wdB2B.label": "WEDDING PARTNER",
    "wdB2B.title": "式場・フォトスタジオ向け提携価格",
    "wdB2B.desc": "月5本以上のご依頼で・絵コンテ確定後 修正1回込み",
    "wdB2B.l1.k": "ベーシック B2B", "wdB2B.l1.d": "20秒・AIモーション2カット＋スナップ4カット", "wdB2B.l1.p": "69,000ウォン",
    "wdB2B.l2.k": "スタンダード B2B", "wdB2B.l2.d": "30秒・AIモーション6カット", "wdB2B.l2.p": "85,000ウォン",
    "wdB2B.l3.k": "プレミアム B2B", "wdB2B.l3.d": "45秒・AIモーション9カット＋BGM", "wdB2B.l3.p": "129,000ウォン",

    "pr2.label": "PROCESS",
    "pr2.title": "お支払いから納品まで6ステップ",
    "st1.t": "ご注文・お支払い", "st1.d": "注文と決済の完了",
    "st2.t": "ヒアリング・素材受領", "st2.d": "写真・ニックネーム・文言",
    "st3.t": "絵コンテ3案", "st3.d": "3つの演出案をご提案",
    "st4.t": "ご確認", "st4.d": "1案に決定",
    "st5.t": "本制作", "st5.d": "生成・編集・サウンド仕上げ",
    "st6.t": "修正・納品", "st6.d": "無料修正ののち納品",

    "faq.label": "FAQ",
    "faq.title": "よくあるご質問",
    "f1.q": "著作権・肖像権はどうなりますか？",
    "f1.a": "納品した動画は当該案件で自由にご利用いただけます。ポートフォリオ掲載は別途ご同意をいただいた案件のみです。",
    "f2.q": "修正は何回まで可能ですか？",
    "f2.a": "プランごとに無料修正回数（1・2・5回）を設定しています。超過分は1回15,000〜25,000ウォンです。",
    "f3.q": "どのようなファイルで受け取れますか？",
    "f3.a": "MP4のマスターに加え、配信用の縦（9:16）・横（16:9）版とサムネイル画像をお渡しします。",
    "f4.q": "制作期間はどれくらいですか？",
    "f4.a": "絵コンテ確定後に制作に入ります。プランと本数に応じたスケジュールを先にご案内します。",
    "f5.q": "返金規定はありますか？",
    "f5.a": "着手前は全額返金、着手後は進行段階に応じた一部返金となります。",
    "f6.q": "税金計算書は発行できますか？",
    "f6.a": "事業者登録済みのため韓国電子税金計算書を発行します。表示価格はすべて税別です。",

    "ct.label": "CONTACT",
    "ct.title": "提携のご提案・お見積りはメールで承ります。",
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
    "ft.biz": "カーテンコールスタジオ（運営：ADNミュージック）｜代表 ヨム・チャンジュン｜事業者登録番号 156-38-00645",
    "ft.vat": "表示価格はすべて税別 · 韓国電子税金計算書の発行可",
    "ft.rights": "© 2026 CURTAIN CALL STUDIO. All rights reserved.",
    "ft.top": "ページ上部へ"
  }
};

const META = {
  ko: {
    title: "커튼콜 스튜디오 — 틱톡 라이브 리액션 · 웨딩 AI 모션 영상",
    desc: "후원이 터지는 순간, 방송을 압도하는 15초. 틱톡 라이브 9:16 실시간 리액션 영상과 웨딩 AI 모션 영상을 10년 차 프로 스튜디오 엔지니어·프로듀서가 직접 제작합니다. 에이전시·웨딩업체 B2B 제휴."
  },
  en: {
    title: "Curtain Call Studio — TikTok live reactions & wedding AI motion films",
    desc: "Fifteen seconds that own the stream. 9:16 real-time reaction clips for TikTok LIVE and AI motion films for weddings, designed and finished by studio engineers and producers with ten years in the room."
  },
  ja: {
    title: "カーテンコールスタジオ — TikTokライブリアクション・ウェディングAIモーション",
    desc: "投げ銭が弾ける瞬間、配信を圧倒する15秒。TikTokライブ向け9:16リアルタイム・リアクション動画とウェディングAIモーション動画を、現役10年以上のスタジオエンジニア・プロデューサーが制作します。"
  }
};

const LANG_KEY = "cc.lang";
const SUPPORTED = ["ko", "en", "ja"];

function applyLang(lang, persist) {
  if (!SUPPORTED.includes(lang)) lang = "ko";
  const dict = DICT[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (typeof value === "string") el.textContent = value;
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

  // 복사 버튼 라벨 초기화 (번역 후 상태가 남지 않도록)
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

/* ------------------------------ 2. 인터랙션 -------------------------------- */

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
  if (!btn || !menu) return;

  const close = () => {
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) close();
  });
}

function initLang() {
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* noop */ }
  applyLang(saved && SUPPORTED.includes(saved) ? saved : "ko", false);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });
}

function initCards() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine) return;

  document.querySelectorAll(".card").forEach((card) => {
    const main = card.querySelector(".card-img");
    const altSrc = main && main.getAttribute("data-alt");
    if (!main || !altSrc) return;

    let alt = null;
    const enter = () => {
      if (!alt) {
        alt = document.createElement("img");
        alt.className = "card-img card-img--alt";
        alt.alt = "";
        alt.decoding = "async";
        alt.src = altSrc;
        alt.addEventListener("load", () => card.classList.add("is-hover"));
        main.parentNode.appendChild(alt);
      } else {
        card.classList.add("is-hover");
      }
    };
    const leave = () => card.classList.remove("is-hover");

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
  });
}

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

function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(
    ".pillar, .card, .tile-more, .track, .step, .faq-item, .b2b, .contact-inner > *, .sec-head"
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 60}ms`;
    io.observe(el);
  });
}

/* ---------------------------------- 부트 ---------------------------------- */
function boot() {
  initHeader();
  initMenu();
  initLang();
  initCards();
  initCopy();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
