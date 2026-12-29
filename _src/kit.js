/* kit.js — ontutor·화상과외·과외선생님·국제학교.kr 공통 랜딩 틀 (2026-12-26)
   intlschool(intl2·intl3)에서 검증한 구조를 사이트 색·문구로 바꿔 쓴다.
   - 홈: 선택형 첫 화면 → 맞춤 순서 카드, 신뢰 바, 페이지 카드, 진행 순서, 수업료, FAQ(FAQPage), 정보 링크, 마지막 CTA
   - 랜딩: 사실(출처) → 사이트별 추가 블록 → 준비 순서 → 체험/수업 예시 → 하지 않는 것 → FAQ → 다른 페이지
   사이트별 데이터는 kit-<key>.js 에서 KIT.sites[key] 로 등록. 로드 순서: intl3.js 다음, kit-*.js 앞 */
(() => {
const BASE = { p: '#8c1d40', pl: '#f7e9ee', ring: '#f3dbe3', pw: '#fffafb', ph: '#d8b9c4', pd: '#6e1532', a: '#e0a526', al: '#f5dda6', glow: '#f6e3c0', at: '#c08a16', dk: '#2a0b16', ondk: '#f2e6ea', ondkm: '#cdb8c0', bd: '#eadfe3', bg: '#fbf8f6', ink: '#1d1418', mu: '#6b5e63', body: '#4a3d42' };
const PAL = {
  kukje:   { p: '#1b2740', pl: '#edf0f6', ring: '#dbe1ec', pw: '#fafbfd', ph: '#b9c3d6', pd: '#121b2e', a: '#d9a066', al: '#f1dcc2', glow: '#f1e4cf', at: '#9a5e2c', dk: '#111a2c', ondk: '#e6e9f0', ondkm: '#aab3c5', bd: '#e3e6ec', bg: '#f8f7f3', ink: '#141a26', mu: '#5d6575', body: '#3d4452' },
  ontutor: { p: '#2733a0', pl: '#eef0ff', ring: '#dfe2fb', pw: '#fafbff', ph: '#c0c5f0', pd: '#1d2680', a: '#b6e335', al: '#e3f5b3', glow: '#e3e7ff', at: '#55700c', dk: '#10164a', ondk: '#e7e9fb', ondkm: '#a9aedb', bd: '#e3e5f3', bg: '#f7f8fc', ink: '#121633', mu: '#5b6080', body: '#3b4060' },
  hwasang: { p: '#d9560f', pl: '#fff0e3', ring: '#fde0c8', pw: '#fffaf6', ph: '#f6c39f', pd: '#b0450a', a: '#ffb36b', al: '#ffe0bf', glow: '#ffe3c7', at: '#a8560f', dk: '#2e1c10', ondk: '#f7ebe1', ondkm: '#d4bba8', bd: '#f1e3d6', bg: '#fffaf5', ink: '#23170f', mu: '#6f5f52', body: '#4a3b30' },
  teacher: { p: '#1c8048', pl: '#eaf7ef', ring: '#d3eedd', pw: '#f9fdfa', ph: '#a8d9bb', pd: '#14653a', a: '#8fd694', al: '#d3f0d6', glow: '#dcf2e2', at: '#2b7340', dk: '#0f2a1d', ondk: '#e4f2e9', ondkm: '#a6c7b3', bd: '#e0ebe4', bg: '#f7faf8', ink: '#132019', mu: '#56665c', body: '#36463c' },
};
const rgb = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',');
const theme = (css, key) => {
  const P = PAL[key]; if (!P) return css;
  let c = css;
  for (const k in BASE) c = c.split(BASE[k]).join('@@' + k + '@@');
  for (const k in BASE) c = c.split('@@' + k + '@@').join(P[k]);
  return c.split('rgba(140,29,64').join('rgba(' + rgb(P.p)).split('rgba(42,11,22').join('rgba(' + rgb(P.dk)).split('rgba(29,20,24').join('rgba(' + rgb(P.ink));
};
const svg = (p, s = 19) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SRC = (u, t) => `<a href="${u}" target="_blank" rel="nofollow noopener">${t}</a>`;
const f = (n) => n.toLocaleString('ko-KR') + '원';
const T = (t) => '/contact.html?topic=' + encodeURIComponent(t) + '#form';
const IC = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M8 7h8M8 11h6"/>',
  check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  cap: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  won: '<path d="M4 6l3 12 3-9 2 6 2-6 3 9 3-12"/><path d="M3 10h18M3 14h18"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
globalThis.KIT = { sites: {}, svg, SRC, f, T, IC, theme, PAL };

const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]+>/g, '') } })) });

