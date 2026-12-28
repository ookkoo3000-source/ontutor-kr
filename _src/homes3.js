// v3 홈: 사이트마다 다른 구조. design.js와 각 빌더 다음에 불러온다.
globalThis.HOME3 = {};
globalThis.HOME3_CSS = {};
globalThis._writeSiteBase = writeSite;
globalThis.writeSite = (s, pages, css) => _writeSiteBase(s, pages, (css || '') + (HOME3_CSS[s.key] || ''));

/* ---------- intlschool: 지원까지 4단계 흐름 ---------- */
HOME3_CSS.intl = `
.i-hero{min-height:660px}
.i-hero .bg{background-image:url(/assets/img/hall.jpg)}
.i-hero .bg:after{background:linear-gradient(90deg,rgba(6,40,28,.92) 0%,rgba(6,40,28,.78) 50%,rgba(6,40,28,.45) 100%)}
.i-grid{display:grid;grid-template-columns:1fr 460px;gap:56px;align-items:center;padding:56px 28px}
.i-hero h1 em{font-style:normal;color:var(--accent)}
.i-hero .checker{color:var(--ink)}
.flow{list-style:none;position:relative;display:grid;gap:22px;counter-reset:fl}
.flow:before{content:"";position:absolute;left:31px;top:30px;bottom:30px;width:2px;background:linear-gradient(var(--brand),var(--line))}
.flow>li{position:relative;display:grid;grid-template-columns:64px 1fr 1fr;gap:28px;align-items:start;background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px 28px 28px 0}
.flow .no{width:64px;height:64px;border-radius:50%;background:var(--brand);color:#fff;font-weight:800;font-size:24px;display:flex;align-items:center;justify-content:center;margin-left:-1px;box-shadow:0 0 0 8px #fff;position:relative;z-index:1}
.flow h3{font-size:24px;margin-bottom:8px}
.flow .fl-body p{color:var(--sub);margin-bottom:12px}
.flow .fl-side{background:var(--soft);border-radius:18px;padding:18px}
.flow .fl-side img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px}
.type3{display:grid;gap:8px}
.type3 div{display:flex;justify-content:space-between;gap:10px;background:#fff;border-radius:12px;padding:10px 14px;font-size:14.5px}
.type3 b{font-weight:700}
.type3 span{color:var(--sub);font-size:13.5px;text-align:right}
.mini-range{display:grid;gap:8px}
.mini-range div{background:#fff;border-radius:12px;padding:10px 14px}
.mini-range small{display:block;color:var(--sub);font-size:12.5px}
.mini-range strong{font-size:18px;color:var(--brand2)}
.prin{display:grid;grid-template-columns:repeat(3,1fr);gap:30px}
.prin b{display:flex;gap:10px;align-items:center;font-size:18px;margin-bottom:8px;color:#fff}
.prin b .ic{color:var(--accent)}
.prin p{color:rgba(255,255,255,.7);font-size:15px}
@media(max-width:980px){.i-grid{grid-template-columns:1fr}.flow>li{grid-template-columns:64px 1fr}.flow .fl-side{grid-column:2}.prin{grid-template-columns:1fr}}
@media(max-width:640px){.flow:before{left:23px}.flow>li{grid-template-columns:48px 1fr;gap:14px;padding:20px 18px 20px 0}.flow .no{width:48px;height:48px;font-size:19px}.i-grid{padding:40px 20px}}
`;
HOME3.intl = ({ checker, range, manwon }) => `<section class="hero hero-photo i-hero"><div class="bg"></div>${cap()}<div class="wrap i-grid"><div>
<span class="chip"><i class="dot"></i>법령 원문 기준 · 2026-12-25 확인</span>
<h1>우리 아이,<br><em>국제학교</em><br>갈 수 있을까?</h1>
<p class="lead">국적과 해외 거주 기간만으로 지원할 수 있는 학교 유형이 갈립니다. 세 가지 질문으로 30초 만에 확인하고, 아래 4단계로 준비 순서를 잡아 보세요.</p>
<div class="trust-line"><span>${icon('book')}초·중등교육법·외국인학교 규정</span><span>${icon('shield')}제주특별법·경제자유구역법</span><span>${icon('file')}ISI 2026 공시</span></div></div>
<div>${checker}</div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h center"><span class="eyebrow">Step by step</span><h2>지원까지, 이 순서로 확인하세요</h2><p>학교 이름보다 자격이 먼저, 그다음이 비용과 서류입니다.</p></div>
<ol class="flow">
<li class="reveal"><span class="no">1</span><div class="fl-body"><h3>지원 자격</h3><p>제주 국제학교와 외국교육기관은 해외 거주 조건이 없고, 외국인학교는 한국 국적 학생이 원칙적으로 해외에서 총 3년 이상 살았어야 합니다. 복수국적이어도 한국 국적이 있으면 내국인으로 봅니다.</p><a class="lnk" href="/admission.html">입학 자격 총정리 ${icon('arrow')}</a></div>
<div class="fl-side"><div class="type3"><div><b>제주 국제학교 4곳</b><span>거주 조건 없음</span></div><div><b>외국교육기관 2곳</b><span>내국인 정원 비율 안에서</span></div><div><b>외국인학교 9곳</b><span>해외 총 3년 이상</span></div></div></div></li>
<li class="reveal"><span class="no">2</span><div class="fl-body"><h3>1년 비용</h3><p>같은 유형 안에서도 학교마다 2천만 원 넘게 차이 납니다. 제주 학교는 원화와 달러를 함께 내서 환율에 따라 부담이 달라져요. 입학금·기숙사비·통학비는 따로입니다.</p><a class="lnk" href="/tuition.html">학비 비교와 계산기 ${icon('arrow')}</a></div>
<div class="fl-side"><div class="mini-range"><div><small>제주 국제학교 (1달러=1,400원 가정 합산)</small><strong>${manwon(range('jeju')[0])}~${manwon(range('jeju')[1])}</strong></div><div><small>외국교육기관 (ISI 2026 공시)</small><strong>${manwon(range('fez')[0])}~${manwon(range('fez')[1])}</strong></div><div><small>외국인학교 (ISI 2026 공시)</small><strong>${manwon(range('foreign')[0])}~${manwon(range('foreign')[1])}</strong></div></div></div></li>
<li class="reveal"><span class="no">3</span><div class="fl-body"><h3>서류 준비</h3><p>외국인학교는 "해외 3년"을 세는 방식(1,095일, 해외 학교 6학기 등)이 학교마다 다릅니다. 출입국사실증명을 먼저 떼어 일수를 세어 보세요.</p><ul class="docs-list"><li>${icon('file')}출입국사실증명 (정부24·주민센터)</li><li>${icon('book')}최근 2~3년 성적표·재학증명 (영문)</li><li>${icon('globe')}학생·부모 여권 사본</li></ul></div>
<div class="fl-side">${img('docs.jpg', '입학 서류를 준비하는 책상')}<p class="note" style="margin-top:6px">연출 이미지</p></div></li>
<li class="reveal"><span class="no">4</span><div class="fl-body"><h3>국내 학력 인정</h3><p>국내 중·고·대학으로 돌아올 가능성이 있다면 꼭 보세요. 외국인학교는 교육감 지정을 받은 학교에서 국어·사회를 이수해야 인정되고, 학교마다 상태가 다릅니다.</p><a class="lnk" href="/recognition.html">15개교 인정 상태 표 ${icon('arrow')}</a></div>
<div class="fl-side"><p style="font-size:14.5px"><b>이런 경우 먼저 확인</b></p><ul style="margin:8px 0 0 18px;font-size:14.5px;color:var(--sub)"><li>몇 년 뒤 귀국 예정</li><li>국내 대학 진학 가능성</li><li>중간에 일반 학교로 전학 가능성</li></ul></div></li>
</ol></div></section>
<section class="blk tight dark"><div class="wrap"><div class="prin">
<div><b>${icon('book')}법령 원문 대조</b><p>입학 자격은 초·중등교육법, 외국인학교 규정, 제주특별법, 경제자유구역 특별법 원문으로 확인합니다.</p></div>
<div><b>${icon('file')}공시 숫자 그대로</b><p>학비는 학교 공식 안내와 ISI 공시를 쓰고, 가정을 넣은 계산은 따로 표시합니다. 공개되지 않은 비용을 0원으로 치지 않아요.</p></div>
<div><b>${icon('shield')}두 번 검토</b><p>조사와 별도로 독립 검토를 거쳐 113개 항목을 대조했습니다. 기준일 2026-12-25.</p></div></div></div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('자격은 확인했는데 준비가 막막하다면', '학교 선택부터 입학 시험·인터뷰, 영어 준비까지 상담해 드려요. 학교 입학처를 대신하거나 합격을 약속하지는 않아요.', '입학 상담 신청', 'hero.jpg')}</div></section>`;

