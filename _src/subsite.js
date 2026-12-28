/* subsite.js — 하위도메인 학교 사이트 빌더 (예: seoul.화상과외.kr), 2026-12-26
   - 본 사이트(화상과외.kr)의 디자인·채팅을 공유하고, 가격·칼럼 페이지는 복제하지 않는다(중복 방지).
   - 페이지: 홈(지역 요약) + 구별 허브 + 학교별 페이지. 모두 나이스 데이터로 문장이 갈린다.
   - 본 사이트에 있는 경로(/contact.html 등)는 본 사이트 절대주소로 바꾼다.
   사용: await buildSub({ key, base, repo, sub, label, schools, guSlug }) */
(() => {
const { SRC, f, svg, IC } = KIT;
const NEIS = 'https://open.neis.go.kr/';
const md = (d) => +d.slice(4, 6) + '월 ' + +d.slice(6) + '일';
const jo = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); };
const gender = (c) => c === '남' ? '남학교' : c === '여' ? '여학교' : '남녀공학';
const sn = (n) => n.replace(/학교$/, '');
const puny = (d) => d.split('.').map(x => /[^\x00-\x7f]/.test(x) ? ({ '화상과외': 'xn--vb0bx88ap9d65s', '과외선생님': 'xn--vb0b44ivvnwhay9u', '국제학교': 'xn--9d0b4b115il9l' })[x] || x : x).join('.');

globalThis.SEOUL_GU = { '강남구': 'gangnam', '강동구': 'gangdong', '강북구': 'gangbuk', '강서구': 'gangseo', '관악구': 'gwanak', '광진구': 'gwangjin', '구로구': 'guro', '금천구': 'geumcheon', '노원구': 'nowon', '도봉구': 'dobong', '동대문구': 'dongdaemun', '동작구': 'dongjak', '마포구': 'mapo', '서대문구': 'seodaemun', '서초구': 'seocho', '성동구': 'seongdong', '성북구': 'seongbuk', '송파구': 'songpa', '양천구': 'yangcheon', '영등포구': 'yeongdeungpo', '용산구': 'yongsan', '은평구': 'eunpyeong', '종로구': 'jongno', '중구': 'jung', '중랑구': 'jungnang' };

/* 같은 구 비교 데이터 붙이기 */
const attachPeers = (list) => {
  const byGu = {}; for (const s of list) (byGu[s.gu] ||= []).push(s);
  for (const s of list) {
    const peers = byGu[s.gu].map(p => ({ code: p.code, name: p.name, fond: p.fond, coedu: p.coedu, fin: p.fin }));
    const w = peers.filter(p => p.fin); const own = s.fin;
    s.peers = peers; s.near = peers.filter(p => p.code !== s.code).map(p => p.name);
    s.peerStat = { total: peers.length, withFin: w.length, rank: own ? 1 : null, earlier: own ? w.filter(p => p.fin < own).length : 0, later: own ? w.filter(p => p.fin > own).length : 0, sameDay: own ? w.filter(p => p.fin === own).length : 0, first: w.map(p => p.fin).sort()[0] || null, last: w.map(p => p.fin).sort().pop() || null };
  }
  return byGu;
};

const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faqHtml = (faq) => `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>FAQ</span><h2>자주 묻는 질문</h2></div><div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const endHtml = (h, cta) => `<p class="x-src" style="text-align:center;margin:0 0 28px">자료: ${SRC(NEIS, '나이스 교육정보 개방 포털')}, 2026-12-26 조회</p><section class="x-end"><div class="wrap"><h2>${h}</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${cta}">무료 체험 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>`;

