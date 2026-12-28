// v2 디자인: 사진 중심, 고급스러운 레이아웃. common.js 다음에 불러온다.
const PRET = '<link rel="preconnect" href="https://cdn.jsdelivr.net"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" rel="stylesheet">';
Object.assign(SITES.kukje, { deep:'#121b2e', fonts: PRET + '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700;900&display=swap" rel="stylesheet">',
  vars:'--brand:#1b2740;--brand2:#b8743f;--accent:#d9a066;--soft:#f3ecdf;--bg:#fbf8f2;--card:#fff;--ink:#1d2433;--sub:#5f6675;--line:#e7dfcf;--radius:14px;--fh:"Noto Serif KR",serif;--fb:"Pretendard Variable",Pretendard,sans-serif;--onbrand:#fff;--deep:#121b2e',
  logo:'<span class="mark mk-k">국</span><span class="lg-serif">국제학교<em>.kr</em></span>', about:'공식 자료로 정리한 국제학교 정보. 학비, 입학 조건, 학력 인정을 출처와 함께 비교합니다.' });
Object.assign(SITES.intl, { deep:'#3a0f1d', fonts: PRET,
  vars:'--brand:#8c1d40;--brand2:#3a0f1d;--accent:#e0a526;--soft:#fbf0f3;--bg:#ffffff;--card:#fff;--ink:#1f1418;--sub:#6e5a61;--line:#eee2e6;--radius:18px;--fh:"Pretendard Variable",Pretendard,sans-serif;--fb:"Pretendard Variable",Pretendard,sans-serif;--onbrand:#fff;--deep:#3a0f1d',
  logo:'<span class="mark mk-i">i</span><span>Intl<b>School</b></span>', about:'국제학교 입학 자격과 학비를 법령 원문과 공시 자료로 확인하는 가이드.' });
Object.assign(SITES.ontutor, { deep:'#151d5a', fonts: PRET + '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Nanum+Pen+Script&display=swap" rel="stylesheet">',
  vars:'--brand:#2733a0;--brand2:#151d5a;--accent:#b6e335;--soft:#eef0ff;--bg:#ffffff;--card:#fff;--ink:#111634;--sub:#5a6185;--line:#e4e7f5;--radius:18px;--fh:"Pretendard Variable",Pretendard,sans-serif;--fb:"Pretendard Variable",Pretendard,sans-serif;--onbrand:#fff;--deep:#151d5a',
  logo:'<span class="mark mk-o">on</span><span>on<b>tutor</b></span>', about:'IB·AP·IGCSE·SAT, 국제학교 커리큘럼을 아는 선생님과 1:1 화상수업.' });
Object.assign(SITES.hwasang, { deep:'#3a2414', fonts: PRET + '<link href="https://fonts.googleapis.com/css2?family=Jua&family=Nanum+Pen+Script&display=swap" rel="stylesheet">',
  vars:'--brand:#f26b1d;--brand2:#3a2414;--accent:#ffb36b;--soft:#fff1e4;--bg:#fffaf5;--card:#fff;--ink:#2b1c12;--sub:#6e5d50;--line:#f1e2d2;--radius:24px;--fh:"Pretendard Variable",Pretendard,sans-serif;--fb:"Pretendard Variable",Pretendard,sans-serif;--onbrand:#fff;--deep:#3a2414',
  logo:'<span class="mark mk-h">▶</span><span class="lg-jua">화상과외.kr</span>', about:'초등부터 고3까지, 전국 어디서나 집에서 받는 1:1 화상과외.' });
Object.assign(SITES.teacher, { deep:'#123d2a', fonts: PRET + '<link href="https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap" rel="stylesheet">',
  vars:'--brand:#22995a;--brand2:#123d2a;--accent:#8fd694;--soft:#ecf8f0;--bg:#ffffff;--card:#fff;--ink:#17231c;--sub:#5d6b63;--line:#e2ece6;--radius:18px;--fh:"Pretendard Variable",Pretendard,sans-serif;--fb:"Pretendard Variable",Pretendard,sans-serif;--onbrand:#fff;--deep:#123d2a',
  logo:'<span class="mark mk-t">✓</span><span>과외선생님<b>.kr</b></span>', about:'좋은 과외 선생님 고르는 법, 과외비와 환불 기준까지. 처음 구하는 학부모를 위한 가이드.' });

