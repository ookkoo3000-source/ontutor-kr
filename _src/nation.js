/* nation.js — 전국 중·고등학교 페이지 공용 엔진, 2026-12-26 v2
   데이터: data/nat/*.json (중학교), data/nat-hs/*.json (고등학교) — 나이스 2026학년도
   구조: 전국(/schools.html) → 시도 → 시군구 → 동 → 학교(대표) → 과목(수학·영어)
   사이트마다 STYLE(경로·문장·열)을 바꿔 같은 데이터로 다른 페이지를 만든다.
   사용: NATION.prepare('hwasang') / VISIT.prepare('teacher') (visit.js) */
(() => {
const { SRC, f } = KIT;
const NEIS = 'https://open.neis.go.kr/';
const md = (d) => +d.slice(4, 6) + '월 ' + +d.slice(6) + '일';
const toD = (d) => new Date(d.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3') + 'T00:00:00Z');
const back = (d, n) => { const x = toD(d); x.setUTCDate(x.getUTCDate() - n); return (x.getUTCMonth() + 1) + '월 ' + x.getUTCDate() + '일'; };
const days = (a, b) => Math.round((toD(b) - toD(a)) / 864e5);
const gender = (c) => c === '남' ? '남학교' : c === '여' ? '여학교' : '남녀공학';
const sn = (n) => n.replace(/여자고등학교$/, '여고').replace(/여자중학교$/, '여중').replace(/고등학교$/, '고').replace(/중학교$/, '중').replace(/학교$/, '');
const cls = (s) => Object.values(s.byG || {}).reduce((x, y) => x + y, 0);
const jo = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); };
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const pick = (a, seed, salt = 0) => a[(hash(seed) + salt * 7) % a.length];

const SIDO_FIX = { '인천': '인천광역시', '경기': '경기도', '강원도': '강원특별자치도', '충북': '충청북도', '충남': '충청남도', '경남': '경상남도', '전라북도': '전북특별자치도', '제주도': '제주특별자치도' };
const SHORT = { '서울특별시': '서울', '부산광역시': '부산', '대구광역시': '대구', '인천광역시': '인천', '광주광역시': '광주', '대전광역시': '대전', '울산광역시': '울산', '세종특별자치시': '세종', '경기도': '경기', '강원특별자치도': '강원', '충청북도': '충북', '충청남도': '충남', '전북특별자치도': '전북', '전라남도': '전남', '경상북도': '경북', '경상남도': '경남', '제주특별자치도': '제주' };
const METRO = new Set(['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종']);
const ORDER = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
const PSLUG = { 서울: 'seoul', 부산: 'busan', 대구: 'daegu', 인천: 'incheon', 광주: 'gwangju', 대전: 'daejeon', 울산: 'ulsan', 세종: 'sejong', 경기: 'gyeonggi', 강원: 'gangwon', 충북: 'chungbuk', 충남: 'chungnam', 전북: 'jeonbuk', 전남: 'jeonnam', 경북: 'gyeongbuk', 경남: 'gyeongnam', 제주: 'jeju' };
const PFULL = { 서울: '서울특별시', 부산: '부산광역시', 대구: '대구광역시', 인천: '인천광역시', 광주: '광주', 대전: '대전광역시', 울산: '울산광역시', 세종: '세종특별자치시', 경기: '경기도', 강원: '강원특별자치도', 충북: '충청북도', 충남: '충청남도', 전북: '전북특별자치도', 전남: '전남', 경북: '경상북도', 경남: '경상남도', 제주: '제주특별자치도' };

const I = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const Fz = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
const rom = (w) => [...w].map(ch => { const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return /[0-9]/.test(ch) ? ch : ''; return I[Math.floor(c / 588)] + V[Math.floor((c % 588) / 28)] + Fz[c % 28]; }).join('');
const TAIL = { 시: 'si', 군: 'gun', 구: 'gu', 동: 'dong', 읍: 'eup', 면: 'myeon', 가: 'ga', 리: 'ri', 로: 'ro' };
const romPlace = (w) => { const m = w.match(/^(.+?)(시|군|구|동|읍|면|가|리|로)$/); return m ? rom(m[1]) + '-' + TAIL[m[2]] : rom(w); };
const regSlug = (prov, t1) => PSLUG[prov] + '-' + romPlace(t1);

/* 데이터 읽기 + 지역·동 붙이기 + 비교 통계 */
let CACHE = null;
const load = async () => {
  if (CACHE) return CACHE;
  const list = [];
  for (const [dir, kind] of [['data/nat', '중학교'], ['data/nat-hs', '고등학교']]) {
    let files = []; try { files = (await fs.readdir(G + dir)).filter(x => x.endsWith('.json')).sort(); } catch (e) {}
    for (const x of files) for (const s of JSON.parse(await fs.readFile(G + dir + '/' + x, 'utf8'))) { s.kind = kind; list.push(s); }
  }
  for (const s of list) {
    let t = (s.gu || '').split(' '); if (SIDO_FIX[t[0]]) t[0] = SIDO_FIX[t[0]];
    let prov = SHORT[t[0]];
    if (!prov && /전남광주/.test(t[0])) prov = /구$/.test(t[1] || '') ? '광주' : '전남';
    if (!prov) { s.skip = true; continue; }
    if (prov === '세종') t = [t[0], '세종시'];
    if (!t[1]) { s.skip = true; continue; }
    s.prov = prov; s.t1 = t[1]; s.gu = PFULL[prov] + ' ' + t[1];
    s.glf = prov === '세종' ? '세종' : prov + ' ' + t[1];
    s.reg = prov === '세종' ? 'sejong' : regSlug(prov, t[1]);
    if (!s.sido || /전남광주/.test(s.sido)) s.sido = PFULL[prov];
    s.eng = s.eng || ''; s.byG = s.byG || {}; s.hours = s.hours || {}; s.subs = s.subs || {}; s.exams = s.exams || []; s.opened = s.opened || '2000';
  }
  const L = list.filter(s => !s.skip);
  const byName = {}; for (const s of L) if (!METRO.has(s.prov)) (byName[s.t1] ||= new Set()).add(s.prov);
  for (const s of L) s.gl = METRO.has(s.prov) || (byName[s.t1] && byName[s.t1].size > 1) ? s.glf : s.t1;
  const nm = {}; for (const s of L) nm[s.name] = (nm[s.name] || 0) + 1; for (const s of L) s.dupName = nm[s.name] > 1;
  const byReg = {}; for (const s of L) (byReg[s.reg] ||= []).push(s);
  for (const [reg, list2] of Object.entries(byReg)) {
    const used = {};
    for (const s of list2) if (s.dong) { if (!used[s.dong]) { let sl = reg + '-' + romPlace(s.dong); while (Object.values(used).includes(sl)) sl += '2'; used[s.dong] = sl; } s.dslug = used[s.dong]; }
  }
  for (const s of L) {
    const peers = byReg[s.reg].filter(p => p.kind === s.kind).map(p => ({ code: p.code, name: p.name, fond: p.fond, coedu: p.coedu, fin: p.fin }));
    const w = peers.filter(p => p.fin), own = s.fin;
    s.peers = peers; s.near = peers.filter(p => p.code !== s.code).map(p => p.name);
    s.peerStat = { total: peers.length, withFin: w.length, rank: own ? 1 : null, earlier: own ? w.filter(p => p.fin < own).length : 0, later: own ? w.filter(p => p.fin > own).length : 0, sameDay: own ? w.filter(p => p.fin === own).length : 0, first: w.map(p => p.fin).sort()[0] || null, last: w.map(p => p.fin).sort().pop() || null };
  }
  const slugOf = Object.fromEntries(L.map(s => [s.code, SCHOOL.slug(s)]));
  CACHE = { L, byReg, slugOf };
  return CACHE;
};

const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faqHtml = (faq, h = '자주 묻는 질문', eye = 'FAQ') => `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>${eye}</span><h2>${h}</h2></div><div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbLd = (origin, items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: origin + '/' + p })) });
const finSpan = (L) => { const w = L.filter(s => s.fin).map(s => s.fin).sort(); return { n: w.length, first: w[0], last: w[w.length - 1] }; };

/* 사이트별 스타일 */
const STYLES = {
  online: {
    dir: 'region', dongDir: 'dong', hubName: '전국 학교', word: '과외', sub: '1:1 화상과외',
    rate: (k) => RATE_K12.online[k === '고등학교' ? 2 : 1],
    cta: (t) => `/contact.html?topic=${encodeURIComponent(t)}#form`, ctaLabel: '무료 체험 신청 →',
    cols: ['학교', '구분', '학급', '2학기 기말', '국·수·영'],
    row: (s, href) => [`<a href="${href}"><b>${sn(s.name)}</b></a>`, s.fond + ' · ' + gender(s.coedu), cls(s) ? cls(s) + '학급' : '-', s.fin ? md(s.fin) : '미공개', s.week && s.week['수학'] ? `${s.week['국어'] || '-'}·${s.week['수학']}·${s.week['영어'] || '-'}` : '-'],
    sort: (a, b) => (a.fin || '9').localeCompare(b.fin || '9') || a.name.localeCompare(b.name, 'ko'),
    note: '2학기 기말이 빠른 순서예요. 국·수·영은 2학년 주당 시간이에요.',
  },
  visit: {
    dir: 'area', dongDir: 'town', hubName: '학교별 방문과외', word: '방문과외', sub: '방문과외',
    rate: (k) => RATE_K12.visit[k === '고등학교' ? 2 : 1],
    cta: (t) => `/contact.html?topic=${encodeURIComponent(t)}#form`, ctaLabel: '방문과외 상담 신청 →',
    cols: ['학교', '구분', '학급', '2학기 기말', '대비 시작'],
    row: (s, href) => [`<a href="${href}"><b>${sn(s.name)}</b></a>`, gender(s.coedu), cls(s) ? cls(s) + '학급' : '-', s.fin ? md(s.fin) : '미공개', s.fin ? back(s.fin, 28) : '학교 공지 확인'],
    sort: (a, b) => a.name.localeCompare(b.name, 'ko'),
    note: '가나다순이에요. 대비 시작은 2학기 기말 4주 전 날짜예요.',
  },
};
const endHtml = (st, h, topic) => `<p class="x-src" style="text-align:center;margin:0 0 28px">학교 자료: ${SRC(NEIS, '나이스 교육정보 개방 포털')} 학교기본정보·학급정보·학사일정·시간표, 2026-12-26 조회</p><section class="x-end"><div class="wrap"><h2>${h}</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${st.cta(topic)}">${st.ctaLabel}</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>`;
const schoolTables = (st, list, slugOf, label) => ['중학교', '고등학교'].map(k => { const l = list.filter(s => s.kind === k).sort(st.sort); if (!l.length) return ''; return `<section class="x-blk${k === '고등학교' ? ' x-white' : ''}"><div class="wrap"><div class="x-sh"><span>${k === '중학교' ? 'MIDDLE' : 'HIGH'}</span><h2>${label} ${k} ${l.length}곳 ${st.word}</h2><p>${st.note}</p></div>${tbl(st.cols, l.map(s => st.row(s, '/school/' + slugOf[s.code] + '.html')))}</div></section>`; }).join('');

