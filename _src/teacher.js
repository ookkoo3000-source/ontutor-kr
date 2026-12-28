// 과외선생님.kr 빌드: 과외 선생님 고르기·과외비·법적 확인 가이드
globalThis.buildTeacher = async (tf) => {
  const s = SITES.teacher;
  s.nav = [['/choose.html','선생님 고르기'],['/fee-guide.html','과외비·환불'],['/check.html','신고 확인'],['/about.html','운영 안내'],['/contact.html','상담 신청']];
  const F = Object.fromEntries(tf.items.map(i => [i.id, i]));
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const src = (...ids) => { const us = [...new Set(ids.flatMap(id => F[id].sources))]; const g = {}; us.forEach(u => { (g[host(u)] = g[host(u)] || []).push(u); }); return '출처: ' + Object.entries(g).map(([h, l]) => h + ' ' + l.map((u, i) => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">[${i + 1}]</a>`).join(' ')).join(', '); };
  const c = (id) => esc(F[id].claim_ko);
  const TOPICS = ['내신 대비','수능 대비','특목·자사고 준비','기초 다지기','학습 코칭','방문과외','화상과외'];
  const GR = ['초등','중1','중2','중3','고1','고2','고3·N수'];
  const faq = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
  const extraCss = `
.bcalc{background:#fff;border:1px solid var(--line);border-radius:24px;padding:24px;box-shadow:0 30px 60px -36px rgba(10,50,30,.4)}
.bcalc h2{font-size:19px;margin-bottom:4px}
.bcalc .sub{font-size:13.5px;color:var(--sub);margin-bottom:14px}
.bc-g{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:10px}
.bc-g label{font-size:12.5px;font-weight:700;color:var(--sub);display:block;margin-bottom:5px}
.bc-g input,.bc-g select{width:100%;padding:13px;border:1.5px solid var(--line);border-radius:12px;font-family:inherit;font-size:15px;background:#fbfcfd}
.bc-g input:focus,.bc-g select:focus{outline:0;border-color:var(--brand)}
.bc-out{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.bc-out div{background:var(--soft);border-radius:14px;padding:14px 16px}
.bc-out span{font-size:12.5px;color:var(--sub)}
.bc-out strong{display:block;font-size:24px;color:var(--brand2);letter-spacing:-.02em}
.bc-note{font-size:12px;color:var(--sub);margin-top:10px}
.vs{width:100%;border-collapse:separate;border-spacing:0;background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;font-size:15.5px}
.vs th,.vs td{padding:16px 18px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.vs tr:last-child td{border-bottom:0}
.vs thead th{background:var(--soft);font-size:15px}
.vs td:first-child{color:var(--sub);font-size:14px;width:150px}
@media(max-width:640px){.bc-g{grid-template-columns:1fr 1fr}.bc-g div:first-child{grid-column:1/3}.vs td:first-child{width:90px}}
.qgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.qgrid a{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;display:block}
.qgrid a b{display:block;font-size:17px;margin-bottom:4px}
.qgrid a span{font-size:14px;color:var(--sub)}
.qgrid a em{font-style:normal;display:inline-block;font-size:12px;font-weight:700;color:var(--brand2);margin-bottom:6px}
.law3 .card{border-left:4px solid var(--brand2)}
.law3 .card b{display:block;margin-bottom:6px}.law3 .card p{font-size:14px;color:var(--sub)}
.checklist li{list-style:none;padding:12px 14px 12px 44px;border:1px solid var(--line);border-radius:12px;margin:8px 0;position:relative;background:#fff}
.checklist li:before{content:"";position:absolute;left:14px;top:15px;width:18px;height:18px;border:2px solid var(--brand);border-radius:5px}
.checklist{margin:12px 0 !important}
.rcalc{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.rcalc label{font-size:13px;font-weight:700;display:block;margin-bottom:4px}
.rcalc input{width:100%;padding:12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:15px}
.rout{background:var(--soft);border-radius:14px;padding:20px;margin-top:14px}
.rout strong{font-size:30px;color:var(--brand)}
@media(max-width:900px){.qgrid{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.hero h1{font-size:30px}.qgrid,.rcalc{grid-template-columns:1fr}}
`;
  const steps = processSteps([['상담 신청','학년, 과목, 목표를 남겨주세요'],['조건 정리','방문·화상, 요일, 예산을 정리해요'],['선생님 안내','경력과 수업 방식을 미리 알려드려요'],['첫 수업 후 결정','직접 겪어 보고 이어갈지 정해요']]);
  const bcalc = `<div class="bcalc" id="bcalc"><h2>과외비 예산 계산기</h2><p class="sub">안내받은 시간당 금액을 넣으면 회당·4주 비용을 계산해요.</p>
<div class="bc-g"><div><label for="bh">시간당 금액 (원)</label><input id="bh" type="number" inputmode="numeric" min="0" step="1000" placeholder="선생님이 안내한 금액"></div><div><label for="bm">1회 수업</label><select id="bm"><option value="60">60분</option><option value="90" selected>90분</option><option value="120">120분</option></select></div><div><label for="bw">주 횟수</label><select id="bw"><option value="1">주 1회</option><option value="2" selected>주 2회</option><option value="3">주 3회</option></select></div></div>
<div class="bc-out"><div><span>1회 수업료</span><strong id="bo1">-</strong></div><div><span>4주 기준 합계</span><strong id="bo2">-</strong></div></div>
<p class="bc-note">예산 예시이며 확정 견적이 아닙니다. 4주 기준이라 달력상 한 달(약 4.3주)과 다를 수 있고, 교재비는 빠져 있어요.</p>
<a class="btn" style="width:100%;justify-content:center;margin-top:12px" href="/contact.html#form">이 조건으로 선생님 찾기 ${icon('arrow')}</a></div>
<script>(function(){var h=document.getElementById('bh'),m=document.getElementById('bm'),w=document.getElementById('bw'),o1=document.getElementById('bo1'),o2=document.getElementById('bo2');function f(n){return Math.round(n).toLocaleString('ko-KR')+'원'}function c(){var v=+h.value||0;if(!v){o1.textContent='-';o2.textContent='-';return}var one=v*(+m.value)/60;o1.textContent=f(one);o2.textContent=f(one*(+w.value)*4);}[h,m,w].forEach(function(e){e.addEventListener('input',c);e.addEventListener('change',c)});})();</script>`;
  const HOME_V2 = `<section class="hero hero-split"><div class="wrap grid2"><div>
<span class="chip"><i class="dot"></i>과외를 처음 구하는 학부모를 위한 가이드</span>
<h1>좋은 <em>과외 선생님</em>,<br>비용부터 기준까지<br>확인하고 고르세요</h1>
<p class="lead">학력만 보고 고르면 후회하기 쉽습니다. 월 비용을 먼저 계산하고, 첫 상담에서 물어볼 것과 돈을 내기 전에 확인할 것을 챙겨 보세요.</p>
${bcalc}</div>
<div class="hero-visual">${img('hero.jpg', '집에서 학생을 가르치는 과외 선생님', '')}${cap()}
<div class="float f1"><div class="icon-box">${icon('file')}</div><div>첫 상담 질문<b>12가지</b></div></div>
<div class="float f2"><div class="icon-box">${icon('shield')}</div><div>학원법 기준<b>환불·영수증</b></div></div></div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h center"><span class="eyebrow">Guides</span><h2>선생님을 구하기 전에 볼 것 3가지</h2></div>
${featureCards([['chat','첫 상담 질문 12개','경력, 수업 방식, 피드백, 교체까지. 상담 때 그대로 물어보세요.','/choose.html','질문 보기'],['calc','과외비와 환불 계산기','중간에 그만두면 얼마를 돌려받는지 학원법 기준으로 계산해 봐요.','/fee-guide.html','계산해 보기'],['shield','신고한 선생님인지 확인','신고증명서, 영수증, 교습비 게시까지 확인하는 방법을 정리했어요.','/check.html','확인 방법']])}</div></section>
<section class="blk alt"><div class="wrap">${splitBlock({ imgFile:'parent.jpg', alt:'과외비 안내문을 꼼꼼히 살펴보는 학부모', eyebrow:'Law', title:'과외 전에 알아두면<br>좋은 법 3가지', lead:'학원법 기준 · 2026-12-25 확인', ticks:[['선생님은 신고해야 해요', c('A1_scope')], ['영수증을 받을 수 있어요', c('A2_receipt')], ['환불 기준이 정해져 있어요', c('A4_scope')]], extra:`<p class="src" style="margin-bottom:18px">${src('A1_scope','A2_receipt','A4_scope')}</p><a class="btn" href="/check.html">신고 확인하는 법 ${icon('arrow')}</a>`, float:cap() })}</div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'check.jpg', alt:'과외 선생님 체크리스트를 적은 공책', eyebrow:'Checklist', title:'선생님을 고를 때<br>이것만은 물어보세요', ticks:[['우리 아이 학년·과목을 가르쳐 본 경력이 있나요?',''],['첫 수업 전에 아이 수준을 어떻게 파악하나요?',''],['수업 후 무엇을 했는지 어떻게 알려주나요?',''],['교습비, 결제 주기, 환불 기준을 글로 받았나요?',''],['맞지 않을 때 그만두거나 바꾸는 방법이 정해져 있나요?','']], extra:`<a class="btn" href="/choose.html">질문 12개 전체 보기 ${icon('arrow')}</a>`, rev:true, float:cap() })}</div></section>
<section class="blk alt"><div class="narrow"><div class="sec-h center"><span class="eyebrow">Compare</span><h2>방문과외 vs 화상과외</h2><p>어느 쪽이 더 좋다기보다 아이와 집 상황에 따라 달라요.</p></div>
<table class="vs reveal"><thead><tr><th></th><th>방문과외</th><th>화상과외</th></tr></thead><tbody><tr><td>선생님 범위</td><td>집 근처로 오갈 수 있는 선생님</td><td>지역과 관계없이 찾을 수 있음</td></tr><tr><td>이동</td><td>선생님이 집으로 방문</td><td>이동 없음</td></tr><tr><td>풀이 확인</td><td>공책을 바로 옆에서 봄</td><td>화면 공유·카메라로 봄</td></tr><tr><td>잘 맞는 경우</td><td>화면 앞 집중이 어려운 어린 학년</td><td>지방·해외 거주, 바쁜 일정</td></tr></tbody></table>
<p class="note" style="margin-top:10px">방문·화상 모두 개인과외교습자 신고 대상인지는 <a href="/check.html" style="text-decoration:underline">신고 확인</a>에서 볼 수 있어요.</p></div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">How it works</span><h2>선생님 찾기가 막막하다면</h2><p>조건만 알려주시면 찾아 드려요. 전국 어디서나 상담합니다.</p></div>${steps}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('조건만 알려주시면 찾아 드려요', '학년, 과목, 방문·화상, 원하는 요일을 남겨주세요.', '상담 신청하기', 'hero.jpg')}</div></section>`;
  const pages = [];
  pages.push({ file:'index.html', path:'/', cls:'home', title:'과외선생님.kr | 좋은 과외 선생님 고르는 법, 과외비와 환불 기준',
    desc:'과외 선생님을 처음 구할 때 무엇을 물어보고 확인해야 하는지, 과외비 환불은 법적으로 어떻게 되는지, 선생님 신고 여부는 어떻게 보는지 정리했습니다.',
    body: HOME3.teacher({ bcalc, c, src, steps }), _old:`<section class="hero"><div class="wrap"><h1>좋은 <em>과외 선생님</em>,<br>이렇게 고르세요</h1>
<p class="lead">학력만 보고 고르면 후회하기 쉽습니다. 첫 상담에서 물어볼 것, 첫 수업에서 볼 것, 돈을 내기 전에 확인할 것을 정리했어요.</p>
<div class="qgrid">
<a href="/choose.html"><em>고르기</em><b>첫 상담 질문 12개</b><span>경력, 수업 방식, 피드백, 교체까지</span></a>
<a href="/fee-guide.html"><em>돈</em><b>과외비와 환불 계산기</b><span>중간에 그만두면 얼마 돌려받나요?</span></a>
<a href="/check.html"><em>안전</em><b>신고한 선생님인지 확인</b><span>신고증명서, 영수증, 교습비 게시</span></a>
</div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>과외 전에 알아두면 좋은 법 3가지</h2><span>학원법 기준 · 2026-12-25 확인</span></div><div class="grid g3 law3">
<div class="card"><b>선생님은 신고해야 해요</b><p>${c('A1_scope')} ${c('A1_exception')}</p></div>
<div class="card"><b>영수증을 받을 수 있어요</b><p>${c('A2_receipt')} ${c('A2_display')}</p></div>
<div class="card"><b>환불 기준이 정해져 있어요</b><p>${c('A4_scope')}</p></div>
</div><p class="note" style="margin-top:10px">${src('A1_scope','A2_receipt','A4_scope')}</p></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>선생님을 고를 때 이것만은</h2></div>
<ul class="checklist"><li>우리 아이 학년·과목을 가르쳐 본 경력이 있나요?</li><li>첫 수업 전에 아이 수준을 어떻게 파악하나요?</li><li>수업 후 무엇을 했는지 어떻게 알려주나요?</li><li>교습비, 결제 주기, 환불 기준을 글로 받았나요?</li><li>맞지 않을 때 그만두거나 바꾸는 방법이 정해져 있나요?</li></ul>
<p><a class="btn line" href="/choose.html">질문 12개 전체 보기</a></p></div></section>
<section class="blk"><div class="wrap"><div class="sec-h"><h2>선생님 찾기가 막막하다면</h2></div>${steps}
${ctaBlock('조건만 알려주시면 찾아 드려요', '학년, 과목, 방문·화상, 원하는 요일을 남겨주세요. 전국 어디서나 상담합니다.')}</div></section>` });

  pages.push({ file:'choose.html', path:'/choose.html', title:'과외 선생님 고르는 법: 첫 상담 질문 12개와 첫 수업 체크리스트 | 과외선생님.kr',
    desc:'과외 선생님을 고를 때 첫 상담에서 물어볼 질문 12개, 첫 수업에서 확인할 것, 선생님을 바꿔야 하는 신호를 정리했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 선생님 고르기</div><div class="page-head"><h1>과외 선생님, 이렇게 고르세요</h1><p>좋은 학교를 나온 것과 우리 아이를 잘 가르치는 것은 다릅니다.</p></div><div class="prose">
<h2>첫 상담에서 물어볼 12가지</h2><ol>
<li>이 학년·과목을 몇 명, 얼마 동안 가르쳐 봤나요?</li><li>지금 아이 수준은 어떻게 파악하나요? (진단 문제, 성적표, 교재)</li><li>한 번 수업은 어떤 순서로 진행하나요?</li><li>교재는 무엇을 쓰고, 비용은 따로 드나요?</li><li>숙제는 얼마나 내고 어떻게 확인하나요?</li><li>수업 후 학부모에게 무엇을, 얼마나 자주 알려주나요?</li><li>학교 시험 기간에는 수업을 어떻게 바꾸나요?</li><li>수업을 빠지거나 미룰 때 규칙은 무엇인가요?</li><li>교습비, 결제 주기, 환불 기준을 글로 받을 수 있나요?</li><li>개인과외교습자 신고를 했나요? (대학생이면 재학 여부)</li><li>영수증이나 현금영수증을 받을 수 있나요?</li><li>맞지 않으면 언제, 어떻게 그만두나요?</li></ol>
<h2>첫 수업에서 볼 것</h2><ul class="checklist"><li>아이가 모르는 것을 찾아내려고 질문하는가</li><li>설명만 하지 않고 아이에게 직접 풀게 하는가</li><li>아이가 질문하기 편한 분위기인가</li><li>수업이 끝나고 다음에 무엇을 할지 말해 주는가</li><li>수업 후 아이가 "알겠다"고 말하는 부분이 있는가</li></ul>
<h2>바꿔야 할 수 있는 신호</h2><ul><li>두세 달이 지나도 무엇을 배웠는지 아이도 선생님도 설명하지 못한다</li><li>숙제를 내지 않거나 확인하지 않는다</li><li>수업 시간을 자주 바꾸거나 줄인다</li><li>아이가 수업을 피하고 싶어 한다</li></ul>
<div class="callout">그만둘 때는 남은 수업료를 법정 기준대로 돌려받을 수 있습니다. <a href="/fee-guide.html" style="text-decoration:underline">환불 계산기</a>로 미리 확인해 보세요.</div></div>
${ctaBlock('이 질문들, 대신 확인해 드릴까요?', '조건을 들은 뒤 경력이 맞는 선생님을 찾아 미리 안내해 드려요.')}</div>` });

  pages.push({ file:'fee-guide.html', path:'/fee-guide.html', title:'과외비 환불 기준과 계산기: 중간에 그만두면 얼마 돌려받나 | 과외선생님.kr',
    desc:'학원법 시행령 별표 4의 교습비 반환 기준(1/3 경과 전 2/3, 1/2 경과 전 1/2)을 개인과외에 맞춰 정리하고, 낸 금액과 수업 시간으로 환불액을 계산해 볼 수 있게 했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 과외비·환불</div><div class="page-head"><h1>과외비, 중간에 그만두면 얼마 돌려받나요</h1><p>개인과외에도 법으로 정한 환불 기준이 있습니다.</p><div class="meta">학원법·시행령 2026-10-01 시행본 기준 · 2026-12-25 확인</div></div><div class="prose">
<h2>기본 원칙</h2><p>${c('A4_scope')} ${esc(F.A4_scope.detail)}</p>
<h2>한 달 이내 수업을 학생이 그만둘 때</h2><table><tr><th>그만둔 시점</th><th>돌려받는 금액</th></tr><tr><td>수업 시작 전</td><td>낸 금액 전액</td></tr><tr><td>총 수업 시간의 1/3이 지나기 전</td><td>낸 금액의 2/3</td></tr><tr><td>1/3 지난 뒤 ~ 1/2이 지나기 전</td><td>낸 금액의 1/2</td></tr><tr><td>1/2이 지난 뒤</td><td>없음</td></tr></table>
<p>${esc(F.A4_one_month.detail)}</p>
<h2>한 달이 넘는 수업을 미리 냈다면</h2><p>${c('A4_longer')} ${esc(F.A4_longer.detail)}</p>
<p class="src">${src('A4_scope','A4_one_month','A4_longer')}</p></div>
<section class="blk"><div class="sec-h"><h2>환불 계산기 (한 달 단위)</h2></div><div class="card">
<div class="rcalc"><div><label for="rp">이번 달 낸 금액 (원)</label><input id="rp" type="number" value="400000" step="10000"></div><div><label for="rt">이번 달 총 수업 시간 (시간)</label><input id="rt" type="number" value="8" step="0.5"></div><div><label for="rd">그만두기까지 지난 수업 시간</label><input id="rd" type="number" value="2" step="0.5"></div></div>
<div class="rout"><div class="note">돌려받는 금액 (학생이 스스로 그만둔 경우)</div><strong id="ro">-</strong><div class="note" id="rx"></div></div>
<p class="note" style="margin-top:10px">학생이 스스로 그만둔 경우의 법정 기준을 단순 계산한 참고값입니다. 선생님 사정으로 수업을 못 하게 된 경우는 일할 계산으로 더 많이 돌려받습니다. 실제 분쟁은 관할 교육지원청에 문의하세요.</p></div></section>
<script>(function(){const p=document.getElementById('rp'),t=document.getElementById('rt'),d=document.getElementById('rd'),o=document.getElementById('ro'),x=document.getElementById('rx');function f(){const P=+p.value||0,T=+t.value||0,D=+d.value||0;let r,m;if(T<=0){o.textContent='-';return}if(D<=0){r=P;m='수업 시작 전이라 전액'}else if(D<T/3){r=P*2/3;m='총 수업 시간의 1/3 전이라 2/3'}else if(D<T/2){r=P/2;m='1/3이 지났고 1/2 전이라 1/2'}else{r=0;m='1/2이 지나 반환액 없음'}o.textContent=Math.floor(r).toLocaleString('ko-KR')+'원';x.textContent=m+' (경과 '+D+'시간 / 총 '+T+'시간)';}[p,t,d].forEach(e=>e.addEventListener('input',f));f();})();</script>
<div class="prose"><h2>과외비를 정할 때 확인할 것</h2><ul><li>한 번 수업 시간과 한 달 횟수 (시간당 금액으로 바꿔 비교)</li><li>교재비 등 수업료 외 비용이 따로 있는지</li><li>결제 주기 (월 단위, 회차 단위)</li><li>빠진 수업의 보강·이월 규칙</li><li>교습비와 환불 기준을 글로 받았는지</li></ul>
<p>${c('A2_display')}</p><p class="src">${src('A2_display')}</p></div>
${ctaBlock('과외비와 조건을 처음부터 분명하게', '수업료와 규칙을 상담 단계에서 투명하게 안내해 드려요.')}</div>` });

  pages.push({ file:'check.html', path:'/check.html', title:'신고한 과외 선생님인지 확인하는 법: 신고증명서·영수증 | 과외선생님.kr',
    desc:'개인과외교습자 신고 의무, 대학생 예외, 신고증명서 확인, 영수증 발급, 미신고 시 벌칙을 학원법 조문 기준으로 정리했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 신고 확인</div><div class="page-head"><h1>신고한 선생님인지 확인하는 법</h1><p>돈을 받고 과외를 하는 선생님은 원칙적으로 교육지원청에 신고해야 합니다.</p><div class="meta">학원법 2026-10-01 시행본 기준 · 2026-12-25 확인</div></div><div class="prose">
<h2>누가 신고해야 하나요</h2><p>${c('A1_scope')} ${esc(F.A1_scope.detail)}</p><p>${c('A1_report')}</p>
<h2>대학생 선생님은요</h2><p>${c('A1_exception')} ${esc(F.A1_exception.detail)}</p>
<h2>학부모가 확인하는 방법</h2><p>${c('A5_verify')} ${esc(F.A5_verify.detail)}</p><ul class="checklist"><li>개인과외교습자 신고증명서를 보여 달라고 요청하기</li><li>대학생이라면 휴학생이 아닌지 재학 상태 확인하기</li><li>교습비와 환불 기준을 글로 받기</li><li>결제 후 영수증 또는 현금영수증 받기</li></ul>
<h2>영수증과 광고 표시</h2><p>${c('A2_receipt')} ${esc(F.A2_receipt.detail)}</p><p>${c('A2_ad')}</p>
<h2>신고하지 않으면</h2><p>${c('A3_penalty')} ${esc(F.A3_penalty.detail)}</p>
<p class="src">${src('A1_scope','A1_report','A1_exception','A5_verify','A2_receipt','A2_ad','A3_penalty')}</p>
<div class="callout">이 페이지는 법령 내용을 쉽게 옮긴 안내이며 법률 자문이 아닙니다. 구체적인 사안은 관할 교육지원청에 문의하세요.</div></div>
${ctaBlock('확인할 게 많아 번거롭다면', '선생님 경력과 조건을 미리 정리해 안내해 드려요.')}</div>` });

  pages.push({ file:'about.html', path:'/about.html', title:'운영 안내 | 과외선생님.kr',
    desc:'과외선생님.kr의 운영자, 정보 출처, 선생님 연결 방식을 안내합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 운영 안내</div><div class="page-head"><h1>운영 안내</h1></div><div class="prose">
<h2>이 사이트는</h2><p>과외 선생님을 처음 구하는 학부모님이 손해 보지 않도록 고르는 법, 과외비, 법적 확인 사항을 정리합니다. 원하시면 조건에 맞는 선생님을 찾아 연결해 드립니다.</p>
<h2>정보 출처</h2><p>법 관련 내용은 국가법령정보센터의 학원의 설립·운영 및 과외교습에 관한 법률과 시행령·시행규칙 원문(2026-10-01 시행본)을 기준으로 하고, 독립 검토를 한 번 더 거쳤습니다. 법률 자문은 아닙니다.</p>
<h2>하지 않는 것</h2><ul><li>성적 향상 보장</li><li>지어낸 후기나 실적 숫자</li><li>선생님 이름·사진을 내세운 홍보</li></ul>
<h2>운영</h2><p>운영 ${OPERATOR} · 상담 ${PHONE}</p></div></div>` });

  pages.push({ file:'contact.html', path:'/contact.html', title:'과외 선생님 찾기 상담 신청 | 과외선생님.kr',
    desc:'학년, 과목, 방문·화상, 원하는 요일을 남겨주시면 맞는 선생님을 찾아 연락드립니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 상담 신청</div><div class="page-head"><h1>선생님 찾기 상담 신청</h1><p>방문과외라면 사는 지역(시·구)을 남길 말에 적어주세요.</p></div>
<div id="form"></div>${formShell(s, '조건만 남겨 주세요', [['전국 어디서나','방문·화상 모두 상담해요'],['경력과 수업 방식 먼저 안내','연결 전에 선생님 경력을 알려드려요'],['비용은 글로','교습비와 환불 기준을 미리 확인해요']], consultForm(s, TOPICS, GR))}<div style="margin-top:50px"></div>${steps}
<p class="note" style="margin-top:16px">전화: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a></p></div>` });
  return await writeSite(s, pages, extraCss);
};