SITES.kukje.banner = 'library.jpg'; SITES.intl.banner = 'hall.jpg'; SITES.ontutor.banner = 'notes.jpg'; SITES.hwasang.banner = 'hero.jpg'; SITES.teacher.banner = 'check.jpg';
globalThis.ICONS = {
  check:'<path d="M20 6 9 17l-5-5"/>', shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
  video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>', phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  map:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>', arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>', search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>', home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>', pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>', heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
};
globalThis.icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
globalThis.img = (file, alt, cls = '') => `<img class="${cls}" src="/assets/img/${file}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

globalThis.BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{font-family:var(--fb);color:var(--ink);background:var(--bg);line-height:1.7;font-size:16.5px;word-break:keep-all;-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.ic{width:22px;height:22px;flex:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 28px}
.narrow{max-width:860px;margin:0 auto;padding:0 28px}
h1,h2,h3{font-family:var(--fh);letter-spacing:-.03em;line-height:1.28;font-weight:800}
.skip{position:absolute;left:-999px}
/* header */
header.site{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.86);backdrop-filter:saturate(180%) blur(14px);-webkit-backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid rgba(0,0,0,.06)}
.top{display:flex;align-items:center;justify-content:space-between;height:72px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:21px;color:var(--ink);letter-spacing:-.03em}
.logo b{color:var(--brand)}
.logo em{font-style:normal;color:var(--brand2)}
.mark{width:34px;height:34px;border-radius:10px;background:var(--brand);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;font-family:var(--fb);box-shadow:0 6px 14px rgba(0,0,0,.12)}
.mk-k{background:linear-gradient(135deg,#1b2740,#34466b);font-family:"Noto Serif KR",serif}
.mk-o{font-family:"Space Grotesk",sans-serif;font-size:13px;background:linear-gradient(135deg,#2733a0,#4a57d6)}
.mk-h{font-size:12px;border-radius:50%;background:linear-gradient(135deg,#f26b1d,#ff9b4a)}
.mk-t{background:linear-gradient(135deg,#22995a,#4cc27f)}
.mk-i{background:linear-gradient(135deg,#8c1d40,#c2445f);font-style:italic;font-family:Georgia,serif;font-size:18px}
.lg-serif{font-family:"Noto Serif KR",serif;font-weight:900}
.lg-jua{font-family:Jua,sans-serif;font-weight:400;font-size:25px;color:var(--brand)}
nav.gnb{display:flex;align-items:center;gap:4px}
nav.gnb a{padding:9px 14px;font-size:15px;color:var(--sub);font-weight:600;border-radius:10px;transition:.2s}
nav.gnb a:hover{color:var(--ink);background:var(--soft)}
nav.gnb a.cta-nav{background:var(--brand);color:#fff;margin-left:10px;padding:10px 18px;border-radius:999px;box-shadow:0 8px 18px -6px var(--brand)}
nav.gnb a.cta-nav:hover{filter:brightness(1.08)}
.menu-btn{display:none;background:none;border:0;padding:8px}
.menu-btn span{display:block;width:22px;height:2px;background:var(--ink);margin:5px 0;border-radius:2px}
/* buttons */
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--brand);color:#fff;padding:15px 26px;border-radius:999px;font-weight:700;border:0;font-family:inherit;font-size:16px;cursor:pointer;transition:.2s;box-shadow:0 12px 24px -10px var(--brand)}
.btn:hover{transform:translateY(-2px);filter:brightness(1.06)}
.btn .ic{width:18px;height:18px}
.btn.ghost{background:rgba(255,255,255,.14);color:#fff;box-shadow:none;border:1.5px solid rgba(255,255,255,.55);backdrop-filter:blur(6px)}
.btn.line{background:#fff;color:var(--ink);border:1.5px solid var(--line);box-shadow:none}
.btn.line:hover{border-color:var(--brand);color:var(--brand)}
.btn.white{background:#fff;color:var(--brand2);box-shadow:0 12px 24px -10px rgba(0,0,0,.4)}
/* sections */
section.blk{padding:96px 0}
section.blk.tight{padding:64px 0}
section.alt{background:var(--soft)}
section.dark{background:var(--deep);color:#fff}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--brand)}
.eyebrow:before{content:"";width:22px;height:2px;background:currentColor;border-radius:2px}
section.dark .eyebrow{color:var(--accent)}
.sec-h{max-width:720px;margin-bottom:44px}
.sec-h.center{margin-left:auto;margin-right:auto;text-align:center}
.sec-h.center .eyebrow:before{display:none}
.sec-h h2{font-size:40px;margin:12px 0 12px}
.sec-h p{font-size:18px;color:var(--sub)}
section.dark .sec-h p{color:rgba(255,255,255,.72)}
.grid{display:grid;gap:22px}
.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:28px;transition:.25s}
a.card:hover,.card.hover:hover{transform:translateY(-4px);box-shadow:0 24px 48px -24px rgba(20,30,60,.28);border-color:transparent}
.icon-box{width:52px;height:52px;border-radius:16px;background:var(--soft);color:var(--brand);display:flex;align-items:center;justify-content:center;margin-bottom:18px}
.icon-box .ic{width:26px;height:26px}
.card h3{font-size:20px;margin-bottom:8px}
.card p{font-size:15.5px;color:var(--sub)}
.more{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-weight:700;color:var(--brand);font-size:15px}
.more .ic{width:16px;height:16px;transition:.2s}
a.card:hover .more .ic{transform:translateX(4px)}
/* split feature */
.split{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.split.rev .split-img{order:2}
.split-img{position:relative}
.split-img img{width:100%;aspect-ratio:4/3.4;object-fit:cover;border-radius:28px;box-shadow:0 40px 80px -40px rgba(10,20,50,.45)}
.split-img .float{position:absolute;background:#fff;border-radius:18px;padding:16px 20px;box-shadow:0 20px 40px -16px rgba(10,20,50,.3);display:flex;gap:12px;align-items:center;font-size:14px;color:var(--ink)}
.split-img .float b{display:block;font-size:18px}
.split-img .float .icon-box{margin:0;width:44px;height:44px;border-radius:12px}
.f-br{right:-24px;bottom:28px}.f-tl{left:-24px;top:28px}
.split h2{font-size:38px;margin:14px 0 16px}
.split p.lead{font-size:18px;color:var(--sub);margin-bottom:22px}
.ticks{list-style:none;display:grid;gap:14px;margin:22px 0 30px}
.ticks li{display:flex;gap:12px;align-items:flex-start;font-size:16.5px}
.ticks li .ic{color:#fff;background:var(--brand);border-radius:50%;padding:4px;width:24px;height:24px;margin-top:2px}
.ticks li b{display:block}
.ticks li span{color:var(--sub);font-size:15px}
/* stats */
.stats-band{display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#fff;border-radius:24px;box-shadow:0 30px 60px -30px rgba(10,20,50,.3);position:relative;z-index:3}
.stats-band div{padding:30px 28px;border-right:1px solid var(--line)}
.stats-band div:last-child{border-right:0}
.stats-band strong{display:block;font-size:38px;font-weight:800;color:var(--brand);letter-spacing:-.04em;line-height:1.1;font-family:var(--fb)}
.stats-band span{font-size:14px;color:var(--sub)}
.stats-band small{display:block;font-size:12px;color:#98a0ad;margin-top:4px}
/* hero base */
.hero{position:relative;overflow:hidden}
.hero-photo{position:relative;min-height:640px;display:flex;align-items:center;color:#fff}
.hero-photo .bg{position:absolute;inset:0;background-size:cover;background-position:center}
.hero-photo .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,16,30,.86) 0%,rgba(10,16,30,.6) 45%,rgba(10,16,30,.1) 100%)}
.hero-photo .wrap{position:relative;z-index:2;width:100%}
.hero h1{font-size:60px;line-height:1.16;margin:18px 0 20px}
.hero p.lead{font-size:19px;opacity:.9;max-width:560px;margin-bottom:34px}
.hero .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);font-size:14px;font-weight:600;backdrop-filter:blur(6px)}
.hero .chip .dot{width:8px;height:8px;border-radius:50%;background:var(--accent)}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.hero-split{padding:72px 0 96px;background:radial-gradient(1200px 500px at 85% -10%,var(--soft),transparent 70%)}
.hero-split .grid2{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
.hero-split h1{color:var(--ink)}
.hero-split p.lead{color:var(--sub);opacity:1}
.hero-split h1 em{font-style:normal;color:var(--brand);position:relative;white-space:nowrap}
.hero-split h1 em:after{content:"";position:absolute;left:0;right:0;bottom:6px;height:12px;background:var(--accent);opacity:.35;border-radius:6px;z-index:-1}
.hero-split .chip{background:var(--soft);border:0;color:var(--brand);backdrop-filter:none}
.hero-visual{position:relative}
.hero-visual>img{width:100%;aspect-ratio:1/1.02;object-fit:cover;border-radius:36px;box-shadow:0 50px 90px -40px rgba(10,20,60,.5)}
.hero-visual .float{position:absolute;background:#fff;border-radius:20px;padding:16px 18px;box-shadow:0 24px 50px -20px rgba(10,20,60,.35);display:flex;gap:12px;align-items:center;font-size:13.5px;color:var(--sub);animation:bob 5s ease-in-out infinite}
.hero-visual .float b{display:block;font-size:17px;color:var(--ink)}
.hero-visual .float .icon-box{margin:0;width:44px;height:44px;border-radius:12px}
.hero-visual .f1{left:-34px;top:12%}.hero-visual .f2{right:-24px;bottom:12%;animation-delay:-2.5s}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.trust-line{display:flex;gap:22px;flex-wrap:wrap;margin-top:30px;font-size:14px;color:var(--sub)}
.trust-line span{display:inline-flex;align-items:center;gap:6px}
.trust-line .ic{width:17px;height:17px;color:var(--brand)}
.hero-photo .trust-line{color:rgba(255,255,255,.82)}.hero-photo .trust-line .ic{color:var(--accent)}
/* subpage hero (page-head) */
.crumb{margin:0 calc(50% - 50vw);padding:22px calc(50vw - 50% + 0px) 0;background:var(--deep);color:rgba(255,255,255,.6);font-size:13px}
.crumb a{color:rgba(255,255,255,.85)}
.page-head{position:relative;margin:0 calc(50% - 50vw) 48px;padding:34px calc(50vw - 50%) 64px;background:var(--deep);color:#fff;overflow:hidden}
.page-head:before{content:"";position:absolute;right:0;top:0;bottom:0;width:46%;background:var(--banner) center/cover;opacity:.55;-webkit-mask-image:linear-gradient(90deg,transparent,#000 60%);mask-image:linear-gradient(90deg,transparent,#000 60%)}
.page-head>*{position:relative;z-index:1;max-width:760px}
.page-head:after{content:"연출 이미지";position:absolute;right:16px;bottom:12px;font-size:11px;color:rgba(255,255,255,.55)}
.page-head .kicker{font-size:13px;font-weight:800;letter-spacing:.12em;color:var(--accent)}
.page-head h1{font-size:44px;margin:10px 0 12px;color:#fff}
.page-head .en{color:var(--accent);font-size:18px;font-family:var(--fh)}
.page-head p{font-size:18px;color:rgba(255,255,255,.78)}
.meta{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:rgba(255,255,255,.6);margin-top:14px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08)}
/* prose */
.prose{font-size:17px;line-height:1.85}
.prose h2{font-size:28px;margin:52px 0 14px;padding-top:6px}
.prose h3{font-size:21px;margin:30px 0 10px}
.prose p{margin:12px 0}
.prose ul,.prose ol{margin:12px 0 12px 22px}
.prose li{margin:7px 0}
.prose li::marker{color:var(--brand)}
.prose table{width:100%;border-collapse:separate;border-spacing:0;margin:20px 0;font-size:15.5px;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.prose th,.prose td{border-bottom:1px solid var(--line);padding:13px 14px;text-align:left;vertical-align:top}
.prose tr:last-child td{border-bottom:0}
.prose th{background:var(--soft);font-weight:700}
.prose .src,.src{font-size:13px;color:var(--sub)}
.prose .src a,.src a{text-decoration:underline;text-underline-offset:2px}
.note{font-size:13.5px;color:var(--sub)}
.callout{display:flex;gap:14px;background:var(--soft);border-radius:16px;padding:20px 22px;margin:22px 0;font-size:16px}
.callout:before{content:"i";flex:none;width:26px;height:26px;border-radius:50%;background:var(--brand);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-style:italic}
table.data{width:100%;border-collapse:collapse;font-size:15px;background:#fff}
table.data th{background:var(--soft);text-align:left;padding:14px;font-weight:700;font-size:14px;color:var(--sub)}
table.data td{padding:16px 14px;border-top:1px solid var(--line);vertical-align:middle}
table.data tbody tr{transition:.15s}table.data tbody tr:hover{background:#fafbfd}
.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 20px 40px -30px rgba(10,20,50,.25)}
/* steps */
.steps{counter-reset:st;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;list-style:none}
.steps li{position:relative;background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:30px 24px}
.steps li:before{counter-increment:st;content:"0" counter(st);display:block;font-size:34px;font-weight:800;color:var(--brand);opacity:.9;letter-spacing:-.04em;margin-bottom:10px;font-family:var(--fb)}
.steps b{display:block;font-size:18px;margin-bottom:4px}
.steps p{font-size:14.5px;color:var(--sub)}
section.dark .steps li{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)}
section.dark .steps li:before{color:var(--accent)}section.dark .steps p{color:rgba(255,255,255,.65)}
/* faq */
.faq details{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px 24px;margin-bottom:12px;transition:.2s}
.faq details[open]{box-shadow:0 18px 40px -28px rgba(10,20,50,.35);border-color:transparent}
.faq summary{font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px;font-size:17px}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"+";font-size:22px;color:var(--brand);line-height:1;transition:.2s}
.faq details[open] summary:after{transform:rotate(45deg)}
.faq p{margin-top:10px;color:var(--sub)}
/* cta */
.cta{position:relative;overflow:hidden;border-radius:32px;padding:64px;color:#fff;background:linear-gradient(120deg,var(--deep) 0%,var(--deep) 45%,transparent 100%),var(--cta-img,var(--banner)) center/cover;margin:40px 0 90px;display:flex;justify-content:space-between;align-items:center;gap:30px}
.cta h2{font-size:34px;color:#fff;max-width:560px}
.cta p{opacity:.82;margin-top:10px;max-width:520px}
.cta .acts{display:flex;flex-direction:column;gap:10px;flex:none}
/* form */
.form-shell{display:grid;grid-template-columns:.8fr 1.2fr;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 40px 80px -40px rgba(10,20,50,.35);border:1px solid var(--line)}
.form-side{position:relative;padding:44px;color:#fff;background:linear-gradient(180deg,rgba(0,0,0,.15),var(--deep)),var(--banner) center/cover}
.form-side h3{font-size:26px;color:#fff;margin-bottom:10px}
.form-side p{opacity:.85}
.form-side .ticks li .ic{background:var(--accent);color:var(--deep)}
.form-side .ticks li span{color:rgba(255,255,255,.75)}
.form-main{padding:44px}
form.consult{display:grid;grid-template-columns:1fr 1fr;gap:14px}
form.consult label{font-size:13.5px;font-weight:700;display:block;margin-bottom:6px}
form.consult input,form.consult select,form.consult textarea{width:100%;padding:14px 15px;border:1.5px solid var(--line);border-radius:12px;font-family:inherit;font-size:15.5px;background:#fbfcfd;color:var(--ink);transition:.2s}
form.consult input:focus,form.consult select:focus,form.consult textarea:focus{outline:0;border-color:var(--brand);background:#fff;box-shadow:0 0 0 4px var(--soft)}
form.consult .full{grid-column:1/3}
form.consult .agree{font-size:13px;color:var(--sub);display:flex;gap:10px;align-items:flex-start}
form.consult .agree input{width:18px;height:18px;margin-top:2px;accent-color:var(--brand)}
form.consult button{grid-column:1/3;justify-content:center;padding:17px}
.ok-msg{background:var(--soft);border-radius:12px;padding:16px;font-weight:700;margin-top:14px;color:var(--brand2)}
main{overflow-x:clip}
.lnk{font-weight:700;color:var(--brand);display:inline-flex;gap:6px;align-items:center}
.lnk .ic{width:16px;height:16px}
/* 연출 이미지 표기 */
.cap{position:absolute;right:14px;bottom:14px;z-index:3;font-size:11.5px;font-weight:600;color:#fff;background:rgba(0,0,0,.45);padding:4px 10px;border-radius:999px;backdrop-filter:blur(4px);letter-spacing:0}
.hero-photo .cap{bottom:auto;top:16px;right:20px}
.hero-visual .cap{right:18px;bottom:18px}
/* 선택기 */
.picker{background:#fff;border-radius:24px;padding:26px;box-shadow:0 40px 80px -40px rgba(10,20,60,.45);border:1px solid var(--line);color:var(--ink)}
.pk-h{font-weight:800;font-size:18px;margin-bottom:14px}
.pk-g{margin-bottom:14px}.pk-g b{display:block;font-size:13px;color:var(--sub);margin-bottom:8px;font-weight:700}
.pk-o{display:flex;flex-wrap:wrap;gap:8px}
.pk-o label{border:1.5px solid var(--line);border-radius:999px;padding:8px 14px;font-size:14.5px;cursor:pointer;transition:.15s;background:#fff}
.pk-o label:hover{border-color:var(--brand)}
.pk-o input{position:absolute;opacity:0;pointer-events:none}
.pk-o label:has(input:checked){background:var(--brand);border-color:var(--brand);color:#fff;font-weight:700}
.pk-go{width:100%;justify-content:center;margin-top:6px;opacity:.55}
.pk-go.ready{opacity:1}
/* 수업 예시 화면 */
.lesson{position:relative;background:#fff;border-radius:24px;box-shadow:0 40px 80px -36px rgba(10,20,60,.45);border:1px solid var(--line);overflow:hidden;font-size:15px;margin:0}
.ls-top{display:flex;align-items:center;gap:12px;padding:12px 18px;background:#f4f5f8;border-bottom:1px solid var(--line);font-size:14px}
.ls-dots{display:flex;gap:5px}.ls-dots i{width:10px;height:10px;border-radius:50%;background:#ff5f57}.ls-dots i:nth-child(2){background:#febc2e}.ls-dots i:nth-child(3){background:#28c840}
.ls-live{margin-left:auto;color:#e5484d;font-size:12px;font-weight:700}
.ls-body{padding:20px 22px;display:grid;gap:12px}
.ls-prob{background:var(--soft);border-radius:14px;padding:14px 16px}
.ls-prob em,.ls-fix em{display:block;font-style:normal;font-size:12px;font-weight:800;color:var(--brand);letter-spacing:.04em;margin-bottom:4px}
.ls-work{font-family:"Nanum Pen Script",cursive;font-size:24px;line-height:1.35;color:#1f3a8a;padding:4px 6px}
.hw.wrong{text-decoration:line-through;text-decoration-color:#e5484d;text-decoration-thickness:2px}
.hw .red{display:inline-block;margin-left:10px;color:#e5484d;text-decoration:none;font-size:22px}
.ls-fix{border-left:4px solid #e5484d;background:#fff6f6;border-radius:0 12px 12px 0;padding:12px 16px;font-size:14.5px}
.ls-fix em{color:#e5484d}
.ls-note{margin:0 22px 18px;border:1.5px dashed var(--line);border-radius:14px;padding:12px 16px;font-size:14px;color:var(--sub)}
.ls-note b{display:block;color:var(--ink);font-size:13px;margin-bottom:2px}
.lesson figcaption{font-size:11.5px;color:#98a0ad;text-align:right;padding:0 22px 14px}
/* 반응형 표 */
@media (max-width:640px){
  table.resp thead{display:none}
  table.resp,table.resp tbody,table.resp tr,table.resp td{display:block;width:100%}
  table.resp tr{padding:16px 18px;border-top:1px solid var(--line)}
  table.resp tbody tr:first-child{border-top:0}
  table.resp td{border:0!important;padding:3px 0!important;display:flex;gap:12px;font-size:14.5px}
  table.resp td:before{content:attr(data-label);flex:none;width:76px;color:var(--sub);font-size:13px}
  table.resp td.t-main{display:block;font-size:16px;margin-bottom:6px}
  table.resp td.t-main:before{display:none}
}
/* 폼 부가 */
.more-f summary{cursor:pointer;font-size:14px;color:var(--brand);font-weight:700;list-style:none}
.more-f summary::-webkit-details-marker{display:none}
.more-g{display:grid;grid-template-columns:1fr;gap:12px;margin-top:12px}
.form-in .mbar{transform:translateY(110%)}
.mbar{transition:transform .25s}
section.dark .card{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#fff}
section.dark .card p{color:rgba(255,255,255,.68)}
section.dark .icon-box{background:rgba(255,255,255,.1);color:var(--accent)}
/* footer */
footer.site{background:#0d1117;color:rgba(255,255,255,.62);padding:72px 0 110px;font-size:14px;margin-top:0}
footer.site .fgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:40px;margin-bottom:40px}
footer.site .flogo{font-size:22px;font-weight:800;color:#fff;margin-bottom:12px;display:flex;align-items:center;gap:10px}
footer.site .flogo .lg-jua{color:#fff}
footer.site h4{color:#fff;font-size:14px;margin-bottom:14px}
footer.site ul{list-style:none;display:grid;gap:8px}
footer.site a:hover{color:#fff}
footer.site .phone{font-size:24px;font-weight:800;color:#fff;letter-spacing:-.02em}
footer.site .fbot{border-top:1px solid rgba(255,255,255,.1);padding-top:24px;font-size:12.5px;line-height:1.8}
.chat-fab{position:fixed;right:24px;bottom:24px;display:flex;align-items:center;gap:8px;background:var(--brand);color:#fff;border-radius:999px;padding:15px 22px;font-weight:700;box-shadow:0 16px 32px -10px var(--brand);z-index:40;border:0;font-family:inherit;font-size:15px;cursor:pointer;transition:.2s}
.chat-fab:hover{transform:translateY(-3px)}
.chat-fab .ic{width:19px;height:19px}
.mbar{display:none}
/* reveal */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none}.hero-visual .float{animation:none}}
@media (max-width:980px){
  .g3,.g4{grid-template-columns:repeat(2,1fr)}
  .steps{grid-template-columns:repeat(2,1fr)}
  .split,.hero-split .grid2,.form-shell{grid-template-columns:1fr;gap:40px}
  .split.rev .split-img{order:0}
  nav.gnb{display:none;position:absolute;top:72px;left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;padding:12px 20px 20px;border-bottom:1px solid var(--line);box-shadow:0 20px 30px -20px rgba(0,0,0,.2)}
  nav.gnb.open{display:flex}
  nav.gnb a.cta-nav{margin:8px 0 0;text-align:center}
  .menu-btn{display:block}
  .hero h1{font-size:44px}
  .stats-band{grid-template-columns:repeat(2,1fr)}
  .stats-band div:nth-child(2){border-right:0}
  .stats-band div:nth-child(-n+2){border-bottom:1px solid var(--line)}
  footer.site .fgrid{grid-template-columns:1fr}
  .cta{flex-direction:column;align-items:flex-start;padding:44px}
  .hero-visual .f1{left:10px}.hero-visual .f2{right:10px}
}
@media (max-width:640px){
  body{font-size:16px}
  .wrap,.narrow{padding:0 20px}
  section.blk{padding:68px 0}
  .g2,.g3,.g4,.steps{grid-template-columns:1fr}
  .hero h1{font-size:34px}
  .hero-photo{min-height:560px;padding:40px 0 96px}
  .hero-split{padding:40px 0 64px}
  .hero-visual .float{display:none}
  .picker{padding:20px}
  .hero-photo .bg:after{background:linear-gradient(180deg,rgba(10,16,30,.45),rgba(10,16,30,.88))}
  .sec-h h2,.split h2{font-size:29px}
  .page-head h1{font-size:31px}
  .page-head:before{width:100%;opacity:.25}
  form.consult{grid-template-columns:1fr}
  form.consult .full,form.consult button{grid-column:1}
  .form-main,.form-side{padding:28px}
  .cta{padding:34px 26px;border-radius:24px}
  .cta h2{font-size:26px}
  .chat-fab{display:none}
  .split-img .float{display:none}
  .mbar{display:grid;grid-template-columns:1fr 1.3fr 1fr;position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid var(--line);z-index:60;box-shadow:0 -10px 30px -10px rgba(0,0,0,.15)}
  .mbar a,.mbar button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;font-size:12.5px;font-weight:700;background:none;border:0;font-family:inherit;color:var(--ink)}
  .mbar .ic{width:20px;height:20px}
  .mbar a.main{background:var(--brand);color:#fff;font-size:14px;justify-content:center;flex-direction:row;gap:6px}
}
`;