/* ---------- ontutor: 과정별 과목표 ---------- */
HOME3_CSS.ontutor = `
.o-hero{background:radial-gradient(900px 500px at 85% 10%,#2d3cb8 0%,transparent 60%),var(--deep);color:#fff;padding:80px 0 120px}
.o-hero .grid2{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
.o-hero h1{color:#fff}
.o-hero h1 em{font-style:normal;color:var(--accent)}
.o-hero .lead{color:rgba(255,255,255,.78)}
.o-hero .chip{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25)}
.o-hero .btn.ghost{border-color:rgba(255,255,255,.4)}
.o-hero .btn.acc{background:var(--accent);color:var(--deep);box-shadow:0 12px 24px -10px rgba(182,227,53,.6)}
.o-hero .trust-line{color:rgba(255,255,255,.7)}.o-hero .trust-line .ic{color:var(--accent)}
.o-hero .hero-visual>img{aspect-ratio:4/3.3}
.finder{margin-top:-70px;position:relative;z-index:3;background:#fff;border-radius:28px;box-shadow:0 40px 80px -40px rgba(20,30,90,.45);border:1px solid var(--line);padding:30px}
.finder>input{position:absolute;opacity:0;pointer-events:none}
.f-tabs{display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding-bottom:16px;margin-bottom:22px}
.f-tabs label{padding:11px 20px;border-radius:999px;font-weight:700;cursor:pointer;color:var(--sub);background:var(--soft);transition:.15s}
.f-panel{display:none}
#ft1:checked~.f-tabs label[for=ft1],#ft2:checked~.f-tabs label[for=ft2],#ft3:checked~.f-tabs label[for=ft3],#ft4:checked~.f-tabs label[for=ft4]{background:var(--brand);color:#fff}
#ft1:checked~.fp1,#ft2:checked~.fp2,#ft3:checked~.fp3,#ft4:checked~.fp4{display:block}
.f-groups{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.f-groups h4{font-size:13px;color:var(--sub);margin-bottom:8px;font-weight:700}
.f-groups .chips2{display:flex;flex-wrap:wrap;gap:6px}
.f-groups .chips2 a{font-size:14px;padding:7px 13px;border:1.5px solid var(--line);border-radius:999px;font-weight:600;transition:.15s}
.f-groups .chips2 a:hover{border-color:var(--brand);background:var(--brand);color:#fff}
.f-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:22px;padding-top:18px;border-top:1px dashed var(--line);font-size:14px;color:var(--sub)}
.t-stats{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:30px}
.t-stats div{background:var(--soft);border-radius:18px;padding:20px}
.t-stats strong{display:block;font-family:"Space Grotesk",sans-serif;font-size:34px;color:var(--brand);line-height:1.1}
.t-stats span{font-size:13px;color:var(--sub)}
.p-home .tcard{background:#fff}
@media(max-width:980px){.o-hero .grid2{grid-template-columns:1fr}.f-groups{grid-template-columns:1fr 1fr}.t-stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.o-hero{padding:48px 0 100px}.finder{padding:20px}.f-groups{grid-template-columns:1fr}.f-tabs label{padding:9px 14px;font-size:14px}}
`;
const oc = (topic, detail) => `/contact.html?topic=${encodeURIComponent(topic)}&detail=${encodeURIComponent(detail)}#form`;
const chipsOf = (topic, list) => `<div class="chips2">${list.map(d => `<a href="${oc(topic, d)}">${d}</a>`).join('')}</div>`;
HOME3.ontutor = ({ exCards, faqHtml }) => `<section class="hero o-hero"><div class="wrap grid2"><div>
<span class="chip"><i class="dot"></i>국제학교 1:1 화상과외</span>
<h1>IB·AP·IGCSE·SAT,<br><em>막힌 부분부터</em><br>짚어 드려요</h1>
<p class="lead">영어를 잘하는 선생님과 IB Math를 잘 가르치는 선생님은 다릅니다. 과목 단위로, 그 과목을 가르쳐 본 선생님을 찾아 연결해 드려요.</p>
<div class="hero-actions"><a class="btn acc" href="#subjects">${icon('search')}내 과목 찾기</a><a class="btn ghost" href="#sample">수업 예시 보기</a></div>
<div class="trust-line"><span>${icon('video')}해외 거주도 시차 맞춰 수업</span><span>${icon('phone')}${PHONE}</span></div></div>
<div class="hero-visual">${img('hero.jpg', '화상으로 IB 수학 수업을 듣는 학생', '')}${cap()}
<div class="float f1"><div class="icon-box">${icon('users')}</div><div>등록 선생님 프로필<b>232건</b></div></div>
<div class="float f2"><div class="icon-box">${icon('globe')}</div><div>해외 대학·대학원 학위<b>130명</b></div></div></div></div></section>
<div class="wrap" id="subjects"><div class="finder reveal">
<input type="radio" name="ft" id="ft1" checked><input type="radio" name="ft" id="ft2"><input type="radio" name="ft" id="ft3"><input type="radio" name="ft" id="ft4">
<div class="f-tabs"><label for="ft1">IB Diploma</label><label for="ft2">AP</label><label for="ft3">IGCSE·A레벨</label><label for="ft4">SAT</label></div>
<div class="f-panel fp1"><div class="f-groups">
<div><h4>Mathematics (SL·HL)</h4>${chipsOf('IB (PYP·MYP·DP)', ['Math AA','Math AI'])}</div>
<div><h4>Sciences</h4>${chipsOf('IB (PYP·MYP·DP)', ['Physics','Chemistry','Biology','Computer Science'])}</div>
<div><h4>Individuals and Societies</h4>${chipsOf('IB (PYP·MYP·DP)', ['Economics','Business Management','Psychology','History','Geography'])}</div>
<div><h4>Language</h4>${chipsOf('IB (PYP·MYP·DP)', ['English A','English B'])}</div>
<div><h4>Core</h4>${chipsOf('IB (PYP·MYP·DP)', ['TOK','EE (방향·피드백)','IA (방향·피드백)'])}</div>
<div><h4>MYP·PYP</h4>${chipsOf('IB (PYP·MYP·DP)', ['MYP 수학·과학','MYP 영어','PYP 학교 과제'])}</div>
</div><div class="f-foot"><span>DP는 6과목을 HL·SL로 나눠 듣고 TOK·EE·CAS를 함께 합니다. IA·EE는 대신 써 주지 않아요.</span><a class="lnk" href="/ib.html">IB 수업 자세히 ${icon('arrow')}</a></div></div>
<div class="f-panel fp2"><div class="f-groups">
<div><h4>Math</h4>${chipsOf('AP', ['Calculus AB','Calculus BC','Precalculus','Statistics'])}</div>
<div><h4>Science</h4>${chipsOf('AP', ['Physics 1','Physics C: Mechanics','Chemistry','Biology'])}</div>
<div><h4>Others</h4>${chipsOf('AP', ['Macroeconomics','Microeconomics','English Language','Computer Science A'])}</div>
</div><div class="f-foot"><span>AP 시험은 매년 5월에 봅니다. 학교 수업 진도와 시험 일정을 같이 봐요.</span><a class="lnk" href="/ap.html">AP 수업 자세히 ${icon('arrow')}</a></div></div>
<div class="f-panel fp3"><div class="f-groups">
<div><h4>IGCSE Math·Science</h4>${chipsOf('IGCSE·A레벨', ['Mathematics','Additional Mathematics','Physics','Chemistry','Biology'])}</div>
<div><h4>IGCSE English·Others</h4>${chipsOf('IGCSE·A레벨', ['English as a Second Language','First Language English','Economics'])}</div>
<div><h4>A Level</h4>${chipsOf('IGCSE·A레벨', ['Mathematics','Further Mathematics','Physics','Chemistry'])}</div>
</div><div class="f-foot"><span>Cambridge·Edexcel 등 시험 보드마다 시험 유형이 달라서 보드부터 확인해요.</span><a class="lnk" href="/igcse.html">IGCSE 수업 자세히 ${icon('arrow')}</a></div></div>
<div class="f-panel fp4"><div class="f-groups">
<div><h4>Digital SAT</h4>${chipsOf('SAT', ['Reading and Writing','Math'])}</div>
<div><h4>함께 많이 찾는 것</h4>${chipsOf('TOEFL·IELTS', ['TOEFL','IELTS'])}</div>
<div><h4>에세이</h4>${chipsOf('영어 에세이·라이팅', ['College Essay','학교 에세이·라이팅'])}</div>
</div><div class="f-foot"><span>디지털 SAT는 두 영역 모두 모듈 2개로 나뉘어 진행됩니다.</span><a class="lnk" href="/sat.html">SAT 수업 자세히 ${icon('arrow')}</a></div></div>
<p class="note" style="margin-top:14px">과목을 누르면 그 과목으로 상담 신청서가 채워집니다. 선생님 배정 가능 여부는 상담 때 확인해 드려요.</p>
</div></div>
<section class="blk" id="sample"><div class="wrap"><div class="split"><div class="reveal">${lessonMock({ title:'IB Math AA SL · 미분 (Chain rule)', problem:'f(x) = (3x² − 1)⁴ 일 때 f′(x)를 구하시오.', work:[['f′(x) = 4(3x² − 1)³', '× 6x 빠짐'], ['f′(x) = 24x(3x² − 1)³', '']], fix:'겉함수를 미분한 뒤 <b>속함수(3x² − 1)의 미분 6x</b>를 곱해야 해요. IB 채점에서는 이 과정을 써야 방법 점수(M 점수)를 받을 수 있어요.', note:'오늘: 합성함수 미분 3유형 · 다음 시간: Paper 1(계산기 없이) 기출 2문항 · 숙제: 연쇄법칙 5문제' })}</div>
<div class="reveal"><span class="eyebrow">How we teach</span><h2>점수를 약속하기 전에,<br>수업을 보여드릴게요</h2><p class="lead">왼쪽은 설명을 위해 직접 만든 수업 화면 예시예요. 학생의 풀이를 같이 보고, 어디서 감점되는지 채점 기준으로 짚어요.</p>
<ul class="ticks"><li>${icon('check')}<div><b>풀이 과정까지 확인</b><span>답만 맞는지가 아니라 채점에서 점수를 받는 단계를 썼는지 봐요</span></div></li><li>${icon('check')}<div><b>학교 진도·시험에 맞춤</b><span>지금 배우는 단원과 다음 시험 범위를 기준으로 수업해요</span></div></li><li>${icon('check')}<div><b>과제는 대신 해 주지 않아요</b><span>IA·EE는 IB 학업 정직성 규정에 따라 방향과 피드백만 도와요</span></div></li></ul></div></div></div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h"><span class="eyebrow">Teachers</span><h2>이런 선생님들을 연결해요</h2><p>2026년 12월 기준, 등록된 선생님 프로필 232건을 하나씩 읽어 센 숫자예요. 한 선생님이 여러 항목에 들어갈 수 있어요.</p></div>
<div class="t-stats reveal"><div><strong>232</strong><span>등록 선생님 프로필</span></div><div><strong>130</strong><span>해외 대학·대학원 학위</span></div><div><strong>100</strong><span>국제학교 과목·수업 경력 명시</span></div><div><strong>56</strong><span>교원자격·TESOL 등</span></div><div><strong>22</strong><span>국제·외국인학교 출신</span></div></div>
${exCards}<p style="margin-top:22px"><a class="btn line" href="/about.html">선생님 경력 집계 기준 보기 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'student.jpg', alt:'헤드셋을 쓰고 화상수업에서 질문하는 학생', eyebrow:'Process', title:'상담부터 첫 수업까지', lead:'학교와 교육과정, 지금 막힌 부분을 먼저 듣고 선생님을 찾아요.', ticks:[['상담','학교, 학년, 교육과정, 최근 성적과 고민을 들어요'],['자료 확인','성적표, 과제, 시험 범위를 같이 봐요'],['선생님 안내','과목 경력이 맞는 선생님을 골라 경력을 안내해요'],['첫 수업','화상으로 첫 수업을 해 보고 이어갈지 정해요']], rev:true, float:cap() })}</div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>${faqHtml}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('아이의 학교와 과목부터 알려주세요', '교육과정과 성적, 고민을 들은 뒤 맞는 선생님을 찾아 드려요. 상담은 무료예요.', '무료 상담 신청', 'notes.jpg')}</div></section>`;

