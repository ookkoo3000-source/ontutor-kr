// 화상과외.kr 빌드: 전국 초중고 1:1 화상과외 (수업 방식·준비 중심)
globalThis.buildHwasang = async (tf) => {
  const s = SITES.hwasang;
  s.nav = [['/how.html','수업 방식'],['/subjects.html','과목·학년'],['/fit.html','맞는 아이'],['/about.html','운영 안내'],['/contact.html','상담 신청']];
  const F = Object.fromEntries(tf.items.map(i => [i.id, i]));
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const TOPICS = ['수학','영어','국어','과학','사회','여러 과목','학습 습관·코칭'];
  const GR = ['초등 1~3학년','초등 4~6학년','중학생','고1','고2','고3·N수'];
  const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
  const faqLd = (items) => ({ '@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([q, a]) => ({ '@type':'Question',name:q,acceptedAnswer:{ '@type':'Answer',text:a } })) });
  const extraCss = `
.hero-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center}
.hero h1{font-family:Jua,sans-serif;font-weight:400;font-size:58px;line-height:1.22}
.hero-split h1 em:after{bottom:4px}
.split h2,.cta h2{font-family:Jua,sans-serif;font-weight:400}
.split h2{font-size:40px}
.sec-h h2{font-size:38px!important}
.hero-split{background:radial-gradient(900px 500px at 80% 0%,#ffe3c9,transparent 70%)}
.grade3 .card h3{font-family:Jua,sans-serif;font-weight:400;font-size:26px;color:var(--brand)}
.grade3 .card ul{list-style:none;display:grid;gap:8px;margin-top:10px;font-size:15px}
.grade3 .card li{display:flex;gap:8px}.grade3 .card li:before{content:"✓";color:var(--brand);font-weight:800}
.screen{background:#fff;border:1px solid var(--line);border-radius:24px;padding:18px;box-shadow:0 18px 40px rgba(242,113,28,.12)}
.screen .bar3{display:flex;gap:6px;margin-bottom:12px}.screen .bar3 i{width:10px;height:10px;border-radius:50%;background:#f0e3d3}
.screen .board{background:#fffaf3;border:1px dashed #f0c9a3;border-radius:16px;padding:20px;font-size:15px;line-height:2}
.screen .board b{color:var(--brand)}
.screen .cams{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.screen .cams div{background:#2b2118;color:#fff;border-radius:12px;padding:16px;font-size:13px;text-align:center}
.page-head h1{font-family:Jua,sans-serif;font-weight:400;font-size:42px}
.sec-h h2{font-family:Jua,sans-serif;font-weight:400;font-size:32px}
.feat .card{border-radius:20px}.feat .card b{font-size:18px;display:block;margin-bottom:6px}.feat .card p{font-size:14px;color:var(--sub)}
.feat .card .ic{width:44px;height:44px;border-radius:14px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--brand);margin-bottom:12px}
.grade-tabs .card h3{font-size:20px;color:var(--brand);margin-bottom:6px}
.grade-tabs .card ul{margin-left:18px;font-size:15px}
.yn{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.yn .card h3{font-size:20px;margin-bottom:8px}
.yn .y h3{color:var(--brand)}.yn .n h3{color:#6f6156}
.yn ul{margin-left:18px}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr}}
@media(max-width:640px){.hero h1{font-size:36px}.page-head h1{font-size:32px}.yn{grid-template-columns:1fr}}
`;
  const HFAQ = [
    ['어떤 프로그램으로 수업하나요?','Zoom 같은 화상회의 프로그램을 씁니다. 처음 쓰시는 경우 설치와 접속 방법을 상담 때 안내해 드려요.'],
    ['노트북이 없어도 되나요?','태블릿이나 PC가 있으면 됩니다. 스마트폰은 화면이 작아 문제를 같이 보기 어려워서 권하지 않아요.'],
    ['지방이나 해외에서도 되나요?','네. 인터넷만 되면 사는 곳과 관계없이 수업할 수 있습니다. 해외라면 시차를 고려해 시간을 정해요.'],
    ['수업료는 얼마인가요?','학년, 과목, 수업 횟수와 시간에 따라 달라 상담 때 정확히 안내해 드립니다.'],
    ['아이가 화면 앞에서 집중을 못 하면요?','처음 몇 번은 짧게 시작하고, 카메라에 손과 공책이 보이게 두면 선생님이 풀이 과정을 직접 확인할 수 있어요. 그래도 어렵다면 방문 수업이 나을 수 있어 솔직하게 말씀드립니다.'],
  ];
  const steps = processSteps([['상담 신청','학년, 과목, 지금 고민을 남겨주세요'],['전화 상담','성적, 교재, 수업 가능 시간을 확인해요'],['선생님 연결','맞는 선생님을 찾아 경력을 안내해요'],['첫 수업','화상으로 해 보고 이어갈지 정해요']]);
  const faqHtml = faq(HFAQ);
  const HOME_V2 = `<section class="hero hero-split"><div class="wrap grid2"><div>
<span class="chip"><i class="dot"></i>초등부터 고3까지 · 전국 어디서나</span>
<h1>집에서 듣는<br><em>1:1 화상과외</em>,<br>수업은 이렇게 해요</h1>
<p class="lead">사는 곳 때문에 좋은 선생님을 포기하지 마세요. 같은 화면을 보며 문제를 풀고, 선생님이 아이 공책을 보고 바로 고쳐 줘요.</p>
${picker('우리 아이는요', [['학년', 'grade', GR], ['과목', 'topic', TOPICS]], '이 조건으로 상담받기')}
<div class="trust-line"><span>${icon('home')}이동 시간 없이 집에서</span><span>${icon('phone')}${PHONE}</span></div></div>
<div class="hero-visual">${img('kid.jpg', '집에서 태블릿으로 1:1 화상수업을 듣는 학생', '')}${cap()}
<div class="float f1"><div class="icon-box">${icon('video')}</div><div>같은 화면으로<b>판서하며 풀이</b></div></div>
<div class="float f2"><div class="icon-box">${icon('clock')}</div><div>오가는 시간<b>0분</b></div></div></div></div></section>
<section class="blk alt" id="sample"><div class="wrap"><div class="split"><div class="reveal">${lessonMock({ title:'중2 수학 · 일차함수의 기울기', problem:'y = −2x + 3 에서 x가 1 증가할 때 y의 변화량은?', work:[['y는 2 증가한다', '부호 확인!'], ['y는 2 감소한다 (기울기 −2)', '']], fix:'기울기 −2는 <b>"x가 1 늘 때 y가 2 줄어든다"</b>는 뜻이에요. 그래프를 같이 그려서 눈으로 확인해요.', note:'오늘: 기울기의 뜻, 그래프 읽기 · 숙제: 교과서 유형 5문제 · 부모님께: 부호 실수가 반복돼 다음 시간 첫 10분 복습' })}</div>
<div class="reveal"><span class="eyebrow">Lesson</span><h2>화면 너머에서도<br>풀이 과정이 보여요</h2><p class="lead">왼쪽은 설명을 위해 직접 만든 수업 화면 예시예요. 화상수업도 아이가 어디서 틀렸는지 선생님이 바로 보고 고쳐 줘요.</p>
<ul class="ticks"><li>${icon('check')}<div><b>화면 공유와 판서</b><span>교재와 문제를 같은 화면으로 보며 선생님이 바로 써 가며 설명해요</span></div></li><li>${icon('check')}<div><b>공책이 보이게</b><span>카메라에 손과 공책이 보이게 두면 풀이 과정을 직접 확인할 수 있어요</span></div></li><li>${icon('check')}<div><b>집에서 하니 부모님도 가까이</b><span>수업 분위기를 가까이서 보실 수 있어요</span></div></li></ul>
<a class="btn" href="/how.html">수업 방식 자세히 ${icon('arrow')}</a></div></div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h center"><span class="eyebrow">Ready</span><h2>준비물은 이것만 있으면 돼요</h2><p>처음이어도 설치와 접속 방법을 상담 때 안내해 드려요.</p></div>
${featureCards([['video','태블릿 또는 PC','문제를 같이 보려면 화면이 커야 해요. 스마트폰은 권하지 않아요.'],['chat','이어폰과 마이크','소리가 울리지 않게 이어폰을 쓰면 집중이 잘 돼요.'],['pen','공책과 필기구','카메라에 공책이 보이게 두면 풀이를 같이 봐요.'],['home','조용한 자리','TV와 떨어진 책상이면 충분해요.']], 4)}</div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h"><span class="eyebrow">By grade</span><h2>학년별로 이렇게 해요</h2><p>학년마다 집중 시간과 목표가 달라 수업 방식도 달라요.</p></div><div class="grid g3 grade3">
<div class="card reveal"><h3>초등</h3><ul><li>짧게 끊어 집중 시간에 맞추기</li><li>연산·독해 기초 습관</li><li>숙제를 화면으로 같이 확인</li></ul></div>
<div class="card reveal"><h3>중등</h3><ul><li>학교 진도와 내신 시험 범위</li><li>수학·영어 개념 빈틈 메우기</li><li>고등 과정 대비</li></ul></div>
<div class="card reveal"><h3>고등</h3><ul><li>내신과 수능을 같이 계획</li><li>2028학년도 수능 개편 반영</li><li>약한 단원 집중</li></ul></div>
</div><p style="margin-top:20px"><a class="btn line" href="/subjects.html">과목·학년별 자세히 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'parent.jpg', alt:'집에서 화상수업하는 아이를 지켜보는 엄마', eyebrow:'For parents', title:'시작 전에<br>이것부터 알려드려요', lead:'학년별 시간당 수업료를 공개해 두었고, 시작 전에 회당 시간·월 횟수·총액을 글로 드려요.', ticks:[['비용은 미리, 글로','회당 시간, 월 횟수, 총액을 나눠서 안내해요'],['맞지 않으면 말씀해 주세요','선생님이 맞지 않으면 이유를 듣고 다른 선생님 연결을 상담해요'],['화상이 안 맞는 아이도 있어요','집중이 어렵다면 방문 수업이 나을 수 있다고 솔직하게 말씀드려요']], extra:`<a class="btn" href="/fit.html">우리 아이에게 맞을까? ${icon('arrow')}</a>`, rev:true, float:cap() })}</div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">Start</span><h2>시작은 이렇게</h2></div>${steps}</div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">FAQ</span><h2>자주 묻는 질문</h2></div>${faqHtml}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('화상과외가 우리 아이에게 맞을지 궁금하다면', '학년과 과목, 아이 성향을 들어보고 솔직하게 말씀드려요.', '상담 신청하기', 'hero.jpg')}</div></section>`;
  const pages = [];
  pages.push({ file:'index.html', path:'/', cls:'home', title:'화상과외.kr | 전국 초중고 1:1 화상과외, 집에서 바로',
    desc:'초등부터 고3까지 수학, 영어, 국어, 과학 1:1 화상과외. 전국 어디서나 집에서 수업하고, 준비물부터 진행 방식까지 처음이어도 쉽게 안내해 드립니다.',
    jsonld:[faqLd(HFAQ)],
    body: HOME3.hwasang({ GR, TOPICS, steps, faqHtml }), _old:`<section class="hero"><div class="wrap hero-grid"><div>
<h1>선생님이 오지 않아도<br><em>1:1 수업</em>은 그대로</h1>
<p class="lead">사는 곳 때문에 좋은 선생님을 포기하지 마세요. 초등부터 고3까지, 화상으로 같은 화면을 보며 1:1로 수업해요.</p>
<a class="btn" href="/contact.html">상담 신청하기</a> <a class="btn line" href="/how.html">수업 방식 보기</a></div>
<div class="screen"><div class="bar3"><i></i><i></i><i></i></div><div class="board"><b>오늘 수업</b> · 중2 수학 일차함수<br>① 지난 숙제에서 틀린 3문제 다시 풀기<br>② 기울기 개념, 그래프로 다시 보기<br>③ 학교 기출 유형 5문제</div><div class="cams"><div>선생님 화면</div><div>학생 공책 화면</div></div></div>
</div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>화상과외, 이렇게 달라요</h2></div><div class="grid g4 feat">
<div class="card"><div class="ic">1</div><b>전국 어디서나</b><p>지역과 관계없이 과목에 맞는 선생님을 찾을 수 있어요.</p></div>
<div class="card"><div class="ic">2</div><b>이동 시간 0분</b><p>오가는 시간이 없어 학원·학교 일정 사이에 넣기 쉬워요.</p></div>
<div class="card"><div class="ic">3</div><b>같은 화면으로</b><p>화면 공유와 판서로 문제를 같이 보고 풀어요.</p></div>
<div class="card"><div class="ic">4</div><b>부모님도 확인</b><p>집에서 하니 수업 분위기를 가까이서 볼 수 있어요.</p></div>
</div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>학년별로 이렇게 해요</h2><a href="/subjects.html" style="text-decoration:underline;font-size:14px">자세히 보기</a></div><div class="grid g3 grade-tabs">
<div class="card"><h3>초등</h3><ul><li>짧게 끊어 집중 시간에 맞추기</li><li>연산·독해 기초 습관</li><li>숙제를 화면으로 같이 확인</li></ul></div>
<div class="card"><h3>중등</h3><ul><li>학교 진도와 내신 시험 범위</li><li>수학·영어 개념 빈틈 메우기</li><li>고등 과정 대비</li></ul></div>
<div class="card"><h3>고등</h3><ul><li>내신과 수능을 같이 계획</li><li>2028학년도 수능 개편 반영</li><li>약한 단원 집중</li></ul></div>
</div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>시작은 이렇게</h2></div>${steps}</div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>자주 묻는 질문</h2></div>${faq(HFAQ)}
${ctaBlock('화상과외가 우리 아이에게 맞을지 궁금하다면', '학년과 과목, 아이 성향을 들어보고 솔직하게 말씀드려요.')}</div></section>` });

  pages.push({ file:'how.html', path:'/how.html', title:'화상과외 준비물과 진행 방식: 처음 하는 집을 위한 안내 | 화상과외.kr',
    desc:'화상과외에 필요한 기기, 카메라 위치, 필기 방법, 한 번의 수업이 어떻게 흘러가는지 처음 하는 학부모님을 위해 정리했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 수업 방식</div><div class="page-head"><h1>화상과외, 이렇게 준비하고 진행해요</h1><p>처음이라도 10분이면 준비가 끝납니다.</p></div><div class="prose">
<h2>준비물</h2><table><tr><th>항목</th><th>권장</th><th>이유</th></tr>
<tr><td>기기</td><td>노트북, PC 또는 태블릿</td><td>문제와 선생님 얼굴을 같이 보려면 화면이 커야 해요</td></tr>
<tr><td>인터넷</td><td>집 와이파이 (가능하면 공유기 가까이)</td><td>끊기면 흐름이 깨져요</td></tr>
<tr><td>이어폰</td><td>마이크 달린 이어폰</td><td>울림과 잡음이 줄어요</td></tr>
<tr><td>필기</td><td>공책과 펜, 또는 태블릿 펜</td><td>풀이 과정을 선생님이 봐야 해요</td></tr>
<tr><td>거치대</td><td>공책이 보이는 두 번째 카메라나 스마트폰 거치대 (선택)</td><td>손으로 푸는 과정을 실시간으로 확인할 수 있어요</td></tr></table>
<h2>한 번의 수업 흐름 (예시)</h2><ol><li><b>시작 5분</b>: 지난 숙제 확인, 오늘 할 것 정하기</li><li><b>개념 설명</b>: 화면 공유로 교재나 판서를 같이 보기</li><li><b>문제 풀이</b>: 학생이 공책에 풀고 카메라로 보여주기</li><li><b>마무리</b>: 틀린 문제 정리, 다음 숙제 안내</li></ol>
<h2>집중을 지키는 방법</h2><ul><li>책상 위에 휴대폰을 두지 않기 (공책 카메라용이면 알림 끄기)</li><li>카메라는 얼굴과 손이 같이 보이게</li><li>수업하는 방 문은 열어 두기. 부모님이 가끔 분위기를 볼 수 있어요</li><li>초등 저학년은 짧게 나눠서 시작하기</li></ul>
<h2>방문과외와 비교하면</h2><table><tr><th></th><th>화상과외</th><th>방문과외</th></tr><tr><td>선생님 선택 범위</td><td>전국</td><td>사는 지역 근처</td></tr><tr><td>이동</td><td>없음</td><td>선생님이 방문</td></tr><tr><td>필기 확인</td><td>카메라·화면 공유</td><td>옆에서 바로</td></tr><tr><td>잘 맞는 경우</td><td>스스로 앉아 있을 수 있는 아이, 바쁜 일정</td><td>옆에서 챙겨야 하는 아이, 기기 사용이 어려운 경우</td></tr></table>
<div class="callout">화상이 맞지 않는 아이도 있습니다. <a href="/fit.html" style="text-decoration:underline">화상과외가 맞는 아이, 아닌 아이</a>를 먼저 확인해 보세요.</div></div>
${ctaBlock('준비가 어렵게 느껴지신다면', '처음 접속은 상담 때 같이 확인해 드려요.')}</div>` });

  pages.push({ file:'subjects.html', path:'/subjects.html', title:'학년·과목별 화상과외: 초등부터 고3, 2028 수능 개편까지 | 화상과외.kr',
    desc:'초등, 중등, 고등 학년별로 화상과외에서 무엇을 어떻게 하는지 과목별로 정리했습니다. 2028학년도 수능 개편 내용도 교육부 자료 기준으로 반영했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 과목·학년</div><div class="page-head"><h1>학년·과목별 화상과외</h1><p>학년마다 수업에서 먼저 챙길 것이 다릅니다.</p><div class="meta">기준일 2026-12-25</div></div><div class="prose">
<h2>초등</h2><ul><li><b>수학</b>: 연산 정확도, 문장제 읽고 식 세우기</li><li><b>영어</b>: 읽기 습관, 파닉스·어휘, 소리 내어 읽기</li><li><b>국어</b>: 긴 글 읽고 요약하기</li></ul><p>집중 시간이 짧아 한 번에 많이 하기보다 자주, 짧게 하는 편이 낫습니다.</p>
<h2>중등</h2><ul><li><b>수학</b>: 학교 진도 단원 개념, 내신 시험 범위 기출 유형</li><li><b>영어</b>: 문법과 교과서 본문, 서술형 대비</li><li><b>과학·사회</b>: 시험 범위 개념 정리</li></ul><p>중학교 내신은 학교마다 시험 범위와 출제 스타일이 달라서 학교 기출과 교과서를 화면으로 같이 봅니다.</p>
<h2>고등</h2><ul><li><b>내신</b>: 학교 시험 범위와 수행평가 일정에 맞춘 계획</li><li><b>수능</b>: 영역별 약점 단원 집중, 기출 분석</li></ul>
<h3>2028학년도 수능, 무엇이 바뀌나요</h3><p>${esc(F.F1_csat_2028.claim_ko)} ${esc(F.F1_csat_2028.detail)}</p>
<p class="src">출처: ${F.F1_csat_2028.sources.map(u => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(host(u))}</a>`).join(', ')}</p>
<p>2027년에 고3이 되는 학생(2026년 고2)부터 해당됩니다. 선택과목 전략보다 공통 범위를 고르게 다지는 쪽으로 계획을 세웁니다.</p>
<h2>과목을 여러 개 듣고 싶다면</h2><p>과목마다 맞는 선생님이 다를 수 있습니다. 상담 때 우선순위를 정하고 과목별로 연결해 드려요.</p></div>
${ctaBlock('학년과 과목을 알려주세요', '지금 성적과 교재를 보고 수업 계획을 같이 세워요.')}</div>` });

  pages.push({ file:'fit.html', path:'/fit.html', title:'화상과외가 맞는 아이, 아닌 아이: 시작 전 체크리스트 | 화상과외.kr',
    desc:'화상과외가 모든 아이에게 맞지는 않습니다. 화상이 잘 맞는 경우와 방문 수업이 나은 경우를 체크리스트로 정리했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 맞는 아이</div><div class="page-head"><h1>화상과외가 맞는 아이, 아닌 아이</h1><p>솔직하게 정리했습니다. 맞지 않는데 억지로 시작하면 돈과 시간만 들어요.</p></div>
<div class="yn"><div class="card y"><h3>화상이 잘 맞아요</h3><ul><li>30분 이상 책상에 앉아 있을 수 있다</li><li>모르면 "모르겠어요"라고 말할 수 있다</li><li>사는 곳 근처에 원하는 과목 선생님이 없다</li><li>학원·운동 일정이 빡빡해 이동 시간이 아깝다</li><li>해외에 살거나 자주 이사한다</li></ul></div>
<div class="card n"><h3>방문이 나을 수 있어요</h3><ul><li>옆에서 계속 챙겨야 공부를 시작한다</li><li>화면 앞에서 쉽게 다른 창을 연다</li><li>집에 조용히 수업할 공간이 없다</li><li>기기나 인터넷 사용이 불편하다</li><li>초등 저학년이고 처음 과외를 해 본다</li></ul></div></div>
<div class="prose"><h2>애매하다면</h2><p>첫 수업을 화상으로 해 보고 아이 반응을 보는 방법이 가장 확실합니다. 수업이 끝난 뒤 아이에게 "선생님 설명이 잘 보였어?", "질문하기 편했어?" 두 가지를 물어보세요.</p>
<h2>부모님이 해 주시면 좋은 것</h2><ul><li>처음 2~3번은 시작할 때 접속을 같이 확인</li><li>수업 공간에 휴대폰·게임기 두지 않기</li><li>수업 끝나고 오늘 배운 것 한 가지 물어보기</li></ul></div>
${ctaBlock('우리 아이는 어느 쪽일까요?', '아이 성향을 들어보고 화상이 맞지 않으면 솔직하게 말씀드려요.')}</div>` });

  pages.push({ file:'about.html', path:'/about.html', title:'운영 안내 | 화상과외.kr',
    desc:'화상과외.kr의 운영자, 선생님 연결 방식, 하지 않는 것을 안내합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 운영 안내</div><div class="page-head"><h1>운영 안내</h1></div><div class="prose">
<h2>무엇을 하나요</h2><p>학년, 과목, 성적, 아이 성향을 상담으로 듣고 맞는 선생님을 찾아 1:1 화상수업을 연결합니다.</p>
<h2>선생님 연결 기준</h2><ul><li>해당 과목·학년을 가르친 경력</li><li>수업 가능한 시간대</li><li>아이 성향과 수업 스타일</li></ul><p>선생님 이름이나 사진을 홍보에 쓰지 않습니다. 상담 때 아이에게 맞는 선생님의 경력을 안내해 드려요.</p>
<h2>하지 않는 것</h2><ul><li>성적 향상이나 합격 보장</li><li>숙제·수행평가 대신 해 주기</li><li>지어낸 후기나 실적 숫자</li></ul>
<h2>운영</h2><p>운영 ${OPERATOR} · 상담 ${PHONE}</p></div></div>` });

  pages.push({ file:'contact.html', path:'/contact.html', title:'화상과외 상담 신청 | 화상과외.kr',
    desc:'학년과 과목, 고민을 남겨주시면 맞는 선생님을 찾아 연락드립니다. 전국 어디서나 가능합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 상담 신청</div><div class="page-head"><h1>상담 신청</h1><p>남겨주시면 확인 후 연락드려요.</p></div>
<div id="form"></div>${formShell(s, '학년과 과목만 남겨 주세요', [['전국 어디서나','사는 곳과 관계없이 과목에 맞는 선생님을 찾아요'],['비용은 미리 안내','회당 시간, 월 횟수, 총액을 나눠서 알려드려요'],['상담은 부담 없이','상담 후 등록을 강요하지 않아요']], consultForm(s, TOPICS, GR))}<div style="margin-top:50px"></div>${steps}
<p class="note" style="margin-top:16px">전화: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a></p></div>` });
  return await writeSite(s, pages, extraCss);
};
