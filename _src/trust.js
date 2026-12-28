// 신뢰 모듈: "내 아이를 맡길까?"에 답하는 실제 정보(수업료·체험·안 맞을 때·운영 주체).
// homes3.js 다음, columns.js 앞에 불러온다. 사이트마다 문장·배치를 다르게 둔다.
const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원';
globalThis.KAKAO = 'https://open.kakao.com/o/sX9no5Ki';
// 채널톡(channel.works, ookkoo3000@gmail.com) 사이트별 채널 플러그인 키. 2026-12-26 생성.
globalThis.CHANNEL_KEYS = { kukje:'62f44165-8c2a-4b86-a80d-3f7a040d8565', intl:'7ffc12fd-9536-496d-8e3c-94162d88c86b', ontutor:'2f66790e-95d0-4aca-9ea7-d45a8c7d643a', hwasang:'e71221da-38d1-4902-9b5b-a5f506cf66db', teacher:'7c787eb7-a351-4b6b-a33b-895747322eea' };

// 실제 단가 (2026-12-26 확인). 국제학교 과목 수업 = 인터튜터 기본 수업료, 초중고 = 과외나루 수업료표와 같은 기준.
globalThis.RATE_INTL = { base: 60000, long: 54000 };
globalThis.RATE_K12 = {
  grades: ['초등', '중등', '고1·고2', '고3·N수'],
  visit:   [32000, 37000, 42000, 47000],
  online:  [29500, 33500, 38500, 41000],
  premium: [40000, 45000, 50000, 55000],
};
globalThis.GROUP = { kukje:'intl', intl:'intl', ontutor:'intl', hwasang:'k12', teacher:'k12' };

globalThis.TRUST_CSS = `
.ask4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.ask4 .a{background:#fff;border:1px solid var(--line);border-radius:20px;padding:22px 20px}
.ask4 .a small{display:block;font-size:12.5px;font-weight:700;color:var(--brand);letter-spacing:.02em;margin-bottom:8px}
.ask4 .a b{display:block;font-size:18px;line-height:1.4;margin-bottom:8px}
.ask4 .a p{font-size:14.5px;color:var(--sub)}
.ask4 .a a{display:inline-block;margin-top:10px;font-weight:700;font-size:14px;color:var(--brand)}
.fee-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.fee-plans .pl{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:24px;position:relative}
.fee-plans .pl.rec{border-color:var(--brand);box-shadow:0 24px 50px -30px rgba(30,40,120,.45)}
.fee-plans .pl .tg{position:absolute;top:-12px;right:18px;background:var(--brand);color:#fff;font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px}
.fee-plans .pl h3{font-size:18px;margin-bottom:4px}
.fee-plans .pl .sub{font-size:13.5px;color:var(--sub)}
.fee-plans .pl .pr{font-size:30px;font-weight:800;margin:14px 0 2px;letter-spacing:-.02em}
.fee-plans .pl del{color:var(--sub);font-size:14px}
.fee-plans .pl .sv{font-size:13.5px;color:var(--brand);font-weight:700}
.fee-tabs{display:flex;gap:8px;margin:0 0 16px;flex-wrap:wrap}
.fee-tabs button{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer;font-size:14px}
.fee-tabs button.on{background:var(--brand);border-color:var(--brand);color:#fff}
table.fee{width:100%;border-collapse:collapse;background:#fff;border-radius:18px;overflow:hidden;font-size:15px}
table.fee th,table.fee td{padding:13px 14px;border-bottom:1px solid var(--line);text-align:left}
table.fee th{background:var(--soft);font-size:14px}
table.fee td b{font-size:16.5px}
table.fee td small{display:block;color:var(--sub);font-size:12.5px}
.fee-note{font-size:13.5px;color:var(--sub);margin-top:12px;line-height:1.7}
.fee-calc{background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px;display:grid;gap:14px}
.fee-calc .row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.fee-calc label{font-size:13px;font-weight:700;color:var(--sub);display:grid;gap:6px}
.fee-calc select{padding:11px 12px;border:1.5px solid var(--line);border-radius:12px;font-size:15px;background:#fff}
.fee-calc .out{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;background:var(--soft);border-radius:16px;padding:16px 18px}
.fee-calc .out strong{font-size:28px;letter-spacing:-.02em}
.fee-calc .out span{font-size:13.5px;color:var(--sub)}
.promise{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.promise div{border-radius:18px;padding:18px;background:var(--soft);font-size:14.5px}
.promise b{display:block;font-size:16px;margin-bottom:4px}
.svc{display:grid;grid-template-columns:1.1fr 1fr;gap:36px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:28px;padding:34px}
.svc .line{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin:14px 0}
.svc .line strong{font-size:30px;letter-spacing:-.02em}
.op{background:var(--soft);border-radius:22px;padding:24px 26px;margin-top:28px;font-size:15.5px}
.op h2{font-size:22px!important;margin:0 0 12px!important}
.op dl{display:grid;grid-template-columns:130px 1fr;gap:8px 14px;margin:0}
.op dt{font-weight:700}
.op dd{margin:0;color:var(--sub)}
@media(max-width:980px){.ask4{grid-template-columns:1fr 1fr}.fee-plans{grid-template-columns:1fr}.promise{grid-template-columns:1fr}.svc{grid-template-columns:1fr;padding:24px}.fee-calc .row{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.ask4{grid-template-columns:1fr}.op dl{grid-template-columns:1fr}.op dt{margin-top:6px}}
`;