const guPage = (cfg, gu, list) => {
  const g = gu.split(' ').pop(), slug = cfg.guSlug[g], file = 'gu/' + slug + '.html';
  const w = list.filter(s => s.fin).sort((a, b) => a.fin.localeCompare(b.fin));
  const pri = list.filter(s => s.fond === '사립').length, girls = list.filter(s => s.coedu === '여').length, boys = list.filter(s => s.coedu === '남').length;
  const big = list.slice().sort((a, b) => Object.values(b.byG).reduce((x, y) => x + y, 0) - Object.values(a.byG).reduce((x, y) => x + y, 0))[0];
  const cls = (s) => Object.values(s.byG).reduce((x, y) => x + y, 0);
  const lead = [w.length ? `${g} 중학교 ${list.length}곳 중 ${w.length}곳이 2학기 기말(1·2학년) 날짜를 나이스에 올렸어요. 가장 빠른 곳은 ${sn(w[0].name)}(${md(w[0].fin)}), 가장 늦은 곳은 ${sn(w[w.length - 1].name)}(${md(w[w.length - 1].fin)})예요.` : `${g} 중학교 ${list.length}곳은 나이스에 2학기 기말 날짜를 올리지 않았어요.`, `사립 ${pri}곳${girls ? ', 여학교 ' + girls + '곳' : ''}${boys ? ', 남학교 ' + boys + '곳' : ''}이고, 학급이 가장 많은 학교는 ${sn(big.name)}(${cls(big)}학급)예요.`].join(' ');
  const rows = list.slice().sort((a, b) => (a.fin || '9').localeCompare(b.fin || '9') || a.name.localeCompare(b.name)).map(s => [`<a href="/school/${SCHOOL.slug(s)}.html"><b>${sn(s.name)}</b></a>`, s.fond + ' · ' + gender(s.coedu), cls(s) ? cls(s) + '학급' : '-', s.fin ? md(s.fin) : '미공개', s.week && s.week['수학'] ? `${s.week['국어']}·${s.week['수학']}·${s.week['영어'] || '-'}` : '-']);
  const faq = [];
  if (w.length) faq.push([`${g}에서 2학기 기말이 가장 빠른 중학교는?`, `2026학년도 기준 ${sn(w[0].name)}가 ${md(w[0].fin)}에 시작했어요. 같은 날 시작한 학교는 ${w.filter(s => s.fin === w[0].fin).length}곳이에요.`]);
  faq.push([`${g} 중학교는 몇 곳이에요?`, `나이스 기준 ${list.length}곳이에요. 공립 ${list.length - pri}곳, 사립 ${pri}곳이에요.`]);
  faq.push([`학교별 페이지에는 무엇이 있어요?`, `학교마다 시험 일정, 학년별 주당 수업 시간, 선택 과목, 같은 구 학교와 기말 날짜 비교를 정리했어요.`]);
  faq.push([`${g} 학생도 화상과외를 받을 수 있어요?`, `네. 집에서 노트북이나 태블릿으로 1:1 수업을 받아요. 중등 시간당 ${f(RATE_K12.online[1])}이에요.`]);
  const title = [`${g} 중학교 과외 | ${list.length}곳 시험 일정·시간표 비교 | ${cfg.siteName}`, `서울 ${g} 중학교 ${list.length}곳 | 2학기 기말 날짜·국수영 시간 | ${cfg.siteName}`][list.length % 2];
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><div class="x-crumb"><a href="/">${cfg.label}</a> › ${g}</div><span class="x-eye">${cfg.label} ${g} · 중학교 ${list.length}곳</span><h1>${g} 중학교,<br><em>학교별 시험 일정</em></h1><p class="x-sub">${lead}</p></div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SCHOOLS</span><h2>${g} 중학교 ${list.length}곳</h2><p>2학기 기말이 빠른 순서예요. 국·수·영은 2학년 주당 시간이에요.</p></div>${tbl(['학교', '구분', '학급', '2학기 기말', '국·수·영'], rows)}</div></section>
${faqHtml(faq)}${endHtml(`${g} 중학생, 학교 일정에 맞춰 준비해요`, cfg.main + '/contact.html?topic=' + encodeURIComponent(g + ' 중등') + '#form')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `서울 ${g} 중학교 ${list.length}곳의 2026학년도 2학기 기말 날짜, 학급 수, 2학년 국어·수학·영어 주당 시간을 나이스 자료로 비교했어요.`, body, jsonld: [faqLd(faq), { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: cfg.label, item: cfg.origin + '/' }, { '@type': 'ListItem', position: 2, name: g, item: cfg.origin + '/' + file }] }] };
};

