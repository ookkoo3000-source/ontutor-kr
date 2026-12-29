// polish.js - trust.js 다음에 로드. 2026-12-26 GPT·Claude 디자인 회의 반영.
// 1) 5개 사이트가 한 공장 사이트처럼 보이지 않게: 색·헤더·상담 버튼·모바일 하단 바·푸터 문구를 사이트별로 다르게
// 2) 오류 수정: 연출 이미지 표기, 학비표 모바일, ontutor 첫 화면 수업료, 화상과외 첫 화면 상담 버튼
// 3) 수업료 페이지(화상과외 vs 과외선생님)·"맡기기 전 4가지" 형식을 사이트별로 다르게

const _w = (n) => Math.round(n).toLocaleString('ko-KR') + '원';

/* ---------- 사이트별 겉모습 ---------- */
const SKIN = {
  kukje: {
    fab: `${icon('chat')}학교 상담 채팅`,
    mbar: (P) => `<a href="/korea/">${icon('search')}학교 찾기</a><a class="main" href="/contact.html">${icon('file')}입학 상담</a><button data-chat>${icon('chat')}채팅</button>`,
    css: `
header.site{border-bottom:1px solid #d9cfbd;box-shadow:none!important;background:#fbf8f2!important}
header.site .gnb a{letter-spacing:.01em}
.chat-fab{border-radius:6px!important;background:#1b2740!important;padding:13px 18px!important;font-family:"Noto Serif KR",serif;box-shadow:0 10px 24px -8px rgba(27,39,64,.55)!important}
.mbar{background:#fbf8f2!important;border-top:1px solid #d9cfbd!important}
.mbar a.main{background:#1b2740!important;border-radius:4px!important}
footer.site{border-top:3px double #c9b79a}`,
    foot: '학교 정보는 학교 공식 자료를 기준으로 정리하며, 학교 사정에 따라 바뀔 수 있습니다. 어느 학교와도 제휴하지 않습니다.',
  },
  intl: {
    // 초록 → 와인색(과외선생님.kr 초록과 겹침 해소)
    fab: `${icon('chat')}<span class="fab-t">입학·전학 상담 채팅</span>`,
    mbar: (P) => `<a href="tel:${PHONE_TEL}">${icon('phone')}전화</a><button data-chat>${icon('chat')}채팅</button><a class="main" href="/contact.html#form">${icon('file')}무료 테스트</a>`,
    css: `
:root{--brand:#8c1d40!important;--brand2:#3a0f1d!important;--accent:#e0a526!important;--soft:#fbf0f3!important;--line:#eee2e6!important;--ink:#1f1418!important;--sub:#6e5a61!important}
.mk-i{background:linear-gradient(135deg,#8c1d40,#c2445f)!important}
.i-hero h1 em{color:#f2c14e!important}
.i-hero .bg:after{background:linear-gradient(90deg,rgba(42,8,20,.93) 0%,rgba(42,8,20,.8) 50%,rgba(42,8,20,.42) 100%)!important}
header.site{border-top:4px solid #8c1d40}
.chat-fab{width:60px;height:60px;padding:0!important;justify-content:center;border-radius:50%!important;background:#8c1d40!important}
.chat-fab .fab-t{position:absolute;right:70px;white-space:nowrap;background:#1f1418;color:#fff;font-size:13px;padding:7px 11px;border-radius:8px;opacity:0;transform:translateX(6px);transition:.2s;pointer-events:none}
.chat-fab:hover .fab-t{opacity:1;transform:none}
.mbar a.main{background:#8c1d40!important}`,
    foot: '학교 입학처가 아니며 합격을 약속하지 않습니다. 입학 자격·학비 자료는 법령 원문과 학교 공식 안내 기준이며, 지원 전 학교에 최종 확인하세요. 어느 학교와도 제휴하지 않습니다.',
    theme: '#3a0f1d',
  },
  ontutor: {
    fab: `${icon('chat')}과목 상담`,
    mbar: (P) => `<a href="/price.html">${icon('calc')}수업료</a><a class="main" href="/contact.html">${icon('file')}무료 테스트</a><button data-chat>${icon('chat')}채팅</button>`,
    css: `
.chat-fab{background:var(--accent,#c6f36b)!important;color:#141a4a!important;border-radius:14px 14px 4px 14px!important}
.chat-fab .ic{color:#141a4a}
.mbar{background:#141a4a!important}
.mbar a,.mbar button{color:#dfe3ff!important}
.mbar a.main{background:var(--accent,#c6f36b)!important;color:#141a4a!important}
.price-chip{display:inline-flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin-top:18px;padding:12px 16px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:14.5px;text-decoration:none}
.price-chip b{color:var(--accent,#c6f36b);font-size:17px}
.price-chip span{opacity:.85}`,
    foot: 'IB·AP·IGCSE·SAT 시험 정보는 IBO·College Board·Cambridge 공식 자료를 기준으로 합니다. 어느 학교와도 제휴하지 않습니다.',
  },
  hwasang: {
    fab: `${icon('chat')}채팅으로 물어보기`,
    mbar: (P) => `<a href="/price.html">${icon('calc')}수업료</a><a class="main" href="/contact.html#form">${icon('video')}무료 체험 신청</a><button data-chat>${icon('chat')}채팅</button>`,
    css: `
header.site{background:rgba(255,250,245,.92)!important}
.chat-fab{border-radius:999px 999px 999px 6px!important;font-family:Jua,sans-serif;font-weight:400!important;font-size:17px!important}
.mbar a.main{border-radius:999px!important;margin:6px 0}
.h-hero .hero-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:6px 0 26px}
.h-hero .hero-cta .btn{font-size:17px;padding:15px 26px}
.h-hero .hero-cta small{display:block;width:100%;text-align:center;color:var(--sub);font-size:13.5px}
.pick-bar .pk-go{background:var(--brand)!important;color:#fff!important;border-color:var(--brand)!important}`,
    foot: '수업료·환불 기준은 공개한 표와 학원법 기준을 따르며, 시간대와 선생님 배정은 상담 때 확인합니다.',
  },
  teacher: {
    fab: `${icon('phone')}선생님 찾기 상담`,
    mbar: (P) => `<a href="tel:${PHONE_TEL}">${icon('phone')}전화</a><a class="main" href="/contact.html">${icon('file')}선생님 찾기 신청</a><a href="sms:${PHONE_TEL}">${icon('chat')}문자</a>`,
    css: `
header.site{border-bottom:2px solid #22995a}
.chat-fab{border-radius:10px!important;background:#123d2a!important}
.mbar a.main{border-radius:10px!important}`,
    foot: '법령 정보는 국가법령정보센터 원문, 수업료는 공개한 표를 기준으로 합니다.',
  },
};