/* ---------- 수업료 블록 ---------- */
const intlPlans = (note) => {
  const R = RATE_INTL, m1 = R.base * 2 * 4, m3o = R.base * 2 * 12, m3 = R.long * 2 * 12, m6o = R.base * 2 * 24, m6 = R.long * 2 * 24;
  return `<div class="fee-plans">
<div class="pl"><h3>1개월</h3><p class="sub">4주 · 주 2회 60분 · 총 8회</p><p class="pr">${won(m1)}</p><p class="sub">시간당 ${won(R.base)}</p></div>
<div class="pl rec"><span class="tg">많이 고르는 구성</span><h3>3개월</h3><p class="sub">12주 · 주 2회 60분 · 총 24회</p><p class="pr">${won(m3)}</p><del>${won(m3o)}</del> <span class="sv">10% 할인 · ${won(m3o - m3)} 절약</span><p class="sub">시간당 ${won(R.long)}</p></div>
<div class="pl"><h3>6개월</h3><p class="sub">24주 · 주 2회 60분 · 총 48회</p><p class="pr">${won(m6)}</p><del>${won(m6o)}</del> <span class="sv">10% 할인 · ${won(m6o - m6)} 절약</span><p class="sub">시간당 ${won(R.long)}</p></div></div>
<table class="fee" style="margin-top:16px"><thead><tr><th>4주 기준</th><th>주 1회</th><th>주 2회</th></tr></thead><tbody>
<tr><td>회당 60분</td><td><b>${won(R.base * 1 * 4)}</b></td><td><b>${won(R.base * 2 * 4)}</b></td></tr>
<tr><td>회당 90분</td><td><b>${won(R.base * 1.5 * 4)}</b></td><td><b>${won(R.base * 3 * 4)}</b></td></tr></tbody></table>
<p class="fee-note">수업료 = 시간당 ${won(R.base)} × 주당 수업 시간 × 4주. 3개월·6개월 등록은 시간당 ${won(R.long)}(10% 할인)이며, <b>중간에 그만둬도 위약금이 없고 이미 받은 할인을 돌려 달라고 하지 않아요.</b> 남은 수업료 정산 기준과 교재비 여부는 상담 때 글로 안내해 드려요. ${note || ''} 2026-12-26 기준.</p>`;
};
const k12Table = (kinds) => {
  const R = RATE_K12, lab = { visit:'방문과외', online:'화상과외', premium:'프리미엄 화상' };
  return `<table class="fee resp"><thead><tr><th>학년</th>${kinds.map(k => `<th>${lab[k]}</th>`).join('')}</tr></thead><tbody>
${R.grades.map((g, i) => `<tr><td data-label="학년"><b>${g}</b></td>${kinds.map(k => `<td data-label="${lab[k]}"><b>${won(R[k][i])}</b><small>주 2회 90분 4주 ${won(R[k][i] * 2 * 1.5 * 4)}</small></td>`).join('')}</tr>`).join('')}</tbody></table>`;
};
const k12Calc = (kinds) => {
  const lab = { visit:'방문과외', online:'화상과외', premium:'프리미엄 화상' };
  return `<div class="fee-calc" data-feecalc='${JSON.stringify(Object.fromEntries(kinds.map(k => [k, RATE_K12[k]])))}'>
<div class="row"><label>학년<select data-f="g">${RATE_K12.grades.map((g, i) => `<option value="${i}"${i === 1 ? ' selected' : ''}>${g}</option>`).join('')}</select></label>
<label>방식<select data-f="k">${kinds.map(k => `<option value="${k}">${lab[k]}</option>`).join('')}</select></label>
<label>주 횟수<select data-f="n">${[1, 2, 3].map(n => `<option value="${n}"${n === 2 ? ' selected' : ''}>주 ${n}회</option>`).join('')}</select></label>
<label>회당 시간<select data-f="h"><option value="1">60분</option><option value="1.5" selected>90분</option><option value="2">120분</option></select></label></div>
<div class="out"><div><span>4주 예상 수업료</span><br><strong data-o="m">-</strong></div><span data-o="f"></span></div>
<script>(function(){var c=document.currentScript.parentNode,R=JSON.parse(c.dataset.feecalc);function v(k){return c.querySelector('[data-f='+k+']').value}function go(){var r=R[v('k')][+v('g')],n=+v('n'),h=+v('h'),m=r*n*h*4;c.querySelector('[data-o=m]').textContent=m.toLocaleString('ko-KR')+'원';c.querySelector('[data-o=f]').textContent='시간당 '+r.toLocaleString('ko-KR')+'원 × 주 '+n+'회 × '+(h*60)+'분 × 4주'}c.addEventListener('change',go);go()})();</script></div>`;
};
const k12Note = '수업료 = 시간당 단가 × 주 횟수 × 회당 시간 × 4주. 교재비는 들어 있지 않아요. 결석·보강 규칙과 중도 환불 계산은 시작 전에 글로 안내해 드리고, 환불은 학원법 기준보다 불리하게 정하지 않아요. 수업 가능한 시간대와 지역은 상담 때 확인해요. 2026-12-26 기준.';

