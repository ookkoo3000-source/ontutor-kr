// 국제학교.kr 빌드: 전 세계 국제학교 찾기 (학교 프로필 중심)
globalThis.buildKukje = async (sj) => {
  const s = SITES.kukje;
  const SCH = loadSchools(sj);
  const CR = sj.common_rules;
  const TOPICS = ['국제학교 입학 준비','학교 선택 상담','입학 시험·인터뷰 대비','재학생 과목 과외','기타'];
  const GR = ['유치·초등 저학년','초등 고학년','중학생','고등학생','기타'];
  const ruleText = { jeju: V(CR.jeju), fez: V(CR.fez), foreign: V(CR.foreign_school) };
  const recogText = { jeju: V(CR.recognition_jeju), fez: V(CR.recognition_fez), foreign: V(CR.recognition_foreign) };
  const ruleSrc = { jeju: CR.jeju.sources, fez: CR.fez.sources, foreign: CR.foreign_school.sources };
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const srcLinks = (arr) => [...new Set(arr)].map(u => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(host(u))}</a>`).join(', ');
  const typeOrder = ['jeju','fez','foreign'];
  const typeLabel = { jeju:'제주 국제학교 (4곳)', fez:'경제자유구역 외국교육기관 (2곳)', foreign:'외국인학교 (9곳)' };

  const extraCss = `
.hero h1{font-weight:900}
.hero-photo .bg{background-image:url(/assets/img/hero.jpg);background-position:70% center}
.regions{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.regions a,.regions span{display:block;border-radius:18px;padding:22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#fff}
.regions b{display:block;font-size:18px;font-family:var(--fh)}
.regions em{font-style:normal;font-size:13px;color:rgba(255,255,255,.55)}
.regions a{background:var(--accent);color:var(--deep);border-color:var(--accent)}
.regions a em{color:var(--deep);opacity:.75}
.filters{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;align-items:center}
.filters select{padding:12px 14px;border:1.5px solid var(--line);background:#fff;font-family:inherit;font-size:14.5px;border-radius:12px}
@media(max-width:980px){.regions{grid-template-columns:repeat(2,1fr)}}
.hero-find{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:8px;background:#fff;padding:8px;border-radius:18px;max-width:720px;box-shadow:0 30px 60px -30px rgba(0,0,0,.6);margin-bottom:22px}
.hero-find select{border:0;background:#f5f6f8;border-radius:12px;padding:14px;font-family:inherit;font-size:15px;color:var(--ink)}
.hero-find .btn{background:var(--accent);color:var(--deep);box-shadow:none}
.hero-actions2{display:flex;gap:18px;flex-wrap:wrap;font-size:15px}
.hero-actions2 a{color:#fff;text-decoration:underline;text-underline-offset:4px;opacity:.9}
.cmp{display:inline-flex;vertical-align:middle;margin-right:10px;cursor:pointer}
.cmp input{position:absolute;opacity:0}
.cmp i{width:20px;height:20px;border:2px solid var(--line);border-radius:6px;display:inline-block;background:#fff;transition:.15s}
.cmp input:checked+i{background:var(--brand2);border-color:var(--brand2);box-shadow:inset 0 0 0 3px #fff}
.cmp-bar{position:fixed;left:50%;bottom:24px;transform:translate(-50%,160%);z-index:70;background:var(--deep);color:#fff;border-radius:18px;padding:12px 12px 12px 22px;display:flex;align-items:center;gap:16px;box-shadow:0 20px 50px -10px rgba(0,0,0,.5);transition:.3s;max-width:calc(100% - 24px)}
.cmp-bar{opacity:0;pointer-events:none}.cmp-bar.on{transform:translate(-50%,0);opacity:1;pointer-events:auto}
.cmp-bar b{color:var(--accent);font-size:18px}
.cmp-bar span{font-size:13px;opacity:.7;margin-left:8px}
.cmp-bar .cmp-clear{font-size:13px;opacity:.7;cursor:pointer;text-decoration:underline}
.cmp-bar .btn{padding:11px 18px;font-size:14px;background:var(--accent);color:var(--deep);box-shadow:none}
.cmp-bar .btn:disabled{opacity:.45;cursor:default}
.cmp-box{position:fixed;inset:0;background:rgba(10,15,30,.6);z-index:90;display:flex;align-items:center;justify-content:center;padding:20px}
.cmp-box[hidden]{display:none}
.cmp-in{background:#fff;border-radius:24px;padding:28px;max-width:1000px;width:100%;max-height:90vh;overflow:auto}
.cmp-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.cmp-x{border:0;background:var(--soft);width:38px;height:38px;border-radius:50%;font-size:16px;cursor:pointer}
.cmp-t{overflow-x:auto;margin-bottom:12px}
.cmp-t table{width:100%;border-collapse:collapse;font-size:14.5px;min-width:560px}
.cmp-t th,.cmp-t td{padding:12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.cmp-t td:first-child{color:var(--sub);width:120px;font-size:13px}
.cmp-t th a{color:var(--brand);text-decoration:underline}
.school-nav{position:sticky;top:72px;z-index:20;background:rgba(251,248,242,.92);backdrop-filter:blur(10px);display:flex;gap:6px;overflow-x:auto;padding:12px 0;margin:24px 0 0;border-bottom:1px solid var(--line)}
.school-nav a{flex:none;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:600;color:var(--sub);background:#fff;border:1px solid var(--line)}
.school-nav a:hover{color:var(--brand);border-color:var(--brand)}
@media(max-width:640px){.hero-find{grid-template-columns:1fr 1fr}.hero-find select:nth-child(3){grid-column:1/3}.hero-find .btn{grid-column:1/3;justify-content:center}.cmp-bar span{display:none}.cmp-bar{bottom:70px}}
.filters .count{align-self:center;font-size:13px;color:var(--sub)}
table.data td a.nm{font-weight:700;color:var(--brand);text-decoration:underline;text-underline-offset:3px}
table.data td small{display:block;color:var(--sub);font-size:12px}
.tag{display:inline-block;font-size:12px;padding:3px 10px;border:1px solid var(--line);margin:2px 2px 0 0;background:#fff;border-radius:999px;font-weight:600}
.tag.t-jeju{border-color:#b8743f;color:#8a5528}.tag.t-fez{border-color:#3d6b8f;color:#2f5674}.tag.t-foreign{border-color:#5f6b3d;color:#4a542e}
.typecards .card h3{font-size:19px;margin-bottom:6px;color:var(--brand)}
.typecards .card p{font-size:14px;color:var(--sub)}
.profile-sum{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);background:#fff;border-radius:18px;overflow:hidden;margin-top:-80px;position:relative;z-index:2;box-shadow:0 30px 60px -36px rgba(10,20,50,.35)}
.profile-sum div{padding:16px 18px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.profile-sum div b{display:block;font-size:12px;color:var(--sub);font-weight:500;margin-bottom:2px}
.profile-sum div span{font-weight:700}
.side-box{border-radius:18px;background:var(--soft);padding:24px;margin:30px 0}
.p-school .page-head{padding-bottom:120px}
@media(max-width:640px){.profile-sum{grid-template-columns:1fr 1fr}}
`;

  const schoolRow = (x, cmp) => `<tr data-city="${esc(x.city)}" data-type="${x.typeKey}" data-cur="${esc(x.curriculum)}" data-slug="${x.slug}">
<td class="t-main">${cmp ? `<label class="cmp" title="비교에 담기"><input type="checkbox" value="${x.slug}"><i></i></label>` : ''}<a class="nm" href="/korea/${x.slug}.html">${esc(x.ko)}</a><small>${esc(x.en)}</small></td>
<td data-label="지역">${esc(x.region)}</td><td data-label="유형"><span class="tag t-${x.typeKey}">${esc(x.typeShort)}</span></td>
<td data-label="교육과정">${esc(x.curriculum)}</td><td data-label="학년">${esc(x.grades)}</td>
<td data-label="연간 수업료"><div>${manwon(x.min)}${x.min !== x.max ? ' ~ ' + manwon(x.max) : ''}${x.isJeju ? '<small>원화+달러 합산 추정</small>' : '<small>ISI 2026 공시</small>'}</div></td></tr>`;
  const cmpData = Object.fromEntries(SCH.map(x => [x.slug, { ko:x.ko, en:x.en, region:x.region, type:x.type, cur:x.curriculum, grades:x.grades, boarding:x.boarding, tui:`${manwon(x.min)}${x.min !== x.max ? ' ~ ' + manwon(x.max) : ''}`, tuiNote:x.isJeju ? '원화+달러, 1달러=1,400원 가정 합산(2026/27 학교 안내)' : 'ISI 2026 공시 대표값', adm:x.admission, rec:x.recognition }]));
  const cities = [...new Set(SCH.map(x => x.city))];
  const filterHtml = `<div class="filters"><select id="fCity"><option value="">지역 전체</option>${cities.map(c => `<option>${c}</option>`).join('')}</select>
<select id="fType"><option value="">유형 전체</option><option value="jeju">제주 국제학교</option><option value="fez">외국교육기관</option><option value="foreign">외국인학교</option></select>
<select id="fCur"><option value="">교육과정 전체</option><option value="IB">IB</option><option value="미국식">미국식·AP</option><option value="영국식">영국식·IGCSE</option></select><span class="count" id="fCount"></span></div>`;
  const filterJs = `<script>(function(){const c=document.getElementById('fCity'),t=document.getElementById('fType'),u=document.getElementById('fCur'),n=document.getElementById('fCount');function f(){let k=0;document.querySelectorAll('#schoolTable tbody tr').forEach(r=>{const ok=(!c.value||r.dataset.city===c.value)&&(!t.value||r.dataset.type===t.value)&&(!u.value||r.dataset.cur.indexOf(u.value)>-1);r.style.display=ok?'':'none';if(ok)k++});n.textContent='검색 결과 '+k+'곳';}[c,t,u].forEach(e=>e.addEventListener('change',f));f();
const hf=document.getElementById('heroFind');if(hf)hf.addEventListener('submit',e=>{e.preventDefault();c.value=hf.hCity.value;t.value=hf.hType.value;u.value=hf.hCur.value;f();document.getElementById('schools').scrollIntoView({behavior:'smooth'});});
const D=${JSON.stringify(cmpData)};const bar=document.getElementById('cmpBar'),box=document.getElementById('cmpBox'),sel=[];
function upd(){bar.classList.toggle('on',sel.length>0);bar.querySelector('b').textContent=sel.length;bar.querySelector('span').textContent=sel.map(s=>D[s].ko).join(', ');bar.querySelector('button').disabled=sel.length<2;}
document.querySelectorAll('.cmp input').forEach(i=>i.addEventListener('change',()=>{if(i.checked){if(sel.length>=3){i.checked=false;alert('한 번에 3곳까지 비교할 수 있어요.');return}sel.push(i.value)}else sel.splice(sel.indexOf(i.value),1);upd();}));
const rows=[['영문명','en'],['지역','region'],['학교 유형','type'],['교육과정','cur'],['학년','grades'],['기숙사','boarding'],['연간 수업료','tui'],['수업료 기준','tuiNote'],['한국 학생 입학','adm'],['국내 학력 인정','rec']];
bar.querySelector('button').addEventListener('click',()=>{box.querySelector('.cmp-t').innerHTML='<table><thead><tr><th></th>'+sel.map(s=>'<th><a href="/korea/'+s+'.html">'+D[s].ko+'</a></th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td>'+sel.map(s=>'<td>'+(D[s][r[1]]||'-')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';box.hidden=false;document.body.style.overflow='hidden';});
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.cmp-x')){box.hidden=true;document.body.style.overflow='';}});
bar.querySelector('.cmp-clear').addEventListener('click',()=>{sel.length=0;document.querySelectorAll('.cmp input').forEach(i=>i.checked=false);upd();});})();</script>`;
  const table = (list, cmp) => `<div class="tablewrap"><table class="data resp"${cmp ? ' id="schoolTable"' : ''}><thead><tr><th>학교${cmp ? ' <small style="font-weight:500">(체크하면 비교)</small>' : ''}</th><th>지역</th><th>유형</th><th>교육과정</th><th>학년</th><th>연간 수업료</th></tr></thead><tbody>${list.map(x => schoolRow(x, cmp)).join('')}</tbody></table></div>`;
  const cmpUi = `<div class="cmp-bar" id="cmpBar"><div><b>0</b>곳 선택 <span></span></div><a class="cmp-clear">비우기</a><button class="btn" disabled>나란히 비교하기</button></div>
<div class="cmp-box" id="cmpBox" hidden><div class="cmp-in"><div class="cmp-h"><h3>선택한 학교 비교</h3><button class="cmp-x" aria-label="닫기">✕</button></div><div class="cmp-t"></div><p class="note">수업료는 기준(학교 안내 또는 ISI 공시)과 통화가 달라 단순 비교에 주의하세요. 입학금·기숙사비·통학비 제외.</p><a class="btn" href="/contact.html?topic=${encodeURIComponent('학교 선택 상담')}#form">이 학교들로 상담받기 ${icon('arrow')}</a></div></div>`;

  const pages = [];
  // 홈
  pages.push({ file:'index.html', path:'/', cls:'home', title:'국제학교.kr | 전 세계 국제학교 찾기, 공식 자료로 비교',
    desc:'한국 국제학교·외국인학교·외국교육기관 15곳의 위치, 교육과정, 학년, 2026년 수업료와 한국 학생 입학 조건을 공식 자료 기준으로 정리했습니다.',
    body:`<section class="hero hero-photo"><div class="bg"></div>${cap('연출 이미지 · 실제 학교가 아닙니다')}<div class="wrap"><span class="chip"><i class="dot"></i>자료 기준일 2026-12-25</span>
<h1>국제학교,<br>공식 자료로 비교하세요</h1>
<p class="lead">학비, 교육과정, 한국 학생 입학 조건. 학교 공식 안내와 교육부·한국연구재단(ISI) 공시를 바탕으로 15개 학교를 한곳에 정리했습니다.</p>
<form class="hero-find" id="heroFind"><select name="hCity" aria-label="지역"><option value="">지역 전체</option>${cities.map(c => `<option>${c}</option>`).join('')}</select><select name="hType" aria-label="유형"><option value="">유형 전체</option><option value="jeju">제주 국제학교</option><option value="fez">외국교육기관</option><option value="foreign">외국인학교</option></select><select name="hCur" aria-label="교육과정"><option value="">교육과정 전체</option><option value="IB">IB</option><option value="미국식">미국식·AP</option><option value="영국식">영국식·IGCSE</option></select><button class="btn" type="submit">${icon('search')}학교 찾기</button></form>
<div class="hero-actions2"><a href="/guide/types.html">한국 학생은 어느 학교에 갈 수 있나요?</a><a href="/contact.html">입학 상담 신청</a></div>
<div class="trust-line"><span>${icon('shield')}학교 공식 안내</span><span>${icon('file')}ISI 2026 공시</span><span>${icon('book')}법령 원문 대조</span></div></div></section>
<div class="wrap" style="margin-top:-58px"><div class="stats-band reveal">
<div><strong>15곳</strong><span>정리한 한국 국제학교</span><small>제주 4 · 외국교육기관 2 · 외국인학교 9</small></div>
<div><strong>3가지</strong><span>법적 유형</span><small>유형마다 입학 조건이 달라요</small></div>
<div><strong>113개</strong><span>독립 검토한 항목</span><small>2026년 12월 대조</small></div>
<div><strong>2026</strong><span>학비 기준 연도</span><small>모든 숫자에 출처 링크</small></div></div></div>
<section class="blk" id="schools"><div class="wrap"><div class="sec-h"><span class="eyebrow">School finder</span><h2>한국의 국제학교 15곳</h2><p>지역, 유형, 교육과정으로 좁혀 보세요. 학교명을 누르면 상세 정보와 출처가 나옵니다.</p></div>
${filterHtml}${table(SCH, true)}${cmpUi}
<p class="note" style="margin-top:12px">제주 4곳은 원화와 달러를 함께 내는 구조라 비교를 위해 1달러=1,400원으로 가정해 더했습니다(실제 환율 아님). 나머지는 ISI 2026년 공시 수업료 대표값입니다. 입학금·기숙사비·통학비는 빠져 있습니다.</p></div></section>
<section class="blk alt"><div class="wrap">${splitBlock({ imgFile:'family.jpg', alt:'국제학교 자료를 함께 살펴보는 가족', eyebrow:'Before you apply', title:'학교 이름보다<br>유형이 먼저입니다', lead:'모두 "국제학교"처럼 들리지만 근거 법이 달라서 한국 학생이 지원할 수 있는 조건이 다릅니다.',
  ticks:[['제주 국제학교 4곳','한국 국적도 해외 거주 조건 없이 지원, 과정을 마치면 국내 학력 인정'],['외국교육기관 2곳','송도·대구. 해외 거주 조건은 없고 내국인 정원 비율 안에서 선발'],['외국인학교 9곳','한국 국적은 원칙적으로 해외 거주 총 3년 이상, 학력 인정은 학교마다 다름']],
  extra:`<a class="btn" href="/guide/types.html">유형별 차이 자세히 보기 ${icon('arrow')}</a>`,
  float:`<div class="float f-br"><div class="icon-box">${icon('book')}</div><div>근거 법령<b>3개 법 원문 확인</b></div></div>` })}</div></section>
<section class="blk dark"><div class="wrap"><div class="sec-h"><span class="eyebrow">Coverage</span><h2>지금은 한국 15곳을 정리했어요</h2><p>한국에 있는 국제학교·외국인학교 전체가 아니라, 공식 자료로 학비와 입학 조건을 확인할 수 있었던 15곳이에요. 다른 학교와 다른 나라는 같은 기준(공식 자료, 기준일, 출처)으로 확인이 끝난 곳만 추가하고, 추가한 날짜를 이 자리에 적어요.</p></div>
<div class="regions reveal"><a href="/korea/"><b>한국</b><em>정리한 15곳 보기 →</em></a></div></div></section>
<section class="blk"><div class="wrap"><div class="sec-h center"><span class="eyebrow">Our principles</span><h2>이 사이트의 자료 원칙</h2></div>
${featureCards([['shield','출처를 밝힌 숫자만','학비와 입학 조건은 학교 공식 안내, ISI 공시, 법령 원문을 우선으로 쓰고, 공식 자료에 없는 항목은 어느 자료인지 밝혀 둡니다.'],['clock','기준일 표기','모든 숫자에 기준 연도를 적습니다. 학교 사정으로 바뀔 수 있어 지원 전 학교 확인을 권합니다.'],['award','홍보 대가 없음','학교로부터 돈을 받고 순위를 매기지 않습니다. 순위나 추천 문구를 쓰지 않습니다.']])}
${ctaBlock('어느 학교가 우리 아이에게 맞을까요?', '학년, 해외 거주 기간, 원하는 교육과정을 알려주시면 지원 가능한 학교와 준비할 것을 정리해 드려요.', '입학 상담 신청', 'library.jpg')}</div></section>
${filterJs}`,
    jsonld:[{ '@context':'https://schema.org','@type':'WebSite',name:s.name,url:s.origin + '/' }] });

  // 한국 목록
  pages.push({ file:'korea/index.html', path:'/korea/', title:'한국 국제학교 15곳 목록 | 지역·유형·학비 비교 - 국제학교.kr',
    desc:'제주 국제학교 4곳, 경제자유구역 외국교육기관 2곳, 서울·경기·대전·인천 외국인학교 9곳의 교육과정과 2026년 수업료를 유형별로 정리했습니다.',
    body:`<div class="wrap"><div class="crumb"><a href="/">홈</a> › 한국</div><div class="page-head"><div class="kicker">KOREA</div><h1>한국 국제학교 15곳</h1><p>유형별로 나눠 정리했습니다. 같은 "국제학교"라도 법적 유형에 따라 한국 학생 입학 조건이 다릅니다.</p><div class="meta">기준일 2026-12-25</div></div>
${typeOrder.map(k => `<section class="blk" style="padding-top:10px"><div class="sec-h"><h2>${typeLabel[k]}</h2></div><div class="tablewrap"><table class="data resp"><thead><tr><th>학교</th><th>지역</th><th>유형</th><th>교육과정</th><th>학년</th><th>연간 수업료</th></tr></thead><tbody>${SCH.filter(x => x.typeKey === k).map(x => schoolRow(x)).join('')}</tbody></table></div>
<p class="note" style="margin-top:8px">한국 학생 입학 조건: ${({ jeju:'해외 거주 조건과 내국인 비율 제한이 없고 학교별로 선발합니다.', fez:'해외 거주 조건은 없고, 내국인은 학생 정원의 30% 범위(교육규칙으로 최대 20%p 추가)에서 받습니다.', foreign:'한국 국적 학생은 원칙적으로 학생 본인의 해외 거주 기간이 총 3년 이상이어야 합니다. 학교마다 증빙 방식이 다릅니다.' })[k]} <a href="/guide/types.html" style="text-decoration:underline">자세히</a></p></section>`).join('')}
${ctaBlock('학교 선택이 고민되시나요?', '해외 거주 기간과 학년을 알려주시면 지원 가능한 유형부터 정리해 드려요.')}</div>` });

  // 학교 프로필
  for (const x of SCH) {
    const same = SCH.filter(y => y.typeKey === x.typeKey && y.slug !== x.slug);
    const tuiRows = x.tuition.map(t => x.isJeju
      ? `<tr><td>${esc(t.grade)}</td><td>${won(t.krw)} + ${Number(t.usd).toLocaleString('en-US')}달러</td><td>${won(t.estimate_krw)}</td></tr>`
      : `<tr><td>${esc(t.grade)}</td><td>${won(t.krw)}</td></tr>`).join('');
    const tuiHead = x.isJeju ? '<tr><th>학년</th><th>연간 수업료 (원화 + 달러)</th><th>합산 추정 (1달러=1,400원 가정)</th></tr>' : '<tr><th>학교급</th><th>연간 수업료 (ISI 공시 대표값)</th></tr>';
    const kisNote = x.slug === 'kis-jeju' ? ' 이 학교 금액은 두 학기를 합한 값입니다.' : '';
    const extra = x.extraTuition ? `<p>학교가 따로 낸 2026-27 학비 안내: ${esc(x.extraTuition)}. ISI 공시와 통화·환산 기준이 달라 금액 차이가 있을 수 있습니다.</p>` : '';
    const bfee = x.boardingFee ? `<p>주중 기숙사비(2026/27, 학교 공식 등록금 안내 PDF 기준): ${won(x.boardingFee)}.</p>` : '';
    const curNote = x.curriculumConf !== 'high' || x.gradesConf !== 'high' ? '<p class="note">학년 구성과 교육과정 표기는 학교 홈페이지와 보조 자료를 함께 본 것입니다. 지원 전 학교 공식 안내로 확인하세요.</p>' : '';
    const allSrc = [...x.tuitionSrc, ...(x.raw.korean_admission.sources || []), ...(x.raw.domestic_recognition.sources || []), x.website].filter(u => !/acros|momnomad/.test(u) || true);
    pages.push({ file:`korea/${x.slug}.html`, path:`/korea/${x.slug}.html`, cls:'school',
      title:`${x.ko} (${x.en}) 학비·입학 조건 2026 | 국제학교.kr`,
      desc:`${x.ko}: ${x.region}, ${x.typeShort}, ${x.curriculum}, ${x.grades}. 2026년 기준 연간 수업료 ${manwon(x.min)}~${manwon(x.max)}, 한국 학생 입학 조건과 국내 학력 인정 여부를 출처와 함께 정리했습니다.`,
      jsonld:[{ '@context':'https://schema.org','@type':'School',name:x.en,alternateName:x.ko,url:x.website,address:{ '@type':'PostalAddress',addressRegion:x.region,addressCountry:'KR' } },
        { '@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{ '@type':'ListItem',position:1,name:'홈',item:s.origin + '/' },{ '@type':'ListItem',position:2,name:'한국',item:s.origin + '/korea/' },{ '@type':'ListItem',position:3,name:x.ko,item:s.origin + `/korea/${x.slug}.html` }] }],
      body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › <a href="/korea/">한국</a> › ${esc(x.ko)}</div>
<div class="page-head"><div class="kicker">${esc(x.typeShort.toUpperCase())}</div><h1>${esc(x.ko)}</h1><div class="en">${esc(x.en)}</div><div class="meta">자료 기준일 2026-12-25 · 수업료 기준 ${esc(x.year)}</div></div>
<div class="profile-sum" id="sum">
<div><b>지역</b><span>${esc(x.region)}</span></div><div><b>학교 유형</b><span>${esc(x.type)}</span></div><div><b>학년</b><span>${esc(x.grades)}</span></div>
<div><b>교육과정</b><span>${esc(x.curriculum)}</span></div><div><b>기숙사</b><span>${esc(x.boarding)}</span></div><div><b>공식 홈페이지</b><span><a href="${esc(x.website)}" rel="nofollow noopener" target="_blank" style="text-decoration:underline">${esc(host(x.website))}</a></span></div>
</div>${curNote}
<nav class="school-nav"><a href="#adm">입학 조건</a><a href="#tui">연간 수업료</a><a href="#rec">국내 학력 인정</a><a href="#check">지원 전 확인</a><a href="${esc(x.website)}" rel="nofollow noopener" target="_blank">학교 공식 홈페이지 ↗</a></nav>
<div class="prose">
<h2 id="adm">한국 학생 입학 조건</h2>
<p><b>${esc(x.admission)}</b></p>
<p>${esc(ruleText[x.typeKey])}</p>
<p class="src">출처: ${srcLinks([...(x.raw.korean_admission.sources || []), ...ruleSrc[x.typeKey]])}</p>
<h2 id="tui">연간 수업료</h2>
<table>${tuiHead}${tuiRows}</table>
<p class="src">${x.isJeju ? '제주 국제학교는 수업료를 원화와 달러로 나눠 냅니다. 오른쪽 합산은 비교용 가정 환율(1달러=1,400원)로 계산한 값이며 실제 납부액과 다릅니다.' + kisNote : 'ISI(한국연구재단 외국교육기관·외국인학교 정보공시) 2026년 공시의 학교급별 수업료 대표값입니다. 학년별 실제 청구액과 다를 수 있습니다.'} 입학금, 기숙사비, 통학·급식비는 포함하지 않았습니다. 출처: ${srcLinks(x.tuitionSrc)}</p>
${extra}${bfee}
<h2 id="rec">국내 학력 인정</h2>
<p><b>${esc(x.recognition)}</b></p>
<p>${esc(recogText[x.typeKey])}</p>
<p class="src">출처: ${srcLinks(x.raw.domestic_recognition.sources || [])}</p>
<h2 id="check">지원 전에 확인할 것</h2>
<ul><li>올해 학년별 잔여석과 지원 마감일 (학교 입학처에 직접 문의)</li><li>입학 시험, 인터뷰, 영어 능력 평가 방식</li><li>입학금, 기숙사비, 스쿨버스, 급식비 등 수업료 외 비용</li>${x.typeKey === 'foreign' ? '<li>해외 거주 기간 증빙: 출입국사실증명, 해외 학교 성적표 등 학교가 요구하는 서류</li>' : ''}<li>국내 학교로 돌아올 가능성이 있다면 학력 인정 과목 이수 여부</li></ul>
</div>
<div class="side-box"><b>같은 유형의 다른 학교</b><p style="margin-top:8px;font-size:15px">${same.map(y => `<a href="/korea/${y.slug}.html" style="text-decoration:underline;margin-right:12px">${esc(y.ko)}</a>`).join(' ')}</p></div>
${ctaBlock(esc(x.ko) + ' 지원을 생각 중이신가요?', '입학 조건 확인부터 영어·과목 준비까지 상담해 드려요. 학교 입학처를 대신하지는 않습니다.', '입학 상담 신청')}
</div>` });
  }

  // 유형 가이드
  pages.push({ file:'guide/types.html', path:'/guide/types.html', title:'제주 국제학교·외국교육기관·외국인학교 차이 | 국제학교.kr',
    desc:'한국의 국제학교는 법적으로 세 유형입니다. 유형별 근거 법령, 한국 학생 입학 조건, 내국인 비율, 국내 학력 인정 기준을 법령 원문과 함께 비교했습니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 학교 유형</div><div class="page-head"><div class="kicker">GUIDE</div><h1>국제학교 유형 세 가지, 무엇이 다른가요</h1><p>이름은 모두 "국제학교"처럼 들리지만 근거 법이 달라 입학 조건과 학력 인정이 다릅니다.</p><div class="meta">기준일 2026-12-25 · 법령 원문 확인</div></div>
<div class="prose"><table><tr><th></th><th>제주 국제학교</th><th>외국교육기관</th><th>외국인학교</th></tr>
<tr><td>근거</td><td>제주특별법</td><td>경제자유구역 외국교육기관 특별법</td><td>초·중등교육법 제60조의2와 외국인학교 규정</td></tr>
<tr><td>한국 학생 해외 거주 조건</td><td>없음</td><td>없음</td><td>원칙적으로 해외 총 3년 이상</td></tr>
<tr><td>내국인 비율</td><td>제한 없음 (학교별 선발)</td><td>정원의 30% 범위, 교육규칙으로 최대 20%p 추가</td><td>3년 거주 요건 내국인은 정원의 30% 이내, 교육규칙으로 최대 20%p 추가</td></tr>
<tr><td>국내 학력 인정</td><td>해당 과정 전부 이수 시 인정</td><td>지정 학교에서 국어·사회 등 인정 과정 이수 시</td><td>교육감 지정 학교만, 국어·사회(국사) 이수 필요</td></tr>
<tr><td>이 사이트의 학교</td><td>${SCH.filter(x => x.typeKey === 'jeju').map(x => esc(x.ko)).join(', ')}</td><td>${SCH.filter(x => x.typeKey === 'fez').map(x => esc(x.ko)).join(', ')}</td><td>${SCH.filter(x => x.typeKey === 'foreign').length}곳</td></tr></table>
${typeOrder.map(k => `<h2>${typeLabel[k].replace(/ \(.*/, '')}</h2><h3>입학 조건</h3><p>${esc(ruleText[k])}</p><h3>학력 인정</h3><p>${esc(recogText[k])}</p><p class="src">출처: ${srcLinks([...ruleSrc[k]])}</p>`).join('')}
<div class="callout">외국인학교의 국내 학력 인정 명단은 교육부의 2023년 답변 기준이며, 2026년 변경 여부는 확인되지 않았습니다. 국내 학교로 돌아올 계획이 있다면 학교와 관할 교육청에 꼭 확인하세요.</div></div>
${ctaBlock('우리 아이는 어느 유형에 지원할 수 있을까요?', '국적, 해외 거주 기간, 학년을 알려주시면 정리해 드려요.')}</div>` });

  // 자료 기준
  pages.push({ file:'about.html', path:'/about.html', title:'자료 기준과 운영 안내 | 국제학교.kr',
    desc:'국제학교.kr이 학교 정보를 어디서 가져오고 어떻게 검토하는지, 누가 운영하는지 안내합니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 자료 기준</div><div class="page-head"><h1>자료 기준과 운영 안내</h1><p>숫자 하나에도 출처를 답니다.</p></div><div class="prose">
<h2>어디서 가져오나요</h2><ul><li>학비: 제주 4곳은 학교 공식 학비 안내(2026/27), 나머지는 한국연구재단 ISI 2026년 공시</li><li>입학 조건과 학력 인정: 국가법령정보센터 법령 원문, ISI 안내, 학교 공식 입학 안내</li><li>학교 기본 정보: 학교 공식 홈페이지 (일부 항목은 보조 자료를 함께 참고하고 페이지에 표시)</li></ul>
<h2>어떻게 검토하나요</h2><p>자료 조사와 별도로 독립 검토를 한 번 더 거칩니다. 2026년 12월 검토에서 113개 항목을 대조해 틀린 2개 항목을 고쳤고, 확인되지 않은 항목은 페이지에 "확인 필요"로 표시했습니다.</p>
<h2>이 사이트가 하지 않는 것</h2><ul><li>학교 순위, "추천 학교" 같은 평가</li><li>학교 대신 입학 결정이나 서류 접수</li><li>학교로부터 대가를 받는 홍보</li></ul>
<h2>운영</h2><p>운영 ${OPERATOR}. 국제학교 입학 준비와 과목 과외 상담을 합니다. 상담 ${PHONE}.</p>
<h2>정정 요청</h2><p>틀린 정보를 발견하시면 <a href="/contact.html">상담 신청</a> 남길 말이나 전화로 알려주세요. 확인 후 고치고 수정일을 적습니다.</p></div></div>` });

  // 상담
  pages.push({ file:'contact.html', path:'/contact.html', title:'국제학교 입학 상담 신청 | 국제학교.kr',
    desc:'학년과 해외 거주 기간, 고민을 남겨주시면 지원 가능한 학교 유형과 준비할 것을 정리해 연락드립니다.',
    body:`<div class="narrow"><div class="crumb"><a href="/">홈</a> › 상담 신청</div><div class="page-head"><h1>입학 상담 신청</h1><p>남겨주신 내용을 확인하고 운영자가 직접 연락드립니다.</p></div>
${formShell(s, '학교 선택, 혼자 고민하지 마세요', [['지원 가능 유형 확인','국적과 해외 거주 기간으로 갈 수 있는 학교를 먼저 걸러요'],['학비·조건 정리','희망 학교의 수업료와 추가 비용을 정리해요'],['준비 계획','입학 시험·인터뷰·영어 준비 순서를 알려드려요']], consultForm(s, TOPICS, GR))}
<div class="prose" style="margin-top:50px"><h2>상담은 이렇게 진행돼요</h2></div>
${processSteps([['신청','학년과 고민을 남겨주세요'],['전화 상담','국적·해외 거주 기간·희망 학교를 확인해요'],['정리','지원 가능한 학교와 준비할 것을 알려드려요'],['준비 지원','필요하면 영어·과목 과외를 연결해요']])}
<p class="note" style="margin-top:16px">전화 상담: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a> · 학교 입학처를 대신해 지원서를 내거나 합격을 약속하지 않습니다.</p></div>` });

  return await writeSite(s, pages, extraCss);
};