globalThis.SITE_JS = (s) => `/* ${s.name} 공통 스크립트 */
var CHANNEL_PLUGIN_KEY = ""; // 채널톡 플러그인 키 (새 채널 생성 후 입력)
var FORM_ENDPOINT = "https://formsubmit.co/ajax/ookkoo12@naver.com";
(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('nav.gnb');
  if(b&&n)b.addEventListener('click',function(){n.classList.toggle('open')});
  if(CHANNEL_PLUGIN_KEY){
    (function(){var w=window;if(w.ChannelIO)return;var ch=function(){ch.c(arguments)};ch.q=[];ch.c=function(a){ch.q.push(a)};w.ChannelIO=ch;function l(){if(w.ChannelIOInitialized)return;w.ChannelIOInitialized=true;var s=document.createElement('script');s.async=true;s.src='https://cdn.channel.io/plugin/ch-plugin-web.js';var x=document.getElementsByTagName('script')[0];if(x.parentNode)x.parentNode.insertBefore(s,x)}if(document.readyState==='complete')l();else{w.addEventListener('DOMContentLoaded',l);w.addEventListener('load',l)}})();
    ChannelIO('boot',{pluginKey:CHANNEL_PLUGIN_KEY,hideChannelButtonOnBoot:true,profile:{site:'${s.domain}'}});
  }
  document.querySelectorAll('[data-chat]').forEach(function(el){el.addEventListener('click',function(e){
    if(CHANNEL_PLUGIN_KEY&&window.ChannelIO){e.preventDefault();ChannelIO('showMessenger');}else{location.href='/contact.html';}
  })});
  /* 첫 화면 선택기: 고른 값을 상담 폼으로 넘김 (개인정보 아님) */
  document.querySelectorAll('[data-picker]').forEach(function(p){
    var go=p.querySelector('[data-go]');
    p.addEventListener('change',function(){var all=true;p.querySelectorAll('[data-group]').forEach(function(g){if(!g.querySelector('input:checked'))all=false});if(go)go.classList.toggle('ready',all)});
    if(go)go.addEventListener('click',function(e){e.preventDefault();var q=[];p.querySelectorAll('[data-group]').forEach(function(g){var c=g.querySelector('input:checked');if(c)q.push(g.dataset.group+'='+encodeURIComponent(c.value))});location.href='/contact.html'+(q.length?'?'+q.join('&'):'')+'#form';});
  });
  var f=document.getElementById('consultForm');
  if(f){
    var ps=new URLSearchParams(location.search);
    [['grade','c_grade'],['topic','c_topic'],['detail','c_memo']].forEach(function(m){var v=ps.get(m[0]),el=document.getElementById(m[1]);if(!v||!el)return;if(el.tagName==='SELECT'){var ok=false;for(var i=0;i<el.options.length;i++){if(el.options[i].value===v){el.selectedIndex=i;ok=true}}if(!ok){var o=document.createElement('option');o.textContent=v;el.appendChild(o);el.value=v}}else{el.value=v;var dd=el.closest('details');if(dd)dd.open=true;}});
    if('IntersectionObserver' in window){var fo=new IntersectionObserver(function(es){document.body.classList.toggle('form-in',es[0].isIntersecting)});fo.observe(f);}
    f.addEventListener('submit',async function(e){
      e.preventDefault();
      var v=function(id){return (document.getElementById(id)||{}).value||''};
      if(v('c_phone').replace(/[^0-9]/g,'').length<10){alert('회신받을 연락처를 정확히 입력해 주세요.');return}
      if(!document.getElementById('c_agree').checked){alert('개인정보 수집·이용에 동의해 주세요.');return}
      var btn=f.querySelector('button[type=submit]'),o=btn.textContent;btn.disabled=true;btn.textContent='접수 중…';
      var payload={_subject:'[${s.domain}] 상담 신청 · '+v('c_grade')+' '+v('c_topic'),_template:'table',_captcha:'false',사이트:'${s.domain}',학년:v('c_grade'),관심:v('c_topic'),연락처:v('c_phone'),통화희망시간:v('c_time'),성함:v('c_name'),학교:v('c_school'),사는곳:v('c_region'),남길말:v('c_memo'),접수페이지:location.pathname,접수시각:new Date().toLocaleString('ko-KR')};
      try{var r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw 0;var j=await r.json().catch(function(){return {}});if(String(j.success)!=='true')throw 0;
        document.getElementById('consultOk').hidden=false;btn.textContent='접수 완료';f.reset();}
      catch(err){alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 ${PHONE}로 연락 주세요.');btn.disabled=false;btn.textContent=o;}
    });
  }
  var els=document.querySelectorAll('.reveal');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
})();
`;