/* ---------- 사이트별 "맡기기 전 4가지" ---------- */
const ASK = {
  ontutor: [
    ['누가 가르치나요', '과목을 가르쳐 본 선생님', '해외 대학·대학원 학위, 국제학교 교사 경력, 교원자격·TESOL 등 프로필에 적힌 경력을 과목 기준으로 골라요. 이름·사진 대신 경력을 먼저 보여드려요.', '/about.html', '선생님 경력 집계 보기'],
    ['얼마인가요', `시간당 ${won(RATE_INTL.base)}`, `주 2회 60분이면 4주 ${won(RATE_INTL.base * 8)}. 3개월 이상은 10% 할인되고, 중간에 그만둬도 위약금이 없어요.`, '/price.html', '수업료 전체 보기'],
    ['먼저 해 볼 수 있나요', '20분 무료 테스트', '등록 전에 선생님과 20분 수업해 보고, 설명 방식이 아이에게 맞는지 직접 확인해요.', '/contact.html#form', '테스트 신청'],
    ['안 맞으면요', '바꾸거나 멈추면 돼요', '선생님이 맞지 않으면 이유를 듣고 다른 선생님을 다시 안내해요. 장기 등록도 위약금 없이 그만둘 수 있어요.', '/faq-fee.html', '중도 해지 안내'],
  ],
  hwasang: [
    ['누가 가르치나요', '그 학년·과목 경력부터', '아이 학년과 과목을 가르쳐 본 경력, 가능한 시간대, 아이 성향을 같이 보고 선생님을 안내해요.', '/about.html', '연결 기준 보기'],
    ['얼마인가요', `중학생 화상 시간당 ${won(RATE_K12.online[1])}`, `주 2회 90분이면 4주 ${won(RATE_K12.online[1] * 12)}. 학년별 금액을 전부 공개해 둬요.`, '/price.html', '학년별 수업료'],
    ['먼저 해 볼 수 있나요', '무료 체험 수업', '체험 수업은 비용이 없어요. 결제 전에 화면 너머 수업이 아이에게 맞는지 먼저 보고, 체험 시간·일정은 상담 때 정해요.', '/contact.html#form', '체험 신청'],
    ['안 맞으면요', '솔직하게 말씀드려요', '선생님이 안 맞으면 다른 선생님을 상담하고, 화상 자체가 안 맞는 아이라면 방문 수업이 낫다고 말씀드려요.', '/fit.html', '맞는 아이 확인'],
  ],
  teacher: [
    ['누가 가르치나요', '조건에 맞는 선생님을 골라서', '학년·과목·지역·요일을 듣고 가르쳐 본 경력이 맞는 선생님을 안내해요. 신고 여부도 같이 확인해요.', '/check.html', '신고 확인하는 법'],
    ['얼마인가요', '방문·화상 단가 공개', `중학생 방문 시간당 ${won(RATE_K12.visit[1])}, 화상 ${won(RATE_K12.online[1])}. 비교할 수 있게 학년별로 다 적어 뒀어요.`, '/price.html', '수업료표 보기'],
    ['먼저 해 볼 수 있나요', '무료 체험 수업', '체험 수업은 비용이 없어요. 받아 본 뒤 정하세요. 체험 때 이 사이트의 질문 12개를 그대로 물어보셔도 돼요.', '/choose.html', '첫 상담 질문 12개'],
    ['안 맞으면요', '환불은 학원법 기준 이상', '중간에 그만두면 학원법 환불 기준보다 불리하지 않게 돌려드려요. 법정 기준으로 얼마인지 계산기로 미리 볼 수 있어요.', '/fee-guide.html', '환불 계산기'],
  ],
};
globalThis.ask4 = (key, title, lead) => `<section class="blk tight"><div class="wrap"><div class="sec-h"><span class="eyebrow">Before you decide</span><h2>${title}</h2><p>${lead}</p></div><div class="ask4">${ASK[key].map(([q, b, p, h, l]) => `<div class="a reveal"><small>${q}</small><b>${b}</b><p>${p}</p>${h ? `<a href="${h}">${l} →</a>` : ''}</div>`).join('')}</div></div></section>`;