/* 동 페이지 */
const dongPage = (st, o, ctx, dslug, list) => {
  const s0 = list[0], dn = s0.dong, label = s0.gl + ' ' + dn, file = st.dongDir + '/' + dslug + '.html';
  const m = list.filter(s => s.kind === '중학교'), h = list.filter(s => s.kind === '고등학교');
  const regAll = ctx.byReg[s0.reg];
  const avg = (L, k, sub) => { const v = L.filter(s => s.kind === k && s.week && s.week[sub]).map(s => s.week[sub]); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const lines = [];
  lines.push(`${label}에는 ${m.length ? '중학교 ' + m.length + '곳' : ''}${m.length && h.length ? ', ' : ''}${h.length ? '고등학교 ' + h.length + '곳' : ''}이 있어요(나이스 주소 기준).`);
  const wf = list.filter(s => s.fin).sort((a, b) => a.fin.localeCompare(b.fin));
  if (wf.length) lines.push(`2026학년도 1·2학년 2학기 기말은 ${jo(sn(wf[0].name), '이', '가')} ${md(wf[0].fin)}${wf.length > 1 ? `, ${jo(sn(wf[wf.length - 1].name), '이', '가')} ${md(wf[wf.length - 1].fin)}` : ''}에 시작했어요.`);
  for (const k of ['중학교', '고등학교']) { const a = avg(list, k, '수학'), b = avg(regAll, k, '수학'); if (a && b) lines.push(`${dn} ${k} 2학년 수학은 평균 주 ${a.toFixed(1)}시간으로 ${s0.gl} 전체(${b.toFixed(1)}시간)${a > b + 0.05 ? '보다 많아요' : a < b - 0.05 ? '보다 적어요' : '와 비슷해요'}.`); }
  const links = list.slice().sort((a, b) => b.kind.localeCompare(a.kind) || a.name.localeCompare(b.name, 'ko')).map(s => { const p = '/school/' + ctx.slugOf[s.code]; return [`<a href="${p}.html"><b>${s.name}</b></a>`, `<a href="${p}/math.html">${sn(s.name)} 수학${st.word}</a>`, `<a href="${p}/english.html">${sn(s.name)} 영어${st.word}</a>`]; });
  const lvK = m.length ? '중학교' : '고등학교';
  const faq = [
    [`${dn}에 있는 학교는 어디예요?`, `나이스 기준 ${list.map(s => sn(s.name)).join(', ')}이에요.`],
    [`${dn} 학생도 ${st.word} 받을 수 있어요?`, st === STYLES.visit ? `네. 주소와 가능한 요일을 남겨 주시면 ${dn}로 다닐 수 있는 선생님을 찾아 연결해요.` : `네. 집에서 노트북이나 태블릿으로 1:1 수업을 받아요.`],
    [`${dn} ${m.length ? '중학생' : '고등학생'} ${st.word} 비용은?`, `${m.length ? '중등' : '고등'} 시간당 ${f(st.rate(lvK))}${m.length ? '' : '부터'}이에요.`],
  ];
  if (wf.length) faq.splice(1, 0, [`${dn} 학교 2학기 기말은 언제였어요?`, wf.map(s => `${sn(s.name)} ${md(s.fin)}`).join(', ') + '이에요(1·2학년 기준).']);
  const prov = s0.prov, provPath = ctx.multi[prov] ? st.dir + '/' + PSLUG[prov] + '.html' : null;
  const crumb = `<a href="/schools.html">${st.hubName}</a> › ${provPath ? `<a href="/${provPath}">${prov}</a> › ` : ''}<a href="/${st.dir}/${s0.reg}.html">${provPath ? s0.t1 : s0.glf}</a> › ${dn}`;
  const nmL = list.map(s => sn(s.name)).slice(0, 3).join('·');
  const T = st === STYLES.visit ? `${label} 방문과외 | ${nmL} 학교별 대비 일정 | ${o.siteName}` : `${dn} 과외 | ${s0.gl} ${nmL} 수학·영어 1:1 | ${o.siteName}`;
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><div class="x-crumb">${crumb}</div><span class="x-eye">${label} · 학교 ${list.length}곳</span><h1>${dn} ${st.word},<br><em>${list.length === 1 ? sn(list[0].name) + ' 일정' : '학교별 일정'}</em>에 맞춰요</h1><p class="x-sub">${lines.join(' ')}</p></div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SCHOOLS</span><h2>${dn} 학교별 ${st.word}</h2><p>학교 이름을 누르면 시험 일정과 시간표, 과목 이름을 누르면 과목별 정리가 나와요.</p></div>${tbl(['학교', '수학', '영어'], links)}</div></section>
${faqHtml(faq)}${endHtml(st, `${dn} 학생, 학교 일정에 맞춰 준비해요`, dn + ' ' + st.word)}</div>`;
  const ld = [[st.hubName, 'schools.html']]; if (provPath) ld.push([prov, provPath]); ld.push([s0.glf, st.dir + '/' + s0.reg + '.html'], [dn, file]);
  return { file, path: '/' + file, cls: 'x-home', title: T, desc: `${label} ${list.map(s => s.name).slice(0, 4).join(', ')} ${st.word}. 학교별 2026학년도 시험 일정과 수학·영어 주당 수업 시간을 나이스 자료로 정리했어요.`, body, jsonld: [faqLd(faq), crumbLd(o.origin, ld)] };
};

/* 시군구 페이지 */
const regPage = (st, o, ctx, reg, list) => {
  const s0 = list[0], label = s0.glf, file = st.dir + '/' + reg + '.html';
  const m = list.filter(s => s.kind === '중학교'), h = list.filter(s => s.kind === '고등학교');
  const dongs = {}; for (const s of list) if (s.dslug) (dongs[s.dslug] ||= []).push(s);
  const dl = Object.entries(dongs).sort((a, b) => b[1].length - a[1].length || a[1][0].dong.localeCompare(b[1][0].dong, 'ko'));
  const wm = m.filter(s => s.fin).sort((a, b) => a.fin.localeCompare(b.fin));
  const big = list.slice().sort((a, b) => cls(b) - cls(a))[0];
  const lead = [`${label}에는 중학교 ${m.length}곳, 고등학교 ${h.length}곳이 ${dl.length}개 동·읍·면에 있어요.`, wm.length ? `중학교 2학기 기말이 가장 빨랐던 곳은 ${sn(wm[0].name)}(${md(wm[0].fin)})이에요.` : '', big && cls(big) ? `학급이 가장 많은 학교는 ${sn(big.name)}(${cls(big)}학급)이에요.` : ''].filter(Boolean).join(' ');
  const faq = [
    [`${label} 학교는 몇 곳이에요?`, `나이스 기준 중학교 ${m.length}곳, 고등학교 ${h.length}곳이에요.`],
    [`${label}에서 학교가 가장 많은 동은?`, dl.length ? `${dl[0][1][0].dong}(${dl[0][1].length}곳)이에요.` : '동 정보가 없는 학교가 많아요.'],
    [`학교별 페이지에는 무엇이 있어요?`, `학교마다 시험 일정, 학년별 주당 수업 시간, 수학·영어 과목 페이지가 있어요.`],
    [`${label} ${st.word} 비용은?`, `중등 시간당 ${f(st.rate('중학교'))}, 고등 ${f(st.rate('고등학교'))}부터예요.`],
  ];
  const prov = s0.prov, provPath = ctx.multi[prov] ? st.dir + '/' + PSLUG[prov] + '.html' : null;
  const crumb = `<a href="/schools.html">${st.hubName}</a> › ${provPath ? `<a href="/${provPath}">${prov}</a> › ${s0.t1}` : label}`;
  const T = st === STYLES.visit ? `${label} 방문과외 | 중·고 ${list.length}곳 동네별 시험 대비 | ${o.siteName}` : [`${label} 과외 | 중학교 ${m.length}·고등학교 ${h.length}곳 시험 일정 | ${o.siteName}`, `${label} 중·고등 과외 | 동별 학교 ${list.length}곳 시간표 비교 | ${o.siteName}`][list.length % 2];
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><div class="x-crumb">${crumb}</div><span class="x-eye">${label} · 중·고 ${list.length}곳 · 나이스 자료</span><h1>${label} ${st.word},<br><em>동네와 학교</em>부터 골라요</h1><p class="x-sub">${lead}</p></div></section>
${dl.length ? `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>TOWNS</span><h2>${label} 동별 ${st.word}</h2><p>동을 고르면 그 동에 있는 학교만 모아서 보여 드려요.</p></div><div class="x-chips2">${dl.map(([d, l]) => `<a href="/${st.dongDir}/${d}.html">${l[0].dong} ${l.length}곳</a>`).join('')}</div></div></section>` : ''}
${schoolTables(st, list, ctx.slugOf, label)}
${faqHtml(faq)}${endHtml(st, `${label} 학생, 학교 일정에 맞춰 준비해요`, label + ' ' + st.word)}</div>`;
  const ld = [[st.hubName, 'schools.html']]; if (provPath) ld.push([prov, provPath]); ld.push([label, file]);
  return { file, path: '/' + file, cls: 'x-home', title: T, desc: `${label} 중학교 ${m.length}곳·고등학교 ${h.length}곳 ${st.word}. 동별 학교 목록, 2026학년도 2학기 기말 날짜, 주당 수업 시간을 나이스 자료로 정리했어요.`, body, jsonld: [faqLd(faq), crumbLd(o.origin, ld)] };
};

/* 시도 페이지 */
const provPage = (st, o, ctx, prov, regs) => {
  const all = regs.flatMap(r => r[1]), file = st.dir + '/' + PSLUG[prov] + '.html';
  const rows = regs.slice().sort((a, b) => b[1].length - a[1].length).map(([reg, L]) => { const x = finSpan(L.filter(s => s.kind === '중학교')); return [`<a href="/${st.dir}/${reg}.html"><b>${L[0].t1}</b></a>`, L.filter(s => s.kind === '중학교').length + '곳', L.filter(s => s.kind === '고등학교').length + '곳', x.n ? md(x.first) + '~' + md(x.last) : '-']; });
  const top = regs.slice().sort((a, b) => b[1].length - a[1].length)[0];
  const faq = [
    [`${prov} 중·고등학교는 몇 곳이에요?`, `나이스 기준 중학교 ${all.filter(s => s.kind === '중학교').length}곳, 고등학교 ${all.filter(s => s.kind === '고등학교').length}곳이에요. 가장 많은 곳은 ${top[1][0].t1}(${top[1].length}곳)이에요.`],
    ['시험 날짜는 어디서 가져왔어요?', '학교가 나이스 교육정보 개방 포털에 올린 2026학년도 학사일정이에요. 올리지 않은 학교는 미공개로 적었어요.'],
    [`${prov} ${st.word} 비용은?`, `중등 시간당 ${f(st.rate('중학교'))}, 고등 ${f(st.rate('고등학교'))}부터예요.`],
  ];
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><div class="x-crumb"><a href="/schools.html">${st.hubName}</a> › ${prov}</div><span class="x-eye">${prov} · ${regs.length}개 시군구 · 학교 ${all.length}곳</span><h1>${prov} ${st.word},<br><em>시군구별 학교</em></h1><p class="x-sub">${prov} 중·고등학교 ${all.length}곳을 시군구, 동 순서로 모았어요.</p></div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>AREAS</span><h2>${prov} 시군구별 중·고등학교</h2></div>${tbl(['지역', '중학교', '고등학교', '중학교 2학기 기말'], rows)}</div></section>
${faqHtml(faq)}${endHtml(st, `${prov} 학생, 학교 일정에 맞춰 준비해요`, prov + ' ' + st.word)}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title: `${prov} ${st.word} | 시군구별 중·고등학교 ${all.length}곳 | ${o.siteName}`, desc: `${prov} ${regs.length}개 시군구 중·고등학교 ${all.length}곳 ${st.word}. 지역과 동을 고르면 학교별 시험 일정과 과목별 정리가 나와요.`, body, jsonld: [faqLd(faq), crumbLd(o.origin, [[st.hubName, 'schools.html'], [prov, file]])] };
};