globalThis.consultForm = (s, topics, grades) => `
<form class="consult" id="consultForm" novalidate>
  <div><label for="c_grade">학년</label><select id="c_grade">${(grades || ['초등','중등','고등','기타']).map(g => `<option>${g}</option>`).join('')}</select></div>
  <div><label for="c_topic">상담 받을 내용</label><select id="c_topic">${topics.map(t => `<option>${t}</option>`).join('')}</select></div>
  <div><label for="c_phone">회신받을 연락처</label><input id="c_phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000"></div>
  <div><label for="c_time">통화 편한 시간</label><select id="c_time"><option>언제든 괜찮아요</option><option>오전 (9~12시)</option><option>오후 (12~18시)</option><option>저녁 (18~21시)</option><option>문자로 먼저 연락 주세요</option></select></div>
  <details class="full more-f"><summary>더 자세히 남기기 (선택)</summary><div class="more-g"><div><label for="c_name">보호자 성함</label><input id="c_name" autocomplete="name" placeholder="선택"></div><div><label for="c_school">다니는 학교</label><input id="c_school" placeholder="예: OO중, OO국제학교 (선택)"></div><div class="full"><label for="c_region">사는 곳</label><input id="c_region" placeholder="예: 서울 강남구 / 싱가포르 (시간대 확인용)"></div><div class="full"><label for="c_memo">남길 말</label><textarea id="c_memo" rows="3" placeholder="고민, 현재 상황, 원하는 수업 시간 등"></textarea></div></div></details>
  <div class="full agree"><input type="checkbox" id="c_agree"><label for="c_agree" style="font-weight:400">[필수] 개인정보 수집·이용 동의: 연락처와 입력한 내용을 상담 목적으로만 쓰고, 상담이 끝나면 지체 없이 파기합니다. <a href="/privacy.html" style="text-decoration:underline">처리방침</a></label></div>
  <button class="btn" type="submit">상담 신청하기 ${icon('arrow')}</button>
  <p class="full note" style="text-align:center">신청해도 비용이 들지 않고, 수업 등록을 강요하지 않아요.</p>
</form>
<div class="ok-msg" id="consultOk" hidden>접수됐습니다. 확인 후 연락드릴게요. 급하시면 ${PHONE}로 전화 주세요.</div>`;