const POLISH_CSS = `
.split-img,.cta{position:relative}
.ph-tag{position:absolute;left:12px;top:12px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:11.5px;font-weight:600;padding:3px 8px;border-radius:6px;letter-spacing:.02em;pointer-events:none}
.cta .ph-tag{left:auto;right:14px;top:12px}
/* 넓은 표: 모바일에서는 카드로 */
@media(max-width:700px){
table.data.cards,table.data.cards tbody,table.data.cards tr,table.data.cards td{display:block;width:100%}
table.data.cards thead{display:none}
table.data.cards tr{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 12px;background:#fff}
table.data.cards td{border:0!important;padding:5px 0!important}
table.data.cards td[data-label]:before{content:attr(data-label);display:block;font-size:12px;font-weight:700;color:var(--sub);margin-bottom:2px}
}
/* 4가지 블록 형식 변형 */
.ask4.v-list{grid-template-columns:1fr;gap:0;background:#fff;border:1px solid var(--line);border-radius:22px;padding:6px 22px}
.ask4.v-list .a{display:grid;grid-template-columns:200px 1fr auto;gap:6px 22px;align-items:baseline;border:0;border-bottom:1px dashed var(--line);border-radius:0;padding:18px 0;background:none}
.ask4.v-list .a:last-child{border-bottom:0}
.ask4.v-list .a small{font-size:15px;color:var(--ink);margin:0}
.ask4.v-list .a small:before{content:"✓ ";color:var(--brand)}
.ask4.v-list .a b{font-size:17px;margin:0;color:var(--brand)}
.ask4.v-list .a p{grid-column:2}
.ask4.v-list .a a{grid-column:3;grid-row:1 / span 2;margin:0;white-space:nowrap}
.ask4.v-qa{grid-template-columns:1fr 1fr;gap:0;border-top:2px solid var(--ink)}
.ask4.v-qa .a{border:0;border-bottom:1px solid var(--line);border-radius:0;padding:20px 22px 20px 0;background:none}
.ask4.v-qa .a small{font-size:14px;color:var(--sub)}
.ask4.v-qa .a small:before{content:"Q. ";font-weight:800;color:var(--brand)}
.ask4.v-qa .a b:before{content:"A. ";color:var(--brand)}
@media(max-width:820px){.ask4.v-list .a{grid-template-columns:1fr}.ask4.v-list .a p,.ask4.v-list .a a{grid-column:1;grid-row:auto}.ask4.v-qa{grid-template-columns:1fr}}
.prep{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.prep div{border:1px solid var(--line);border-radius:18px;padding:18px;background:#fff}
.prep b{display:block;font-size:16px;margin-bottom:4px}
.flow4{counter-reset:f;display:grid;gap:10px;margin:0;padding:0;list-style:none}
.flow4 li{counter-increment:f;display:flex;gap:14px;align-items:flex-start;background:var(--soft);border-radius:16px;padding:14px 16px}
.flow4 li:before{content:counter(f);flex:none;width:28px;height:28px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;font-weight:800}
@media(max-width:820px){.prep{grid-template-columns:1fr}}
`;

