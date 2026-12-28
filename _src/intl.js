// intlschool.co.kr 빌드: 국제학교 입학 자격·학비 가이드 (규정과 비용 계산 중심)
globalThis.buildIntl = async (sj) => {
  const s = SITES.intl;
  const SCH = loadSchools(sj);
  const CR = sj.common_rules;
  const TOPICS = ['입학 자격 확인','학비·총비용 상담','입학 시험·인터뷰 대비','귀국 후 학교 선택','재학생 과목 과외'];
  const GR = ['유치·초등 저학년','초등 고학년','중학생','고등학생','기타'];
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const srcLinks = (arr) => [...new Set(arr)].map(u => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(host(u))}</a>`).join(', ');
  const hs = (x) => { const t = x.tuition; const last = t[t.length - 1]; return x.isJeju ? last.estimate_krw : last.krw; };
  const byHigh = [...SCH].sort((a, b) => hs(b) - hs(a));
  const maxHs = hs(byHigh[0]);
  const range = (k) => { const l = SCH.filter(x => x.typeKey === k); return [Math.min(...l.map(x => x.min)), Math.max(...l.map(x => x.max))]; };

  const extraCss = `
.checker{text-align:left;background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 40px 80px -40px rgba(10,40,30,.45)}
.checker h2{font-size:21px;margin-bottom:4px}
.checker .sub{font-size:14px;color:var(--sub);margin-bottom:18px}
.res-row .why{font-size:12.5px;color:var(--sub);margin-top:4px}
.res-row .why a{text-decoration:underline}
.pill.c{background:#eef2ff;color:#3b4fc4}
.stat3 .card{position:relative;overflow:hidden}
.stat3 .card:after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:var(--soft)}
.stat3 .card>*{position:relative;z-index:1}
.docs-list{list-style:none;display:grid;gap:10px;margin:18px 0 26px}
.docs-list li{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 16px;font-size:15px}
.docs-list li .ic{color:var(--brand)}
.hero .checker p.note{font-size:13px;margin-top:10px}
.q{margin-bottom:18px}.q b{display:block;font-size:15px;margin-bottom:8px}
.opts{display:flex;flex-wrap:wrap;gap:8px}
.opts label{border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:15px;cursor:pointer}
.opts input{display:none}
.opts label:has(input:checked){border-color:var(--brand);background:var(--soft);color:var(--brand);font-weight:700}
.result{display:none;margin-top:8px}
.result.show{display:block}
.res-row{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-top:1px solid var(--line)}
.res-row b{font-size:16px}.res-row p{font-size:13px;color:var(--sub)}
.pill{flex:none;align-self:center;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:700}
.pill.y{background:var(--soft);color:var(--brand)}.pill.m{background:#fff4e5;color:#b25e00}.pill.n{background:#f2f4f6;color:#6b7684}
.stat3 .card b{font-size:13px;color:var(--sub);font-weight:500;display:block}
.stat3 .card strong{font-size:26px;display:block;margin:4px 0}
.stat3 .card span{font-size:13px;color:var(--sub)}
.bars{display:grid;gap:8px}
.bar{display:grid;grid-template-columns:210px 1fr 110px;gap:12px;align-items:center;font-size:14px}
.bar i{display:block;height:14px;border-radius:7px;background:var(--brand)}
.bar.jeju i{background:#59b88f}
.bar em{font-style:normal;text-align:right;font-weight:700}
.calc{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.calc label{font-size:13px;font-weight:700;display:block;margin-bottom:4px}
.calc select,.calc input{width:100%;padding:12px;border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:15px}
.calc-out{background:var(--soft);border-radius:14px;padding:20px;margin-top:14px}
.calc-out strong{font-size:30px;color:var(--brand)}
@media(max-width:640px){.hero h1{font-size:32px}.bar{grid-template-columns:110px 1fr 80px;font-size:12px}.calc{grid-template-columns:1fr}}
`;

  const checker = `<div class="checker" id="checker"><h2>30초 입학 자격 확인</h2><p class="sub">세 가지만 고르면 유형별로 지원 가능성과 근거를 보여드려요.</p>
<div class="q"><b>1. 학생 국적</b><div class="opts"><label><input type="radio" name="nat" value="kr">한국 국적만</label><label><input type="radio" name="nat" value="dual">한국 + 외국 복수국적</label><label><input type="radio" name="nat" value="fr">외국 국적만</label></div></div>
<div class="q"><b>2. 학생 본인의 해외 거주 기간 (합계)</b><div class="opts"><label><input type="radio" name="yrs" value="0">3년 미만</label><label><input type="radio" name="yrs" value="3">3년 이상 (1,095일 이상)</label></div></div>
<div class="q"><b>3. 부모 중 외국 국적자가 있나요?</b><div class="opts"><label><input type="radio" name="par" value="n">없음</label><label><input type="radio" name="par" value="y">있음</label></div></div>
<div class="result" id="result"></div>
<p class="note">법령의 일반 원칙에 따른 안내이며 합격 여부를 판정하지 않습니다. 증빙 방식과 잔여석은 학교마다 다르니 학교에 꼭 확인하세요.</p></div>
<script>(function(){const box=document.getElementById('checker'),out=document.getElementById('result');
function row(n,p,c,t,w){return '<div class="res-row"><div><b>'+n+'</b><p>'+p+'</p>'+(w?'<p class="why">'+w+'</p>':'')+'</div><span class="pill '+c+'">'+t+'</span></div>'}
const L='<a href="/admission.html">근거 법령 보기</a>';
box.addEventListener('change',function(){const nat=(box.querySelector('[name=nat]:checked')||{}).value,yrs=(box.querySelector('[name=yrs]:checked')||{}).value,par=(box.querySelector('[name=par]:checked')||{}).value;if(!nat||!yrs||!par)return;
let h=row('제주 국제학교 4곳','해외 거주 조건과 내국인 비율 제한 없이 학교별로 선발합니다.','y','검토 가능','근거: 제주특별법 제228조(입학 자격은 학교장이 정함) · '+L);
h+=row('외국교육기관 2곳 (송도·대구)',nat==='fr'?'외국 국적 학생은 내국인 정원 비율과 별개로 지원합니다.':'해외 거주 조건은 없고, 내국인 정원 비율 안에서 선발합니다.',nat==='fr'?'y':'c',nat==='fr'?'검토 가능':'정원 비율 안에서 가능','근거: 경제자유구역 외국교육기관 특별법 제10조·시행령 제7조 제3항(내국인 정원의 30% 범위) · '+L);
let fc,ft,fp,fw;if(nat==='fr'){fc='y';ft='검토 가능';fp='외국인 학생은 별도 경로로 지원합니다.';fw='준비 서류: 여권, 성적표·재학증명(영문)'}else if(par==='y'){fc='m';ft='학교 확인 필요';fp='한국 국적 학생이라도 부모 중 외국인이 있으면 외국인 자녀 경로로 볼 수 있는지 학교마다 다르게 안내합니다.';fw='준비 서류: 부모 여권·국적 증빙, 가족관계 서류 · '+L}else if(yrs==='3'){fc='m';ft='추가 증빙 필요';fp='해외 거주 총 3년 요건으로 지원할 수 있습니다. 이 경로의 내국인은 정원의 30% 이내(교육규칙으로 최대 20%p 추가)입니다.';fw='준비 서류: 출입국사실증명(일수 계산), 해외 학교 성적표 · '+L}else{fc='n';ft='원칙상 어려움';fp='한국 국적만 있고 해외 거주가 3년 미만이면 원칙적으로 지원 대상이 아닙니다. 대덕특구 예외 등 학교별 특례는 따로 확인하세요.';fw='근거: 외국인학교 및 외국인유치원의 설립·운영에 관한 규정 제2조·제10조 · '+L}
h+=row('외국인학교 9곳 (서울·경기 등)',fp,fc,ft,fw);out.innerHTML=h+'<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="/contact.html?topic='+encodeURIComponent('입학 자격 확인')+'#form">이 결과로 상담받기</a><a class="btn line" href="/tuition.html">학비 계산하기</a></div>';out.classList.add('show');});})();</script>`;

  const pages = [];
  pages.push({ file:'index.html', path:'/', cls:'home', title:'국제학교 입학 자격과 학비 한눈에 | IntlSchool',
    desc:'한국 국적 학생이 국제학교에 갈 수 있는지 30초 만에 확인하고, 15개 학교의 2026년 수업료를 비교해 보세요. 법령 원문과 ISI 공시 기준.',
    body: HOME3.intl({ checker, range, manwon }), _old:`<section class="hero hero-split"><div class="wrap grid2"><div>
<span class="chip"><i class="dot"></i>법령 원문 기준 · 2026-12-25 확인</span>
<h1>우리 아이,<br><em>국제학교</em><br>갈 수 있을까?</h1>
<p class="lead">국적과 해외 거주 기간만으로 지원할 수 있는 학교 유형이 갈립니다. 자격을 먼저 확인하고, 그다음 학비를 계산해 보세요.</p>
<div class="hero-actions"><a class="btn line" href="/tuition.html">${icon('calc')}학비부터 계산하기</a><a class="btn line" href="/admission.html">${icon('file')}자격 규정 원문</a></div>
<div class="trust-line"><span>${icon('book')}초·중등교육법·외국인학교 규정</span><span>${icon('shield')}제주특별법·경제자유구역법</span></div></div>
<div>${checker}</div></div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h"><span class="eyebrow">Tuition 2026</span><h2>유형별 연간 수업료 범위</h2><p>2026년 기준 · 입학금·기숙사비·통학비 제외. 학교마다 기준(학교 안내·ISI 공시)과 통화가 달라요.</p></div>
<div class="grid g3 stat3">
<div class="card"><b>제주 국제학교 4곳</b><strong>${manwon(range('jeju')[0])}~${manwon(range('jeju')[1])}</strong><span>원화+달러, 1달러=1,400원 가정 합산</span></div>
<div class="card"><b>외국교육기관 2곳</b><strong>${manwon(range('fez')[0])}~${manwon(range('fez')[1])}</strong><span>ISI 2026 공시 대표값</span></div>
<div class="card"><b>외국인학교 9곳</b><strong>${manwon(range('foreign')[0])}~${manwon(range('foreign')[1])}</strong><span>ISI 2026 공시 대표값</span></div>
</div><p style="margin-top:20px"><a class="btn" href="/tuition.html">${icon('calc')}학교별 학비 비교와 1년 비용 계산 ${icon('arrow')}</a></p></div></section>
<section class="blk"><div class="wrap">${splitBlock({ imgFile:'docs.jpg', alt:'입학 서류를 준비하는 책상', eyebrow:'Documents', title:'자격이 되면,<br>서류가 다음입니다', lead:'외국인학교는 "해외 3년"을 날짜로 세는 방식(1,095일, 해외 학교 6학기 등)이 학교마다 다릅니다. 미리 발급해 두면 상담이 빨라져요.',
  extra:`<ul class="docs-list"><li>${icon('file')}출입국사실증명 (정부24·주민센터)</li><li>${icon('book')}최근 2~3년 성적표·재학증명 (영문)</li><li>${icon('globe')}학생·부모 여권 사본</li><li>${icon('pen')}영어 능력 자료 또는 학교 시험 일정</li></ul><a class="btn" href="/admission.html">입학 자격 총정리 ${icon('arrow')}</a>`, float:cap() })}</div></section>
<section class="blk alt"><div class="wrap"><div class="sec-h center"><span class="eyebrow">Guides</span><h2>지원 전에 꼭 보는 가이드</h2></div>
${featureCards([['users','입학 자격 총정리','해외 3년(1,095일) 계산법, 학교별 증빙 서류, 내국인 정원 비율을 법령 조문으로 정리했어요.','/admission.html','자격 규정 보기'],['calc','학비 비교와 1년 비용','15개교 고등 과정 수업료를 줄 세우고, 환율·기숙사비를 넣어 계산해 볼 수 있어요.','/tuition.html','계산기 열기'],['award','국내 학력 인정','국내 중·고·대학으로 돌아올 때 문제가 되는 학교와 이수해야 할 과목을 표로 보여드려요.','/recognition.html','인정 기준 보기']])}</div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">How we work</span><h2>이 가이드는 이렇게 만듭니다</h2></div>
${featureCards([['book','법령 원문 대조','입학 자격은 초·중등교육법, 외국인학교 규정, 제주특별법, 경제자유구역 특별법 원문으로 확인합니다.'],['file','공시 숫자 그대로','학비는 학교 공식 안내와 ISI 공시를 쓰고, 가정을 넣은 계산은 따로 표시합니다. 공개되지 않은 비용을 0원으로 치지 않아요.'],['shield','두 번 검토','조사와 별도로 독립 검토를 거쳐 113개 항목을 대조했습니다. 기준일 2026-12-25.']])}</div></section>
<section class="blk tight"><div class="wrap">${ctaBlock('자격은 확인했는데 준비가 막막하다면', '학교 선택부터 입학 시험·인터뷰, 영어 준비까지 상담해 드려요. 학교 입학처를 대신하거나 합격을 약속하지는 않아요.', '입학 상담 신청', 'hall.jpg')}</div></section>`,
    jsonld:[{ '@context':'https://schema.org','@type':'WebSite',name:s.name,url:s.origin + '/' }] });

  // 입학 자격
  const foreignList = SCH.filter(x => x.typeKey === 'foreign');
  pages.push({ file:'admission.html', path:'/admission.html', title:'국제학교 입학 자격 총정리: 해외 3년(1,095일), 내국인 비율 | IntlSchool',
    desc:'제주 국제학교, 외국교육기관, 외국인학교의 한국 학생 입학 자격을 법령 조문으로 정리하고, 외국인학교 9곳의 해외 거주 증빙 기준을 비교했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 입학 자격</div><div class="page-head"><h1>국제학교 입학 자격 총정리</h1><p>"국제학교"라는 이름보다 학교의 법적 유형이 먼저입니다.</p><div class="meta">기준일 2026-12-25 · 법령 원문 기준</div></div><div class="prose">
<h2>한 줄 요약</h2><ul><li><b>제주 국제학교</b>: 한국 국적이어도 해외 거주 조건 없이 지원 가능</li><li><b>외국교육기관</b>(송도 채드윅, 대구국제학교): 해외 거주 조건 없음, 내국인 정원 비율 안에서 선발</li><li><b>외국인학교</b>: 한국 국적 학생은 원칙적으로 본인의 해외 거주 총 3년 이상</li></ul>
<h2>외국인학교: 해외 3년 요건</h2><p>${esc(V(CR.foreign_school))}</p><p class="src">출처: ${srcLinks(CR.foreign_school.sources)}</p>
<h3>학교별 증빙 기준 (학교 공식 안내 기준)</h3>
<table><tr><th>학교</th><th>안내 내용</th></tr>${foreignList.map(x => `<tr><td>${esc(x.ko)}</td><td>${esc(x.admission.replace(/^조건부 가능\.\s*/, ''))}</td></tr>`).join('')}</table>
<p class="src">"3년"을 날짜로 세는 방식(1,095일 이상, 해외 학교 6학기 등)은 학교마다 다르게 안내합니다. 출입국사실증명을 미리 발급받아 일수를 세어 보세요.</p>
<h2>외국교육기관: 정원 비율</h2><p>${esc(V(CR.fez))}</p><p class="src">출처: ${srcLinks(CR.fez.sources)}</p>
<h2>제주 국제학교: 학교장이 정함</h2><p>${esc(V(CR.jeju))}</p><p class="src">출처: ${srcLinks(CR.jeju.sources)}</p>
<h2>서류 준비 체크리스트</h2><ul><li>출입국사실증명 (정부24 또는 주민센터, 외국인학교 지원 시)</li><li>최근 2~3년 학교 성적표와 재학증명 (영문)</li><li>여권 사본 (학생, 필요 시 부모)</li><li>영어 능력 자료 또는 학교 자체 시험 일정 확인</li><li>추천서 양식이 있는지 학교 입학처에 확인</li></ul>
<div class="callout">자격이 있어도 잔여석이 없으면 입학할 수 없습니다. 학년별 대기 상황은 학교 입학처에 직접 문의하세요.</div></div>
${ctaBlock('우리 아이 경우가 애매하다면', '복수국적, 부모 국적, 해외 학교 학기 수처럼 경계에 있는 경우를 같이 정리해 드려요.', '입학 자격 상담')}</div>` });

  // 학비
  const opts = SCH.map((x, i) => `<option value="${i}">${esc(x.ko)}</option>`).join('');
  const calcData = SCH.map(x => ({ n: x.ko, j: x.isJeju, t: x.tuition.map(t => ({ g: t.grade, k: t.krw, u: t.usd || 0 })) }));
  pages.push({ file:'tuition.html', path:'/tuition.html', title:'국제학교 학비 비교 2026: 15개교 수업료와 총비용 계산기 | IntlSchool',
    desc:'제주 국제학교·외국교육기관·외국인학교 15곳의 2026년 연간 수업료를 고등 과정 기준으로 비교하고, 환율과 기숙사비를 넣어 1년 총비용을 계산해 보세요.',
    body:`<div class="wrap"><div class="crumb"><a href="/">홈</a> › 학비 비교</div><div class="page-head"><h1>국제학교 학비 비교 2026</h1><p>고등 과정(가장 높은 학년) 연간 수업료 기준으로 줄 세웠습니다.</p><div class="meta">기준일 2026-12-25 · 제주는 학교 공식 2026/27 안내, 나머지는 ISI 2026 공시</div></div>
<div class="card"><div class="bars">${byHigh.map(x => `<div class="bar ${x.isJeju ? 'jeju' : ''}"><span>${esc(x.ko)}</span><i style="width:${Math.round(hs(x) / maxHs * 100)}%"></i><em>${manwon(hs(x))}</em></div>`).join('')}</div>
<p class="note" style="margin-top:12px">연한 초록은 제주 국제학교(원화+달러를 1달러=1,400원으로 가정해 합산, 실제 환율 아님). 입학금, 기숙사비, 통학·급식비 제외.</p></div>
<section class="blk"><div class="sec-h"><h2>1년 총비용 계산기</h2><span>내 상황에 맞게 숫자를 바꿔 보세요</span></div><div class="card">
<div class="calc"><div><label for="cs">학교</label><select id="cs">${opts}</select></div><div><label for="cg">학년</label><select id="cg"></select></div>
<div><label for="cx">환율 (원/달러, 제주만 해당)</label><input id="cx" type="number" value="1400" step="10"></div><div><label for="cb">기숙사·통학 등 추가 비용 (원)</label><input id="cb" type="number" value="0" step="100000"></div></div>
<div class="calc-out"><div class="note">예상 1년 비용</div><strong id="co">-</strong><div class="note" id="cd"></div></div>
<p class="note" style="margin-top:10px">기숙사비 예: 브랭섬홀 아시아 주중 기숙사 2026/27 ${won(17192000)} (학교 공식 등록금 안내 PDF). 다른 학교 기숙사비는 학교 안내에서 확인해 넣으세요.</p></div></section>
<script>(function(){const D=${JSON.stringify(calcData)};const s=document.getElementById('cs'),g=document.getElementById('cg'),x=document.getElementById('cx'),b=document.getElementById('cb'),o=document.getElementById('co'),d=document.getElementById('cd');
function fill(){const sc=D[s.value];g.innerHTML=sc.t.map((t,i)=>'<option value="'+i+'">'+t.g+'</option>').join('');calc()}
function calc(){const sc=D[s.value],t=sc.t[g.value||0],r=+x.value||0,e=+b.value||0;const tot=t.k+t.u*r+e;o.textContent=Math.round(tot).toLocaleString('ko-KR')+'원';d.textContent=sc.j?('원화 '+t.k.toLocaleString('ko-KR')+'원 + '+t.u.toLocaleString('en-US')+'달러 × '+r+'원'+(e?' + 추가 '+e.toLocaleString('ko-KR')+'원':'')):('ISI 공시 수업료 '+t.k.toLocaleString('ko-KR')+'원'+(e?' + 추가 '+e.toLocaleString('ko-KR')+'원':''))}
s.addEventListener('change',fill);[g,x,b].forEach(el=>el.addEventListener('input',calc));g.addEventListener('change',calc);fill();})();</script>
<section class="blk"><div class="sec-h"><h2>학교별 수업료 표</h2></div><div class="tablewrap"><table class="data"><thead><tr><th>학교</th><th>유형</th><th>학년(학교급)별 연간 수업료</th><th>출처</th></tr></thead><tbody>
${SCH.map(x => `<tr><td><b>${esc(x.ko)}</b></td><td>${esc(x.typeShort)}</td><td>${x.tuition.map(t => esc(t.grade) + ' ' + (x.isJeju ? won(t.krw) + '+' + Number(t.usd).toLocaleString('en-US') + '달러' : won(t.krw))).join('<br>')}</td><td class="note">${srcLinks(x.tuitionSrc)}</td></tr>`).join('')}
</tbody></table></div></section>
<div class="narrow prose"><h2>숫자를 볼 때 주의할 점</h2><ul><li>ISI 공시 금액은 학교급(유·초·중·고) 대표값이라 학년별 실제 청구액과 다를 수 있습니다.</li><li>${esc(V(CR.difference_kis))}</li><li>한국국제학교 제주캠퍼스 금액은 두 학기를 합한 값입니다.</li><li>제주 학교의 달러 부분은 실제 납부 시점 환율에 따라 원화 부담이 달라집니다.</li></ul></div>
${ctaBlock('학비 대비 어떤 학교가 맞을지 고민이라면', '예산과 희망 교육과정을 알려주시면 현실적인 선택지를 같이 정리해 드려요.')}</div>` });

  // 학력 인정
  pages.push({ file:'recognition.html', path:'/recognition.html', title:'국제학교 국내 학력 인정: 어느 학교가 인정되나 | IntlSchool',
    desc:'국제학교를 다니다 국내 중·고등학교나 대학으로 진학할 때 필요한 학력 인정 기준을 유형별로 정리하고 15개교의 인정 상태를 표로 비교했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 국내 학력 인정</div><div class="page-head"><h1>국내 학력 인정, 왜 중요할까요</h1><p>국제학교를 졸업했는데 국내에서는 중졸·고졸로 인정되지 않는 경우가 있습니다. 국내 학교나 대학 진학 가능성이 있다면 입학 전에 확인하세요.</p><div class="meta">기준일 2026-12-25</div></div><div class="prose">
<h2>유형별 기준</h2><h3>제주 국제학교</h3><p>${esc(V(CR.recognition_jeju))}</p><h3>외국교육기관</h3><p>${esc(V(CR.recognition_fez))}</p><h3>외국인학교</h3><p>${esc(V(CR.recognition_foreign))}</p>
<p class="src">출처: ${srcLinks([...CR.recognition_jeju.sources, ...CR.recognition_fez.sources, ...CR.recognition_foreign.sources])}</p>
<h2>15개교 인정 상태</h2><table><tr><th>학교</th><th>유형</th><th>국내 학력 인정</th></tr>${SCH.map(x => `<tr><td>${esc(x.ko)}</td><td>${esc(x.typeShort)}</td><td>${esc(x.recognition)}</td></tr>`).join('')}</table>
<div class="callout">"인정 학교"에 다녀도 국어·사회 등 인정 과정을 실제로 이수해야 개인별로 인정됩니다. 외국인학교 명단은 교육부 2023년 답변 기준이며 2026년 변경 여부는 확인되지 않았습니다. 학교와 관할 교육청에 확인하세요.</div>
<h2>인정되지 않으면 어떻게 하나요</h2><p>국내 상급학교 진학이 필요하면 검정고시로 학력을 따로 취득하는 방법이 있습니다. 해외 대학 진학만 목표라면 국내 학력 인정보다 학교의 해외 인증과 교육과정(IB, AP 등)이 더 중요합니다.</p></div>
${ctaBlock('국내·해외 진학 방향이 고민이라면', '아이의 진학 목표에 맞춰 학교 유형과 과목 준비를 같이 정리해 드려요.')}</div>` });

  pages.push({ file:'about.html', path:'/about.html', title:'자료 기준과 운영 안내 | IntlSchool',
    desc:'IntlSchool이 입학 자격과 학비 정보를 어디서 가져오고 어떻게 검토하는지, 누가 운영하는지 안내합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 자료 기준</div><div class="page-head"><h1>자료 기준과 운영 안내</h1></div><div class="prose">
<h2>자료 출처</h2><ul><li>입학 자격·학력 인정: 국가법령정보센터 법령 원문, 한국연구재단 ISI 안내, 교육부 자료</li><li>학비: 제주 국제학교 공식 2026/27 학비 안내, ISI 2026년 공시</li></ul>
<h2>계산 방식</h2><p>제주 국제학교의 달러 수업료는 비교를 위해 1달러=1,400원으로 가정해 더했습니다. 실제 환율이 아니며 계산기에서 바꿀 수 있습니다.</p>
<h2>검토</h2><p>2026년 12월, 자료 조사와 별도로 독립 검토를 거쳐 113개 항목을 대조했습니다. 틀린 2개 항목을 고쳤고 확인되지 않은 항목은 표시했습니다.</p>
<h2>운영</h2><p>운영 ${OPERATOR} · 상담 ${PHONE}. 국제학교 입학 준비와 과목 과외 상담을 합니다. 학교 입학처가 아니며 합격을 약속하지 않습니다.</p>
<h2>정정 요청</h2><p>틀린 정보는 <a href="/contact.html">상담 신청</a>이나 전화로 알려주세요.</p></div></div>` });
  pages.push({ file:'contact.html', path:'/contact.html', title:'국제학교 입학 상담 신청 | IntlSchool',
    desc:'국적, 해외 거주 기간, 학년을 남겨주시면 지원 가능한 학교와 비용, 준비할 것을 정리해 연락드립니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 입학 상담</div><div class="page-head"><h1>입학 상담 신청</h1><p>국적, 해외 거주 기간, 희망 학교를 남겨주시면 더 정확하게 안내할 수 있어요.</p></div>
<div id="form"></div>${formShell(s, '자격·비용·준비, 한 번에 정리해 드려요', [['지원 가능 유형 확인','국적·해외 거주 기간으로 갈 수 있는 학교를 먼저 걸러요'],['비용 정리','희망 학교의 수업료와 추가 비용을 정리해요'],['준비 순서','입학 시험·인터뷰·영어 준비 계획을 알려드려요']], consultForm(s, TOPICS, GR))}<div style="margin-top:50px"></div>
${processSteps([['신청','학년과 상황을 남겨주세요'],['자격 확인','국적·거주 기간으로 가능한 유형을 확인해요'],['비용 정리','희망 학교의 학비와 추가 비용을 정리해요'],['준비','입학 시험·인터뷰·영어 준비를 도와드려요']])}
<p class="note" style="margin-top:16px">전화: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a></p></div>` });

  return await writeSite(s, pages, extraCss);
};