/* ---------- 국제학교 정보 사이트(kukje, intl): 상담하면 무엇을 받나 ---------- */
const svcBlock = (key) => {
  const t = key === 'kukje'
    ? ['학교를 고른 다음, 공부가 걱정이라면', '입학 시험(MAP·영어 인터뷰) 준비와 입학 후 학교 과목을 1:1 화상수업으로 도와요. 학교 입학처를 대신하거나 합격을 약속하지는 않아요.']
    : ['자격 확인 다음 단계가 막막하다면', '지원할 학교의 입학 시험과 영어·수학 준비, 입학 뒤 따라갈 과목 공부를 1:1 화상수업으로 도와요. 지원 대행이나 합격 보장은 하지 않아요.'];
  return `<section class="blk tight"><div class="wrap"><div class="svc reveal"><div><span class="eyebrow">Our lessons</span><h2 style="margin:10px 0 8px">${t[0]}</h2><p class="lead" style="color:var(--sub)">${t[1]}</p>
<div class="line"><strong>시간당 ${won(RATE_INTL.base)}</strong><span style="color:var(--sub)">주 2회 60분 4주 ${won(RATE_INTL.base * 8)} · 3개월 이상 10% 할인</span></div>
<div class="promise" style="grid-template-columns:1fr 1fr"><div><b>20분 무료 테스트</b>등록 전에 선생님 설명 방식을 먼저 봐요</div><div><b>위약금 없음</b>장기 등록도 중간에 그만둘 수 있어요</div></div></div>
<div><table class="fee"><tbody><tr><td>상담</td><td>학교·학년·해외 거주 기간·고민</td></tr><tr><td>선생님 안내</td><td>입학 시험·과목 경력이 맞는 선생님</td></tr><tr><td>20분 테스트</td><td>무료, 맞는지 확인</td></tr><tr><td>정규 수업</td><td>학교 일정·현지 시간에 맞춰</td></tr></tbody></table>
<p style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/contact.html#form">무료 테스트 신청</a><a class="btn line" href="/contact.html" data-chat>실시간 채팅 상담</a></p></div></div></div></section>`;
};