/* 표 머리글을 각 칸 data-label 로 복사 (모바일 카드용) */
const labelTables = (html) => html.replace(/<table class="data">([\s\S]*?)<\/table>/g, (all, inner) => {
  const ths = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  if (!ths.length) return all;
  const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (tr, cells) => { if (/<th/.test(cells)) return tr; let i = 0; return '<tr>' + cells.replace(/<td(?![^>]*data-label)([^>]*)>/g, (m, a) => `<td data-label="${ths[i++] || ''}"${a}>`) + '</tr>'; });
  return `<table class="data cards">${body}</table>`;
});

/* ---------- 레이아웃 ---------- */
globalThis._layoutTrust = layout;
globalThis.layout = (s, o) => {
  let h = _layoutTrust(s, o);
  const k = SKIN[s.skin || s.key];
  if (!k) return h;
  h = h.replace(/(<button class="chat-fab" data-chat>)[\s\S]*?(<\/button>)/, `$1${k.fab}$2`);
  h = h.replace(/<div class="mbar">[\s\S]*?<\/div>/, `<div class="mbar">${k.mbar()}</div>`);
  // 푸터 문구: 학교와 무관한 사이트에서 "학교 제휴 없음" 빼고 사이트별 기준 문장으로
  h = h.replace(/(<div class="fbot">[\s\S]*?<br>)[\s\S]*?(사이트의 사진은 이해를 돕기 위한 연출 이미지입니다\.)( 어느 학교와도 제휴하지 않습니다\.)?/, `$1${k.foot} $2`);
  if (k.theme) h = h.replace(/<meta name="theme-color" content="[^"]*">/, `<meta name="theme-color" content="${k.theme}">`);
  // 연출 이미지 표기
  h = h.replace(/<div class="split-img reveal">/g, '<div class="split-img reveal"><span class="ph-tag">연출 이미지</span>');
  h = h.replace(/(<div class="cta reveal" style="--cta-img:[^"]*">)/g, '$1<span class="ph-tag">연출 이미지</span>');
  h = labelTables(h);
  return h;
};

/* ---------- 수업료 페이지 차별화 ---------- */
const R = RATE_K12;
const hwPrice = (s) => {
  const calcTable = (kinds) => {
    const lab = { online:'화상과외', premium:'프리미엄 화상' };
    return `<table class="fee resp"><thead><tr><th>학년</th>${kinds.map(k => `<th>${lab[k]} 시간당</th>`).join('')}<th>주 2회 60분 4주</th></tr></thead><tbody>
${R.grades.map((g, i) => `<tr><td data-label="학년"><b>${g}</b></td>${kinds.map(k => `<td data-label="${lab[k]}"><b>${_w(R[k][i])}</b></td>`).join('')}<td data-label="주 2회 60분 4주">${_w(R.online[i] * 8)}<small>화상과외 기준</small></td></tr>`).join('')}</tbody></table>`;
  };
  return `<div class="narrow"><div class="crumb"><a href="/">홈</a> › 수업료</div><div class="page-head"><h1>화상과외 수업료</h1><p>학년별 시간당 금액을 그대로 공개해요. 체험 수업은 무료예요.</p><div class="meta">2026-12-26 기준</div></div>
<div class="fee-calc-wrap">__CALC__</div>
<h2 style="margin-top:36px">학년별 시간당 금액</h2>${calcTable(['online', 'premium'])}
<p class="fee-note">수업료 = 시간당 금액 × 주 횟수 × 회당 시간 × 4주. 교재비는 들어 있지 않아요. 결석·보강 규칙과 중도 환불 계산은 시작 전에 글로 안내해 드리고, 환불은 학원법 기준보다 불리하게 정하지 않아요. 2026-12-26 기준.</p>
<h2 style="margin-top:36px">집에 이것만 있으면 돼요</h2>
<div class="prep"><div><b>화면</b>노트북이나 태블릿. 스마트폰은 화면이 작아 수학 풀이를 보기 어려워요.</div><div><b>카메라·이어폰</b>아이 얼굴과 공책이 보이면 돼요. 이어폰이 있으면 집중이 쉬워요.</div><div><b>공책·펜</b>문제는 공책에 풀고 카메라로 보여 주면 선생님이 바로 고쳐 줘요.</div></div>
<h2 style="margin-top:36px">무료 체험 수업은 이렇게 해요</h2>
<ol class="flow4"><li><div><b>상담</b><br>학년·과목·가능한 시간대를 알려 주세요. 채팅이나 상담 신청서로 남기시면 돼요.</div></li><li><div><b>선생님 안내</b><br>그 학년·과목을 가르쳐 본 선생님을 안내해요.</div></li><li><div><b>체험 수업 (무료)</b><br>화면 너머 수업이 아이에게 맞는지 직접 봐요. 체험 시간은 상담 때 정해요.</div></li><li><div><b>결정</b><br>맞으면 시작하고, 아니면 등록하지 않으셔도 돼요.</div></li></ol>
<h2 style="margin-top:40px">자주 묻는 질문</h2><div class="faq">${[['태블릿이 없어도 되나요?', '노트북만 있어도 돼요. 카메라로 공책을 비추면 선생님이 풀이를 보고 고쳐 줘요. 스마트폰만으로는 화면이 작아 권하지 않아요.'], ['교재비는 따로인가요?', '네, 위 금액은 수업료만이에요. 교재가 필요하면 시작 전에 알려드려요.'], ['중간에 그만두면요?', '학원법 반환 기준보다 불리하지 않게 돌려드려요. 정산 방법은 시작 전에 글로 안내해 드려요.']].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
<div style="margin:40px 0">${ctaBlock('먼저 무료 체험부터 받아 보세요', '학년과 과목만 알려주셔도 돼요. 맞지 않으면 등록하지 않으셔도 됩니다.', '무료 체험 신청')}</div></div>`;
};
const tcPrice = () => {
  const diff = R.grades.map((g, i) => [g, R.visit[i], R.online[i], R.visit[i] - R.online[i]]);
  return `<div class="narrow"><div class="crumb"><a href="/">홈</a> › 수업료</div><div class="page-head"><h1>방문·화상 과외 수업료</h1><p>다른 곳 견적과 비교할 수 있게 시간당 금액으로 적었어요. 아래 계산기로 4주 금액을 바로 볼 수 있어요.</p><div class="meta">2026-12-26 기준</div></div>
<h2>학년별 시간당 금액</h2>__TABLE__
<h2 style="margin-top:36px">방문과 화상, 같은 조건이면 얼마 차이 날까</h2>
<table class="fee resp"><thead><tr><th>학년</th><th>방문 시간당</th><th>화상 시간당</th><th>차이 (주 2회 90분 4주)</th></tr></thead><tbody>${diff.map(([g, v, o, d]) => `<tr><td data-label="학년"><b>${g}</b></td><td data-label="방문">${_w(v)}</td><td data-label="화상">${_w(o)}</td><td data-label="차이"><b>${_w(d * 12)}</b><small>시간당 ${_w(d)} × 12시간</small></td></tr>`).join('')}</tbody></table>
<p class="fee-note">방문과외는 선생님 이동이 있어 시간당 금액이 높아요. 교통비를 따로 받는지, 당일 취소는 어떻게 하는지는 시작 전에 글로 정해 두세요.</p>
<h2 style="margin-top:36px">4주 금액 계산기</h2>__CALC__
<p class="fee-note">수업료 = 시간당 금액 × 주 횟수 × 회당 시간 × 4주. 교재비는 별도예요. 환불은 학원법 기준보다 불리하게 정하지 않아요. 2026-12-26 기준.</p>
<div class="promise"><div><b>신고 확인</b>선생님 교습자 신고 여부를 확인하는 법을 <a href="/check.html">따로 정리</a>했어요</div><div><b>조건은 글로</b>수업료·보강·환불을 시작 전에 글로 받아요</div><div><b>환불 계산기</b>법정 기준으로 얼마인지 <a href="/fee-guide.html">미리 계산</a>해 봐요</div></div>
<h2 style="margin-top:40px">자주 묻는 질문</h2><div class="faq">${[['견적을 회당으로 받았는데 어떻게 비교하나요?', '회당 금액을 회당 시간(시간 단위)으로 나누면 시간당 금액이 나와요. 예를 들어 90분 회당 54,000원이면 시간당 36,000원이에요.'], ['방문과외 교통비는 따로인가요?', '위 금액은 수업료 기준이에요. 거리에 따라 달라질 수 있는 부분은 상담 때 확인하고 글로 적어 드려요.'], ['중간에 그만두면요?', '학원법 반환 기준보다 불리하지 않게 돌려드려요. 법정 기준 금액은 환불 계산기로 미리 볼 수 있어요.']].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
<div style="margin:40px 0">${ctaBlock('조건에 맞는 선생님을 찾아 드릴게요', '학년·과목·지역·요일을 알려주세요. 체험 수업은 무료예요.', '선생님 찾기 신청')}</div></div>`;
};

/* 본문 변환: trust.js 가 ask4·수업 블록·수업료 페이지를 넣은 뒤(레이아웃 직전)에 적용 */
const polishBody = (s, o) => {
  const k = s.key; let body = o.body, title = o.title, desc = o.desc;
  if (o.path === '/') {
    if (k === 'hwasang') { body = body.replace('<div class="ask4">', '<div class="ask4 v-list">').replace('<span class="eyebrow">Before you decide</span>', '<span class="eyebrow">Parents ask</span>');
      if (!body.includes('hero-cta')) body = body.replace(/(<section class="h-hero">[\s\S]*?<p class="lead">[\s\S]*?<\/p>)/, `$1<div class="hero-cta"><a class="btn" href="/contact.html#form">${icon('video')}무료 체험 수업 신청</a><a class="btn line" href="/price.html">${icon('calc')}학년별 수업료 보기</a><small>화상 시간당 ${_w(R.online[0])}부터 · 체험 수업 무료</small></div>`); }
    if (k === 'teacher') body = body.replace('<div class="ask4">', '<div class="ask4 v-qa">').replace('<span class="eyebrow">Before you decide</span>', '<span class="eyebrow">Q&amp;A</span>');
    if (k === 'ontutor' && !body.includes('price-chip')) body = body.replace(/(<section class="hero o-hero">[\s\S]*?<div class="hero-actions">[\s\S]*?<\/div>)/, `$1<a class="price-chip" href="/price.html"><b>시간당 ${_w(RATE_INTL.base)}</b><span>20분 무료 테스트</span><span>3개월 이상 10% 할인</span><span>위약금 없음 →</span></a>`);
    if (k === 'kukje' || k === 'intl') {
      const m = body.match(/<section class="blk tight"><div class="wrap"><div class="svc reveal">[\s\S]*?<\/div><\/div><\/div><\/section>/);
      if (m) body = body.replace(m[0], '') + m[0].replace('<span class="eyebrow">Our lessons</span>', '<span class="eyebrow">운영자 수업 안내</span>');
    }
  }
  if (o.path === '/price.html' && (k === 'hwasang' || k === 'teacher')) {
    const calc = (body.match(/<div class="fee-calc"[\s\S]*?<\/script><\/div>/) || [''])[0];
    const table = (body.match(/<table class="fee resp">[\s\S]*?<\/table>/) || [''])[0];
    body = k === 'hwasang' ? hwPrice(s).replace('__CALC__', calc) : tcPrice().replace('__CALC__', calc).replace('__TABLE__', table);
    title = k === 'hwasang' ? '화상과외 수업료: 학년별 시간당 금액과 무료 체험 | 화상과외.kr' : '과외비 비교: 방문·화상 학년별 시간당 금액과 4주 계산 | 과외선생님.kr';
    desc = k === 'hwasang' ? `초등 ${_w(R.online[0])}, 중등 ${_w(R.online[1])} 등 화상과외 학년별 시간당 금액과 4주 계산기, 준비물, 무료 체험 수업 순서를 공개합니다.` : '방문과외와 화상과외 학년별 시간당 금액, 같은 조건 비용 차이, 4주 계산기. 견적을 시간당으로 바꿔 비교하는 법까지 정리했습니다.';
  }
  return Object.assign({}, o, { body, title, desc });
};

/* ---------- 검색 제목·설명 (2026-12-26 GPT 조사 + Claude 검토 합의) ---------- */
// 홈은 주제 중심, 가격 숫자는 price.html 제목에만. 가격이 바뀌면 여기와 RATE_* 를 함께 고친다.
const SEO = {
  kukje: { '/': ['국내 국제학교 리스트 15곳 | 학비·교육과정 비교 2026 | 국제학교.kr', '국내 국제학교·외국인학교 15곳의 위치, 교육과정, 대상 학년, 2026년 수업료를 비교하세요. 학교 공식 안내와 ISI 공시에서 확인한 값만, 확인일과 함께 정리했습니다.'] },
  intl: { '/': ['국제학교 입학·전학 과외 | 입학시험·영어 인터뷰·첫 학기 1:1 | IntlSchool', '국제학교 입학시험·영어 인터뷰 준비, 해외 이주 전 준비, 전학 후 수업 적응, 귀국 편입까지 1:1 화상과외로 도와드려요. 전 세계 시차 맞춤, 20분 무료 테스트.'] },
  ontutor: { '/': ['IB·AP·IGCSE·SAT 1:1 화상과외 | 20분 무료 테스트 | ontutor', `국제학교 과목별 1:1 화상수업. 시간당 ${_w(RATE_INTL.base)}, 주 2회 60분 4주 ${_w(RATE_INTL.base * 8)}. 과목별 수업 예시를 보고 20분 무료 테스트를 신청하세요.`],
    '/price.html': [`IB·AP·IGCSE 과외 수업료 | 주 2회 60분 4주 48만원 · 20분 무료 테스트`, `IB·AP·IGCSE·SAT 과목 1:1 화상수업 수업료 전체 공개. 시간당 ${_w(RATE_INTL.base)}, 3개월 이상 시간당 ${_w(RATE_INTL.long)}(10% 할인), 중도 해지 위약금 없음, 20분 무료 테스트.`] },
  hwasang: { '/': ['초중고 1:1 화상과외 | 학년별 수업료 공개·무료 체험 | 화상과외.kr', `수학·영어·국어·과학 화상과외가 어떻게 진행되는지 판서 예시로 확인하세요. 중등 시간당 ${_w(R.online[1])}, 주 2회 90분 4주 ${_w(R.online[1] * 12)}이며 체험 수업은 무료예요.`],
    '/price.html': [`화상과외 비용 | 초등 ${_w(R.online[0])}·중등 ${_w(R.online[1])} 시간당, 4주 계산기 | 화상과외.kr`, `화상과외 학년별 시간당 금액(초등 ${_w(R.online[0])}, 중등 ${_w(R.online[1])}, 고1·고2 ${_w(R.online[2])}, 고3 ${_w(R.online[3])})과 4주 계산기, 준비물, 무료 체험 순서를 공개합니다.`] },
  teacher: { '/': ['과외 선생님 찾기 | 과외비 계산·첫 상담 질문·환불 기준 | 과외선생님.kr', '월 과외비를 계산하고 첫 상담 질문 12개를 확인하세요. 과외 선생님 신고 여부, 비용과 보강 조건, 환불 기준을 계약 전에 점검할 수 있습니다.'],
    '/price.html': [`과외비 | 중등 방문 시간당 ${_w(R.visit[1])}·화상 ${_w(R.online[1])}, 학년별 비교 | 과외선생님.kr`, '방문과외와 화상과외 학년별 시간당 금액, 같은 조건 비용 차이, 4주 계산기. 회당 견적을 시간당으로 바꿔 비교하는 법까지 정리했습니다.'] },
};
const priceLd = (s) => {
  const g = GROUP[s.key];
  const offers = g === 'intl' ? [{ '@type':'Offer', name:'1:1 화상수업 (1개월)', price: RATE_INTL.base, priceCurrency:'KRW', unitText:'시간', availability:'https://schema.org/InStock' }, { '@type':'Offer', name:'1:1 화상수업 (3개월 이상)', price: RATE_INTL.long, priceCurrency:'KRW', unitText:'시간' }]
    : R.grades.map((gr, i) => ({ '@type':'Offer', name:`${gr} 화상과외`, price: R.online[i], priceCurrency:'KRW', unitText:'시간' })).concat(s.key === 'teacher' ? R.grades.map((gr, i) => ({ '@type':'Offer', name:`${gr} 방문과외`, price: R.visit[i], priceCurrency:'KRW', unitText:'시간' })) : []);
  return [{ '@context':'https://schema.org', '@type':'Service', name: s.name + ' 1:1 과외', provider:{ '@type':'Organization', name: s.name, url: s.origin + '/' }, areaServed:'KR', offers },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem', position:1, name:'홈', item: s.origin + '/' }, { '@type':'ListItem', position:2, name:'수업료', item: s.origin + '/price.html' }] }];
};
globalThis._layoutPolishInner = layout;
globalThis.layout = (s, o) => {
  if (!SKIN[s.skin || s.key]) return _layoutPolishInner(s, o);
  let p = polishBody(s, o);
  const t = (SEO[s.key] || {})[o.path]; const kitHome = o.path === '/' && globalThis.KIT && KIT.sites[s.key] && (KIT.sites[s.key].pages || []).length; if (t && !kitHome && !o.spec) p = Object.assign({}, p, { title: t[0], desc: t[1] });
  if (o.path === '/price.html') p = Object.assign({}, p, { jsonld: [].concat(p.jsonld || [], priceLd(s)) });
  let h = _layoutPolishInner(s, p);
  // RSS 자동 발견 (서치어드바이저 수집용)
  h = h.replace('<link rel="stylesheet" href="/assets/site.css">', `<link rel="alternate" type="application/rss+xml" title="${s.name}" href="${s.origin}/rss.xml">\n<link rel="stylesheet" href="/assets/site.css">`);
  return h;
};

globalThis._writeSitePolish = writeSite;
globalThis.writeSite = async (s, pages, css) => _writeSitePolish(s, pages, (css || '') + POLISH_CSS + (SKIN[s.skin || s.key] ? SKIN[s.skin || s.key].css : ''));