/* ───── 홈 ───── */
const HOME = (c) => {
  const o0 = c.opts[0];
  const href0 = o0.topic ? T(o0.topic) : (o0.href || '/contact.html#form');
  return `
<section class="x-hero"><div class="wrap x-grid">
 <div>
  <span class="x-eye">${c.eye}</span>
  <h1>${c.h1}</h1>
  <p class="x-sub">${c.sub}</p>
  <p class="x-q" id="x-q">${c.q}</p>
  <div class="x-sit" role="group" aria-labelledby="x-q">${c.opts.map((x, i) => `<button type="button" class="${i ? '' : 'on'}" data-k="${x.k}" aria-pressed="${i ? 'false' : 'true'}"><span class="ic">${svg(IC[x.ic] || x.ic)}</span><span><b>${x.t}</b><small>${x.sm}</small></span></button>`).join('')}</div>
  <div class="x-cta"><a class="x-btn p" id="x-go" href="${href0}"><span>${c.ctaD ? `<span class="d">${c.ctaD}</span>` : ''}${c.cta} →</span></a><a class="x-btn s" href="${c.cta2[0]}">${c.cta2[1]}</a></div>
  <div class="x-chip">${c.chips.map((t, i) => `<span>${i ? t : `<b>${t}</b>`}</span>`).join('')}</div>
 </div>
 <div class="x-plan" aria-live="polite">
  <div class="ph"><img src="${c.img[0]}" alt="${c.img[1]}" width="960" height="720"><span class="tag">연출 이미지</span><h3><small id="x-pk"></small><span id="x-pt"></span></h3></div>
  <div class="bd"><ol class="x-steps" id="x-ps"></ol><div class="x-test" id="x-pq"></div></div>
  <div class="ft"><span>${c.planNote}</span><a id="x-go2" href="${o0.file ? '/' + o0.file : href0}">${c.planLink} →</a></div>
 </div>
</div></section>

<div class="x-trust"><div class="wrap">${c.trust.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join('')}</div></div>

<section class="x-blk" id="situ"><div class="wrap">
 <div class="x-sh"><span>${c.cards.span}</span><h2>${c.cards.h2}</h2><p>${c.cards.p}</p></div>
 <div class="x-cards">${c.opts.map((x, i) => `<div class="x-card" id="s-${x.k}"><span class="n">0${i + 1}</span><h3>${x.t}</h3><ul>${x.li.map(l => `<li>${l}</li>`).join('')}</ul><div class="who">${x.who}</div>${x.file ? `<a class="more" href="/${x.file}">자세히 보기 →</a>` : ''}${x.topic ? `<a href="${T(x.topic)}">${c.cards.cta || '상담받기'} →</a>` : ''}</div>`).join('')}</div>
 ${c.cards.note ? `<p class="x-note">${c.cards.note}</p>` : ''}
</div></section>
${c.mid || ''}
${c.flow ? `<section class="x-blk x-white" id="flow"><div class="wrap">
 <div class="x-sh"><span>${c.flow.span}</span><h2>${c.flow.h2}</h2><p>${c.flow.p}</p></div>
 <ol class="x-flow">${c.flow.items.map(([b, p]) => `<li><b>${b}</b><p>${p}</p></li>`).join('')}</ol>
</div></section>` : ''}
${c.price || ''}
<section class="x-blk x-white"><div class="wrap">
 <div class="x-sh"><span>FAQ</span><h2>자주 묻는 질문</h2></div>
 <div class="x-faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
${c.info ? `<section class="x-blk"><div class="wrap">
 <div class="x-sh"><span>${c.info.span}</span><h2>${c.info.h2}</h2><p>${c.info.p}</p></div>
 <div class="x-info">${c.info.items.map(([h, b, s, i]) => `<a href="${h}"><b>${b}</b><small>${s}</small><i>${i} →</i></a>`).join('')}</div>
</div></section>` : ''}
<section class="x-end"><div class="wrap"><h2>${c.end[0]}</h2><p>${c.end[1]}</p><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="/contact.html#form">${c.end[2]} →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>

<script>(function(){var P=${JSON.stringify(Object.fromEntries(c.opts.map(x => [x.k, [x.pk, x.pt, x.st, x.pq, x.topic ? T(x.topic) : (x.href || '/contact.html#form'), x.file ? '/' + x.file : '']])))};
function show(k){var d=P[k];document.getElementById('x-pk').textContent=d[0];document.getElementById('x-pt').textContent=d[1];
document.getElementById('x-ps').innerHTML=d[2].map(function(s,i){return '<li data-n="'+(i+1)+'"><b>'+s[0]+'</b><p>'+s[1]+'</p></li>'}).join('');
document.getElementById('x-pq').innerHTML=d[3];
document.getElementById('x-go').href=d[4];document.getElementById('x-go2').href=d[5]||d[4];}
document.querySelectorAll('.x-sit button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.x-sit button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');show(b.dataset.k)})});
show(${JSON.stringify(o0.k)});})();</script>`;
};

