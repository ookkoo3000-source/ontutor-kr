// 홈페이지 50 플랜 공통 생성기. REPL에서 eval로 불러 쓴다.
globalThis.GEN_ROOT = globalThis.OUT_ROOT || 'C:/Users/ookko/.aside/u/0/sessions/2026-12-25_l5351VBTRbzyhy7l/artifacts/sites/';
globalThis.PHONE = '010-2068-5776';
globalThis.PHONE_TEL = '01020685776';
globalThis.OPERATOR = '오석근';
globalThis.TODAY = '2026-12-25';
globalThis.puny = (d) => new URL('http://' + d).hostname;
globalThis.esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

globalThis.SITES = {
  kukje: { repo:'kukjehakgyo-kr', domain:'국제학교.kr', name:'국제학교.kr', short:'국제학교.kr',
    tagline:'국내 국제학교 15곳, 공식 자료로 비교', logo:'<span class="lg-serif">국제학교.kr</span>',
    fonts:'<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;700;900&display=swap" rel="stylesheet"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" rel="stylesheet">',
    vars:'--brand:#1b2740;--brand2:#b8743f;--soft:#efe5d2;--bg:#f8f3ea;--card:#fff;--ink:#232323;--sub:#666;--line:#ddd0b8;--radius:4px;--fh:"Noto Serif KR",serif;--fb:Pretendard,sans-serif;--onbrand:#fff',
    nav:[['/korea/','한국 국제학교'],['/guide/types.html','학교 유형'],['/about.html','자료 기준'],['/contact.html','상담 신청']] },
  intl: { repo:'intlschool-cokr', domain:'intlschool.co.kr', name:'IntlSchool', short:'IntlSchool',
    tagline:'국제학교 입학·학비 가이드', logo:'Intl<i>School</i>',
    fonts:'<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" rel="stylesheet">',
    vars:'--brand:#0e8a5f;--brand2:#191f28;--soft:#e7f6ef;--bg:#ffffff;--card:#fff;--ink:#191f28;--sub:#6b7684;--line:#e6e8eb;--radius:14px;--fh:Pretendard,sans-serif;--fb:Pretendard,sans-serif;--onbrand:#fff',
    nav:[['/admission.html','입학 자격'],['/tuition.html','학비 비교'],['/about.html','자료 기준'],['/contact.html','입학 상담']] },
  ontutor: { repo:'ontutor-kr', domain:'ontutor.kr', name:'ontutor', short:'ontutor',
    tagline:'국제학교 과목 1:1 화상과외', logo:'on<b>tutor</b>',
    fonts:'<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet"><link href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/static/woff2/SUIT.css" rel="stylesheet">',
    vars:'--brand:#1e2a78;--brand2:#9bd11e;--soft:#eef1ff;--bg:#ffffff;--card:#fff;--ink:#141a33;--sub:#5d6688;--line:#e3e6f2;--radius:14px;--fh:SUIT,sans-serif;--fb:SUIT,sans-serif;--onbrand:#fff',
    nav:[['/ib.html','IB'],['/ap.html','AP'],['/igcse.html','IGCSE·A레벨'],['/about.html','선생님·수업'],['/contact.html','무료 상담']] },
  hwasang: { repo:'hwasanggwaoe-kr', domain:'화상과외.kr', name:'화상과외.kr', short:'화상과외.kr',
    tagline:'전국 초중고 1:1 화상과외', logo:'<span class="lg-jua">화상과외.kr</span>',
    fonts:'<link href="https://fonts.googleapis.com/css2?family=Jua&display=swap" rel="stylesheet"><link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" rel="stylesheet">',
    vars:'--brand:#f2711c;--brand2:#2b2118;--soft:#ffeedd;--bg:#fffaf3;--card:#fff;--ink:#2b2118;--sub:#6f6156;--line:#f0e3d3;--radius:20px;--fh:Pretendard,sans-serif;--fb:Pretendard,sans-serif;--onbrand:#fff',
    nav:[['/how.html','수업 방식'],['/subjects.html','과목·학년'],['/about.html','운영 안내'],['/contact.html','무료 체험']] },
  teacher: { repo:'gwaoeteacher-kr', domain:'과외선생님.kr', name:'과외선생님.kr', short:'과외선생님.kr',
    tagline:'과외 선생님 찾기 가이드', logo:'<i class="pin"></i>과외선생님.kr',
    fonts:'<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">',
    vars:'--brand:#2f9e44;--brand2:#1971c2;--soft:#ebfbee;--bg:#ffffff;--card:#fff;--ink:#212529;--sub:#6c757d;--line:#dee2e6;--radius:16px;--fh:"IBM Plex Sans KR",sans-serif;--fb:"IBM Plex Sans KR",sans-serif;--onbrand:#fff',
    nav:[['/fee-guide.html','과외비'],['/choose.html','선생님 고르기'],['/about.html','운영 안내'],['/contact.html','상담 신청']] },
};
globalThis.NAVER_META = { kukje:'892aa86d0b01cb8338a51ff9c5359085dac1b546', intl:'c5a512d56b0e4124cb0bc2a8c75f873d14c94ab1', ontutor:'ab6724a5877375dcba28e11c41eb50d428271c88', hwasang:'f95e55ea10c4d2b0c609d139b7cf53f19bf23a11', teacher:'8f53f89d7215e03e8358d2ad8193c5f1261bac6c' };
for (const k in SITES) { const s = SITES[k]; s.verify = `<meta name="naver-site-verification" content="${NAVER_META[k]}">`; s.key = k; s.host = puny(s.domain); s.origin = 'https://' + s.host; s.out = GEN_ROOT + s.repo + '/'; }