/* 전국 페이지 */
const hubPage = (st, o, ctx, byProv) => {
  const L = ctx.L;
  const rows = ORDER.filter(p => byProv[p]).map(p => { const all = byProv[p].flatMap(r => r[1]); const href = byProv[p].length === 1 ? `/${st.dir}/${byProv[p][0][0]}.html` : `/${st.dir}/${PSLUG[p]}.html`; return [`<a href="${href}"><b>${p}</b></a>`, all.filter(s => s.kind === '중학교').length + '곳', all.filter(s => s.kind === '고등학교').length + '곳']; });
  const nm = L.filter(s => s.kind === '중학교').length, nh = L.length - nm;
  const faq = [
    ['몇 개 학교를 정리했어요?', `나이스 학교기본정보 기준 중학교 ${nm}곳, 고등학교 ${nh}곳이에요. 학교마다 대표 페이지와 수학·영어 페이지가 있어요.`],
    ['시험 날짜는 어디서 가져왔어요?', '학교가 나이스 교육정보 개방 포털에 올린 2026학년도 학사일정이에요. 올리지 않은 학교는 미공개로 적었어요.'],
    [`${st.word} 비용은?`, `중등 시간당 ${f(st.rate('중학교'))}, 고등 ${f(st.rate('고등학교'))}부터예요.`],
  ];
  const body = `<div class="x-sp"><section class="x-hero"><div class="wrap"><div class="x-crumb"><a href="/">홈</a> › ${st.hubName}</div><span class="x-eye">전국 중학교 ${nm}곳 · 고등학교 ${nh}곳 · 나이스 자료</span><h1>${st.hubName},<br><em>우리 학교</em>부터 찾아요</h1><p class="x-sub">시도 → 시군구 → 동 → 학교 순서로 찾으면 2026학년도 시험 일정, 학년별 주당 수업 시간, 수학·영어 과목별 정리가 나와요.</p>
<div class="x-cta"><a class="x-btn p" href="${st.cta(st.word)}"><span>${st.ctaLabel}</span></a><a class="x-btn s" href="/price.html">수업료 보기</a></div></div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>REGIONS</span><h2>시도별 중·고등학교</h2></div>${tbl(['시도', '중학교', '고등학교'], rows)}</div></section>
${faqHtml(faq)}${endHtml(st, '우리 아이 학교 일정에 맞춰 준비해요', st.word)}</div>`;
  return { file: 'schools.html', path: '/schools.html', cls: 'x-home', title: `${st.hubName} | 전국 중·고등학교 ${L.length}곳 시험 일정·과목별 ${st.word} | ${o.siteName}`, desc: `전국 중학교 ${nm}곳, 고등학교 ${nh}곳의 2026학년도 시험 일정, 주당 수업 시간, 수학·영어 ${st.word} 페이지를 나이스 자료로 정리했어요.`, body, jsonld: [faqLd(faq), crumbLd(o.origin, [[st.hubName, 'schools.html']])] };
};