KIT.HOME = HOME;
/* ───── 랜딩 ───── */
const PAGE = (c, p) => {
  const L = c.land, all = c.pages;
  const cta = p.topic ? T(p.topic) : '/contact.html#form';
  const others = all.filter(x => x.file !== p.file).map(x => `<a href="/${x.file}"><span class="ic">${svg(IC.arrow)}</span><b>${x.short}</b></a>`).join('');
  return `<div class="x-sp">
<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb"><a href="/">홈</a> › <a href="/#situ">${L.crumb}</a> › ${p.short}</div>
  <span class="x-eye">${p.eye}${L.eyeSuffix || ''}</span>
  <h1>${p.h1}</h1><p class="x-sub">${p.lead}</p>
  <div class="x-chips2">${p.chips.map(x => `<span>${x}</span>`).join('')}</div>
  <div class="x-cta"><a class="x-btn p" href="${cta}"><span>${L.ctaD ? `<span class="d">${L.ctaD}</span>` : ''}${L.cta} →</span></a><a class="x-btn s" href="${L.cta2[0]}">${L.cta2[1]}</a></div>
  ${(p.priceChips || L.chips) ? `<div class="x-chip">${(p.priceChips || L.chips).map((t, i) => `<span>${i ? t : `<b>${t}</b>`}</span>`).join('')}</div>` : ''}</div>
 <aside class="x-whobox"><h3>${L.whoH || '이런 상황이면 이 페이지예요'}</h3><ul>${p.who.map(w => `<li>${w}</li>`).join('')}</ul><div class="wm">${L.whoMeta}</div></aside>
</div></section>

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>FIRST, THE FACTS</span><h2>먼저 알아 둘 것</h2><p>공식 자료에서 확인한 내용만 적었어요. 출처를 눌러 원문을 확인할 수 있어요.</p></div>
<div class="x-facts">${p.facts.map(([h, t, s]) => `<div class="x-fact"><h3>${h}</h3><p>${t}</p>${s ? `<div class="s">출처: ${s}</div>` : ''}</div>`).join('')}</div></div></section>

${p.extra || ''}

${p.steps ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>HOW WE PREPARE</span><h2>${L.stepsH || '준비 순서 (예시)'}</h2><p>${L.stepsP}</p></div>
<ol class="x-tl">${p.steps.map(([w, b, t]) => `<li><small>${w}</small><b>${b}</b><p>${t}</p></li>`).join('')}</ol></div></section>` : ''}

${p.test ? `<section class="x-blk x-white"><div class="wrap x-two">
 <div class="x-box"><h3>${L.testH}</h3><ol>${p.test.map(t => `<li>${t}</li>`).join('')}</ol><p class="x-note" style="margin-top:12px">${L.testNote}</p><div class="x-cta" style="margin-top:14px"><a class="x-btn p" href="${cta}">${L.cta} →</a></div></div>
 <div class="x-box"><h3>${L.lessonH}</h3><div class="x-lesson">${p.lesson.map(([m, t]) => `<div><b>${m}</b>${t}</div>`).join('')}</div><p class="x-note" style="margin-top:12px">${L.lessonNote}</p></div>
</div></section>` : ''}