/* ---------- 화상과외.kr: 화상수업 화면이 주인공 ---------- */
HOME3_CSS.hwasang = `
.h-hero{padding:64px 0 90px;text-align:center;background:radial-gradient(1000px 520px at 50% 0%,#ffe1c4,transparent 70%)}
.h-hero h1{font-family:Jua,sans-serif;font-weight:400;font-size:62px;line-height:1.2;margin:16px 0 14px}
.h-hero h1 em{font-style:normal;color:var(--brand)}
.h-hero .lead{max-width:640px;margin:0 auto 34px;color:var(--sub);font-size:19px}
.h-hero .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:#fff;color:var(--brand);font-weight:700;font-size:14px;box-shadow:0 6px 16px -8px rgba(242,107,29,.4)}
.h-hero .chip .dot{width:8px;height:8px;border-radius:50%;background:var(--brand)}
.call{max-width:1040px;margin:0 auto;background:#1d1611;border-radius:28px;padding:14px 14px 44px;box-shadow:0 60px 100px -50px rgba(80,40,10,.6);text-align:left;position:relative}
.call-top{display:flex;align-items:center;gap:10px;color:#fff;font-size:13.5px;padding:4px 8px 12px}
.call-top .ls-dots{display:flex;gap:5px}
.call-top .rec{margin-left:auto;color:#ff6b5e;font-weight:700}
.call-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:12px}
.board{background:#fffdf8;border-radius:18px;padding:22px 24px;position:relative;min-height:340px}
.board .tag{position:absolute;left:14px;bottom:12px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:3px 10px;border-radius:999px}
.board h5{font-size:13px;color:var(--brand);letter-spacing:.04em;margin-bottom:6px}
.board .q{font-size:17px;font-weight:700;margin-bottom:12px}
.board .hand{font-family:"Nanum Pen Script",cursive;font-size:27px;line-height:1.35;color:#1f3a8a}
.board .hand .x{color:#e5484d;text-decoration:line-through}
.board .hand .r{color:#e5484d;font-size:24px;margin-left:8px}
.board svg{position:absolute;right:20px;top:20px;width:150px;height:150px}
.cam{position:relative;border-radius:18px;overflow:hidden;min-height:340px}
.cam img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
.cam .tag{position:absolute;left:12px;bottom:12px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:3px 10px;border-radius:999px;z-index:2}
.call-bar{display:flex;justify-content:center;gap:12px;padding:14px 0 4px}
.call-bar span{width:44px;height:44px;border-radius:50%;background:#3a2e25;color:#fff;display:flex;align-items:center;justify-content:center}
.call-bar span .ic{width:20px;height:20px}
.call-bar span.end{background:#e5484d}
.call-cap{font-size:12px;color:#a8988a;text-align:right;padding:6px 8px 0}
.pick-bar{max-width:1040px;margin:-30px auto 0;position:relative;z-index:3;text-align:left}
.pick-bar .picker{display:grid;grid-template-columns:auto 1fr 1fr auto;gap:18px;align-items:end;padding:22px 24px}
.pick-bar .pk-h{margin:0;align-self:center;font-family:Jua,sans-serif;font-weight:400;font-size:22px;color:var(--brand)}
.pick-bar .pk-g{margin:0}
.pick-bar .pk-go{width:auto;margin:0}
.day{display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative}
.day:before{content:"";position:absolute;left:5%;right:5%;top:27px;height:3px;background:repeating-linear-gradient(90deg,var(--brand) 0 10px,transparent 10px 18px)}
.day li{list-style:none;text-align:center;padding:0 14px;position:relative}
.day .dot2{width:56px;height:56px;border-radius:50%;background:#fff;border:3px solid var(--brand);color:var(--brand);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-family:Jua,sans-serif;font-size:20px;position:relative;z-index:1}
.day b{display:block;font-size:18px;margin-bottom:4px}
.day p{font-size:14.5px;color:var(--sub)}
@media(max-width:980px){.call-grid{grid-template-columns:1fr}.cam{min-height:260px}.pick-bar .picker{grid-template-columns:1fr}.day{grid-template-columns:1fr 1fr;gap:28px}.day:before{display:none}}
@media(max-width:640px){.call-top{flex-wrap:wrap}.call-top .rec{width:100%;margin-left:0;display:flex;justify-content:space-between}.call-top .rec small{order:2;margin:0!important}.board{padding-bottom:44px!important}.call{padding-bottom:14px}.pick-bar{margin-top:16px}.h-hero h1{font-size:38px}.h-hero{padding:40px 0 70px}.board{min-height:auto;padding:18px}.board svg{display:none}.board .hand{font-size:23px}.call{border-radius:20px;padding:10px}}
`;
HOME3.hwasang = ({ GR, TOPICS, steps, faqHtml }) => `<section class="h-hero"><div class="wrap">
<span class="chip"><i class="dot"></i>초등부터 고3까지 · 전국 어디서나</span>
<h1>집에서 듣는 <em>1:1 화상과외</em>,<br>수업은 이렇게 해요</h1>
<p class="lead">같은 화면을 보며 문제를 풀고, 선생님이 아이 공책을 보고 바로 고쳐 줘요. 사는 곳 때문에 좋은 선생님을 포기하지 마세요.</p>
<div class="call reveal"><div class="call-top"><span class="ls-dots"><i></i><i></i><i></i></span><b>중2 수학 · 일차함수의 기울기</b><span class="rec"><small style="color:#a8988a;font-weight:500;margin-right:12px">설명을 위한 연출 화면 · 실제 학생 기록 아님</small>● 수업 중</span></div>
<div class="call-grid"><div class="board"><h5>선생님 판서</h5><div class="q">y = −2x + 3 에서 x가 1 증가하면 y는?</div>
<div class="hand"><div><span class="x">y는 2 증가</span><span class="r">← 부호 확인!</span></div><div>y는 2 감소 (기울기 −2)</div><div style="font-size:22px;color:#e5484d">x가 1 늘 때 y가 2 줄어요</div></div>
<svg viewBox="0 0 150 150" aria-hidden="true"><line x1="10" y1="75" x2="140" y2="75" stroke="#c9b8a6" stroke-width="2"/><line x1="75" y1="10" x2="75" y2="140" stroke="#c9b8a6" stroke-width="2"/><line x1="40" y1="5" x2="115" y2="145" stroke="#f26b1d" stroke-width="4" stroke-linecap="round"/><circle cx="75" cy="40" r="5" fill="#1f3a8a"/></svg>
<span class="tag">선생님 화면</span></div>
<div class="cam">${img('kid.jpg', '헤드셋을 쓰고 태블릿으로 화상수업을 듣는 학생')}<span class="tag">학생 화면</span></div></div>
<div class="call-bar"><span>${icon('chat')}</span><span>${icon('video')}</span><span>${icon('pen')}</span><span class="end">${icon('phone')}</span></div>
</div>
<div class="pick-bar">${picker('우리 아이는요', [['학년', 'grade', GR], ['과목', 'topic', TOPICS]], '상담받기')}</div></div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h center"><span class="eyebrow">One lesson</span><h2>한 번의 수업은 이렇게 흘러가요</h2><p>아래는 예시예요. 학년과 아이 상황에 맞춰 선생님과 정해요.</p></div>
<ol class="day reveal"><li><span class="dot2">1</span><b>시작 5분</b><p>지난 숙제 확인, 오늘 할 것 정하기</p></li><li><span class="dot2">2</span><b>개념 설명</b><p>화면 공유로 교재나 판서를 같이 보기</p></li><li><span class="dot2">3</span><b>문제 풀이</b><p>학생이 공책에 풀고 카메라로 보여주기</p></li><li><span class="dot2">4</span><b>마무리</b><p>틀린 문제 정리, 다음 숙제 안내</p></li></ol>
<p style="text-align:center;margin-top:34px"><a class="btn" href="/how.html">수업 방식 자세히 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><span class="eyebrow">Ready</span><h2>준비물은 이것만 있으면 돼요</h2><p>처음이어도 설치와 접속 방법을 상담 때 안내해 드려요.</p></div>
${featureCards([['video','태블릿 또는 PC','문제를 같이 보려면 화면이 커야 해요. 스마트폰은 권하지 않아요.'],['chat','이어폰과 마이크','소리가 울리지 않게 이어폰을 쓰면 집중이 잘 돼요.'],['pen','공책과 필기구','카메라에 공책이 보이게 두면 풀이를 같이 봐요.'],['home','조용한 자리','TV와 떨어진 책상이면 충분해요.']], 4)}</div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h"><span class="eyebrow">By grade</span><h2>학년별로 이렇게 해요</h2></div><div class="grid g3 grade3">
<div class="card reveal"><h3>초등</h3><ul><li>짧게 끊어 집중 시간에 맞추기</li><li>연산·독해 기초 습관</li><li>숙제를 화면으로 같이 확인</li></ul></div>
<div class="card reveal"><h3>중등</h3><ul><li>학교 진도와 내신 시험 범위</li><li>수학·영어 개념 빈틈 메우기</li><li>고등 과정 대비</li></ul></div>
<div class="card reveal"><h3>고등</h3><ul><li>내신과 수능을 같이 계획</li><li>2028학년도 수능 개편 반영</li><li>약한 단원 집중</li></ul></div>
</div><p style="margin-top:20px"><a class="btn line" href="/subjects.html">과목·학년별 자세히 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'parent.jpg', alt:'집에서 화상수업하는 아이를 지켜보는 엄마', eyebrow:'For parents', title:'시작 전에<br>이것부터 알려드려요', lead:'학년별 시간당 수업료를 공개해 두었고, 시작 전에 회당 시간·월 횟수·총액을 글로 드려요.', ticks:[['비용은 미리, 글로','회당 시간, 월 횟수, 총액을 나눠서 안내해요'],['맞지 않으면 말씀해 주세요','선생님이 맞지 않으면 이유를 듣고 다른 선생님 연결을 상담해요'],['화상이 안 맞는 아이도 있어요','집중이 어렵다면 방문 수업이 나을 수 있다고 솔직하게 말씀드려요']], extra:`<a class="btn" href="/fit.html">우리 아이에게 맞을까? ${icon('arrow')}</a>`, rev:true, float:cap() })}</div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">Start</span><h2>시작은 이렇게</h2></div>${steps}</div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>${faqHtml}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('화상과외가 우리 아이에게 맞을지 궁금하다면', '학년과 과목, 아이 성향을 들어보고 솔직하게 말씀드려요.', '상담 신청하기', 'hero.jpg')}</div></section>`;