/* ---------- 수업료 페이지 ---------- */
const pricePage = (s) => {
  const g = GROUP[s.key];
  const kinds = s.key === 'hwasang' ? ['online', 'premium'] : ['visit', 'online', 'premium'];
  const head = { ontutor:['수업료 안내', 'IB·AP·IGCSE·SAT 과목 1:1 화상수업의 수업료를 그대로 공개합니다. 과목과 관계없이 같은 시간당 금액이에요.'], hwasang:['화상과외 수업료', '학년별 시간당 금액과 4주 예상 수업료를 공개합니다. 같은 조건이면 누구에게나 같은 금액이에요.'], teacher:['수업료 안내', '저희가 연결하는 방문·화상 과외의 학년별 시간당 금액입니다. 다른 곳 견적과 비교할 수 있게 같은 기준(시간당·4주)으로 적었어요.'] }[s.key];
  const body = g === 'intl' ? intlPlans() : `<div style="display:grid;gap:18px">${k12Calc(kinds)}${k12Table(kinds)}<p class="fee-note">${k12Note}</p></div>`;
  const faqs = g === 'intl'
    ? [['과목마다 수업료가 다른가요?', `아니요. IB·AP·IGCSE·SAT 모두 시간당 ${won(RATE_INTL.base)}을 기준으로 해요.`], ['3개월 등록 후 중간에 그만두면요?', '위약금이 없고 이미 받은 할인도 돌려받지 않아요. 남은 수업료 정산 기준은 시작 전에 글로 안내해 드려요.'], ['해외에 살아도 같은 금액인가요?', '네. 화상수업이라 사는 곳과 관계없이 같아요. 현지 시간에 맞춰 일정을 잡아요.']]
    : [['교재비는 따로인가요?', '네, 위 금액은 수업료만이에요. 교재가 필요하면 시작 전에 알려드려요.'], ['결석하면 어떻게 되나요?', '보강 방법과 당일 취소 규칙은 첫 수업 전에 글로 정해 두고 시작해요.'], ['중간에 그만두면요?', '학원법 반환 기준보다 불리하지 않게 돌려드려요. 정산 방법은 시작 전에 글로 안내해 드려요.']];
  return { file:'price.html', path:'/price.html', title: head[0] + ' | ' + s.name, desc: head[1],
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 수업료</div><div class="page-head"><h1>${head[0]}</h1><p>${head[1]}</p><div class="meta">2026-12-26 기준</div></div>
${body}
<div class="promise">${(g === 'intl' ? [['20분 무료 테스트', '등록 전에 선생님과 먼저 수업해 봐요'], ['위약금 없음', '장기 등록도 언제든 그만둘 수 있어요'], ['금액 공개', '같은 조건이면 같은 금액이에요']] : [['무료 체험 수업', '비용 없음, 체험 후 결정'], ['글로 받는 조건', '수업료·보강·환불을 시작 전에 글로'], ['금액 공개', '같은 조건이면 같은 금액이에요']]).map(([b, p]) => `<div><b>${b}</b>${p}</div>`).join('')}</div>
<h2 style="margin-top:40px">자주 묻는 질문</h2><div class="faq">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
<div style="margin:40px 0">${ctaBlock(g === 'intl' ? '먼저 20분만 수업해 보세요' : '먼저 체험 수업부터 받아 보세요', '학년과 과목만 알려주셔도 돼요. 맞지 않으면 등록하지 않으셔도 됩니다.', g === 'intl' ? '무료 테스트 신청' : '체험 수업 신청')}</div></div>` };
};

/* ---------- 운영 주체 블록(소개 페이지) ---------- */
const opBlock = (s) => `<div class="op"><h2>누가 운영하나요</h2><dl>
<dt>운영</dt><dd>${OPERATOR} (개인 운영). 상담 전화 <a href="tel:${PHONE_TEL}">${PHONE}</a>, <a href="/contact.html" data-chat>실시간 채팅 상담</a>(채널톡)</dd>
<dt>학교와의 관계</dt><dd>어느 학교와도 제휴·협약이 없어요. 학교 이름은 공개된 정보를 설명하려고만 씁니다.</dd>
<dt>함께 운영하는 사이트</dt><dd>같은 운영자가 국제학교.kr, intlschool.co.kr, ontutor.kr, 화상과외.kr, 과외선생님.kr을 함께 운영해요. 사이트마다 다루는 질문이 다르고, 같은 글을 여러 곳에 싣지 않아요.</dd>
<dt>자료 기준</dt><dd>숫자·법·일정은 공식 원문을 직접 열어 확인한 것만 쓰고 확인일을 적어요. 후기·합격 사례·선생님 사진은 지어내지 않아요.</dd>
<dt>틀린 내용</dt><dd><a href="/contact.html">알려주시면</a> 확인해서 고치고, 고친 날짜를 페이지에 남겨요.</dd>
<dt>사진</dt><dd>사이트의 사람 사진은 이해를 돕는 연출 이미지예요. 실제 학생·선생님이 아니에요.</dd></dl></div>`;

/* ---------- 채널톡: 사이트별 플러그인 키를 assets/site.js 에 넣는다 ---------- */
globalThis._siteJsBase = SITE_JS; // 매 빌드마다 design.js 최신본을 감싼다 (|| 캐시 금지)
globalThis.SITE_JS = (s) => { const k = CHANNEL_KEYS[s.key]; const j = _siteJsBase(s); return k ? j.replace('var CHANNEL_PLUGIN_KEY = ""', `var CHANNEL_PLUGIN_KEY = "${k}"`) : j; };

/* ---------- 레이아웃: 가짜 "실시간 상담" 버튼을 실제 연결로 바꾼다 ---------- */
globalThis._layoutBase = layout;
globalThis.layout = (s, o) => {
  let h = _layoutBase(s, o);
  const g = GROUP[s.key];
  // 실시간 상담 = 사이트별 채널톡 채널(사이트명으로 만든 대화창). 키가 없으면 예전처럼 카톡/전화로 대신한다.
  const ck = CHANNEL_KEYS[s.key];
  if (ck) {
    h = h.replace(/var CHANNEL_PLUGIN_KEY = "[^"]*"/, `var CHANNEL_PLUGIN_KEY = "${ck}"`).replace(/const CHANNEL_PLUGIN_KEY = "[^"]*"/, `const CHANNEL_PLUGIN_KEY = "${ck}"`);
  } else {
    const fab = g === 'intl' ? `<a class="chat-fab" href="${KAKAO}" target="_blank" rel="noopener">${icon('chat')}카카오톡 상담</a>` : `<a class="chat-fab" href="tel:${PHONE_TEL}">${icon('phone')}전화 상담</a>`;
    const mb = g === 'intl' ? `<a href="${KAKAO}" target="_blank" rel="noopener">${icon('chat')}카톡</a>` : `<a href="sms:${PHONE_TEL}">${icon('chat')}문자</a>`;
    h = h.replace(/<button class="chat-fab" data-chat>[\s\S]*?<\/button>/, fab).replace(/<button data-chat>[\s\S]*?<\/button>/, mb);
  }
  h = h.replace('사이트의 사진은 이해를 돕기 위한 연출 이미지입니다.', '사이트의 사진은 이해를 돕기 위한 연출 이미지입니다. 어느 학교와도 제휴하지 않습니다.' + (s.key in ASK ? ' <a href="/price.html" style="text-decoration:underline">수업료 공개</a>' : ''));
  return h;
};

/* ---------- writeSite 래핑: 홈·소개·FAQ·수업료 페이지에 신뢰 정보를 넣는다 ---------- */
const FEE_FAQ_OLD = ['학년, 과목, 수업 횟수와 시간에 따라 달라 상담 때 정확히 안내해 드립니다.', '과목, 학년, 수업 횟수와 시간에 따라 달라서 상담 때 정확히 안내해 드립니다.'];
const feeAnswer = (key) => GROUP[key] === 'intl'
  ? `시간당 ${won(RATE_INTL.base)}이에요. 주 2회 60분이면 4주 ${won(RATE_INTL.base * 8)}, 3개월 이상 등록하면 10% 할인돼요. 수업료 페이지에 전부 공개해 뒀어요.`
  : `화상과외는 시간당 초등 ${won(RATE_K12.online[0])}, 중등 ${won(RATE_K12.online[1])}, 고1·고2 ${won(RATE_K12.online[2])}, 고3·N수 ${won(RATE_K12.online[3])}이에요. 4주 금액은 수업료 페이지 계산기로 바로 볼 수 있어요.`;
globalThis._writeSiteTrust = writeSite;
globalThis.writeSite = async (s, pages, css) => {
  const k = s.key;
  pages = pages.map(p => {
    let body = p.body, ld = p.jsonld ? JSON.stringify(p.jsonld) : null;
    for (const o of FEE_FAQ_OLD) { body = body.split(o).join(feeAnswer(k)); if (ld) ld = ld.split(o).join(feeAnswer(k)); }
    if (p.path === '/') {
      if (k === 'ontutor') body = body.replace('<section class="blk" id="sample">', ask4('ontutor', '맡기기 전에 궁금한 4가지', '수업 신청 전에 학부모님이 가장 많이 묻는 것부터 답해 드려요.') + '<section class="blk" id="sample">');
      if (k === 'hwasang') body = body.replace('<section class="blk alt"><div class="wrap"><div class="sec-h center"><span class="eyebrow">One lesson', ask4('hwasang', '화면 너머로 아이를 맡겨도 될까요?', '처음 화상과외를 알아보는 부모님이 꼭 묻는 네 가지예요.') + '<section class="blk alt"><div class="wrap"><div class="sec-h center"><span class="eyebrow">One lesson');
      if (k === 'teacher') body = body.replace('<section class="blk alt" id="budget">', ask4('teacher', '저희에게 선생님 찾기를 맡기신다면', '가이드만 읽고 직접 찾으셔도 돼요. 맡기실 때 알아두실 것은 이거예요.') + '<section class="blk alt" id="budget">');
      if (k === 'kukje' || k === 'intl') { let i = body.lastIndexOf('<section class="blk tight">'); if (i < 0) i = body.lastIndexOf('<section'); if (i > 0) body = body.slice(0, i) + svcBlock(k) + body.slice(i); }
    }
    if (p.path === '/about.html') body = body + `<div class="wrap" style="max-width:880px;margin:0 auto 40px">${opBlock(s)}</div>`;
    return Object.assign({}, p, { body, jsonld: ld ? JSON.parse(ld) : p.jsonld });
  });
  if (k in ASK) pages.push(pricePage(s));
  if (k === 'ontutor') pages.push({ file:'faq-fee.html', path:'/faq-fee.html', title:'중도 해지·선생님 변경 안내 | ontutor', desc:'장기 등록 할인, 중도 해지 위약금, 선생님 변경, 20분 무료 테스트를 정리했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › <a href="/price.html">수업료</a> › 중도 해지 안내</div><div class="page-head"><h1>시작 전에 알아두실 중도 해지 안내</h1><p>등록 전에 확인하고 싶은 것을 한 페이지에 모았어요.</p><div class="meta">2026-12-26 기준</div></div><div class="prose">
<h2>20분 무료 테스트</h2><p>정규 수업 전에 선생님과 약 20분 수업해 볼 수 있어요. 설명 방식과 소통이 아이에게 맞는지 보고 등록 여부를 정하시면 돼요. 테스트 후 등록하지 않아도 비용은 없어요.</p>
<h2>장기 등록 할인과 중도 해지</h2><p>3개월·6개월 등록은 시간당 ${won(RATE_INTL.long)}(10% 할인)이에요. 중간에 그만둬도 위약금이 없고, 이미 받은 할인을 돌려 달라고 하지 않아요. 남은 수업료를 어떻게 정산하는지는 등록 전에 글로 안내해 드려요.</p>
<h2>선생님이 맞지 않을 때</h2><p>수업 중이라도 말씀해 주세요. 무엇이 맞지 않았는지(설명 속도, 언어, 과목 이해 등) 듣고 다른 선생님을 다시 안내해요.</p>
<h2>결석과 일정 변경</h2><p>학교 일정이나 시차로 수업 시간을 바꿔야 하면 미리 알려주세요. 보강 방법은 첫 수업 전에 선생님과 정해 둬요.</p></div>
${ctaBlock('궁금한 점이 남았다면', '등록 전에 무엇이든 물어보세요.', '무료 테스트 신청')}</div>` });
  if (k in ASK) s = Object.assign({}, s, { nav: s.nav.slice(0, -1).concat([['/price.html', '수업료']], s.nav.slice(-1)) });
  return _writeSiteTrust(s, pages, (css || '') + TRUST_CSS);
};