${p.nots ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>OUR RULES</span><h2>이렇게는 하지 않아요</h2></div><div class="x-nots">${p.nots.map(n => `<div>${n}</div>`).join('')}</div></div></section>` : ''}

<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>FAQ</span><h2>자주 묻는 질문</h2></div>
<div class="x-faq">${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>MORE</span><h2>${L.othersH}</h2></div><div class="x-others">${others}${(L.otherLinks || []).map(([h, t]) => `<a href="${h}"><span class="ic">${svg(IC.arrow)}</span><b>${t}</b></a>`).join('')}</div></div></section>

<section class="x-end"><div class="wrap"><h2>${L.end[0]}</h2><p>${L.end[1]}</p><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${cta}">${L.cta} →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>
</div>`;
};

const pageObj = (s, c, p) => {
  const base = 'https://' + c.host + '/';
  const ld = [faqLd(p.faq), { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: base }, { '@type': 'ListItem', position: 2, name: p.short, item: base + p.file }] }];
  if (c.service) ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: p.short + ' ' + c.service.suffix, serviceType: c.service.type, areaServed: c.service.area, provider: { '@type': 'Organization', name: s.name, url: base }, offers: c.service.price ? { '@type': 'Offer', price: c.service.price, priceCurrency: 'KRW', unitText: '시간' } : undefined });
  return { file: p.file, path: '/' + p.file, cls: 'x-home', title: p.title, desc: p.desc, body: PAGE(c, p), jsonld: ld.concat(p.jsonld || []) };
};

const EXTRA_CSS = `.x-card>a.more{color:#1d1418;margin-top:auto}.x-card>a.more+a{margin-top:0;padding-top:6px}
.x-tbl{width:100%;border-collapse:collapse;font-size:14.5px;background:#fff;border-radius:16px;overflow:hidden}.x-tbl th{background:#f7e9ee;color:#6e1532;text-align:left;font-size:13px;padding:12px 14px}.x-tbl td{padding:13px 14px;border-top:1px solid #eadfe3}
.x-kv{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.x-kv div{background:#fff;border:1px solid #eadfe3;border-radius:16px;padding:18px}.x-kv small{display:block;font-size:12.5px;font-weight:700;color:#8c1d40}.x-kv b{display:block;font-size:24px;margin:6px 0 4px;letter-spacing:-.02em}.x-kv p{margin:0;font-size:13px;color:#6b5e63;line-height:1.5}
@media(max-width:900px){.x-kv{grid-template-columns:1fr 1fr}.x-tbl{font-size:13.5px}}`;

KIT.EXTRA_CSS = EXTRA_CSS;
const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  const c = KIT.sites[s.key];
  if (!c || !(c.pages || []).length) return _ws(s, pages, css);
  if (c.nav) s = Object.assign({}, s, { nav: c.nav });
  pages = pages.map(p => {
    if (p.path === '/' && c.home) {
      // 예전 홈에서 살릴 도구(계산기·학교표 등)를 그대로 가져와 중간에 넣는다
      const kept = (c.home.keep || []).map(k => { const m = [...String(p.body).matchAll(/<section[^>]*>[\s\S]*?<\/section>/g)].find(x => x[0].includes(k)); return m ? m[0] : ''; }).join('');
      const h = Object.assign({}, c.home, { mid: (c.home.midBefore || '') + kept + (c.home.mid || '') });
      return Object.assign({}, p, { cls: 'home x-home', body: HOME(h), title: c.home.title, desc: c.home.desc, jsonld: [].concat((p.jsonld || []).filter(j => j['@type'] !== 'FAQPage'), [faqLd(c.home.faq)]) });
    }
    if (c.replace && c.replace[p.path]) return c.replace[p.path](p, s);
    return p;
  }).filter(p => !(c.drop || []).includes(p.path));
  const add = (c.pages || []).map(p => pageObj(s, c, p));
  const have = new Set(add.map(p => p.path));
  pages = pages.filter(p => !have.has(p.path)).concat(add, (c.extraPages || []).map(fn => fn(s)));
  return _ws(s, pages, (css || '') + theme((globalThis.X_CSS_HOME || '') + (globalThis.X_CSS_SIT || '') + EXTRA_CSS + (c.css || ''), s.key));
};
})();