/* ---------- 과외선생님.kr: 가이드 목차 + 체크리스트 ---------- */
HOME3_CSS.teacher = `
.t-hero{padding:56px 0 80px}
.t-hero .grid2{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.t-photo{position:relative}
.t-photo img{width:100%;aspect-ratio:4/4.4;object-fit:cover;border-radius:36px 36px 36px 120px;box-shadow:0 50px 90px -40px rgba(10,50,30,.5)}
.t-hero h1{font-size:54px;margin:14px 0 18px}
.t-hero h1 em{font-style:normal;color:var(--brand)}
.t-hero .lead{color:var(--sub);font-size:18px;margin-bottom:26px}
.t-hero .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:var(--soft);color:var(--brand);font-weight:700;font-size:14px}
.t-hero .chip .dot{width:8px;height:8px;border-radius:50%;background:var(--brand)}
.toc{list-style:none;border-top:1px solid var(--line)}
.toc a{display:grid;grid-template-columns:56px 1fr auto;gap:14px;align-items:center;padding:18px 4px;border-bottom:1px solid var(--line);transition:.2s}
.toc a:hover{background:var(--soft);padding-left:12px}
.toc em{font-style:normal;font-size:28px;font-weight:800;color:var(--brand);letter-spacing:-.04em}
.toc b{display:block;font-size:18px}
.toc span{font-size:14px;color:var(--sub)}
.toc .ic{color:var(--brand)}
.calc-wrap{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.ck{list-style:none;display:grid;gap:10px}
.ck label{display:flex;gap:14px;align-items:flex-start;background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:16px 18px;cursor:pointer;transition:.15s;font-size:16px}
.ck input{width:22px;height:22px;accent-color:var(--brand);margin-top:1px;flex:none}
.ck label:has(input:checked){border-color:var(--brand);background:var(--soft)}
.ck-prog{display:flex;align-items:center;gap:14px;margin:18px 0 24px}
.ck-prog .bar{flex:1;height:10px;border-radius:5px;background:var(--line);overflow:hidden}
.ck-prog .bar i{display:block;height:100%;width:0;background:var(--brand);transition:.3s}
.ck-prog b{font-size:15px;white-space:nowrap}
.law{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.law div{background:#fff;border-radius:22px;padding:28px;border:1px solid var(--line)}
.law em{font-style:normal;display:block;font-size:42px;font-weight:800;color:var(--accent);line-height:1;margin-bottom:12px;letter-spacing:-.04em}
.law b{display:block;font-size:19px;margin-bottom:8px}
.law p{font-size:15px;color:var(--sub)}
@media(max-width:980px){.t-hero .grid2,.calc-wrap{grid-template-columns:1fr}.law{grid-template-columns:1fr}.t-photo{order:2}}
@media(max-width:640px){.t-hero h1{font-size:34px}.t-photo img{border-radius:24px 24px 24px 70px}}
`;
HOME3.teacher = ({ bcalc, c, src, steps }) => `<section class="t-hero"><div class="wrap grid2">
<div class="t-photo reveal">${img('hero.jpg', '집에서 학생을 가르치는 과외 선생님', '')}${cap()}</div>
<div><span class="chip"><i class="dot"></i>과외를 처음 구하는 학부모를 위한 가이드</span>
<h1>좋은 <em>과외 선생님</em>,<br>이 순서로 고르세요</h1>
<p class="lead">학력만 보고 고르면 후회하기 쉽습니다. 비용 계산, 첫 상담 질문, 돈 내기 전 확인까지 순서대로 정리했어요.</p>
<ol class="toc">
<li><a href="#budget"><em>01</em><div><b>월 과외비 먼저 계산하기</b><span>시간당 금액 × 수업 시간 × 횟수</span></div>${icon('arrow')}</a></li>
<li><a href="#questions"><em>02</em><div><b>첫 상담에서 물어볼 것</b><span>경력, 수업 방식, 피드백, 교체 방법</span></div>${icon('arrow')}</a></li>
<li><a href="#law"><em>03</em><div><b>돈 내기 전에 확인할 것</b><span>신고 여부, 영수증, 환불 기준</span></div>${icon('arrow')}</a></li>
</ol></div></div></section>
<section class="blk alt" id="budget"><div class="wrap calc-wrap"><div class="reveal"><span class="eyebrow">01 · Budget</span><h2 style="font-size:38px;margin:14px 0 14px">월 과외비,<br>먼저 계산해 보세요</h2><p class="lead" style="color:var(--sub);font-size:18px">선생님마다 "회당"과 "시간당"으로 다르게 말해서 헷갈리기 쉬워요. 시간당 금액으로 바꿔 넣으면 비교가 쉬워집니다.</p><ul class="ticks"><li>${icon('check')}<div><b>교재비는 따로인지</b><span>교습비에 포함되는지 꼭 물어보세요</span></div></li><li>${icon('check')}<div><b>결제 주기</b><span>4주 단위인지 달력 한 달 단위인지 확인하세요</span></div></li></ul><a class="btn line" href="/fee-guide.html">중간에 그만두면? 환불 계산기 ${icon('arrow')}</a></div>
<div class="reveal">${bcalc}</div></div></section>
<section class="blk" id="questions"><div class="wrap calc-wrap"><div class="split-img reveal">${img('check.jpg', '과외 선생님 체크리스트를 적은 공책')}${cap()}</div>
<div class="reveal"><span class="eyebrow">02 · Questions</span><h2 style="font-size:38px;margin:14px 0 6px">첫 상담에서<br>이것만은 물어보세요</h2>
<div class="ck-prog"><div class="bar"><i id="ckBar"></i></div><b id="ckNum">5개 중 0개 확인</b></div>
<ul class="ck" id="ckList"><li><label><input type="checkbox">우리 아이 학년·과목을 가르쳐 본 경력이 있나요?</label></li><li><label><input type="checkbox">첫 수업 전에 아이 수준을 어떻게 파악하나요?</label></li><li><label><input type="checkbox">수업 후 무엇을 했는지 어떻게 알려주나요?</label></li><li><label><input type="checkbox">교습비, 결제 주기, 환불 기준을 글로 받았나요?</label></li><li><label><input type="checkbox">맞지 않을 때 그만두거나 바꾸는 방법이 정해져 있나요?</label></li></ul>
<p style="margin-top:20px"><a class="btn" href="/choose.html">질문 12개 전체 보기 ${icon('arrow')}</a></p>
<script>(function(){var l=document.getElementById('ckList');if(!l)return;var b=document.getElementById('ckBar'),n=document.getElementById('ckNum');l.addEventListener('change',function(){var a=l.querySelectorAll('input'),k=l.querySelectorAll('input:checked').length;b.style.width=(k/a.length*100)+'%';n.textContent=a.length+'개 중 '+k+'개 확인';});})();</script></div></div></section>
<section class="blk dark" id="law"><div class="wrap"><div class="sec-h"><span class="eyebrow">03 · Law</span><h2>돈 내기 전에 알아두면 좋은 법 3가지</h2><p>학원법 기준 · 2026-12-25 확인</p></div>
<div class="law reveal"><div><em>01</em><b>선생님은 신고해야 해요</b><p>${c('A1_scope')}</p></div><div><em>02</em><b>영수증을 받을 수 있어요</b><p>${c('A2_receipt')}</p></div><div><em>03</em><b>환불 기준이 정해져 있어요</b><p>${c('A4_scope')}</p></div></div>
<p class="src" style="margin-top:16px;color:rgba(255,255,255,.6)">${src('A1_scope','A2_receipt','A4_scope')}</p>
<p style="margin-top:20px"><a class="btn white" href="/check.html">신고한 선생님인지 확인하는 법 ${icon('arrow')}</a></p></div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">Compare</span><h2>방문과외 vs 화상과외</h2><p>어느 쪽이 더 좋다기보다 아이와 집 상황에 따라 달라요.</p></div>
<table class="vs reveal"><thead><tr><th></th><th>방문과외</th><th>화상과외</th></tr></thead><tbody><tr><td>선생님 범위</td><td>집 근처로 오갈 수 있는 선생님</td><td>지역과 관계없이 찾을 수 있음</td></tr><tr><td>이동</td><td>선생님이 집으로 방문</td><td>이동 없음</td></tr><tr><td>풀이 확인</td><td>공책을 바로 옆에서 봄</td><td>화면 공유·카메라로 봄</td></tr><tr><td>잘 맞는 경우</td><td>옆에서 챙겨야 하는 아이</td><td>지방·해외 거주, 바쁜 일정</td></tr></tbody></table></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><span class="eyebrow">How it works</span><h2>선생님 찾기가 막막하다면</h2><p>조건만 알려주시면 찾아 드려요. 전국 어디서나 상담합니다.</p></div>${steps}
${ctaBlock('조건만 알려주시면 찾아 드려요', '학년, 과목, 방문·화상, 원하는 요일을 남겨주세요.', '상담 신청하기', 'parent.jpg')}</div></section>`;