const homePage = (cfg, byGu, list) => {
  const gus = Object.keys(byGu).sort((a, b) => byGu[b].length - byGu[a].length);
  const w = list.filter(s => s.fin).sort((a, b) => a.fin.localeCompare(b.fin));
  const rows = gus.map(gu => { const L = byGu[gu], g = gu.split(' ').pop(), ww = L.filter(s => s.fin).map(s => s.fin).sort(); return [`<a href="/gu/${cfg.guSlug[g]}.html"><b>${g}</b></a>`, L.length + '곳', ww.length + '곳', ww.length ? md(ww[0]) : '-', ww.length ? md(ww[ww.length - 1]) : '-']; });
  const faq = [
    [`${cfg.label} 중학교는 몇 곳이에요?`, `나이스 기준 ${list.length}곳이에요. 가장 많은 구는 ${gus[0].split(' ').pop()}(${byGu[gus[0]].length}곳)예요.`],
    ['시험 날짜는 어디서 가져왔어요?', '학교가 나이스 교육정보 개방 포털에 올린 2026학년도 학사일정이에요. 학교가 올리지 않은 경우는 미공개로 적었어요.'],
    [`${cfg.label}에서 2학기 기말이 가장 빠른 학교는?`, `${sn(w[0].name)}(${w[0].gu.split(' ').pop()})가 ${md(w[0].fin)}에 시작했어요. 가장 늦은 학교는 ${sn(w[w.length - 1].name)}(${md(w[w.length - 1].fin)})예요.`],
    ['수업료는 얼마예요?', `중등 화상과외는 시간당 ${f(RATE_K12.online[1])}이에요. 체험 수업은 무료예요.`],
  ];
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><span class="x-eye">${cfg.label} · 중학교 ${list.length}곳 · 나이스 자료</span><h1>${cfg.label} 중학교 ${list.length}곳,<br><em>학교별 시험 일정과 시간표</em></h1><p class="x-sub">${cfg.label} 중학교 ${list.length}곳 중 ${w.length}곳이 2학기 기말(1·2학년) 날짜를 나이스에 올렸어요. 가장 빠른 학교는 ${md(w[0].fin)}, 가장 늦은 학교는 ${md(w[w.length - 1].fin)}로 ${Math.round((new Date(w[w.length - 1].fin.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) - new Date(w[0].fin.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'))) / 864e5)}일 차이가 나요. 구를 골라 학교를 찾아보세요.</p>
<div class="x-cta"><a class="x-btn p" href="${cfg.main}/contact.html?topic=${encodeURIComponent(cfg.label + ' 중등')}#form"><span>무료 체험 신청 →</span></a><a class="x-btn s" href="${cfg.main}/price.html">수업료 보기</a></div></div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>BY DISTRICT</span><h2>구별 중학교와 2학기 기말</h2><p>기말 공개는 나이스에 1·2학년 2학기 기말 날짜를 올린 학교 수예요.</p></div>${tbl(['구', '중학교', '기말 공개', '가장 빠른 기말', '가장 늦은 기말'], rows)}</div></section>
${faqHtml(faq)}${endHtml('우리 아이 학교 일정에 맞춰 준비해요', cfg.main + '/contact.html#form')}</div>`;
  return { file: 'index.html', path: '/', cls: 'x-home', title: `${cfg.label} 중학교 과외 | ${list.length}곳 학교별 시험 일정·시간표 | ${cfg.siteName}`, desc: `${cfg.label} ${gus.length}개 구 중학교 ${list.length}곳의 2026학년도 시험 일정, 2학기 기말 날짜, 학년별 주당 수업 시간을 나이스 자료로 정리했어요. 학교별 국어·수학·영어 1:1 화상과외.`, body, jsonld: [faqLd(faq)] };
};

globalThis.buildSub = async (cfg) => {
  const B = SITES[cfg.base];
  const host = puny(cfg.sub + '.' + B.domain);
  cfg.origin = 'https://' + host; cfg.main = B.origin; cfg.siteName = cfg.siteName || B.name;
  const s = Object.assign({}, B, { key: cfg.key, skin: cfg.base, repo: cfg.repo, domain: cfg.sub + '.' + B.domain, host, origin: cfg.origin, name: cfg.siteName + ' ' + cfg.label, out: SITES_DIR + cfg.repo + '/', verify: cfg.verify || '', nav: [['/', cfg.label + ' 중학교'], [B.origin + '/middle.html', '중등 과외'], [B.origin + '/how.html', '수업 방식'], [B.origin + '/price.html', '수업료'], [B.origin + '/contact.html', '상담 신청']] });
  if (CHANNEL_KEYS[cfg.base]) CHANNEL_KEYS[cfg.key] = CHANNEL_KEYS[cfg.base];
  const list = cfg.schools.filter(x => x.gu && cfg.guSlug[x.gu.split(' ').pop()]);
  const byGu = attachPeers(list);
  const pages = [homePage(cfg, byGu, list)];
  for (const [gu, L] of Object.entries(byGu)) pages.push(guPage(cfg, gu, L));
  for (const S of list) { const g = S.gu.split(' ').pop(); pages.push(SCHOOL.PAGE(S, s.domain, { crumb: `<a href="/">${cfg.label}</a> › <a href="/gu/${cfg.guSlug[g]}.html">${g}</a>`, ld2: [g, 'gu/' + cfg.guSlug[g] + '.html'], guHref: '/gu/' + cfg.guSlug[g] + '.html', href: (code) => '/school/' + SCHOOL.slug(list.find(x => x.code === code)) + '.html' })); }
  const css = KIT.theme((globalThis.X_CSS_HOME || '') + (globalThis.X_CSS_SIT || '') + KIT.EXTRA_CSS + SCHOOL.CSS, cfg.base);
  await fs.rm(s.out, { recursive: true, force: true });
  await writeSite(s, pages, css);
  // 후처리: 본 사이트 경로 → 절대주소, 검색 제외 표시
  const own = new Set(pages.map(p => p.path).concat(['/', '/privacy.html', '/404.html']));
  const noidx = new Set(pages.filter(p => p.noindex).map(p => p.file));
  const files = (await walk(s.out)).filter(x => x.endsWith('.html'));
  for (const x of files) {
    let h = await fs.readFile(s.out + x, 'utf8');
    h = h.replace(/(href|action)="(\/[^"#?]*)([^"]*)"/g, (m, a, p, rest) => own.has(p) || p.startsWith('/assets/') || p.startsWith('/school/') || p.startsWith('/gu/') ? m : `${a}="${B.origin}${p}${rest}"`);
    if (noidx.has(x)) h = h.replace('<head>', '<head><meta name="robots" content="noindex,follow">');
    await fs.writeFile(s.out + x, h);
  }
  return { host, pages: pages.length, schools: list.length, gus: Object.keys(byGu).length, noindex: noidx.size };
};
})();