// 첫 화면 선택기: groups = [[제목, 'grade'|'topic'|'detail', [옵션...]]]
globalThis.picker = (title, groups, btn) => `<div class="picker" data-picker><div class="pk-h">${title}</div>${groups.map(([t, key, opts]) => `<div class="pk-g" data-group="${key}"><b>${t}</b><div class="pk-o">${opts.map(o => `<label><input type="radio" name="pk_${key}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div></div>`).join('')}<a class="btn pk-go" data-go href="/contact.html">${btn} ${icon('arrow')}</a></div>`;

// 설명용 수업 화면 예시 (직접 만든 도식, 실제 학생 기록 아님)
globalThis.lessonMock = ({ title, problem, work, fix, note, tag = '설명용 예시 · 실제 학생 기록 아님' }) => `<figure class="lesson"><div class="ls-top"><span class="ls-dots"><i></i><i></i><i></i></span><b>${title}</b><span class="ls-live">● 수업 중</span></div>
<div class="ls-body"><div class="ls-prob"><em>문제</em>${problem}</div><div class="ls-work">${work.map(w => `<div class="hw${w[1] ? ' wrong' : ''}">${w[0]}${w[1] ? `<span class="red">${w[1]}</span>` : ''}</div>`).join('')}</div>${fix ? `<div class="ls-fix"><em>선생님 판서</em>${fix}</div>` : ''}</div>
<div class="ls-note"><b>수업 후 메모</b>${note}</div><figcaption>${tag}</figcaption></figure>`;

globalThis.cap = (t = '연출 이미지') => `<span class="cap">${t}</span>`;

globalThis.layout = (s, o) => {
  const url = s.origin + o.path;
  const nav = s.nav.map(([h, t], i, a) => `<a href="${h}"${i === a.length - 1 ? ' class="cta-nav"' : ''}>${t}</a>`).join('');
  const ld = [{ '@context':'https://schema.org','@type':'Organization',name:s.name,url:s.origin + '/',telephone:'+82-10-2068-5776' }].concat(o.jsonld || []);
  const banner = o.banner || s.banner || 'hero.jpg';
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(s.name)}"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="ko_KR"><meta property="og:image" content="${s.origin}/assets/img/hero.jpg">
<meta name="theme-color" content="${s.deep}">
${s.verify || ''}
${s.fonts}
<link rel="stylesheet" href="/assets/site.css">
<style>:root{--banner:url(/assets/img/${banner})}</style>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body class="p-${o.cls || 'page'}">
<a class="skip" href="#main">본문 바로가기</a>
<header class="site"><div class="wrap top"><a class="logo" href="/">${s.logo}</a><button class="menu-btn" aria-label="메뉴"><span></span><span></span><span></span></button><nav class="gnb">${nav}</nav></div></header>
<main id="main">
${o.body.replace('loading="lazy"', 'fetchpriority="high"')}
</main>
<footer class="site"><div class="wrap">
<div class="fgrid">
<div><div class="flogo">${s.logo}</div><p>${esc(s.about || s.tagline)}</p></div>
<div><h4>바로가기</h4><ul>${s.nav.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="/privacy.html">개인정보처리방침</a></li></ul></div>
<div><h4>상담 문의</h4><a class="phone" href="tel:${PHONE_TEL}">${PHONE}</a><p style="margin-top:8px">전화가 어려우시면 <a href="/contact.html" style="text-decoration:underline">상담 신청</a>을 남겨주세요.</p></div>
</div>
<div class="fbot">${esc(s.name)} · 운영 ${OPERATOR} · 상담 ${PHONE}<br>${o.footnote || '학교·제도 정보는 공식 자료를 기준으로 정리하며 기관 사정에 따라 바뀔 수 있습니다.'} 사이트의 사진은 이해를 돕기 위한 연출 이미지입니다.</div>
</div></footer>
<button class="chat-fab" data-chat>${icon('chat')}실시간 상담</button>
<div class="mbar"><a href="tel:${PHONE_TEL}">${icon('phone')}전화</a><a class="main" href="/contact.html">${icon('file')}상담 신청</a><button data-chat>${icon('chat')}채팅</button></div>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
};

globalThis.processSteps = (items) => `<ol class="steps">${items.map(([b, p]) => `<li class="reveal"><b>${b}</b><p>${p}</p></li>`).join('')}</ol>`;
globalThis.ctaBlock = (h, p, btn, imgFile) => `<div class="cta reveal"${imgFile ? ` style="--cta-img:url(/assets/img/${imgFile})"` : ''}><div><h2>${h}</h2><p>${p}</p></div><div class="acts"><a class="btn white" href="/contact.html">${btn || '상담 신청'} ${icon('arrow')}</a><a class="btn ghost" href="tel:${PHONE_TEL}">${icon('phone')}${PHONE}</a></div></div>`;
globalThis.formShell = (s, title, points, formHtml) => `<div class="form-shell reveal"><div class="form-side"><h3>${title}</h3><ul class="ticks">${points.map(([b, sp]) => `<li>${icon('check')}<div><b>${b}</b><span>${sp}</span></div></li>`).join('')}</ul><p style="margin-top:20px;font-size:14px">전화 상담 <a href="tel:${PHONE_TEL}" style="font-weight:800;font-size:20px;display:block">${PHONE}</a></p></div><div class="form-main">${formHtml}</div></div>`;
globalThis.splitBlock = ({ imgFile, alt, eyebrow, title, lead, ticks, extra = '', rev = false, float = '' }) => `<div class="split${rev ? ' rev' : ''}"><div class="split-img reveal">${img(imgFile, alt)}${float}</div><div class="reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}${ticks ? `<ul class="ticks">${ticks.map(([b, sp]) => `<li>${icon('check')}<div><b>${b}</b>${sp ? `<span>${sp}</span>` : ''}</div></li>`).join('')}</ul>` : ''}${extra}</div></div>`;
globalThis.featureCards = (items, cols = 3) => `<div class="grid g${cols}">${items.map(([ic, h, p, href, more]) => `<${href ? `a href="${href}"` : 'div'} class="card hover reveal"><div class="icon-box">${icon(ic)}</div><h3>${h}</h3><p>${p}</p>${href ? `<span class="more">${more || '자세히 보기'} ${icon('arrow')}</span>` : ''}</${href ? 'a' : 'div'}>`).join('')}</div>`;
