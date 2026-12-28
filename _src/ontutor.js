// ontutor.kr 빌드: 국제학교 과목 1:1 화상과외 (밝은 테마)
globalThis.buildOntutor = async (tf) => {
  const s = SITES.ontutor;
  s.nav = [['/ib.html','IB'],['/ap.html','AP'],['/igcse.html','IGCSE·A레벨'],['/sat.html','SAT'],['/about.html','선생님·수업'],['/contact.html','무료 상담']];
  const F = Object.fromEntries(tf.items.map(i => [i.id, i]));
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const src = (...ids) => { const us = [...new Set(ids.flatMap(id => F[id].sources))]; const g = {}; us.forEach(u => { (g[host(u)] = g[host(u)] || []).push(u); }); return '출처: ' + Object.entries(g).map(([h, l]) => h + ' ' + l.map((u, i) => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">[${i + 1}]</a>`).join(' ')).join(', '); };
  const c = (id) => esc(F[id].claim_ko);
  const TOPICS = ['IB (PYP·MYP·DP)','AP','IGCSE·A레벨','SAT','TOEFL·IELTS','영어 에세이·라이팅','국제학교 입학 준비','기타'];
  const GR = ['초등 (Grade 1~5)','중등 (Grade 6~8)','고등 (Grade 9~12)','기타'];
  const STAT = `<div class="stats"><div><strong>232</strong><span>등록 선생님 프로필</span></div><div><strong>130</strong><span>해외 대학·대학원 학위</span></div><div><strong>100</strong><span>국제학교 과목·수업 경력 명시</span></div><div><strong>56</strong><span>교원자격·TESOL 등</span></div><div><strong>22</strong><span>국제·외국인학교 출신</span></div></div>
<p class="note" style="margin-top:8px">2026년 12월 기준, 등록된 선생님 프로필 232건을 하나씩 읽어 센 숫자입니다. 한 선생님이 여러 항목에 들어갈 수 있습니다. 교환학생·어학연수·단기 TESOL 과정과 재학 중인 학위는 해외 학위에서 뺐습니다.</p>`;
  const EX = [
    ['A','미국 대학원(공학) 석사, TESOL 과정','국제학교 교사 경력','국제학교 수학(Algebra I·II, Pre-Calculus), Biology·AP Biology, 화학'],
    ['B','해외 국제학교 출신, IB Diploma 이수','캐나다 대학 졸업(경제 복수전공)','국제학교·국제중고 1:1 수업, IB Diploma, IELTS, TOEFL'],
    ['C','대만 국제중·고 졸업, 스위스 호텔경영 전공','국제학교·해외 초중고 수업','영어, 역사, TOK'],
    ['D','네덜란드 대학원 과정, 영어 강의 7년 이상','국제학교 IB(초등~고등), IGCSE 수업','영어, 과학, 수학 (영어로 진행)'],
    ['E','캐나다 McGill 인지과학 전공','캐나다 공립학교 Language Assistant 근무','영어로 하는 수학·화학·과학, SAT, IGCSE'],
    ['F','국내 대학원 MA TESOL, 홍콩 대학 학사','영어 튜터 경력 10년 이상','Cambridge IGCSE ESL, 국제학교 인터뷰·에세이, College Essay'],
  ];
  const exCards = `<div class="grid g3">${EX.map(([k, a, b, d]) => `<div class="card tcard reveal"><div class="tc-h"><div class="avatar">${k}</div><div><b>선생님 ${k}</b><small>프로필 확인 2026-12-25</small></div></div><dl><dt>학력</dt><dd>${a}</dd><dt>경력</dt><dd>${b}</dd><dt>지도 과목</dt><dd>${d}</dd></dl></div>`).join('')}</div><p class="note" style="margin-top:14px">개인정보 보호를 위해 이름과 사진은 싣지 않고 등록 프로필에 적힌 학력·경력만 옮겼습니다. 상담 때 아이에게 맞는 선생님의 자세한 경력을 안내해 드려요.</p>`;
  const extraCss = `
.hero-split .picker{margin-top:6px;box-shadow:0 30px 60px -36px rgba(20,30,90,.4)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:26px}
.chips a{border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:14px;font-weight:600;background:#fff}
.chips a:hover{border-color:var(--brand);color:var(--brand)}
.hero-card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px;box-shadow:0 16px 40px rgba(30,42,120,.08)}
.hero-card h2{font-size:18px;margin-bottom:12px}
.stats{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.stats div{background:var(--soft);border-radius:14px;padding:16px 12px;text-align:center}
.stats strong{display:block;font-family:"Space Grotesk",sans-serif;font-size:32px;color:var(--brand);line-height:1.1}
.stats span{font-size:12px;color:var(--sub)}
.hero-card .stats{grid-template-columns:1fr 1fr}
.hero-card .stats div:first-child{grid-column:1/3}
.tc-h{display:flex;gap:12px;align-items:center;margin-bottom:14px}
.tc-h small{display:block;font-size:12px;opacity:.6}
.tcard .avatar{width:46px;height:46px;border-radius:14px;background:var(--accent);color:var(--deep);display:flex;align-items:center;justify-content:center;font-family:"Space Grotesk",sans-serif;font-weight:700;font-size:18px}
.tcard dl{display:grid;grid-template-columns:74px 1fr;gap:8px 10px;font-size:14px}
.tcard dt{opacity:.55;font-size:13px}
.tcard dd{margin:0}
.subj-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.subj-chips span{font-size:12.5px;padding:4px 10px;border-radius:999px;background:var(--soft);color:var(--brand);font-weight:600}
.stat-dark{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:34px}
.stat-dark div{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:20px}
.stat-dark strong{display:block;font-family:"Space Grotesk",sans-serif;font-size:36px;color:var(--accent);line-height:1.1}
.stat-dark span{font-size:13px;opacity:.75}
@media(max-width:900px){.stat-dark{grid-template-columns:repeat(2,1fr)}}
.subj .card b{font-size:18px;color:var(--brand)}
.subj .card p{font-size:14px;color:var(--sub);margin-top:4px}
.subj .card span{display:inline-block;margin-top:10px;font-size:13px;font-weight:700;color:var(--brand)}
.factbox{border:1px solid var(--line);border-radius:14px;overflow:hidden;margin:18px 0}
.factbox div{display:grid;grid-template-columns:170px 1fr;border-bottom:1px solid var(--line)}
.factbox div:last-child{border-bottom:0}
.factbox b{background:var(--soft);padding:12px 14px;font-size:14px}
.factbox span{padding:12px 14px;font-size:15px}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr}.stats{grid-template-columns:repeat(3,1fr)}}
@media(max-width:640px){.hero h1{font-size:32px}.stats{grid-template-columns:1fr 1fr}.factbox div{grid-template-columns:1fr}}
`;
  const matchSteps = processSteps([['상담','학교, 학년, 교육과정, 최근 성적과 고민을 들어요'],['자료 확인','성적표, 과제, 시험 범위를 같이 봐요'],['선생님 안내','과목 경력이 맞는 선생님을 골라 경력을 안내해요'],['첫 수업','화상으로 첫 수업을 해 보고 이어갈지 정해요']]);
  const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
  const faqLd = (items) => ({ '@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q, a]) => ({ '@type':'Question',name:q,acceptedAnswer:{ '@type':'Answer',text:a } })) });
  const HFAQ = [
    ['화상수업은 어떤 프로그램으로 하나요?','Zoom 같은 화상회의 프로그램으로 진행하고, 화면 공유로 학교 과제나 기출 문제를 같이 봅니다. 사용할 프로그램은 상담 때 정해요.'],
    ['해외에 살고 있어도 수업할 수 있나요?','네. 화상수업이라 사는 곳과 관계없이 가능합니다. 시차를 고려해 선생님과 시간을 맞추는 것이 중요해서 상담 때 가능한 시간대를 먼저 여쭤봐요.'],
    ['IA나 EE를 대신 써 주나요?','아니요. IB 학업 정직성 규정에 어긋나기 때문에 대신 쓰지 않습니다. 주제 잡기, 구조, 평가 기준 이해, 피드백 받는 법을 도와드려요.'],
    ['수업료는 얼마인가요?','과목, 학년, 수업 횟수와 시간에 따라 달라서 상담 때 정확히 안내해 드립니다.'],
    ['선생님이 아이와 맞지 않으면요?','운영자에게 말씀해 주시면 이유를 듣고 다른 선생님 연결을 상담합니다. 아이가 선생님께 직접 말하기 어려운 부분도 운영자가 중간에서 전달해요.'],
  ];

  const pages = [];
  pages.push({ file:'index.html', path:'/', cls:'home', title:'ontutor | IB·AP·IGCSE 국제학교 과목 1:1 화상과외',
    desc:'국제학교 커리큘럼을 아는 선생님과 1:1 화상으로 공부하세요. IB, AP, IGCSE·A레벨, SAT, 영어 에세이. 해외 거주 학생도 시차 맞춰 수업합니다.',
    jsonld:[faqLd(HFAQ)],
    body: HOME3.ontutor({ exCards, faqHtml: faq(HFAQ) }), _old:`<section class="hero hero-split"><div class="wrap grid2"><div>
<span class="chip"><i class="dot"></i>국제학교 1:1 화상과외</span>
<h1>IB·AP·IGCSE·SAT,<br><em>막힌 부분부터</em><br>짚어 드려요</h1>
<p class="lead">영어를 잘하는 선생님과 IB Math를 잘 가르치는 선생님은 다릅니다. 과정과 세부 과목을 골라 주시면 그 과목을 가르쳐 본 선생님을 찾아 드려요.</p>
${picker('어떤 수업이 필요하세요?', [['과정', 'topic', ['IB (PYP·MYP·DP)','AP','IGCSE·A레벨','SAT','TOEFL·IELTS','아직 모름']], ['세부 과목', 'detail', ['Math AA','Math AI','Calculus AB·BC','Physics','Chemistry','Biology','Economics','English·에세이','기타']]], '이 과목으로 상담받기')}
<div class="trust-line"><span>${icon('video')}해외 거주도 시차 맞춰 수업</span><span>${icon('phone')}${PHONE}</span></div></div>
<div class="hero-visual">${img('hero.jpg', '화상으로 IB 수학 수업을 듣는 학생', '')}${cap()}
<div class="float f1"><div class="icon-box">${icon('users')}</div><div>등록 선생님 프로필<b>232건</b></div></div>
<div class="float f2"><div class="icon-box">${icon('globe')}</div><div>해외 대학·대학원 학위<b>130명</b></div></div></div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><span class="eyebrow">Subjects</span><h2>과정별 수업</h2><p>학교 진도와 시험 일정에 맞춰, 학생이 실제로 듣는 과목 단위로 수업해요.</p></div><div class="grid g4">
<a class="card hover reveal" href="/ib.html"><div class="icon-box">${icon('globe')}</div><h3>IB</h3><p>DP 6과목 HL·SL, IA·EE·TOK 진행 방법, MYP·PYP 학교 과제</p><div class="subj-chips"><span>Math AA/AI</span><span>HL·SL</span><span>IA·EE</span><span>TOK</span></div><span class="more">IB 수업 보기 ${icon('arrow')}</span></a>
<a class="card hover reveal" href="/ap.html"><div class="icon-box">${icon('target')}</div><h3>AP</h3><p>Calculus, Precalculus, Biology, Chemistry 등 5월 시험 대비</p><div class="subj-chips"><span>Calc AB·BC</span><span>Bio</span><span>Chem</span></div><span class="more">AP 수업 보기 ${icon('arrow')}</span></a>
<a class="card hover reveal" href="/igcse.html"><div class="icon-box">${icon('book')}</div><h3>IGCSE·A레벨</h3><p>Cambridge·Edexcel 시험 유형과 채점 기준에 맞춘 연습</p><div class="subj-chips"><span>Cambridge</span><span>Edexcel</span><span>ESL</span></div><span class="more">IGCSE 수업 보기 ${icon('arrow')}</span></a>
<a class="card hover reveal" href="/sat.html"><div class="icon-box">${icon('pen')}</div><h3>SAT</h3><p>디지털 SAT 2개 영역, 모듈 방식에 맞춘 문제 풀이</p><div class="subj-chips"><span>Math</span><span>Reading and Writing</span></div><span class="more">SAT 수업 보기 ${icon('arrow')}</span></a>
</div></div></section>
<section class="blk alt" id="sample"><div class="wrap"><div class="split"><div class="reveal">${lessonMock({ title:'IB Math AA SL · 미분 (Chain rule)', problem:'f(x) = (3x² − 1)⁴ 일 때 f′(x)를 구하시오.', work:[['f′(x) = 4(3x² − 1)³', '× 6x 빠짐'], ['f′(x) = 24x(3x² − 1)³', '']], fix:'겉함수를 미분한 뒤 <b>속함수(3x² − 1)의 미분 6x</b>를 곱해야 해요. IB 채점에서는 이 과정을 써야 방법 점수(M 점수)를 받을 수 있어요.', note:'오늘: 합성함수 미분 3유형 · 다음 시간: Paper 1(계산기 없이) 기출 2문항 · 숙제: 연쇄법칙 5문제' })}</div>
<div class="reveal"><span class="eyebrow">How we teach</span><h2>점수를 약속하기 전에,<br>수업을 보여드릴게요</h2><p class="lead">왼쪽은 설명을 위해 직접 만든 수업 화면 예시예요. 학생의 풀이를 같이 보고, 어디서 감점되는지 채점 기준으로 짚어요.</p>
<ul class="ticks"><li>${icon('check')}<div><b>풀이 과정까지 확인</b><span>답만 맞는지가 아니라 채점에서 점수를 받는 단계를 썼는지 봐요</span></div></li><li>${icon('check')}<div><b>학교 진도·시험에 맞춤</b><span>지금 배우는 단원과 다음 시험 범위를 기준으로 수업해요</span></div></li><li>${icon('check')}<div><b>과제는 대신 해 주지 않아요</b><span>IA·EE는 IB 학업 정직성 규정에 따라 방향과 피드백만 도와요</span></div></li></ul>
<a class="btn" href="/contact.html?topic=${encodeURIComponent('IB (PYP·MYP·DP)')}#form">내 과목 상담하기 ${icon('arrow')}</a></div></div></div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">Teachers</span><h2>이런 선생님들을 연결해요</h2><p>2026년 12월 기준, 등록된 선생님 프로필 232건을 하나씩 읽어 센 숫자예요. 한 선생님이 여러 항목에 들어갈 수 있어요.</p></div>
<div class="stat-dark reveal"><div><strong>232</strong><span>등록 선생님 프로필</span></div><div><strong>130</strong><span>해외 대학·대학원 학위</span></div><div><strong>100</strong><span>국제학교 과목·수업 경력 명시</span></div><div><strong>56</strong><span>교원자격·TESOL 등</span></div><div><strong>22</strong><span>국제·외국인학교 출신</span></div></div>
${exCards}<p style="margin-top:22px"><a class="btn white" href="/about.html">선생님 경력 집계 기준 보기 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'student.jpg', alt:'헤드셋을 쓰고 화상수업에서 질문하는 학생', eyebrow:'Process', title:'상담부터 첫 수업까지', lead:'학교와 교육과정, 지금 막힌 부분을 먼저 듣고 선생님을 찾아요.', ticks:[['상담','학교, 학년, 교육과정, 최근 성적과 고민을 들어요'],['자료 확인','성적표, 과제, 시험 범위를 같이 봐요'],['선생님 안내','과목 경력이 맞는 선생님을 골라 경력을 안내해요'],['첫 수업','화상으로 첫 수업을 해 보고 이어갈지 정해요']], rev:true, float:cap() })}</div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>${faq(HFAQ)}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('아이의 학교와 과목부터 알려주세요', '교육과정과 성적, 고민을 들은 뒤 맞는 선생님을 찾아 드려요. 상담은 무료예요.', '무료 상담 신청', 'notes.jpg')}</div></section>` });

  const subjPage = (file, title, desc, h1, lead, facts, prose, faqs, topic) => ({ file, path:'/' + file, title, desc, jsonld:[faqLd(faqs)],
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › ${topic}</div><div class="page-head"><div class="kicker">${topic}</div><h1>${h1}</h1><p>${lead}</p><div class="meta">사실 확인 기준일 2026-12-25 · 공식 기관 자료</div></div>
<div class="factbox">${facts.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
<div class="prose">${prose}</div>
<div class="prose"><h2>상담 전에 준비해 주시면 좋아요</h2><ul><li>최근 성적표 또는 리포트 카드</li><li>지금 배우는 단원과 다음 시험 일정</li><li>학교에서 받은 과제·피드백 (있다면)</li><li>수업 가능한 요일과 시간대 (해외라면 현지 시간)</li></ul><h2>자주 묻는 질문</h2></div>${faq(faqs)}
${ctaBlock(topic + ' 선생님을 찾고 계신가요?', '학교와 과목, 현재 성적을 알려주시면 맞는 선생님을 찾아 드려요.', '무료 상담 신청')}</div>` });

  pages.push(subjPage('ib.html', 'IB 과외: DP 점수 구조, IA·EE·TOK까지 1:1 화상 | ontutor',
    'IB 디플로마는 6과목 1~7점과 코어 3점, 45점 만점입니다. 24점 이상과 과목별 조건까지 IBO 공식 기준으로 정리하고, HL·SL 과목과 IA·EE 준비를 1:1 화상으로 돕습니다.',
    'IB 과외, 점수 구조부터 알고 시작해요', '총점만 보면 놓치는 조건이 있습니다. IB 공식 기준을 먼저 정리했어요.',
    [['과목 구성', c('B1_groups')], ['HL·SL', c('B2_levels')], ['점수', c('B3_score')], ['디플로마 조건', c('B4_diploma')], ['시험 세션', c('B6_sessions')]],
    `<p class="src">${src('B1_groups','B3_score','B4_diploma','B6_sessions')}</p>
<h2>24점만 넘으면 될까요?</h2><p>${esc(F.B4_diploma.detail)}</p><p>그래서 수업은 "평균 올리기"보다 <b>조건에 걸리는 과목</b>을 먼저 찾는 데서 시작합니다. 예를 들어 HL 과목 합계가 12점에 못 미칠 위험이 있다면 그 과목부터 시간을 씁니다.</p>
<h2>IA(내부평가)는 어떻게 돕나요</h2><p>${c('B5_ia')} ${esc(F.B5_ia.detail)}</p><p>선생님은 평가 기준(criteria)을 같이 읽고, 주제가 기준을 충족할 수 있는지, 데이터나 근거가 충분한지 점검합니다. <b>학생 대신 써 주지 않습니다.</b> IB 학업 정직성 규정에 어긋나고, 들키면 디플로마 전체가 위험해집니다.</p>
<h2>EE와 TOK</h2><p>EE(소논문)와 TOK(지식이론)는 둘을 합쳐 코어 점수 0~3점을 만듭니다. 둘 중 하나라도 E를 받으면 디플로마를 받을 수 없어서, 점수보다 마감과 진행 관리가 먼저입니다.</p>
<h2>MYP·PYP 학생이라면</h2><p>${c('B7_myp')} ${c('B8_pyp')} 시험보다 탐구 과제와 발표가 많아, 영어로 생각을 정리해 쓰는 연습과 과목 개념 이해를 같이 다룹니다.</p>
<p class="src">${src('B5_ia','B7_myp','B8_pyp')}</p>`,
    [['HL과 SL 중 어느 과목을 더 도와주나요?','HL은 권장 수업 시간이 240시간으로 SL(150시간)보다 깁니다. 어느 과목부터 도울지는 아이 성적표와 디플로마 조건을 같이 보고 정합니다.'],['11월 세션 학교도 가능한가요?','네. 학교의 시험 세션(5월 또는 11월)과 IA 마감 일정에 맞춰 계획을 세웁니다.'],['IA를 대신 써 주나요?','아니요. 주제 선정, 구조, 평가 기준 점검, 피드백 반영을 돕지만 대신 쓰지 않습니다.']], 'IB'));

  pages.push(subjPage('ap.html', 'AP 과외: 5월 시험 1~5점, 과목별 1:1 화상 수업 | ontutor',
    'AP 시험은 매년 5월, 성적은 1~5점입니다. 2026~27학년도 42개 과목, AP Precalculus와 AP Capstone까지 College Board 공식 기준으로 정리하고 과목별 1:1 화상 수업을 연결합니다.',
    'AP 과외, 5월 시험에 맞춰 거꾸로 계획해요', 'AP는 학교 수업과 5월 시험이 같이 갑니다. 시험일부터 거꾸로 계획을 세워요.',
    [['시험·점수', c('C1_exam')], ['과목 수', c('C2_count')], ['AP Precalculus', c('C4_precalculus')], ['AP Capstone', c('C3_capstone')]],
    `<p class="src">출처: <a href="https://apstudents.collegeboard.org/courses" rel="nofollow noopener" target="_blank">apstudents.collegeboard.org</a>, <a href="https://apcentral.collegeboard.org/courses" rel="nofollow noopener" target="_blank">apcentral.collegeboard.org</a>, <a href="https://k12.collegeboard.org/programs/ap/project-based-courses" rel="nofollow noopener" target="_blank">k12.collegeboard.org</a></p>
<h2>AP 수업은 이렇게 진행해요</h2><ol><li><b>학교 진도 따라가기</b>: 학교 수업에서 놓친 단원을 먼저 메웁니다.</li><li><b>시험 형식 연습</b>: 객관식과 서술형(FRQ)을 실제 시험 시간에 맞춰 풉니다.</li><li><b>약한 단원 반복</b>: 틀린 문제를 단원별로 모아 다시 봅니다.</li></ol>
<h2>과목은 이렇게 정해요</h2><p>아이가 듣는 AP 과목(예: Calculus AB·BC, Precalculus, Biology, Chemistry)과 다음 시험 일정을 알려주시면, 그 과목을 가르친 경력이 있는 선생님을 찾아 경력과 함께 안내해 드려요.</p>
<h2>AP Capstone이란</h2><p>${esc(F.C3_capstone.detail)}</p>
<div class="callout">과목 수는 College Board 학생용 공식 목록 기준이며, 아이 학교에서 여는 AP 과목 수와는 다릅니다.</div>`,
    [['프로젝트형 AP도 도와주나요?','AP Seminar, AP Research처럼 프로젝트·발표가 평가에 들어가는 과목은 진행 일정과 평가 기준 이해를 돕고, 과제를 대신 하지는 않습니다.'],['언제 시작하면 좋나요?','학기 초에 시작하면 학교 진도와 시험 준비를 같이 할 수 있습니다. 시험이 가까우면 기출 위주로 집중합니다.'],['여러 과목을 동시에 들을 수 있나요?','네. 과목마다 맞는 선생님을 따로 연결하고, 전체 일정은 상담 때 같이 짭니다.']], 'AP'));

  pages.push(subjPage('igcse.html', 'IGCSE·A레벨 과외: Cambridge·Edexcel 등급과 1:1 화상 수업 | ontutor',
    'Cambridge IGCSE는 A*~G(일부 9~1), Edexcel International GCSE는 9~1 등급입니다. A Level은 A*~E. 시험 주관 기관 공식 기준으로 정리하고 과목별 1:1 화상 수업을 연결합니다.',
    'IGCSE·A레벨, 시험 기관부터 확인해요', '같은 IGCSE라도 Cambridge와 Edexcel은 등급 체계와 시험 형식이 다릅니다.',
    [['IGCSE 이수 시기', c('D2_igcse_years')], ['Cambridge 등급', c('D1_igcse_grades')], ['Edexcel 등급', c('D3_edexcel')], ['AS·A Level', c('D4_as_a_level')], ['A Level 등급', c('D5_a_level_grades')]],
    `<p class="src">${src('D1_igcse_grades','D2_igcse_years','D3_edexcel','D4_as_a_level','D5_a_level_grades')}</p>
<h2>수업은 이렇게 해요</h2><ul><li><b>시험 기관과 과목 코드 확인</b>: Cambridge인지 Edexcel인지, Core·Extended(또는 Foundation·Higher)인지부터 확인합니다.</li><li><b>채점 기준(mark scheme)에 맞춘 답안 연습</b>: 개념을 알아도 채점 기준 표현으로 쓰지 못하면 점수가 나오지 않습니다.</li><li><b>기출 반복</b>: 시간을 재고 풀어 본 뒤 채점 기준으로 같이 채점합니다.</li></ul>
<h2>과학 과목이 어려운 이유</h2><p>Biology, Chemistry, Physics는 개념 설명보다 실험 설계와 자료 해석 문제에서 점수가 갈리는 경우가 많습니다. 영어로 된 문제의 지시어(describe, explain, suggest 등)를 구분해 답하는 연습을 같이 합니다.</p>`,
    [['9~1과 A*~G는 어떻게 다른가요?','둘 다 최고 등급이 맨 앞(9, A*)입니다. Cambridge는 일부 지역·과목에서 학교가 둘 중 하나를 고르고, Edexcel International GCSE는 9~1을 씁니다.'],['A레벨도 가능한가요?','네. AS와 A Level 과목별로 선생님을 연결합니다.'],['Year 9부터 준비해도 되나요?','네. IGCSE는 보통 Year 10~11 2년 과정이라 Year 9에 기초 개념과 영어 과학 용어를 미리 다지면 도움이 됩니다.']], 'IGCSE·A레벨'));

  pages.push(subjPage('sat.html', '디지털 SAT 과외: 400~1600점, 2개 영역 모듈 방식 1:1 화상 | ontutor',
    '디지털 SAT는 Reading and Writing과 Math 2개 영역, 400~1600점, 풀이 시간 2시간 14분입니다. 모듈 적응형 방식을 College Board 공식 기준으로 정리하고 1:1 화상 수업을 연결합니다.',
    '디지털 SAT, 바뀐 방식에 맞춰 준비해요', '종이 시험 시절 교재와 전략은 그대로 맞지 않습니다.',
    [['전환 시기', c('E1_transition')], ['점수', c('E2_scores')], ['모듈 방식', c('E3_adaptive')], ['시험 시간', c('E4_duration')]],
    `<p class="src">${src('E1_transition','E2_scores','E3_adaptive','E4_duration')}</p>
<h2>모듈 방식이 왜 중요할까요</h2><p>${esc(F.E3_adaptive.detail)} 그래서 첫 모듈에서 실수를 줄이는 연습이 특히 중요합니다.</p>
<h2>수업은 이렇게 해요</h2><ul><li>진단: 실전과 같은 형식으로 한 번 풀고 영역별 약점을 찾습니다.</li><li>Reading and Writing: 짧은 지문 유형별 풀이 순서, 문법·어휘 문제 정리</li><li>Math: 계산기 사용 전략, 자주 나오는 대수·자료 해석 유형</li><li>실전: 시간 배분과 첫 모듈 정확도 연습</li></ul>
<div class="callout">시험 날짜와 접수는 College Board 공식 사이트에서 직접 확인하세요. 목표 점수는 지원 대학과 학교 GPA를 같이 보고 정합니다.</div>`,
    [['학교 GPA 관리와 같이 할 수 있나요?','네. 학교 시험 일정과 SAT 응시일을 같이 놓고 시기를 나눠 계획합니다.'],['몇 달 정도 준비하나요?','현재 점수와 목표에 따라 다릅니다. 진단 결과를 보고 상담 때 안내해 드려요.'],['종이 SAT 교재를 써도 되나요?','개념 연습에는 쓸 수 있지만 문제 형식과 시간이 달라서, 실전 연습은 디지털 형식으로 합니다.']], 'SAT'));

  pages.push({ file:'about.html', path:'/about.html', title:'선생님과 수업 방식 | ontutor',
    desc:'ontutor가 연결하는 선생님들의 경력 집계(2026년 12월, 프로필 232건 기준)와 집계 방법, 화상수업 진행 방식, 운영자 정보를 안내합니다.',
    body:`<div class="wrap"><div class="crumb"><a href="/">홈</a> › 선생님·수업</div><div class="page-head"><h1>선생님과 수업 방식</h1><p>숫자는 어떻게 셌는지까지 공개합니다.</p></div>
${STAT}
<section class="blk"><div class="sec-h"><h2>선생님 경력 예시</h2></div>${exCards}</section>
<div class="narrow prose"><h2>숫자는 이렇게 셌어요</h2><ul><li>대상: 2026년 12월 기준 등록된 선생님 프로필 232건 (내용이 비어 있는 1건 제외)</li><li>해외 학위: 해외 대학·대학원 학업이 명시된 경우만. 교환학생, 어학연수, 단기 TESOL 과정, 재학 중은 제외</li><li>교원자격·TESOL: 정교사·교원자격증, TESOL·TESL·TEFL, TKT 등. 보육교사·심리상담 자격은 제외</li><li>국제학교 과목·수업 경력: 지도 영역·경력·학력에 국제학교, IB, AP, IGCSE, SAT, 외국인학교 등이 적힌 경우. 체크 목록에만 있는 경우는 제외</li><li>국제·외국인학교 출신: 졸업 또는 재학이 명시된 경우</li></ul>
<h2>화상수업 진행</h2><ul><li>Zoom 같은 화상회의 프로그램과 화면 공유로 진행합니다.</li><li>학교 과제, 기출, 교재를 화면에 띄워 같이 풉니다.</li><li>해외 거주 학생은 현지 시간 기준으로 시간을 맞춥니다.</li></ul>
<h2>하지 않는 것</h2><ul><li>과제·IA·EE·에세이 대필</li><li>성적이나 합격 보장</li><li>선생님 이름·사진을 내세운 홍보</li></ul>
<h2>운영</h2><p>운영 ${OPERATOR} · 상담 ${PHONE}. 상담을 듣고 아이에게 맞는 선생님을 찾아 연결합니다.</p></div></div>` });

  pages.push({ file:'contact.html', path:'/contact.html', title:'무료 상담 신청 | ontutor',
    desc:'학교, 학년, 교육과정과 고민을 남겨주시면 맞는 선생님을 찾아 연락드립니다. 해외 거주 학생도 가능합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 무료 상담</div><div class="page-head"><h1>무료 상담 신청</h1><p>학교 이름, 교육과정(IB·AP 등), 해외라면 사는 나라를 남길 말에 적어주시면 더 빨라요.</p></div>
<div id="form"></div>${formShell(s, '과목만 알려주세요, 선생님은 저희가 찾을게요', [['과목 경력으로 연결','IB Math, AP Calculus처럼 그 과목을 가르쳐 본 선생님'],['해외도 가능','시차를 고려해 수업 시간을 맞춰요'],['상담은 무료','상담 후 등록을 강요하지 않아요']], consultForm(s, TOPICS, GR))}<div style="margin-top:50px"></div>${matchSteps}
<p class="note" style="margin-top:16px">전화: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a></p></div>` });

  return await writeSite(s, pages, extraCss);
};