/* 학교 대표 페이지에 과목 링크 붙이기 */
const addSubjLinks = (st, p, S, ctx) => {
  const base = '/school/' + ctx.slugOf[S.code];
  const dongA = S.dslug ? `<a href="/${st.dongDir}/${S.dslug}.html">${S.dong} 학교 모두 보기</a>` : '';
  const blk = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SUBJECTS</span><h2>${sn(S.name)} 과목별 ${st.word}</h2></div><div class="x-chips2"><a href="${base}/math.html">${S.name} 수학${st.word}</a><a href="${base}/english.html">${S.name} 영어${st.word}</a>${dongA}</div></div></section>`;
  const at = p.body.search(/<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>(FAQ|Q&amp;A)/);
  p.body = at > 0 ? p.body.slice(0, at) + blk + p.body.slice(at) : p.body + blk;
  return p;
};

/* 전체 페이지 목록 만들기 (사이트 공통) */
const assemble = async (key, styleName, schoolPage) => {
  const ctx = await load(); const st = STYLES[styleName];
  const B = SITES[key]; const o = { origin: B.origin, siteName: B.name };
  const byProv = {}; for (const [reg, list] of Object.entries(ctx.byReg)) (byProv[list[0].prov] ||= []).push([reg, list]);
  ctx.multi = Object.fromEntries(Object.entries(byProv).map(([p, r]) => [p, r.length > 1]));
  const pages = [() => hubPage(st, o, ctx, byProv)];
  const noidx = [];
  for (const [prov, regs] of Object.entries(byProv)) {
    const provPath = regs.length > 1 ? st.dir + '/' + PSLUG[prov] + '.html' : null;
    if (provPath) pages.push(() => provPage(st, o, ctx, prov, regs));
    for (const [reg, list] of regs) {
      pages.push(() => regPage(st, o, ctx, reg, list));
      const dongs = {}; for (const s of list) if (s.dslug) (dongs[s.dslug] ||= []).push(s);
      for (const [d, l] of Object.entries(dongs)) pages.push(() => dongPage(st, o, ctx, d, l));
      for (const S of list) {
        const empty = !(S.week && S.week['수학']) && !(S.exams && S.exams.length);
        const sl = ctx.slugOf[S.code];
        if (empty) noidx.push('school/' + sl + '.html', 'school/' + sl + '/math.html', 'school/' + sl + '/english.html');
        const ld = [[st.hubName, 'schools.html']]; if (provPath) ld.push([prov, provPath]); ld.push([S.glf, st.dir + '/' + reg + '.html']); if (S.dslug) ld.push([S.dong, st.dongDir + '/' + S.dslug + '.html']);
        const opt = {
          crumb: `<a href="/schools.html">${st.hubName}</a> › ${provPath ? `<a href="/${provPath}">${prov}</a> › ` : ''}<a href="/${st.dir}/${reg}.html">${provPath ? S.t1 : S.glf}</a>${S.dslug ? ` › <a href="/${st.dongDir}/${S.dslug}.html">${S.dong}</a>` : ''}`,
          ld, ld2: [S.glf, st.dir + '/' + reg + '.html'], guHref: '/' + st.dir + '/' + reg + '.html', areaHref: '/' + st.dir + '/' + reg + '.html',
          href: (code) => '/school/' + ctx.slugOf[code] + '.html', subHref: (code, sub) => '/school/' + ctx.slugOf[code] + '/' + sub + '.html',
        };
        pages.push(() => addSubjLinks(st, schoolPage(S, o, opt), S, ctx));
        for (const sub of ['math', 'english']) pages.push(() => SUBJECT.page(styleName, S, sub, o, opt, ctx));
      }
    }
  }
  const C = KIT.sites[key]; C.extraPages = (C.extraPages || []).concat(pages);
  C.css = (C.css || '') + (SCHOOL.CSS || '');
  globalThis['NOIDX_' + key] = noidx;
  globalThis['PROVS_' + key] = ORDER.filter(p => byProv[p]).map(p => [p + ' ' + byProv[p].reduce((a, r) => a + r[1].length, 0) + '곳', byProv[p].length === 1 ? '/' + st.dir + '/' + byProv[p][0][0] + '.html' : '/' + st.dir + '/' + PSLUG[p] + '.html']);
  return { schools: ctx.L.length, middle: ctx.L.filter(s => s.kind === '중학교').length, high: ctx.L.filter(s => s.kind === '고등학교').length, regions: Object.keys(ctx.byReg).length, pages: pages.length, noindex: noidx.length };
};

/* 빌드 뒤: 빈 학교 검색 제외 + 사이트맵에서 빼기 + 안내 페이지에 학교 찾기 블록 */
const post = async (key, hubFiles) => {
  const out = SITES[key].out; let n = 0; const list = globalThis['NOIDX_' + key] || [];
  for (const f of list) { try { let h = await fs.readFile(out + f, 'utf8'); if (!h.includes('noindex')) { h = h.replace('<head>', '<head><meta name="robots" content="noindex,follow">'); await fs.writeFile(out + f, h); n++; } } catch (e) {} }
  try { const drop = new Set(list.map(f => '/' + f)); let sm = await fs.readFile(out + 'sitemap.xml', 'utf8'); sm = sm.replace(/\s*<url><loc>[^<]*?(\/school\/[^<]+)<\/loc>.*?<\/url>/g, (m, p) => drop.has(p) ? '' : m); await fs.writeFile(out + 'sitemap.xml', sm); } catch (e) {}
  for (const hf of hubFiles || []) {
    try { let h = await fs.readFile(out + hf, 'utf8'); if (!h.includes('id="find-school"')) { const blk = '<section class="x-blk" id="find-school"><div class="wrap"><div class="x-sh"><span>SCHOOLS</span><h2>우리 학교 찾기</h2><p>전국 중·고등학교의 2026학년도 시험 일정과 주당 수업 시간, 수학·영어 과목별 정리를 나이스 자료로 만들었어요.</p></div><div class="x-chips2">' + (globalThis['PROVS_' + key] || []).map(([nm, href]) => '<a href="' + href + '">' + nm + '</a>').join('') + '</div><p style="margin-top:18px"><a class="x-btn s" href="/schools.html">전국 학교 전체 보기 →</a></p></div></section>'; const at = h.indexOf('<section class="x-end"'); h = at > 0 ? h.slice(0, at) + blk + h.slice(at) : h.replace('</main>', blk + '</main>'); await fs.writeFile(out + hf, h); } } catch (e) {}
  }
  return { noindex: n };
};

globalThis.NATION = {
  load, ORDER, PSLUG, STYLES, assemble, post, util: { md, back, days, gender, sn, cls, jo, pick, hash, tbl, faqHtml, faqLd, crumbLd, endHtml },
  prepare: (key = 'hwasang') => assemble(key, 'online', (S, o, opt) => SCHOOL.PAGE(S, SITES[key].domain, opt)),
};
})();