globalThis.BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{font-family:var(--fb);color:var(--ink);background:var(--bg);line-height:1.75;font-size:16px;word-break:keep-all}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.narrow{max-width:820px;margin:0 auto;padding:0 24px}
h1,h2,h3{font-family:var(--fh);letter-spacing:-.02em;line-height:1.3}
.skip{position:absolute;left:-999px}
header.site{border-bottom:1px solid var(--line);background:var(--bg);position:sticky;top:0;z-index:20}
.top{display:flex;align-items:center;justify-content:space-between;height:68px}
.logo{font-weight:800;font-size:22px;color:var(--brand);display:flex;align-items:center;gap:8px}
.logo i{font-style:normal;color:var(--brand)}
.logo b{color:var(--brand2)}
.lg-serif{font-family:"Noto Serif KR",serif;font-weight:900;color:var(--brand)}
.lg-jua{font-family:Jua,sans-serif;font-weight:400;font-size:28px;color:var(--brand)}
.pin{width:22px;height:22px;background:var(--brand);border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:inline-block}
nav.gnb a{margin-left:24px;font-size:15px;color:var(--sub);font-weight:500}
nav.gnb a:last-child{background:var(--brand);color:var(--onbrand);padding:9px 16px;border-radius:calc(var(--radius) / 1.5);font-weight:700}
.menu-btn{display:none;background:none;border:0;font-size:15px;font-weight:700;color:var(--ink)}
.crumb{font-size:13px;color:var(--sub);padding:18px 0 0}
.crumb a{text-decoration:underline}
.page-head{padding:36px 0 26px}
.page-head .kicker{font-size:13px;font-weight:700;color:var(--brand2);letter-spacing:.06em}
.page-head h1{font-size:38px;margin:8px 0 10px}
.page-head p{color:var(--sub);font-size:17px}
.meta{font-size:13px;color:var(--sub);margin-top:10px}
section.blk{padding:44px 0}
.sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:22px;flex-wrap:wrap}
.sec-h h2{font-size:28px}
.sec-h span{font-size:13px;color:var(--sub)}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:22px}
.grid{display:grid;gap:16px}
.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}.g5{grid-template-columns:repeat(5,1fr)}
.btn{display:inline-block;background:var(--brand);color:var(--onbrand);padding:14px 24px;border-radius:calc(var(--radius) / 1.4);font-weight:700;border:0;font-family:inherit;font-size:16px;cursor:pointer}
.btn.line{background:transparent;color:var(--brand);border:1.5px solid var(--brand)}
.prose{font-size:17px}
.prose h2{font-size:26px;margin:40px 0 12px}
.prose h3{font-size:20px;margin:28px 0 8px}
.prose p{margin:10px 0}
.prose ul,.prose ol{margin:10px 0 10px 22px}
.prose li{margin:5px 0}
.prose table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
.prose th,.prose td{border-bottom:1px solid var(--line);padding:11px 10px;text-align:left;vertical-align:top}
.prose th{background:var(--soft);font-weight:700}
.prose .src{font-size:13px;color:var(--sub)}
.note{font-size:13px;color:var(--sub)}
.callout{background:var(--soft);border-radius:var(--radius);padding:18px 20px;margin:18px 0}
table.data{width:100%;border-collapse:collapse;font-size:15px;background:var(--card)}
table.data th{background:var(--soft);text-align:left;padding:12px;font-weight:700;border-bottom:1px solid var(--line)}
table.data td{padding:13px 12px;border-bottom:1px solid var(--line);vertical-align:top}
.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius)}
.trust{background:var(--soft);border-radius:var(--radius);padding:30px}
.trust h2{font-size:24px;margin-bottom:16px}
.trust .grid div b{display:block;font-size:16px;margin-bottom:4px}
.trust .grid div p{font-size:14px;color:var(--sub)}
.steps{counter-reset:st;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.steps li{list-style:none;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.steps li:before{counter-increment:st;content:counter(st);display:inline-flex;width:30px;height:30px;border-radius:50%;background:var(--brand);color:var(--onbrand);align-items:center;justify-content:center;font-weight:700;margin-bottom:8px}
.steps b{display:block;font-size:17px}
.steps p{font-size:14px;color:var(--sub)}
.faq details{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px 20px;margin-bottom:10px}
.faq summary{font-weight:700;cursor:pointer}
.faq p{margin-top:8px;color:var(--sub)}
.cta{background:var(--brand);color:var(--onbrand);border-radius:var(--radius);padding:36px;display:flex;justify-content:space-between;align-items:center;gap:20px;margin:30px 0 50px}
.cta h2{font-size:26px;color:var(--onbrand)}
.cta p{opacity:.85}
.cta .btn{background:var(--onbrand);color:var(--brand)}
.cta .btn.ghost{background:transparent;color:var(--onbrand);border:1.5px solid var(--onbrand);margin-left:8px}
form.consult{display:grid;grid-template-columns:1fr 1fr;gap:12px}
form.consult label{font-size:13px;font-weight:700;display:block;margin-bottom:4px}
form.consult input,form.consult select,form.consult textarea{width:100%;padding:13px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:15px;background:#fff;color:var(--ink)}
form.consult .full{grid-column:1/3}
form.consult .agree{font-size:13px;color:var(--sub);display:flex;gap:8px;align-items:flex-start}
form.consult .agree input{width:auto;margin-top:4px}
form.consult button{grid-column:1/3}
.ok-msg{background:var(--soft);border-radius:10px;padding:14px;font-weight:700;margin-top:12px}
footer.site{border-top:1px solid var(--line);padding:30px 0 100px;font-size:13px;color:var(--sub);margin-top:30px}
footer.site b{color:var(--ink)}
footer.site a{text-decoration:underline}
.chat-fab{position:fixed;right:20px;bottom:20px;background:var(--brand);color:var(--onbrand);border-radius:30px;padding:13px 20px;font-weight:700;box-shadow:0 8px 22px rgba(0,0,0,.18);z-index:30;border:0;font-family:inherit;font-size:15px;cursor:pointer}
.mbar{display:none}
@media (max-width:900px){
  .g3,.g4,.g5{grid-template-columns:repeat(2,1fr)}
  .steps{grid-template-columns:repeat(2,1fr)}
  nav.gnb{display:none;position:absolute;top:68px;left:0;right:0;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 24px 18px}
  nav.gnb.open{display:block}
  nav.gnb a{display:block;margin:12px 0}
  nav.gnb a:last-child{display:inline-block}
  .menu-btn{display:block}
  .page-head h1{font-size:30px}
}
@media (max-width:640px){
  body{font-size:15px}
  .g2,.g3,.g4,.g5{grid-template-columns:1fr}
  .steps{grid-template-columns:1fr}
  form.consult{grid-template-columns:1fr}
  form.consult .full,form.consult button{grid-column:1}
  .cta{flex-direction:column;align-items:flex-start;padding:26px}
  .chat-fab{display:none}
  .mbar{display:grid;grid-template-columns:1fr 1fr 1fr;position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid var(--line);z-index:40}
  .mbar a,.mbar button{padding:12px 4px;text-align:center;font-size:14px;font-weight:700;background:none;border:0;font-family:inherit;color:var(--ink)}
  .mbar a.main{background:var(--brand);color:var(--onbrand)}
}
`;

globalThis.SITE_JS = (s) => `/* ${s.name} 공통 스크립트 */
const CHANNEL_PLUGIN_KEY = ""; // 채널톡 플러그인 키 (새 채널 생성 후 입력)
const FORM_ENDPOINT = "https://formsubmit.co/ajax/ookkoo12@naver.com";
(function(){
  const b=document.querySelector('.menu-btn'),n=document.querySelector('nav.gnb');
  if(b&&n)b.addEventListener('click',()=>n.classList.toggle('open'));
  if(CHANNEL_PLUGIN_KEY){
    (function(){var w=window;if(w.ChannelIO)return;var ch=function(){ch.c(arguments)};ch.q=[];ch.c=function(a){ch.q.push(a)};w.ChannelIO=ch;function l(){if(w.ChannelIOInitialized)return;w.ChannelIOInitialized=true;var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='https://cdn.channel.io/plugin/ch-plugin-web.js';var x=document.getElementsByTagName('script')[0];if(x.parentNode)x.parentNode.insertBefore(s,x)}if(document.readyState==='complete')l();else{w.addEventListener('DOMContentLoaded',l);w.addEventListener('load',l)}})();
    ChannelIO('boot',{pluginKey:CHANNEL_PLUGIN_KEY,hideChannelButtonOnBoot:true,profile:{site:'${s.domain}'}});
  }
  document.querySelectorAll('[data-chat]').forEach(el=>el.addEventListener('click',e=>{
    if(CHANNEL_PLUGIN_KEY&&window.ChannelIO){e.preventDefault();ChannelIO('showMessenger');}
    else{location.href='/contact.html';}
  }));
  const f=document.getElementById('consultForm');
  if(f)f.addEventListener('submit',async e=>{
    e.preventDefault();
    const v=id=>(document.getElementById(id)||{}).value||'';
    if(!v('c_name').trim()){alert('성함을 입력해 주세요.');return}
    if(v('c_phone').replace(/[^0-9]/g,'').length<10){alert('연락처를 정확히 입력해 주세요.');return}
    if(!document.getElementById('c_agree').checked){alert('개인정보 수집·이용에 동의해 주세요.');return}
    const btn=f.querySelector('button[type=submit]'),o=btn.textContent;btn.disabled=true;btn.textContent='접수 중…';
    const payload={_subject:'[${s.domain}] 상담 신청 · '+v('c_name'),_template:'table',_captcha:'false',사이트:'${s.domain}',성함:v('c_name'),연락처:v('c_phone'),학년:v('c_grade'),관심:v('c_topic'),남길말:v('c_memo'),접수페이지:location.pathname,접수시각:new Date().toLocaleString('ko-KR')};
    try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw 0;const j=await r.json().catch(()=>({}));if(String(j.success)!=='true')throw 0;
      document.getElementById('consultOk').hidden=false;btn.textContent='접수 완료';f.reset();}
    catch(err){alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 ${PHONE}로 연락 주세요.');btn.disabled=false;btn.textContent=o;}
  });
})();
`;

globalThis.layout = (s, o) => {
  const url = s.origin + o.path;
  const nav = s.nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('');
  const ld = [{ '@context':'https://schema.org','@type':'Organization',name:s.name,url:s.origin + '/',telephone:'+82-10-2068-5776' }].concat(o.jsonld || []);
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(s.name)}"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="ko_KR">
${s.verify || ''}
${s.fonts}
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body class="p-${o.cls || 'page'}">
<a class="skip" href="#main">본문 바로가기</a>
<header class="site"><div class="wrap top"><a class="logo" href="/">${s.logo}</a><button class="menu-btn" aria-label="메뉴">메뉴</button><nav class="gnb">${nav}</nav></div></header>
<main id="main">
${o.body}
</main>
<footer class="site"><div class="wrap">
<b>${esc(s.name)}</b> · ${esc(s.tagline)}<br>
운영 ${OPERATOR} · 상담 <a href="tel:${PHONE_TEL}">${PHONE}</a> · <a href="/about.html">자료 기준과 운영 안내</a> · <a href="/privacy.html">개인정보처리방침</a><br>
${o.footnote || '이 사이트의 학교·제도 정보는 공식 자료를 기준으로 정리하며, 기관 사정에 따라 바뀔 수 있습니다.'}
</div></footer>
<button class="chat-fab" data-chat>실시간 상담</button>
<div class="mbar"><a href="tel:${PHONE_TEL}">전화</a><a class="main" href="/contact.html">상담 신청</a><button data-chat>실시간 상담</button></div>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
};

globalThis.consultForm = (s, topics, grades) => `
<form class="consult" id="consultForm">
  <div><label for="c_name">성함</label><input id="c_name" autocomplete="name" placeholder="학부모 성함"></div>
  <div><label for="c_phone">연락처</label><input id="c_phone" type="tel" autocomplete="tel" placeholder="010-0000-0000"></div>
  <div><label for="c_grade">학년</label><select id="c_grade">${(grades || ['초등','중등','고등','기타']).map(g => `<option>${g}</option>`).join('')}</select></div>
  <div><label for="c_topic">관심 분야</label><select id="c_topic">${topics.map(t => `<option>${t}</option>`).join('')}</select></div>
  <div class="full"><label for="c_memo">남길 말 (선택)</label><textarea id="c_memo" rows="3" placeholder="학교, 고민, 연락 가능한 시간 등"></textarea></div>
  <div class="full agree"><input type="checkbox" id="c_agree"><label for="c_agree" style="font-weight:400">개인정보 수집·이용에 동의합니다. 성함, 연락처, 학년, 관심 분야, 남길 말을 상담 목적으로만 쓰고 상담이 끝나면 지체 없이 파기합니다. <a href="/privacy.html" style="text-decoration:underline">처리방침 보기</a></label></div>
  <button class="btn" type="submit">상담 신청하기</button>
</form>
<div class="ok-msg" id="consultOk" hidden>접수됐습니다. 확인 후 연락드릴게요. 급하시면 ${PHONE}로 전화 주세요.</div>`;

globalThis.processSteps = (items) => `<ol class="steps">${items.map(([b, p]) => `<li><b>${b}</b><p>${p}</p></li>`).join('')}</ol>`;

globalThis.ctaBlock = (h, p, btn) => `<div class="cta"><div><h2>${h}</h2><p>${p}</p></div><div><a class="btn" href="/contact.html">${btn || '상담 신청'}</a><a class="btn ghost" href="tel:${PHONE_TEL}">전화 ${PHONE}</a></div></div>`;

globalThis.privacyBody = (s) => `<div class="narrow"><div class="page-head"><h1>개인정보처리방침</h1><p>${esc(s.name)}(이하 "사이트")는 상담 신청 과정에서 받는 개인정보를 아래와 같이 처리합니다.</p><div class="meta">시행일 ${TODAY}</div></div>
<div class="prose">
<h2>1. 수집 항목과 방법</h2><p>상담 신청서와 실시간 상담(채팅)에서 학부모 성함, 연락처, 학생 학년, 관심 분야, 통화 편한 시간, 남기신 내용과 선택으로 적으신 학교·사는 곳(시·구 또는 나라·도시)을 받습니다. 사이트 이용 과정에서 접속 기록이 자동으로 생길 수 있습니다.</p>
<h2>2. 이용 목적</h2><p>상담 신청 확인, 연락, 상담 진행에만 씁니다. 광고·마케팅 목적으로 쓰지 않습니다.</p>
<h2>3. 보유 기간과 파기</h2><p>상담이 끝나면 지체 없이 파기합니다. 수업으로 이어지는 경우에는 수업 등록 절차에서 별도로 안내하고 동의를 받습니다.</p>
<h2>4. 제3자 제공</h2><p>받은 개인정보를 제3자에게 제공하지 않습니다. 법령에 따른 요청이 있는 경우는 예외입니다.</p>
<h2>5. 처리 위탁</h2><table><tr><th>수탁 서비스</th><th>위탁 업무</th></tr><tr><td>FormSubmit (formsubmit.co)</td><td>상담 신청서 내용을 운영자 메일로 전달</td></tr><tr><td>네이버 메일</td><td>상담 신청 메일 수신·보관</td></tr><tr><td>채널톡 (주식회사 채널코퍼레이션)</td><td>실시간 상담 채팅 운영</td></tr></table><h2>개인정보의 국외 이전</h2><table><tr><th>받는 곳</th><td>FormSubmit (formsubmit.co, 미국)</td></tr><tr><th>이전 항목</th><td>상담 신청서에 적은 이름, 연락처, 학년, 과목, 문의 내용</td></tr><tr><th>이전 시기·방법</th><td>신청서를 보낼 때 인터넷으로 전송</td></tr><tr><th>목적</th><td>신청서 내용을 운영자 메일로 전달</td></tr><tr><th>보유 기간</th><td>전달 처리 기간(서비스 운영 정책에 따름)</td></tr></table><p>국외 이전을 원하지 않으시면 신청서 대신 전화·문자(010-2068-5776)로 상담하실 수 있어요.</p>
<h2>6. 이용자의 권리</h2><p>언제든 본인 정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 아래 연락처로 요청하시면 지체 없이 처리합니다.</p>
<h2>7. 개인정보 보호책임자</h2><p>성명: ${OPERATOR} · 연락처: ${PHONE}</p>
<h2>8. 방침 변경</h2><p>내용이 바뀌면 이 페이지에 시행일과 함께 알립니다.</p>
</div></div>`;

globalThis.writeSite = async (s, pages, extraCss) => {
  const files = {};
  files['assets/site.css'] = ':root{' + s.vars + '}' + BASE_CSS + (extraCss || '');
  files['assets/site.js'] = SITE_JS(s);
  files['privacy.html'] = layout(s, { title: '개인정보처리방침 | ' + s.name, desc: s.name + ' 개인정보처리방침', path: '/privacy.html', body: privacyBody(s) });
  files['404.html'] = layout(s, { title: '페이지를 찾을 수 없어요 | ' + s.name, desc: '요청한 페이지가 없습니다.', path: '/404.html', body: `<div class="narrow"><div class="page-head"><h1>페이지를 찾을 수 없어요</h1><p>주소가 바뀌었거나 없는 페이지입니다.</p></div><p><a class="btn" href="/">처음으로</a></p></div>` });
  for (const p of pages) files[p.file] = layout(s, p);
  const urls = pages.filter(p => !p.noindex).map(p => [p.path, p.date || TODAY]).concat([['/privacy.html', TODAY]]);
  files['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${s.origin}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  files['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${s.origin}/sitemap.xml\n`;
  const feedItems = pages.filter(p => !p.noindex && p.path !== '/').sort((x, y) => (y.date || '').localeCompare(x.date || '')).map(p => `  <item><title>${esc(p.title)}</title><link>${s.origin}${p.path}</link><description>${esc(p.desc)}</description><pubDate>${new Date((p.date || TODAY) + 'T09:00:00+09:00').toUTCString()}</pubDate><guid>${s.origin}${p.path}</guid></item>`).join('\n');
  files['rss.xml'] = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(s.name)}</title><link>${s.origin}/</link><description>${esc(s.tagline)}</description><language>ko</language>\n${feedItems}\n</channel></rss>\n`;
  files['CNAME'] = s.host + '\n';
  files['.nojekyll'] = '';
  for (const [f, c] of Object.entries(files)) {
    const full = s.out + f;
    await fs.mkdir(full.substring(0, full.lastIndexOf('/')), { recursive: true });
    await fs.writeFile(full, c);
  }
  return Object.keys(files);
};
