/* intlschools.js — 국제학교 3개 사이트 = 과목 전문 (2026-12-29 개편)
   국제학교.kr=수학, ontutor.kr=영어, intlschool.co.kr=과학. 데이터: data/intl/<group>.json (공식 자료, 값마다 src)
   사이트마다: /school/<slug>.html(학교 × 그 과목군, 과목별 과외 소제목), /subject/<course>.html, /country/<c>.html, /schools.html */
(() => {
const DATA_GROUPS = ['kr-a', 'kr-b', 'sg', 'my', 'vn', 'cn', 'hk', 'sea', 'etc'].concat(typeof process !== 'undefined' && process.env.INTL_MOCK ? ['_mock'] : []);
const v = (x) => x && typeof x === 'object' && !Array.isArray(x) && 'v' in x ? x.v : (x === undefined ? null : x);
const sv = (x) => x && typeof x === 'object' && !Array.isArray(x) && 'src' in x ? x.src : null;
const arr = (x) => { const y = v(x); return Array.isArray(y) ? y.filter(z => z != null && z !== '').map(String) : (y == null || y === '' || y === false || y === true ? [] : String(y).split(/\s*[,;]\s*/).filter(Boolean)); };
const str = (x) => { const y = v(x); return y == null || y === '' ? null : Array.isArray(y) ? y.join(', ') : typeof y === 'object' ? JSON.stringify(y) : y; };
const has = (x) => { const y = v(x); return y !== null && y !== undefined && y !== '' && !(Array.isArray(y) && !y.length); };
const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jo = (w, a, b) => { const s = String(w); const c = s.charCodeAt(s.length - 1); if (!(c >= 0xAC00 && c <= 0xD7A3)) return s + (/[aeiouyAEIOUY]$|[0-9]$/.test(s) ? b : (/[lmnrLMNR]$/.test(s) ? a : b)); return s + ((c - 0xAC00) % 28 ? a : b); };
const hash = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const pick = (a, seed, salt = 0) => a[(hash(seed) + salt * 7) % a.length];
const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec = (eye, h2, p, inner, white) => `<section class="x-blk${white ? ' x-white' : ''}"><div class="wrap"><div class="x-sh"><span>${eye}</span><h2>${h2}</h2>${p ? `<p>${p}</p>` : ''}</div>${inner || ''}</div></section>`;
const faqHtml = (faq, h, eye = 'FAQ') => faq.length ? `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>${eye}</span><h2>${h}</h2></div><div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>` : '';
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]+>/g, '') } })) });
const crumbLd = (origin, items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: origin + '/' + p })) });
const orgLd = (S) => ({ '@context': 'https://schema.org', '@type': S.korean ? 'School' : 'School', name: S.en || S.ko, alternateName: [S.ko, S.short].filter(Boolean), url: S.website || undefined, foundingDate: S.founded ? String(S.founded) : undefined, address: { '@type': 'PostalAddress', addressLocality: S.city || undefined, addressCountry: S.country || undefined } });
const T = (t) => '/contact.html?topic=' + encodeURIComponent(t) + '#form';
const link = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="nofollow noopener">${t}</a>` : t;
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return '공식 자료'; } };

const CITY = { '서울': 'seoul', '제주': 'jeju', '서귀포': 'jeju', '인천': 'incheon', '성남': 'seongnam', '수원': 'suwon', '부산': 'busan', '대구': 'daegu', '대전': 'daejeon', '광주': 'gwangju', '울산': 'ulsan', '거제': 'geoje', '의정부': 'uijeongbu', '평택': 'pyeongtaek', '가평': 'gapyeong', '고양': 'goyang', '화성': 'hwaseong', '세종': 'sejong', '싱가포르': 'singapore', '쿠알라룸푸르': 'kuala-lumpur', '페낭': 'penang', '조호르': 'johor', '조호르바루': 'johor', '이스칸다르': 'johor', '푸트라자야': 'putrajaya', '셀랑고르': 'selangor', '호찌민': 'ho-chi-minh', '호치민': 'ho-chi-minh', '하노이': 'hanoi', '상하이': 'shanghai', '베이징': 'beijing', '칭다오': 'qingdao', '쑤저우': 'suzhou', '선전': 'shenzhen', '광저우': 'guangzhou', '톈진': 'tianjin', '다롄': 'dalian', '홍콩': 'hong-kong', '마닐라': 'manila', '세부': 'cebu', '방콕': 'bangkok', '치앙마이': 'chiang-mai', '자카르타': 'jakarta', '발리': 'bali', '프놈펜': 'phnom-penh', '울란바토르': 'ulaanbaatar', '도쿄': 'tokyo', '요코하마': 'yokohama', '고베': 'kobe', '오사카': 'osaka', '타이베이': 'taipei', '가오슝': 'kaohsiung', '타이중': 'taichung', '뉴델리': 'new-delhi', '델리': 'new-delhi', '두바이': 'dubai', '코다이카날': 'kodaikanal', '무수리': 'mussoorie', '마카티': 'manila', '타기그': 'manila', '파시그': 'manila' };
const COUNTRY = { '한국': 'korea', '대한민국': 'korea', '싱가포르': 'singapore', '말레이시아': 'malaysia', '베트남': 'vietnam', '중국': 'china', '홍콩': 'hong-kong', '필리핀': 'philippines', '태국': 'thailand', '인도네시아': 'indonesia', '캄보디아': 'cambodia', '몽골': 'mongolia', '일본': 'japan', '대만': 'taiwan', '인도': 'india', '아랍에미리트': 'uae', 'UAE': 'uae' };
const cslug = (c) => COUNTRY[c] || 'c' + (hash(c) % 99999);
const cityKey = (c) => { if (!c) return null; for (const k of Object.keys(CITY)) if (c.includes(k)) return CITY[k]; return 'x' + (hash(c) % 99999); };
const KUKJE_OLD = [[/nlcs|north london/i, 'nlcs-jeju'], [/branksome/i, 'branksome-hall-asia'], [/korea international school.*jeju|kis jeju/i, 'kis-jeju'], [/johnsbury/i, 'sja-jeju'], [/chadwick/i, 'chadwick-songdo'], [/daegu international/i, 'daegu-dis'], [/^seoul foreign school/i, 'seoul-foreign-school'], [/yongsan/i, 'yongsan-yiss'], [/pangyo/i, 'kis-pangyo'], [/dwight school seoul/i, 'dwight-seoul'], [/dulwich college seoul/i, 'dulwich-seoul'], [/^seoul international school/i, 'sis-seongnam'], [/suwon/i, 'gsis-suwon'], [/taejon christian/i, 'tcis-daejeon'], [/dalton/i, 'cheongna-dalton']];

// 과목 분류
const GROUPS = [
  ['math', '수학', /math|calculus|statistic|algebra|geometry|precalc|further math|수학|미적분/i],
  ['english', '영어', /english|composition|\besl\b|\beal\b|영어/i],
  ['science', '과학', /physics|chemistry|biology|science|environmental|computer science|sports, exercise|design technology|물리|화학|생명|과학/i],
  ['humanities', '사회·인문', /history|economics|geography|psychology|business|global politics|philosophy|government|social|society|anthropology|religion|사회|역사|경제/i],
  ['lang', '제2외국어', /chinese|mandarin|spanish|french|german|japanese|korean|latin|greek|language b|ab initio|\bA: (language|literature)|\sB$|\sB \(|중국어|스페인어|일본어|한국어/i],
  ['arts', '예술', /art|music|theatre|drama|film|dance|visual|design|미술|음악/i],
];
const groupOf = (c) => { if (/physics|chemistry|biology/i.test(c)) return 'science'; for (const [k, , re] of GROUPS) if (re.test(c)) return k; return 'other'; };
const SUBS = [['math', '수학'], ['english', '영어'], ['science', '과학']];

// 프로그램 설명(짧게, 사실만)
const PROG = {
  'IB PYP': ['초등 과정', '만 3~12세 대상 IB 초등 프로그램'], 'IB MYP': ['중등 과정', '만 11~16세 대상 IB 중등 프로그램(5년)'], 'IB DP': ['고교 2년', '만 16~19세 대상 IB 디플로마(2년, 45점 만점)'], 'IB CP': ['고교 2년', 'IB 진로 연계 과정'],
  'AP': ['고교 과목', '미국 College Board 대학 과목 시험(5월, 1~5점)'], 'IGCSE': ['Year 10~11', '영국식 2년 과정 시험'], 'A Level': ['Year 12~13', '영국식 대입 과정(AS·A2)'], 'BTEC': ['직업 과정', '영국 Pearson 직업 자격'],
};
const progNorm = (p) => { const s = String(p); if (/PYP|primary years/i.test(s)) return 'IB PYP'; if (/MYP|middle years/i.test(s)) return 'IB MYP'; if (/\bCP\b|career/i.test(s)) return 'IB CP'; if (/\bDP\b|diploma programme|IB diploma/i.test(s)) return 'IB DP'; if (/^AP\b|advanced placement/i.test(s)) return 'AP'; if (/IGCSE|GCSE/i.test(s)) return 'IGCSE'; if (/A[ -]?Level|AS level/i.test(s)) return 'A Level'; if (/BTEC/i.test(s)) return 'BTEC'; return s; };


const DPMAP = { 'MATH ANALYSIS': 'Mathematics: Analysis and Approaches', 'MATH APPS': 'Mathematics: Applications and Interpretation', 'BUS MAN': 'Business Management', 'COMPUTER SC.': 'Computer Science', 'DESIGN TECH.': 'Design Technology', 'DIGITAL SOC.': 'Digital Society', 'ENV. AND SOC.': 'Environmental Systems and Societies', 'GLOB. POL': 'Global Politics', 'SPORTS EX SCI': 'Sports, Exercise and Health Science', 'SOC.CUL.ANTH.': 'Social and Cultural Anthropology', 'WORLD RELIG.': 'World Religions', 'CLASS.GREEK': 'Classical Greek', 'FOOD SCI.TECH': 'Food Science and Technology', 'LIT AND PERF': 'Literature and Performance', 'VISUAL ARTS': 'Visual Arts', 'MANDARIN AB.': 'Mandarin ab initio' };
const DPDROP = /^(THEORY KNOWL\.?|EXTENDED MATH|INT HUMANIT|INT SCIENCES|INTERDISC|DESIGN|LANG AND CULT|PHE|PERS PROJECT|REF PROJECT|SYS TR DUAL [AB]|MATHEMATICS)$|^[A-Z]+ (S |T )?LAL?$|^THEORY OF KNOWLEDGE|^(TOK|EXTENDED ESSAY|CAS)$/i;
const LANGN = { AFRIKAA: 'Afrikaans', AZERBAI: 'Azerbaijani', CHICHEW: 'Chichewa', DZONGKH: 'Dzongkha', ESTONIA: 'Estonian', FILIPIN: 'Filipino', GEORGIA: 'Georgian', HUNGARI: 'Hungarian', INDONES: 'Indonesian', JAPANES: 'Japanese', KINYARW: 'Kinyarwanda', KISWAHI: 'Kiswahili', LITHUAN: 'Lithuanian', MACEDON: 'Macedonian', MONGOLI: 'Mongolian', NORWEGI: 'Norwegian', PORTUGU: 'Portuguese', UKRAINI: 'Ukrainian', VIETNAM: 'Vietnamese' };
const tc = (w) => w.charAt(0) + w.slice(1).toLowerCase();
const normDP = (s) => { s = String(s).trim(); if (DPDROP.test(s)) return null; if (s !== s.toUpperCase()) return s; if (DPMAP[s]) return DPMAP[s];
  let m = s.match(/^([A-Z]+) A (LAL|LIT)$/); if (m) return (LANGN[m[1]] || tc(m[1])) + (m[2] === 'LAL' ? ' A: Language and Literature' : ' A: Literature');
  m = s.match(/^([A-Z]+) B$/); if (m) return (LANGN[m[1]] || tc(m[1])) + ' B';
  m = s.match(/^([A-Z]+) AB\.?$/); if (m) return (LANGN[m[1]] || tc(m[1])) + ' ab initio';
  m = s.match(/^CHINESE B - (\w+)/); if (m) return 'Chinese B (' + tc(m[1]) + ')';
  return s.split(/\s+/).map(tc).join(' '); };
const GORDER = ['math', 'english', 'science', 'humanities', 'lang', 'arts', 'other'];
let LOADED = null;
const load = async () => {
  if (LOADED) return LOADED;
  const L = [];
  for (const g of DATA_GROUPS) {
    let a = []; try { a = JSON.parse(await fs.readFile(G + 'data/intl/' + g + '.json', 'utf8')); } catch (e) { continue; }
    let fl = []; try { fl = JSON.parse(await fs.readFile(G + 'data/intl/fill-' + g + '.json', 'utf8')); } catch (e) {}
    const FM = {}; for (const x of fl) if (x && x.q) FM[x.q] = x;
    for (const r0 of a) {
      const r = r0 && FM[r0.q] ? Object.assign({}, r0) : r0;
      if (r && FM[r.q]) for (const [fk, fv] of Object.entries(FM[r.q])) { if (fk === 'q') continue; if (!has(r[fk])) r[fk] = fv; if (r.k && ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects'].includes(fk)) { const kn = { dp_subjects: 'dp', ap_courses: 'ap', igcse_alevel_subjects: 'uk' }[fk]; if (!arr(r.k[kn]).length) r.k = Object.assign({}, r.k, { [kn]: arr(fv) }); } }
      if (!r || r.status === 'not_found' || !(r.name_en || r.name_ko)) continue;
      const K = r.k || {}; const kk = (n, f) => K[n] !== undefined && K[n] !== '' ? K[n] : f;
      const en = r.name_en || null, ko = kk('name_ko', r.name_ko || en);
      const progs = [...new Set(arr(r.programmes).map(progNorm))];
      const korean = v(r.system) === 'Korean' || /국제(중|고)/.test(ko || '');
      const S = {
        g, raw: r, en, ko, short: kk('short', r.short || null), country: r.country || (g.startsWith('kr') ? '한국' : ''), city: kk('city', r.city || ''), area: kk('area', r.area || '') || '', website: r.website || null,
        founded: kk('founded', str(r.founded)), grades: kk('grades', str(r.grades)), system: kk('system', str(r.system)), progs, korean,
        dp: arr(K.dp).length ? arr(K.dp) : arr(r.dp_subjects), ap: arr(K.ap).length ? arr(K.ap) : arr(r.ap_courses), uk: arr(K.uk).length ? arr(K.uk) : arr(r.igcse_alevel_subjects), results: kk('results', str(r.results)),
        yearStart: kk('year_start', str(r.year_start)), cutoff: kk('cutoff', str(r.age_cutoff)), tests: arr(K.tests).length ? arr(K.tests) : arr(r.admission_tests), steps: arr(K.steps).length ? arr(K.steps) : arr(r.admission_steps), fee: kk('fee', str(r.application_fee)), eal: kk('eal', str(r.eal)), langp: kk('langp', str(r.language_policy)),
        students: kk('students', str(r.students)), nats: kk('nationalities', str(r.nationalities)), accr: arr(r.accreditation), boarding: v(r.boarding), knote: kk('knote', str(r.korean_note)),
      };
      S.slug = (en || ({ '선인국제중학교': 'Seonin International Middle School' })[ko] || ko).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'school-' + (hash(ko) % 99999);
      S.cslug = cslug(S.country); S.ckey = cityKey(S.city) || S.cslug;
      S.nm = S.short || S.ko; // 페이지 안 부르는 이름
      S.old = g.startsWith('kr') ? (KUKJE_OLD.find(([re]) => re.test(en || '')) || [])[1] || null : null;
      S.dp = [...new Set(S.dp.map(normDP).filter(Boolean))];
      S.courses = [...S.dp.map(c => ['IB DP', c]), ...S.ap.map(c => ['AP', c]), ...S.uk.map(c => [/A ?Level|AS /i.test(c) ? 'A Level' : 'IGCSE', c])];
      S.byGroup = {}; for (const [p, c] of S.courses) (S.byGroup[groupOf(c)] ||= []).push([p, c]);
      // 출처 모음
      S.srcs = []; for (const k of Object.keys(r)) { const s = sv(r[k]); for (const u of [].concat(s || [])) if (u && /^https?:/.test(u) && !S.srcs.includes(u)) S.srcs.push(u); }
      L.push(S);
    }
  }
  const dk = new Set(); for (let i = L.length - 1; i >= 0; i--) { const S = L[i]; const key = (S.en || S.ko).toLowerCase().replace(/[^a-z0-9가-힣]/g, ''); const wk = S.website ? S.website.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : null; if (dk.has(key)) { L.splice(i, 1); continue; } dk.add(key); }
  const shc = {}; for (const S of L) if (S.short) shc[S.short] = (shc[S.short] || 0) + 1;
  for (const S of L) if (S.short && shc[S.short] > 1) { S.nm = S.short + ' ' + (S.city && S.city !== S.country ? S.city : S.country); }
  const nmc = {}; for (const S of L) nmc[S.nm] = (nmc[S.nm] || 0) + 1; for (const S of L) if (nmc[S.nm] > 1) S.nm = S.ko;
  const seen = {}; for (const S of L) { if (seen[S.slug]) S.slug += '-' + (seen[S.slug]++ + 1); else seen[S.slug] = 1; }
  const byCountry = {}; for (const S of L) (byCountry[S.country] ||= []).push(S);
  const byCity = {}; for (const S of L) (byCity[S.ckey] ||= []).push(S);
  return LOADED = { L, byCountry, byCity };
};

const srcList = (S, lim = 8) => S.srcs.length ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SOURCES</span><h2>${S.nm} 자료 출처</h2><p>학교 공식 페이지에서 직접 확인한 값만 옮겼어요. 학교가 안내를 바꾸면 학교 공지가 우선이에요.</p></div><ul class="x-notes">${S.srcs.slice(0, lim).map(u => `<li>${link(u, esc(host(u)) + ' · ' + esc((() => { const pth = u.replace(/^https?:\/\/[^/]+/, ''); try { return decodeURI(pth); } catch (e) { return pth; } })().slice(0, 60) || '/'))}</li>`).join('')}</ul></div></section>` : '';
const where = (S) => [S.country !== '한국' ? S.country : '', S.city && S.city !== S.country ? S.city : '', S.area && S.area !== S.city ? S.area : ''].filter(Boolean).join(' ');
const progShow = (S) => { const k = S.progs.filter(p => PROG[p]); return k.length ? k : []; };
const progTxt = (S) => progShow(S).length ? progShow(S).join('·') : S.korean ? '한국 교육과정' : (S.system || '');
const peersOf = (ctx, S, n = 4, salt = 0) => { const P = (ctx.byCity[S.ckey] || []).filter(p => p !== S); const sc = (p) => progShow(p).filter(x => S.progs.includes(x)).length * 1000 + ((hash(S.slug + p.slug) + salt) % 997); return P.sort((a, b) => sc(b) - sc(a)).slice(0, n); };
const hero = (crumb, eye, h1, lead, ctaHref, ctaLabel, box, sec2) => `<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb">${crumb}</div><span class="x-eye">${eye}</span><h1>${h1}</h1><p class="x-sub">${lead}</p>
  <div class="x-cta"><a class="x-btn p" href="${ctaHref}"><span>${ctaLabel}</span></a>${sec2 || ''}</div></div>
 ${typeof box === 'string' ? box : `<aside class="x-whobox"><h3>${box[0]}</h3><ul>${box[1].filter(Boolean).map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul></aside>`}
</div></section>`;
const endBlk = (h, topic, label) => `<section class="x-end"><div class="wrap"><h2>${h}</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${T(topic)}">${label}</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>`;

const WHEN = { 'IB DP': '11~12학년, 2년', 'AP': '보통 10~12학년, 학교가 학년을 정함', 'IGCSE': 'Year 10~11', 'A Level': 'Year 12~13' };
/* ───────── 과목 전문 3사이트 (2026-12-29 개편) ─────────
   국제학교.kr = 수학 전문, ontutor.kr = 영어 전문, intlschool.co.kr = 과학 전문.
   같은 학교 자료를 쓰되 사이트마다 한 과목군만 다룬다. 같은 "학교 × 과목" 키워드는 한 사이트에만 있다.
   학교 페이지 안에 과목별 과외 소제목(H3)을 넣고, 과목 일반 설명은 /subject/ 안내 페이지에만 둔다. */
const SUBJ = { kukje: ['math', '수학'], ontutor: ['english', '영어'], intl: ['science', '과학'] };
const CHECKED = '2026년 12월';
const slugify = (s) => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cleanC = (c) => String(c).replace(/\s*\(?\b(HL\/SL|SL\/HL|HL|SL)\b\)?/g, '').replace(/\s+/g, ' ').trim();
const SCI = [[/environmental|\bESS\b/i, 'Environmental Science'], [/computer science principles|\bCSP\b/i, 'Computer Science Principles'], [/computer science a\b|\bCSA\b/i, 'Computer Science A'], [/computer|comp\.? sci/i, 'Computer Science'], [/design tech/i, 'Design Technology'], [/sports|exercise/i, 'Sports, Exercise and Health Science'], [/physics c.*(electric|e&m|magnet)/i, 'Physics C: Electricity and Magnetism'], [/physics c/i, 'Physics C: Mechanics'], [/physics 1/i, 'Physics 1'], [/physics 2/i, 'Physics 2'], [/physics/i, 'Physics'], [/chemistry/i, 'Chemistry'], [/biology/i, 'Biology'], [/co-?ordinated|combined|double award|integrated science|^(igcse |gcse )?sciences?( \(.*\))?$/i, 'Combined Science']];
const PFX = { 'IB DP': 'IB', 'AP': 'AP', 'IGCSE': 'IGCSE', 'A Level': 'A Level' };
const canon = (k, P, c0) => {
  const c = cleanC(c0); let lab = null;
  if (k === 'math') {
    if (P === 'IB DP') lab = /analysis/i.test(c) ? 'IB Math AA' : /applica|interpret/i.test(c) ? 'IB Math AI' : null;
    else if (P === 'AP') lab = /calculus\s*ab/i.test(c) ? 'AP Calculus AB' : /calculus\s*bc/i.test(c) ? 'AP Calculus BC' : /pre-?\s*calc/i.test(c) ? 'AP Precalculus' : /statistic/i.test(c) ? 'AP Statistics' : /calculus/i.test(c) ? 'AP Calculus' : null;
    else if (P === 'IGCSE') lab = /additional|further pure/i.test(c) ? 'IGCSE Additional Mathematics' : 'IGCSE Mathematics';
    else if (P === 'A Level') lab = /further/i.test(c) ? 'A Level Further Mathematics' : 'A Level Mathematics';
  } else if (k === 'english') {
    if (P === 'IB DP') lab = /english b\b/i.test(c) ? 'IB English B' : /perform/i.test(c) ? 'IB Literature and Performance' : /lang\w*\.?\s*(and|&)\s*lit/i.test(c) ? 'IB English A: Language and Literature' : /lit/i.test(c) ? 'IB English A: Literature' : null;
    else if (P === 'AP') lab = /lit/i.test(c) ? 'AP English Literature' : /lang|composition/i.test(c) ? 'AP English Language' : null;
    else if (P === 'IGCSE') lab = /lit/i.test(c) ? 'IGCSE English Literature' : /second|\bESL\b|\bEAL\b/i.test(c) && !/first/i.test(c) ? 'IGCSE English as a Second Language' : 'IGCSE English Language';
    else if (P === 'A Level') lab = /lit/i.test(c) ? 'A Level English Literature' : 'A Level English Language';
  } else if (k === 'science') {
    const m = SCI.find(([re]) => re.test(c));
    if (m) { let b = m[1]; if (P === 'IB DP' && b === 'Environmental Science') b = 'Environmental Systems and Societies'; if (P !== 'AP' && /^Physics [12C]/.test(b)) b = 'Physics'; if (P !== 'AP' && /^Computer Science (A|Principles)$/.test(b)) b = 'Computer Science'; lab = PFX[P] + ' ' + b; }
  }
  if (!lab) lab = (c.startsWith(PFX[P]) ? '' : PFX[P] + ' ') + c;
  return { key: slugify(lab), lab, P, raw: c0 };
};
const prepSubj = (ctx) => {
  for (const S of ctx.L) {
    if (S.subj) continue; S.subj = {};
    for (const [k] of SUBS) { const seen = {}; const out = []; for (const [p, c] of S.courses) { if (groupOf(c) !== k) continue; if (/seminar|research|capstone/i.test(c)) continue; const x = canon(k, p, c); if (seen[x.key]) continue; seen[x.key] = 1; out.push(x); } S.subj[k] = out; }
  }
};
const TESTK = { math: /math|수학|MAP|numer/i, english: /english|영어|WIDA|reading|writing|읽기|작문|에세이|PTE|IELTS|TOEFL|SLATE|language/i, science: /science|과학/i };
const eligible = (S, k) => S.subj[k].length > 0 || (k !== 'science' && S.progs.some(p => /IB|AP|IGCSE|A Level/.test(p)) && (S.tests.some(t => TESTK[k].test(t)) || (k === 'english' && S.eal)));

// 과목 일반 설명 (과목 안내 페이지에만 노출). 공식 평가 구조만 적는다.
const GUIDE = {
  'ib-math-aa': ['IB 디플로마 수학 두 과목 중 대수·함수·미적분 증명 쪽에 무게를 둔 과목이에요. SL과 HL이 있어요.', 'SL: Paper 1(계산기 없음) 40% + Paper 2(계산기) 40% + 탐구 보고서(IA) 20%. HL: Paper 1·2 각 30% + Paper 3 20% + IA 20%.', '학교 진도에 맞춘 단원 정리, 계산기 없는 Paper 1 연습, IA 주제 잡기와 구조 피드백'],
  'ib-math-ai': ['IB 디플로마 수학 두 과목 중 통계·모델링·실생활 응용에 무게를 둔 과목이에요. SL과 HL이 있어요.', 'SL: Paper 1·2(둘 다 계산기) 각 40% + IA 20%. HL: Paper 1·2 각 30% + Paper 3 20% + IA 20%.', 'GDC(그래픽 계산기) 활용, 통계·모델링 문제 해석, IA 데이터 분석 구조'],
  'ap-calculus-ab': ['미국 College Board의 대학 1학기 수준 미적분 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '극한·미분·적분 개념 정리, 계산기 구간과 비계산기 구간 연습, 서술형 풀이 쓰는 법'],
  'ap-calculus-bc': ['AP Calculus AB 범위에 급수·매개변수·극좌표 단원이 더해진 미적분 과목이에요. 성적표에 AB 하위 점수도 나와요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', 'AB 범위 복습과 BC 추가 단원(급수 등) 집중, 서술형 풀이 쓰는 법'],
  'ap-calculus': ['학교 과목표에 AB·BC 구분 없이 AP Calculus로 적힌 과목이에요. 실제로 어느 시험을 보는지는 학교 수업 안내로 확인해요.', 'AB·BC 모두 객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '학교가 정한 AB 또는 BC 범위에 맞춘 단원 정리'],
  'ap-precalculus': ['미적분 전 단계로 함수(다항·지수·로그·삼각)를 다루는 AP 과목이에요.', '객관식 62.5% + 서술형 37.5%, 매년 5월 시험(1~5점).', '함수 단원별 개념과 그래프 해석, 미적분 준비'],
  'ap-statistics': ['자료 탐색, 표본·실험 설계, 확률, 통계적 추론을 다루는 AP 과목이에요.', '객관식 50% + 서술형 50%(탐구 과제 포함), 매년 5월 시험(1~5점).', '통계 용어를 영어로 정확히 쓰는 법, 추론 문제 서술 구조'],
  'igcse-mathematics': ['영국식 Year 10~11의 수학 자격 과목이에요. 학교마다 Cambridge·Edexcel 등 시험 기관이 달라요.', 'Cambridge는 Core·Extended 두 단계가 있고, 시험 기관마다 계산기 없는 시험과 계산기 시험 구성이 달라요.', '시험 기관 기출 위주 단원 정리, Extended 범위 심화'],
  'igcse-additional-mathematics': ['IGCSE 수학보다 범위가 넓은 심화 수학 과목이에요(미분·적분 기초 등). A Level 수학 준비로 많이 들어요.', '학년 말 외부 시험, 시험 기관마다 구성이 달라요.', 'IGCSE 수학과 겹치지 않는 심화 단원, A Level 연결'],
  'a-level-mathematics': ['영국식 Year 12~13 대입 수학이에요. 순수수학(Pure)과 통계·역학 단원으로 나뉘어요.', 'AS(1년차)·A2(2년차) 외부 시험, 시험 기관마다 단원 조합이 달라요.', 'Pure 단원과 통계·역학 단원을 학교 시험 기관 기준으로 정리'],
  'a-level-further-mathematics': ['A Level 수학 위에 더 깊은 순수수학과 응용 단원을 더한 과목이에요.', 'AS·A2 외부 시험, 시험 기관마다 선택 단원이 달라요.', 'Further Pure와 선택 단원 정리'],
  'ib-english-a-language-and-literature': ['IB 디플로마 언어·문학(그룹 1) 과목으로, 문학 작품과 광고·기사 같은 비문학 글을 함께 분석해요.', 'SL: Paper 1 35% + Paper 2 35% + 개별 구술(IO) 30%. HL: Paper 1 35% + Paper 2 25% + HL 에세이 20% + IO 20%.', '처음 보는 글 분석(Paper 1), 비교 에세이(Paper 2), IO 준비'],
  'ib-english-a-literature': ['IB 디플로마 언어·문학(그룹 1) 과목으로, 문학 작품만 깊게 읽어요.', 'SL: Paper 1 35% + Paper 2 35% + 개별 구술(IO) 30%. HL: Paper 1 35% + Paper 2 25% + HL 에세이 20% + IO 20%.', '작품 분석 에세이 구조, 처음 보는 문학 지문 분석, IO 준비'],
  'ib-english-b': ['IB 디플로마 언어 습득(그룹 2) 과목으로, 영어를 외국어로 배우는 학생용이에요. SL과 HL이 있어요.', 'Paper 1(쓰기) 25% + Paper 2(듣기·읽기) 50% + 개별 구술 25%.', '글 유형별 쓰기, 듣기·읽기 실전, 구술 연습'],
  'ib-literature-and-performance': ['문학 작품을 공연과 연결해 읽는 IB 디플로마 SL 과목이에요.', '외부 시험과 공연 관련 내부평가로 구성돼요.', '작품 분석과 공연 해석을 글로 정리하는 법'],
  'ap-english-language': ['논증·수사 분석 중심의 AP 영어 작문 과목이에요.', '객관식 45% + 에세이 3편(종합·수사 분석·논증) 55%, 매년 5월 시험.', '수사 분석과 논증 에세이 구조, 시간 안에 쓰는 연습'],
  'ap-english-literature': ['시·산문·희곡을 분석하는 AP 문학 과목이에요.', '객관식 45% + 에세이 3편(시 분석·산문 분석·문학 논증) 55%, 매년 5월 시험.', '시·산문 분석 에세이, 작품 근거 고르는 법'],
  'igcse-english-language': ['영어가 모국어 수준인 학생용 IGCSE 영어(First Language)예요.', '읽기·쓰기 외부 시험이 중심이고, 시험 기관마다 구성이 달라요.', '읽기 지문 분석과 글쓰기 유형 연습'],
  'igcse-english-as-a-second-language': ['영어를 제2언어로 배우는 학생용 IGCSE 영어예요.', '읽기·쓰기·듣기 시험이 있고, 말하기는 학교 선택에 따라 따로 평가해요.', '영역별 실전 연습과 쓰기 첨삭'],
  'igcse-english-literature': ['지정 작품(시·산문·희곡)을 읽고 분석하는 IGCSE 과목이에요.', '지정 작품 에세이 시험이 중심이고, 시험 기관마다 작품과 구성이 달라요.', '지정 작품별 주제·인물 정리와 에세이 구조'],
  'a-level-english-literature': ['영국식 Year 12~13 문학 과목이에요. 지정 작품을 깊게 읽고 비평 에세이를 써요.', 'AS·A2 외부 시험, 시험 기관마다 지정 작품과 과제가 달라요.', '지정 작품 비평 에세이와 처음 보는 지문 분석'],
  'a-level-english-language': ['영국식 Year 12~13 언어학 성격의 영어 과목이에요.', 'AS·A2 외부 시험, 시험 기관마다 구성이 달라요.', '언어 분석 용어와 에세이 구조'],
  'ib-biology': ['IB 디플로마 과학(그룹 4) 생명과학 과목이에요. SL과 HL이 있어요.', 'Paper 1(1A 객관식·1B 자료 분석) + Paper 2 80% + 과학 탐구(IA) 20%.', '단원 개념 정리, 자료 분석 문항, IA 연구 질문과 데이터 처리'],
  'ib-chemistry': ['IB 디플로마 과학(그룹 4) 화학 과목이에요. SL과 HL이 있어요.', 'Paper 1(1A 객관식·1B 자료 분석) + Paper 2 80% + 과학 탐구(IA) 20%.', '계산 문항, 반응 단원 정리, IA 실험 설계와 오차 분석'],
  'ib-physics': ['IB 디플로마 과학(그룹 4) 물리 과목이에요. SL과 HL이 있어요.', 'Paper 1(1A 객관식·1B 자료 분석) + Paper 2 80% + 과학 탐구(IA) 20%.', '공식 유도와 계산, 그래프 해석, IA 실험 데이터 처리'],
  'ib-environmental-systems-and-societies': ['환경 시스템과 사회를 함께 다루는 IB 디플로마 학제 간 과목이에요(그룹 3·4 겸용).', '외부 시험 + 개인 탐구(IA)로 구성돼요.', '사례 연구 정리, 자료 해석, IA 주제 잡기'],
  'ib-computer-science': ['IB 디플로마 컴퓨터 과학 과목이에요. SL과 HL이 있어요.', '외부 시험 + 프로그래밍 프로젝트(IA)로 구성돼요.', '이론 단원과 코드 작성, IA 프로젝트 구조'],
  'ib-design-technology': ['설계 과정과 제품 개발을 다루는 IB 디플로마 과목이에요.', '외부 시험 + 디자인 프로젝트(IA)로 구성돼요.', '이론 단원과 디자인 프로젝트 보고서'],
  'ib-sports-exercise-and-health-science': ['운동·건강을 생리학·생체역학으로 다루는 IB 디플로마 과학 과목이에요.', '외부 시험 + 과학 탐구(IA)로 구성돼요.', '생리학 단원 정리와 IA 실험 설계'],
  'ap-biology': ['대학 1년 생물학 수준의 AP 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '단원 개념과 실험 설계 서술형'],
  'ap-chemistry': ['대학 1년 일반화학 수준의 AP 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '계산 문항과 서술형 풀이'],
  'ap-physics-1': ['대수 기반 역학 중심의 AP 물리 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '역학 개념과 실험 설계 서술형'],
  'ap-physics-2': ['대수 기반으로 유체·열·전자기·광학·현대물리를 다루는 AP 물리 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '단원별 개념과 서술형 풀이'],
  'ap-physics-c-mechanics': ['미적분 기반 역학 AP 물리 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '미적분을 쓰는 역학 풀이'],
  'ap-physics-c-electricity-and-magnetism': ['미적분 기반 전자기학 AP 물리 과목이에요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', '미적분을 쓰는 전자기 풀이'],
  'ap-physics': ['학교 과목표에 번호 없이 AP Physics로 적힌 과목이에요. 실제 시험(1·2·C)은 학교 수업 안내로 확인해요.', '모든 AP 물리 시험은 객관식 + 서술형, 매년 5월 시험(1~5점).', '학교가 정한 AP 물리 범위에 맞춘 정리'],
  'ap-environmental-science': ['환경 시스템과 자원 문제를 다루는 AP 과목이에요.', '객관식 60% + 서술형 40%, 매년 5월 시험(1~5점).', '단원 정리와 자료 해석 서술형'],
  'ap-computer-science-a': ['Java로 프로그래밍을 배우는 AP 과목이에요.', '객관식 + 코드 작성 서술형, 매년 5월 시험(1~5점).', 'Java 문법과 코드 작성 서술형'],
  'ap-computer-science-principles': ['컴퓨팅 원리 전반을 다루는 AP 과목이에요.', '객관식 시험 70% + Create 수행 과제 30%.', '개념 정리와 수행 과제 구조'],
  'ap-computer-science': ['학교 과목표에 AP Computer Science로만 적힌 과목이에요. A·Principles 중 어느 쪽인지는 학교 안내로 확인해요.', '매년 5월 시험(1~5점).', '학교가 정한 범위에 맞춘 정리'],
  'igcse-biology': ['영국식 Year 10~11 생물 자격 과목이에요.', '시험 기관마다 구성이 달라요. Cambridge는 Core·Extended 단계와 실험 시험(또는 대체 필기)이 있어요.', '기출 위주 단원 정리와 실험 문항'],
  'igcse-chemistry': ['영국식 Year 10~11 화학 자격 과목이에요.', '시험 기관마다 구성이 달라요. Cambridge는 Core·Extended 단계와 실험 시험(또는 대체 필기)이 있어요.', '기출 위주 단원 정리와 계산 문항'],
  'igcse-physics': ['영국식 Year 10~11 물리 자격 과목이에요.', '시험 기관마다 구성이 달라요. Cambridge는 Core·Extended 단계와 실험 시험(또는 대체 필기)이 있어요.', '기출 위주 단원 정리와 계산 문항'],
  'igcse-combined-science': ['물리·화학·생물을 한 과목으로 묶은 IGCSE 과학이에요(Co-ordinated·Combined 등).', '시험 기관마다 구성이 달라요.', '세 과목 단원을 시험 범위 기준으로 정리'],
  'igcse-computer-science': ['영국식 Year 10~11 컴퓨터 과학 자격 과목이에요.', '이론 시험과 문제 해결·프로그래밍 시험으로 구성돼요(시험 기관마다 다름).', '이론 정리와 의사코드·프로그래밍 문항'],
  'a-level-biology': ['영국식 Year 12~13 생물 과목이에요.', 'AS·A2 외부 시험과 실험 기술 평가가 있어요(시험 기관마다 다름).', '단원 정리와 실험 기술 문항'],
  'a-level-chemistry': ['영국식 Year 12~13 화학 과목이에요.', 'AS·A2 외부 시험과 실험 기술 평가가 있어요(시험 기관마다 다름).', '단원 정리와 계산·실험 문항'],
  'a-level-physics': ['영국식 Year 12~13 물리 과목이에요.', 'AS·A2 외부 시험과 실험 기술 평가가 있어요(시험 기관마다 다름).', '단원 정리와 계산·실험 문항'],
  'a-level-computer-science': ['영국식 Year 12~13 컴퓨터 과학 과목이에요.', '외부 시험과 프로그래밍 과제로 구성돼요(시험 기관마다 다름).', '이론 정리와 프로그래밍 과제'],
};
const STAGEX = { math: { 'IB PYP': 'PYP 수학(주제 통합 수업)', 'IB MYP': 'MYP Mathematics(4~5년차 표준·심화)' }, english: { 'IB PYP': 'PYP 언어(영어) 수업', 'IB MYP': 'MYP Language and Literature / Language Acquisition' }, science: { 'IB PYP': 'PYP 과학(주제 통합 수업)', 'IB MYP': 'MYP Sciences' } };
const ORDS = ['IB PYP', 'IB MYP', 'IGCSE', 'IB DP', 'A Level', 'AP'];
const sHref = (S) => '/school/' + S.slug + '.html';
const gHref = (key) => '/subject/' + key + '.html';
const labs = (S, k, n = 3) => { const a = S.subj[k].map(x => x.lab); return a.length ? a.slice(0, n).join(', ') + (a.length > n ? ` 외 ${a.length - n}` : '') : '-'; };
const disclaim0 = (S) => `<p class="x-src">이 페이지는 ${esc(S.ko)}와 관계없는 비공식 과외 안내예요. 학교 공식 자료를 ${CHECKED}에 확인해 옮겼고, 학교 공지가 바뀌면 학교 안내가 우선이에요. 학교 로고·사진은 쓰지 않아요.</p>`;

// 학교마다 다른 "고를 때 볼 점"
const choicePts = (S, k) => {
  const has = (re) => S.subj[k].some(x => re.test(x.lab)); const out = [];
  if (k === 'math') {
    if (has(/Math AA/) && has(/Math AI/)) out.push(pick([`${S.nm} 과목표에는 IB Math AA와 AI가 둘 다 있어요. 11학년 전에 둘 중 하나와 SL·HL 수준을 정해야 해요.`, `AA·AI 둘 다 열려 있어서, ${S.nm} DP 시작 전 과목·수준 선택이 첫 단계예요.`, `IB 수학은 AA와 AI 중 하나를 골라요. ${S.nm}에는 두 과목이 모두 있어요.`], S.slug));
    else if (has(/Math AA/)) out.push(`${S.nm} 과목표의 IB 수학은 AA만 확인돼요(AI는 공개 목록에 없어요).`);
    else if (has(/Math AI/)) out.push(`${S.nm} 과목표의 IB 수학은 AI만 확인돼요(AA는 공개 목록에 없어요).`);
    if (has(/Calculus AB/) && has(/Calculus BC/)) out.push('AP Calculus AB와 BC가 둘 다 열려 있어요. BC는 AB 범위에 단원이 더 붙은 과목이라, 어느 쪽을 들을지 먼저 정해요.');
    else if (has(/Calculus BC/)) out.push('AP 미적분은 BC가 공개 목록에 있어요.');
    if (has(/Statistics/) && has(/Calculus/)) out.push('AP Statistics와 AP 미적분이 따로 있어서, 두 과목을 같은 해에 듣는지에 따라 수업 시간을 나눠요.');
    if (has(/Precalculus/)) out.push('AP Precalculus가 있어서 미적분 전 단계도 학교 과목 이름 그대로 준비할 수 있어요.');
    if (has(/Additional/)) out.push('IGCSE 수학 위에 Additional Mathematics가 따로 있어요.');
    if (has(/Further/)) out.push('A Level Further Mathematics까지 열려 있어요.');
  } else if (k === 'english') {
    if (has(/Language and Literature/) && has(/English A: Literature/)) out.push(`${S.nm}에는 IB English A가 언어와 문학(L&L), 문학(Literature) 두 과목 다 있어요. 비문학 글 분석 비중이 달라서 어느 쪽을 고르는지가 중요해요.`);
    else if (has(/Language and Literature/)) out.push(`${S.nm}의 IB English A는 언어와 문학(L&L)이 공개 목록에 있어요.`);
    else if (has(/English A: Literature/)) out.push(`${S.nm}의 IB English A는 문학(Literature)이 공개 목록에 있어요.`);
    if (has(/English B/)) out.push('영어를 외국어로 배우는 학생용 IB English B도 열려 있어요. English A와 B 중 어디에 배정되는지 먼저 확인해요.');
    if (has(/AP English Language/) && has(/AP English Literature/)) out.push('AP English Language와 Literature가 둘 다 있어요. 앞은 논증·수사 분석, 뒤는 문학 분석이에요.');
    if (has(/IGCSE English Literature/) && has(/IGCSE English (Language|as)/)) out.push('IGCSE 영어가 언어와 문학 두 과목으로 나뉘어 있어요.');
    if (S.eal) out.push(`학교 영어 지원(EAL): ${esc(S.eal)}`);
  } else {
    const n = S.subj[k].length, big = ['Biology', 'Chemistry', 'Physics'].filter(b => has(new RegExp(b)));
    out.push(`${S.nm}에서 확인된 과학 과목은 ${n}개예요${big.length ? `. ${big.join('·')}가 들어 있어요` : ''}.`);
    if (has(/Physics 1/) || has(/Physics 2/) || has(/Physics C/)) out.push(`AP 물리는 ${S.subj[k].filter(x => /AP Physics/.test(x.lab)).map(x => x.lab.replace('AP ', '')).join(', ')}가 열려 있어요.`);
    if (has(/Computer Science/)) out.push(`컴퓨터 과학(${S.subj[k].filter(x => /Computer Science/.test(x.lab)).map(x => x.lab).join(', ')})도 과학 과목군에 있어요.`);
    if (has(/Environmental/)) out.push('환경 과목(ESS·AP Environmental Science)이 따로 있어요.');
    if (has(/Sports/) || has(/Design/)) out.push(`${S.subj[k].filter(x => /Sports|Design/.test(x.lab)).map(x => x.lab).join(', ')}처럼 실험·프로젝트 비중이 큰 과목도 있어요.`);
  }
  return out;
};

const VAR = {
  math: { lead: (S, X, C, n, progs) => pick([`${jo(S.ko + (S.en && S.en !== S.ko ? '(' + esc(S.en) + ')' : ''), '은', '는')} ${progs.join('·') || '국제'} 과정 학교예요. ${n ? `학교 과목표에서 확인한 수학은 ${C.map(x => x.lab).slice(0, 4).join(', ')}${n > 4 ? ` 등 ${n}개` : ''}이고, 이 과목 이름 그대로 수학 과외 범위를 잡아요.` : '수학 과외는 학교 과정 순서에 맞춰 잡아요.'}`, `${S.nm} 수학 과외는 학교 과목표부터 봐요. ${n ? `${S.nm}에서 열리는 수학 과목은 ${n}개, ${C.map(x => x.lab).slice(0, 3).join(' · ')}${n > 3 ? ' 등' : ''}이에요.` : ''} ${where(S) || S.country} 학교예요.`], S.slug, 4),
    end: (S) => `${jo(S.nm, '이', '가')} 쓰는 수학 과목 그대로 준비해요`, faqEnd: (S) => [`${S.nm} 수학 과외는 어디서 해요?`, `온라인 1:1이에요. ${S.city || S.country} 현지 시간 저녁이나 주말로 맞추고, 학교 과제와 시험 범위를 먼저 받아서 시작해요.`],
    disc: (S) => pick([`${jo(S.ko, '과', '와')} 직접 관련 없는 수학 과외 안내 페이지예요. 과목 목록과 학교 정보는 ${CHECKED} 학교 공식 자료 기준이고, 학교 공지가 우선이에요.`, `학교 공식 페이지가 아니에요. ${S.nm} 수학 과목은 ${CHECKED}에 학교가 공개한 자료로 확인했어요.`, `${S.ko} 비공식 안내예요. 확인 시점 ${CHECKED}, 학교 안내가 바뀌면 그쪽이 맞아요.`], S.slug, 8) },
  english: { lead: (S, X, C, n, progs) => pick([`${S.ko} 영어 과외 안내예요. ${n ? `${S.nm} 과목표의 영어 과목은 ${C.map(x => x.lab).slice(0, 4).join(', ')}${n > 4 ? ` 등 ${n}개` : ''}예요.` : ''} ${S.eal ? '학교에 영어 지원(EAL)도 있어서, 지원 단계와 정규 영어 수업을 같이 봐요.' : '에세이와 읽기 과제를 학교 과목 기준으로 같이 봐요.'}`, `${S.nm} 영어는 ${n ? C.map(x => x.lab).slice(0, 2).join('과 ') + (n > 2 ? ` 등 ${n}개 과목` : '') : progs.join('·') + ' 과정'} 기준으로 준비해요. ${S.city || S.country} ${S.nm} 학생의 영어 에세이·읽기·구술을 1:1로 봐요.`], S.slug, 5),
    end: (S) => `${S.nm} 영어 에세이와 과제, 같이 봐요`, faqEnd: (S) => [`${S.nm} 영어 과외는 무엇부터 봐요?`, `지금 쓰고 있는 에세이나 읽기 과제부터 봐요. ${S.city || S.country} 시간대에 맞춘 1:1 화상 수업이에요.`],
    disc: (S) => pick([`비공식 영어 과외 안내예요. ${S.ko} 공식 사이트가 아니에요. ${CHECKED}에 학교가 공개한 자료로 정리했고, 바뀌면 학교 안내를 따라요.`, `${S.nm} 영어 과목 정보는 ${CHECKED} 학교 공개 자료 기준이에요. 학교와 관계없는 과외 안내예요.`, `학교가 직접 운영하는 페이지가 아니에요(${CHECKED} 확인).`], S.slug, 2) },
  science: { lead: (S, X, C, n, progs) => pick([`${S.ko} 과학 과외 안내예요. ${n ? `${S.nm}에서 고를 수 있는 과학 과목은 ${n}개이고, ${C.map(x => x.lab).slice(0, 4).join(', ')}${n > 4 ? ' 등' : ''}이 있어요.` : ''} 실험 보고서와 시험 준비를 학교 과목 기준으로 같이 해요.`, `${S.nm} 과학은 ${C.slice(0, 3).map(x => x.lab).join(' · ')}${n > 3 ? ` 외 ${n - 3}개` : ''}예요. 과목마다 평가 방식이 달라서 ${S.nm} 과목표 그대로 나눠서 준비해요.`], S.slug, 6),
    end: (S) => `${S.nm} 과학, 실험 보고서부터 시험까지`, faqEnd: (S) => [`${S.nm} 과학 과외는 과목을 몇 개까지 같이 봐요?`, `학생이 듣는 과학 과목마다 따로 범위를 잡아요. 수업은 ${S.city || S.country} 시간대에 맞춘 1:1 화상이에요.`],
    disc: (S) => pick([`이 과학 과외 안내는 ${S.ko}에서 만든 페이지가 아니에요. ${CHECKED} 기준 학교 공개 자료로 과목을 정리했고, 학교 사정에 따라 달라질 수 있어요.`, `${S.nm} 과학 과목표는 ${CHECKED}에 확인했어요. 비공식 안내라 학교 공지가 우선이에요.`, `학교 공식 자료(${CHECKED})로 만든 비공식 과학 과외 안내예요.`], S.slug, 5) },
};
const BLK = [
  (S, x, peersTxt, raw) => `${jo(S.nm, '은', '는')} ${x.lab}를 ${x.P} 과정 안에서 열어요${WHEN[x.P] ? `(${WHEN[x.P]})` : ''}.${raw} ${peersTxt}`,
  (S, x, peersTxt, raw) => `${x.P} 과정 과목이에요${WHEN[x.P] ? ` · ${WHEN[x.P]}` : ''}.${raw} ${peersTxt}`,
  (S, x, peersTxt, raw) => `${S.nm} 과목표에 ${x.P} 과목으로 올라 있어요.${raw} ${peersTxt}`,
];
const srcFor = (S, fields) => { const out = []; for (const f of fields) for (const u of [].concat(sv(S.raw[f]) || [])) if (u && /^https?:/.test(u) && !out.includes(u)) out.push(u); return out; };
// ── 디자인 2 (2026-12-29): 카드형 학교 페이지 + KIT 홈 틀 ──
const PGS = (P) => ({ 'IB DP': 'IB', 'AP': 'AP', 'IGCSE': 'IGCSE', 'A Level': 'A Level', 'IB MYP': 'MYP' }[P] || P || '');
const shortLab = (l) => String(l).replace(': Language and Literature', ' 언어·문학').replace(': Literature', ' 문학').replace('Environmental Systems and Societies', 'ESS').replace('Sports, Exercise and Health Science', 'SEHS');
const bare = (l) => shortLab(l).replace(/^(IB|AP|IGCSE|A Level) /, '');
const IMGX = { math: ['/assets/img/hero.jpg', '국제학교 캠퍼스 (연출 이미지)'], english: ['/assets/img/student.jpg', '화상 수업을 듣는 학생 (연출 이미지)'], science: ['/assets/img/hall.jpg', '국제학교 복도를 걷는 학생들 (연출 이미지)'] };
const ICX = (P) => ({ 'IB DP': 'cap', 'AP': 'chart', 'IGCSE': 'book', 'A Level': 'pen' }[P] || 'book');
const sbox = (S, k, X, C, rows) => `<aside class="x-sbox"><div class="hd"><small>${esc(S.city || S.country)}${S.progs.filter(p => PROG[p]).length ? ' · ' + esc(S.progs.filter(p => PROG[p]).join('·')) : ''}</small><b>${esc(S.nm)} ${X} 과목</b></div><div class="bd">${C.length ? `<ul class="tg">${C.slice(0, 9).map(x => `<li><i>${esc(PGS(x.P))}</i>${esc(bare(x.lab))}</li>`).join('')}${C.length > 9 ? `<li class="more">외 ${C.length - 9}개</li>` : ''}</ul>` : `<p class="em">학교가 ${X} 과목 목록을 따로 공개하지 않았어요. 상담에서 학생 과목표로 맞춰요.</p>`}${rows.length ? `<dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}</div><div class="ft"><span>학교 공식 자료 · ${CHECKED} 확인</span><a href="${T(S.nm + ' ' + X + ' 과외')}">상담 →</a></div></aside>`;
const trustBar = (items) => `<div class="x-trust"><div class="wrap">${items.map(([b, t]) => `<div><b>${b}</b>${t}</div>`).join('')}</div></div>`;
const TRUSTX = {
  math: [['학교 과목표 기준', '학교가 공개한 수학 과목 이름 그대로'], ['1:1 화상 수업', '학생이 있는 나라 시간대에 맞춰요'], ['IA·서술형까지', '탐구 보고서는 피드백, 글은 학생이 직접'], ['상담 010-2068-5776', '전화·실시간 채팅']],
  english: [['학교 과목표 기준', 'English A·B, AP 영어를 학교 배정대로'], ['1:1 화상 수업', '학생이 있는 나라 시간대에 맞춰요'], ['에세이·구술', '첨삭과 피드백, 대필은 안 해요'], ['상담 010-2068-5776', '전화·실시간 채팅']],
  science: [['학교 과목표 기준', '물리·화학·생물 과목 이름 그대로'], ['1:1 화상 수업', '학생이 있는 나라 시간대에 맞춰요'], ['실험 보고서(IA)', '설계·데이터 처리 피드백, 작성은 학생'], ['상담 010-2068-5776', '전화·실시간 채팅']],
};
const gcards = (guides) => `<div class="x-gcards">${guides.map(([g, lab, n]) => { const P = /^IB /.test(lab) ? 'IB' : /^AP /.test(lab) ? 'AP' : /^IGCSE /.test(lab) ? 'IGCSE' : /^A Level /.test(lab) ? 'A Level' : ''; return `<a href="/subject/${g}.html"><span class="x-sico sm">${sIcon(g, 18)}</span><span class="t"><i>${P}</i><b>${esc(bare(lab))}</b><small>개설 학교 ${n}곳</small></span></a>`; }).join('')}</div>`;
const ncards = (list, k, X) => `<div class="x-ncards">${list.map(p => `<a href="${sHref(p)}"><b>${esc(p.nm)} ${X} 과외</b><small>${esc(p.city || p.country)}${p.subj[k].length ? ` · ${X} 과목 ${p.subj[k].length}개` : ''}</small></a>`).join('')}</div>`;
const DESIGN2_CSS = `
.x-sbox{background:#fff;border:1px solid #eadfe3;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px -34px rgba(42,11,22,.35);align-self:start}
.x-sbox .hd{background:linear-gradient(135deg,#8c1d40,#6e1532);color:#fff;padding:20px 24px}.x-sbox .hd small{display:block;font-size:12.5px;opacity:.8;margin-bottom:4px}.x-sbox .hd b{font-size:19px;letter-spacing:-.02em}
.x-sbox .bd{padding:20px 24px}.x-sbox .tg{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.x-sbox .tg li{display:inline-flex;align-items:center;gap:6px;background:#fbf8f6;border:1px solid #eadfe3;border-radius:10px;padding:7px 10px;font-size:13.5px;font-weight:600;color:#1d1418}
.x-sbox .tg li i{font-style:normal;font-size:11px;font-weight:800;color:#fff;background:#8c1d40;border-radius:6px;padding:2px 6px}.x-sbox .tg li.more{color:#6b5e63;font-weight:500}
.x-sbox .em{margin:0;font-size:14px;color:#6b5e63}.x-sbox dl{margin:16px 0 0;padding-top:12px;border-top:1px dashed #eadfe3}.x-sbox dl div{display:flex;gap:12px;padding:6px 0;font-size:14px}.x-sbox dt{color:#6b5e63;min-width:72px}.x-sbox dd{margin:0;color:#1d1418;font-weight:600}
.x-sbox .ft{display:flex;justify-content:space-between;align-items:center;padding:14px 24px;border-top:1px solid #eadfe3;font-size:12.5px;color:#6b5e63}.x-sbox .ft a{font-weight:800;color:#8c1d40;font-size:14px;text-decoration:none}
.x-ccards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.x-cc{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:22px;display:flex;flex-direction:column;transition:border-color .15s,box-shadow .15s}.x-cc:hover{border-color:#d8b9c4;box-shadow:0 18px 40px -28px rgba(42,11,22,.4)}
.x-cc .pg{align-self:flex-start;font-size:11.5px;font-weight:800;color:#8c1d40;background:#f7e9ee;border-radius:999px;padding:4px 10px}
.x-cc h3{font-size:18px;margin:12px 0 8px;letter-spacing:-.02em;line-height:1.4}.x-cc p{margin:0 0 14px;font-size:14.5px;line-height:1.7;color:#4a3d42}
.x-cc .lk{margin-top:auto;display:flex;gap:8px;flex-wrap:wrap}.x-cc .lk a{font-size:13.5px;font-weight:700;text-decoration:none;border-radius:10px;padding:8px 12px;border:1px solid #eadfe3;color:#1d1418}.x-cc .lk a.c{background:#8c1d40;border-color:#8c1d40;color:#fff}
.x-gcards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.x-gcards a{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid #eadfe3;border-radius:16px;padding:16px 18px;text-decoration:none;color:#1d1418;transition:border-color .15s,transform .15s}.x-gcards a:hover{border-color:#8c1d40;transform:translateY(-2px)}
.x-gcards i{font-style:normal;font-size:11px;font-weight:800;color:#c08a16;letter-spacing:.04em}.x-gcards b{font-size:15.5px;line-height:1.35}.x-gcards small{font-size:12.5px;color:#6b5e63}
.x-ncards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.x-ncards a{background:#fff;border:1px solid #eadfe3;border-radius:16px;padding:16px 18px;text-decoration:none;color:#1d1418}.x-ncards a:hover{border-color:#8c1d40}.x-ncards b{display:block;font-size:15px;line-height:1.4}.x-ncards small{display:block;margin-top:4px;font-size:12.5px;color:#6b5e63}
.x-cty{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.x-cty .cc{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:20px 22px;display:flex;flex-direction:column}
.x-cty .h{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:10px;border-bottom:1px solid #eadfe3}.x-cty .h b{font-size:18px}.x-cty .h span{font-size:13px;font-weight:700;color:#8c1d40}
.x-cty ul{list-style:none;margin:8px 0 12px;padding:0}.x-cty li{padding:7px 0;border-bottom:1px dashed #eadfe3;font-size:14.5px}.x-cty li:last-child{border-bottom:0}.x-cty li a{color:#1d1418;text-decoration:none;font-weight:600}.x-cty li a:hover{color:#8c1d40}.x-cty li small{display:block;font-size:12px;color:#6b5e63;margin-top:2px}
.x-cty .all{margin-top:auto;font-size:13.5px;font-weight:800;color:#8c1d40;text-decoration:none}
.x-more{margin-top:18px;display:flex;flex-wrap:wrap;gap:8px}.x-more a{font-size:13.5px;padding:7px 12px;border:1px solid #eadfe3;border-radius:999px;background:#fff;color:#1d1418;text-decoration:none}.x-more a:hover{border-color:#8c1d40}
.x-home #situ .x-cards{grid-template-columns:repeat(3,1fr)}
.x-pts{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.x-pts>div{display:flex;gap:12px;align-items:flex-start;background:#f7e9ee;border:1px solid #f3dbe3;border-radius:16px;padding:16px 18px}.x-pts span{flex:none;width:24px;height:24px;border-radius:50%;background:#8c1d40;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center}.x-pts p{margin:0;font-size:15px;line-height:1.6;color:#1d1418}
@media(max-width:900px){.x-home #situ .x-cards{grid-template-columns:1fr 1fr}.x-ccards{grid-template-columns:1fr}.x-gcards,.x-ncards{grid-template-columns:1fr 1fr}.x-cty{grid-template-columns:1fr}}
`;

// ── 디자인 3 (2026-12-29): 과목 아이콘 · 평가 비율 막대 · 과목 페이지 재구성 ──
const SICON = {
  bio: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.5-1.7 5.8-3.9"/>',
  chem: '<path d="M9 3h6"/><path d="M10 3v6.5L4.6 18.2A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.8L14 9.5V3"/><path d="M7.5 15h9"/>',
  phys: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  code: '<path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/><path d="M13.5 5l-3 14"/>',
  earth: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
  design: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  calc: '<path d="M3 3v18h18"/><path d="M6 17C9 9 12 7 20 6"/>',
  stat: '<path d="M4 20V11"/><path d="M10 20V5"/><path d="M16 20v-7"/><path d="M2 20h20"/>',
  sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
  quote: '<path d="M10 7H6a2 2 0 0 0-2 2v3h4v1a3 3 0 0 1-3 3"/><path d="M20 7h-4a2 2 0 0 0-2 2v3h4v1a3 3 0 0 1-3 3"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M8 7h8M8 11h6"/>',
  speech: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
};
const sIconKey = (key) => /biolog/.test(key) ? 'bio' : /chemi/.test(key) ? 'chem' : /physic/.test(key) ? 'phys' : /computer/.test(key) ? 'code' : /environment/.test(key) ? 'earth' : /design/.test(key) ? 'design' : /sport/.test(key) ? 'pulse' : /combined|science/.test(key) ? 'chem' : /calculus|precalc/.test(key) ? 'calc' : /statist/.test(key) ? 'stat' : /math/.test(key) ? 'sigma' : /english-b|second-language/.test(key) ? 'speech' : /literature|perform/.test(key) ? 'book' : /english/.test(key) ? 'quote' : 'book';
const sIcon = (key, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SICON[sIconKey(key)]}</svg>`;
const kindOf = (lab) => /^IB /.test(lab) ? 'IB 디플로마' : /^AP /.test(lab) ? 'AP' : /^IGCSE /.test(lab) ? 'IGCSE' : /^A Level /.test(lab) ? 'A Level' : '과목';
// 평가 문장 → [{lv, parts:[[label, sub, pct]]}] (합이 100일 때만)
const parseAssess = (txt) => {
  const t = String(txt || '');
  const lvs = [...t.matchAll(/(SL|HL):\s*((?:[^.]|\.(?=\d))*)/g)].map(m => [m[1], m[2]]);
  const src = lvs.length ? lvs : [['', t.split(/,|\.(?!\d)/)[0]]];
  const out = [];
  for (const [lv, body] of src) {
    const parts = []; let pend = [];
    for (let seg of body.split(/\s\+\s/)) {
      seg = seg.trim(); const m = seg.match(/(\d+(?:\.\d+)?)%/);
      const lab0 = seg.replace(/\s*(각\s*)?\d+(?:\.\d+)?%.*$/, '').trim();
      const sub = (lab0.match(/\(([^)]*)\)/) || [, ''])[1]; const lab = lab0.replace(/\([^)]*\)/g, '').trim();
      if (!m) { pend.push(lab); continue; }
      const pct = +m[1];
      const each = /각\s*\d/.test(seg) && /(\D*)(\d+)·(\d+)/.test(lab);
      if (each) { const [, pf, a, b] = lab.match(/(\D*)(\d+)·(\d+)/); parts.push([pf + a, sub, pct], [pf + b, sub, pct]); }
      else parts.push([pend.concat(lab).join(' + '), sub, pct]);
      pend = [];
    }
    const sum = parts.reduce((a, p) => a + p[2], 0);
    if (parts.length >= 2 && Math.abs(sum - 100) < 0.6) out.push({ lv, parts });
  }
  return out;
};
const abar = (A, mini) => A.map(({ lv, parts }) => `<div class="x-ab${mini ? ' mini' : ''}">${lv ? `<div class="lv">${lv}</div>` : ''}<div class="x-abt">${parts.map((p, i) => `<span class="s${i % 4}" style="flex:${p[2]}" title="${esc(p[0])} ${p[2]}%">${mini ? '' : `<b>${p[2]}%</b>`}</span>`).join('')}</div>${mini ? `<div class="lg">${parts.map((p, i) => `<em><i class="s${i % 4}"></i>${esc(p[0])} ${p[2]}%</em>`).join('')}</div>` : `<div class="lg">${parts.map((p, i) => `<em><i class="s${i % 4}"></i>${esc(p[0])}${p[1] ? ` <small>${esc(p[1])}</small>` : ''}</em>`).join('')}</div>`}</div>`).join('');
const DESIGN3_CSS = `
.x-sico{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#f7e9ee;color:#8c1d40;flex:none}
.x-sico.sm{width:36px;height:36px;border-radius:11px}
.x-ab{margin:0 0 16px}.x-ab:last-child{margin-bottom:0}.x-ab .lv{font-size:12.5px;font-weight:800;color:#6b5e63;margin-bottom:6px;letter-spacing:.02em}
.x-ab .x-abt{display:flex;height:34px;border-radius:10px;overflow:hidden;gap:3px}.x-ab .x-abt span{display:grid;place-items:center;color:#fff;font-size:13px;min-width:0}.x-ab .x-abt span b{font-weight:800}
.x-ab .s0{background:#8c1d40}.x-ab .s1{background:#e0a526}.x-ab .s2{background:#d8b9c4}.x-ab .s3{background:#c08a16}.x-ab .x-abt .s1,.x-ab .x-abt .s2{color:#2a0b16}
.x-ab .lg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px}.x-ab .lg em{font-style:normal;font-size:12.5px;color:#4a3d42;display:inline-flex;align-items:center;gap:6px}.x-ab .lg em small{color:#6b5e63}
.x-ab .lg i{width:10px;height:10px;border-radius:3px;display:inline-block}
.x-ab.mini .x-abt{height:8px;border-radius:99px;gap:2px}.x-ab.mini .lg{margin-top:6px}.x-ab.mini .lg em{font-size:12px}.x-ab.mini .lv{font-size:11.5px;margin-bottom:4px}
.x-acard{background:#fff;border:1px solid #eadfe3;border-radius:24px;overflow:hidden;box-shadow:0 30px 60px -34px rgba(42,11,22,.4);align-self:start}
.x-acard .hd{display:flex;gap:14px;align-items:center;padding:22px 24px;background:linear-gradient(135deg,#8c1d40,#6e1532);color:#fff}
.x-acard .hd .x-sico{background:rgba(255,255,255,.16);color:#fff}.x-acard .hd small{display:block;font-size:12.5px;opacity:.85}.x-acard .hd b{font-size:20px;letter-spacing:-.02em}
.x-acard .bd{padding:22px 24px}.x-acard .ttl{font-size:13px;font-weight:800;color:#8c1d40;margin:0 0 12px}
.x-acard .nums{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #eadfe3}.x-acard .nums div{padding:14px 10px;text-align:center;border-left:1px solid #eadfe3}.x-acard .nums div:first-child{border-left:0}
.x-acard .nums b{display:block;font-size:22px;letter-spacing:-.02em;color:#1d1418}.x-acard .nums small{font-size:12px;color:#6b5e63}
.x-acard .txt{margin:0;font-size:14.5px;line-height:1.7;color:#4a3d42}
.x-h1i{display:flex;gap:14px;align-items:center;margin-bottom:6px}
.x-lead2{font-size:17px;line-height:1.8;color:#4a3d42;max-width:760px;margin:0}
.x-tcards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;counter-reset:tc}
.x-tcards div{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:22px;position:relative}
.x-tcards div:before{counter-increment:tc;content:"0" counter(tc);display:block;font-size:12px;font-weight:800;color:#c08a16;margin-bottom:10px}
.x-tcards b{display:block;font-size:17px;line-height:1.45;letter-spacing:-.01em}.x-tcards p{margin:8px 0 0;font-size:14px;color:#6b5e63;line-height:1.6}
.x-acomp{display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:start}
.x-acomp .box{background:#fff;border:1px solid #eadfe3;border-radius:20px;padding:24px}
.x-cc>.top{display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center;gap:10px;margin:0 0 12px!important;position:static!important}.x-cc .top .pg{margin:0!important;position:static!important;align-self:center!important}.x-cc>.top{height:auto!important;min-height:0!important;padding:0!important}.x-cc>.top+h3{margin-top:0}.x-ccards.one{grid-template-columns:1fr}
.x-cc .x-ab.mini{margin:2px 0 14px}
.x-gcards a{flex-direction:row!important;align-items:center;gap:12px!important}.x-gcards a .t{display:flex;flex-direction:column;gap:3px;min-width:0}
.x-sbox .tg li svg{color:#8c1d40}
@media(max-width:900px){.x-tcards{grid-template-columns:1fr}.x-acomp{grid-template-columns:1fr}.x-acard .nums b{font-size:19px}.x-h1i .x-sico{display:none}}
`;


// ── 과목 상세 (2026-12-30): 학교 페이지 과목 블록용. 공식 커리큘럼 단원 이름 기준, 숫자는 공식 평가 구조만. ──
const DEEP = {
  'ib-math-aa': { ko: 'IB 수학 AA', u: ['수와 대수: 수열·급수, 지수·로그, 이항정리', '함수: 그래프 변환, 이차·유리·지수·로그 함수', '기하와 삼각법: 라디안, 삼각함수 그래프와 방정식', '통계와 확률: 회귀, 조건부확률, 이항·정규분포', '미적분: 극한, 미분, 적분과 운동 문제'], adv: 'HL은 복소수, 수학적 귀납법, 3차원 벡터, 매클로린 급수, 미분방정식이 더해지고 Paper 3(긴 문제 해결)이 붙어요.', ia: 'IA는 학생이 고른 수학 주제를 12~20쪽 보고서로 탐구하는 과제예요.', st: ['계산기 없이 푸는 Paper 1에서 로그·삼각 계산 실수가 쌓여요.', '"Show that" 문항에서 풀이 과정을 논리적으로 이어 쓰는 게 어려워요.', '미적분 응용(최적화·운동 문제)을 식으로 세우는 단계에서 막혀요.', 'IA 주제를 너무 크게 잡아서 수학 내용이 얕아지는 경우가 많아요.'] },
  'ib-math-ai': { ko: 'IB 수학 AI', u: ['수와 대수: 근사와 오차, 금융 수학(복리·대출 상환)', '함수: 선형·지수·삼각 모델로 자료 표현', '기하와 삼각법: 보로노이 다이어그램, 넓이·부피', '통계와 확률: 회귀·상관, 카이제곱 검정, 정규분포', '미적분: 미분으로 최적화, 사다리꼴 공식 넓이 근사'], adv: 'HL은 행렬, 그래프 이론, 미분방정식, 확장된 가설 검정이 더해지고 Paper 3이 붙어요.', ia: 'IA는 실제 자료나 상황을 수학으로 분석하는 12~20쪽 탐구 보고서예요.', st: ['GDC(그래픽 계산기)를 어느 단계에서 어떻게 쓰는지 익숙하지 않아요.', '긴 문장으로 된 실생활 문제를 식으로 옮기는 데 시간이 걸려요.', '검정 결과를 "그래서 무엇을 뜻하는지" 문장으로 해석하는 문항에서 점수가 빠져요.', 'IA 자료를 모으고 나서 어떤 분석을 할지 정하지 못하는 경우가 많아요.'] },
  'ap-calculus-ab': { ko: 'AP 미적분 AB', u: ['극한과 연속', '미분의 정의와 기본 성질', '합성·음함수·역함수 미분', '미분의 활용: 관련 변화율, 선형 근사', '미분으로 그래프 분석: 극값·변곡점', '적분과 누적 변화', '미분방정식: 기울기장, 변수분리', '적분의 활용: 넓이, 회전체 부피'], adv: '', ia: '', st: ['서술형(FRQ)에서 정리 이름과 근거를 빼먹어 감점돼요.', '관련 변화율·누적 변화 같은 문장형 문제를 식으로 세우는 게 어려워요.', '계산기 구간과 비계산기 구간의 시간 배분이 흔들려요.', '그래프·표로 주어진 함수에서 미분·적분 값을 읽는 문항이 낯설어요.'] },
  'ap-calculus-bc': { ko: 'AP 미적분 BC', u: ['AB 범위 전체(극한·미분·적분·미분방정식)', '부분적분, 부분분수, 이상적분', '오일러 방법, 로지스틱 모델', '매개변수·극좌표·벡터 함수', '무한급수: 수렴 판정, 테일러·매클로린 급수'], adv: 'BC 성적표에는 AB 범위 하위 점수도 따로 나와요.', ia: '', st: ['급수 단원에서 어떤 수렴 판정을 써야 할지 고르는 게 어려워요.', '테일러 다항식 오차 한계 문항에서 많이 틀려요.', 'AB 범위를 빨리 끝내야 해서 BC 추가 단원에 쓸 시간이 부족해요.', '극좌표 넓이 적분 범위를 잡는 데서 실수가 나와요.'] },
  'ap-calculus': { ko: 'AP 미적분', u: ['극한과 연속', '미분과 그 활용', '적분과 누적 변화', '미분방정식', 'BC라면 매개변수·극좌표·급수 단원 추가'], adv: '학교 과목표에 AB·BC 구분이 없어서, 실제로 어느 시험을 보는지 먼저 확인해요.', ia: '', st: ['AB·BC 중 어느 범위인지 모른 채 공부를 시작하는 경우가 있어요.', '서술형(FRQ)에서 근거를 빼먹어 감점돼요.', '문장형 응용 문제를 식으로 세우는 데서 막혀요.'] },
  'ap-precalculus': { ko: 'AP 프리캘큘러스', u: ['다항·유리 함수와 변화율', '지수·로그 함수와 모델링', '삼각·극좌표 함수', '매개변수·벡터·행렬(학교 수업 단원, AP 시험 범위 밖)'], adv: '', ia: '', st: ['평균 변화율로 함수의 성질을 설명하는 문항이 낯설어요.', '지수·로그 모델을 자료에 맞추는 문장 문제에서 막혀요.', '극좌표 그래프를 읽는 단원에서 시간이 걸려요.'] },
  'ap-statistics': { ko: 'AP 통계', u: ['한 변수 자료 탐색', '두 변수 자료와 회귀', '자료 수집: 표본조사·실험 설계', '확률, 확률변수, 확률분포', '표본분포', '비율 추론', '평균 추론', '카이제곱 검정', '회귀 기울기 추론'], adv: '', ia: '', st: ['추론 문제에서 조건 확인과 결론을 문맥에 맞게 쓰는 게 어려워요.', '실험 설계와 관찰 연구를 구분하는 서술에서 점수가 빠져요.', 'p값과 신뢰구간을 정확한 영어 문장으로 해석하는 데서 막혀요.', '탐구 과제(Investigative Task) 문항이 처음 보는 형식이라 당황해요.'] },
  'igcse-mathematics': { ko: 'IGCSE 수학', u: ['수', '대수와 그래프', '좌표기하', '기하(원의 성질 등)', '측정: 넓이·부피', '삼각법', '변환과 벡터', '확률', '통계'], adv: 'Cambridge는 Core(Paper 1·3)와 Extended(Paper 2 비계산기·Paper 4 계산기)로 나뉘고, Edexcel은 Foundation·Higher로 나뉘어요.', ia: '', st: ['Extended 대수(인수분해·연립방정식·부등식) 풀이 과정을 끝까지 쓰지 못해요.', '원의 성질처럼 이유를 적어야 하는 기하 문항에서 감점돼요.', '함수 단원(합성·역함수)에서 개념이 섞여요.', '비계산기 시험에서 분수·근호 계산 속도가 느려요.'] },
  'igcse-additional-mathematics': { ko: 'IGCSE 추가 수학', u: ['함수와 이차함수', '방정식·부등식과 그래프', '다항식 인수정리', '지수·로그 함수', '직선 그래프와 원의 방정식', '라디안과 삼각법', '순열·조합, 이항정리', '등차·등비수열', '벡터', '미분과 적분 기초'], adv: '', ia: '', st: ['로그·지수 방정식에서 식 변형이 막혀요.', '처음 배우는 미분·적분을 응용 문제에 쓰는 게 어려워요.', '삼각 항등식 증명 문항에서 시작을 못 해요.', 'IGCSE 수학과 병행하느라 진도가 밀려요.'] },
  'a-level-mathematics': { ko: 'A Level 수학', u: ['순수수학: 대수·함수, 좌표기하', '순수수학: 수열·급수, 삼각법', '순수수학: 지수·로그, 미분·적분, 수치해법', '순수수학: 벡터', '통계: 확률분포, 가설검정', '역학: 운동학, 힘과 뉴턴 법칙, 모멘트'], adv: 'Cambridge(9709)는 Pure·Mechanics·Probability & Statistics 시험을 조합하고, Edexcel IAL은 P1~P4와 S1·M1 같은 모듈로 봐요.', ia: '', st: ['Pure 후반부 적분 기법(부분적분·치환)에서 막혀요.', '역학 문제에서 자유물체도를 정확히 그리지 못해요.', '가설검정 결론을 문맥에 맞게 쓰는 데서 감점돼요.', 'AS와 A2 시험 범위가 헷갈려요.'] },
  'a-level-further-mathematics': { ko: 'A Level 심화 수학', u: ['Further Pure: 복소수, 행렬', 'Further Pure: 수학적 귀납법, 급수', 'Further Pure: 극좌표, 쌍곡선함수, 미분방정식', '선택 단원: 심화 통계·심화 역학·결정 수학'], adv: '', ia: '', st: ['복소수·행렬처럼 처음 보는 개념이 한꺼번에 나와요.', 'A Level 수학과 같이 들어서 두 과목 진도를 맞추기 어려워요.', '증명형 문항에서 논리 순서를 세우는 데 시간이 걸려요.'] },
  'ib-english-a-language-and-literature': { ko: 'IB 영어 A 언어와 문학', u: ['탐구 영역: 독자·작가·텍스트', '탐구 영역: 시간과 공간', '탐구 영역: 상호텍스트성(텍스트 연결하기)', '문학 작품과 광고·기사·연설 같은 비문학 글을 함께 분석', '학습 포트폴리오(Learner Portfolio) 작성'], adv: 'HL은 Paper 1에서 지문 2개를 분석하고, 1,200~1,500단어 HL 에세이가 더해져요.', ia: '개별 구술(IO)은 문학 작품 1편과 비문학 글 묶음에서 발췌해, 하나의 세계적 이슈를 10분 발표하고 5분 질의응답을 해요.', st: ['처음 보는 비문학 글에서 이미지·레이아웃 같은 시각 요소를 분석하는 걸 어려워해요.', 'Paper 2 비교 에세이에서 두 작품을 나란히 엮는 구조를 잡지 못해요.', 'IO에서 세계적 이슈를 너무 넓게 잡아서 발표가 흐려져요.', '분석이 줄거리 요약으로 흐르는 경우가 많아요.'] },
  'ib-english-a-literature': { ko: 'IB 영어 A 문학', u: ['탐구 영역: 독자·작가·텍스트', '탐구 영역: 시간과 공간', '탐구 영역: 상호텍스트성', '시·소설·희곡 등 여러 장르와 번역 작품 읽기', '학습 포트폴리오(Learner Portfolio) 작성'], adv: 'HL은 Paper 1에서 지문 2개를 분석하고, 1,200~1,500단어 HL 에세이가 더해져요.', ia: '개별 구술(IO)은 수업에서 읽은 문학 작품 2편에서 발췌해, 하나의 세계적 이슈를 10분 발표하고 5분 질의응답을 해요.', st: ['처음 보는 시 지문 분석(Paper 1)에서 무엇부터 써야 할지 막혀요.', '작품 근거(인용)를 골라 주장과 연결하는 힘이 부족해요.', 'Paper 2에서 시험장에 들고 갈 작품 조합을 미리 정해두지 않아요.', 'HL 에세이 주제를 좁히는 데 시간이 오래 걸려요.'] },
  'ib-english-b': { ko: 'IB 영어 B', u: ['주제: 정체성', '주제: 경험', '주제: 인간의 독창성', '주제: 사회 조직', '주제: 지구 공유', '이메일·블로그·기사·연설 등 글 유형별 쓰기'], adv: 'HL은 문학 작품 2편을 읽고, 구술 시험도 문학 발췌로 봐요.', ia: '개별 구술은 SL은 시각 자료, HL은 문학 발췌를 보고 말한 뒤 대화로 이어져요.', st: ['글 유형마다 형식(격식, 독자, 구성)을 맞추는 게 헷갈려요.', 'Paper 2 듣기 문항에서 속도를 따라가지 못해요.', '구술에서 준비 없이 이어 말하는 데 자신이 없어요.', '어휘는 아는데 문장을 자연스럽게 잇지 못해요.'] },
  'ib-literature-and-performance': { ko: 'IB 문학과 공연', u: ['문학 작품을 무대 공연으로 옮겨 보며 해석', '희곡·소설 등 작품 분석', '공연 기획과 연출 의도 설명'], adv: 'SL로만 열리는 과목이에요(그룹 1·6 학제 간 과목).', ia: '공연 관련 내부평가와 외부 시험이 함께 있어요.', st: ['작품 분석과 공연 해석을 글로 연결하는 데 어려움을 느껴요.', '연출 의도를 근거와 함께 설명하는 글이 약해요.'] },
  'ap-english-language': { ko: 'AP 영어 작문', u: ['수사적 상황: 화자·청중·목적', '주장과 근거 구성', '문장 구조와 문체 선택', '종합(Synthesis) 에세이: 여러 자료로 주장 세우기', '수사 분석 에세이', '논증 에세이'], adv: '', ia: '', st: ['종합 에세이에서 자료를 요약만 하고 내 주장에 엮지 못해요.', '수사 분석에서 "무엇을 썼나"만 쓰고 "왜·어떻게"를 놓쳐요.', '40분 안에 에세이 한 편을 끝내는 속도가 부족해요.', '객관식 지문(비문학) 독해 속도가 느려요.'] },
  'ap-english-literature': { ko: 'AP 영어 문학', u: ['단편소설 분석', '시 분석', '장편소설·희곡 분석', '인물·배경·구조·화자·비유 같은 문학 요소', '문학 논증 에세이'], adv: '', ia: '', st: ['시 분석 에세이에서 비유와 주제를 연결하지 못해요.', '문학 논증 에세이에 쓸 작품을 미리 준비해두지 않아요.', '객관식에서 옛 영어 문체 지문이 어려워요.', '논지(thesis)를 한 문장으로 세우는 게 약해요.'] },
  'igcse-english-language': { ko: 'IGCSE 영어(First Language)', u: ['읽기: 지문 이해와 요약', '읽기: 작가의 언어 효과 분석', '지시형 글쓰기(기사·편지·연설 등)', '창작 글쓰기: 서술·묘사'], adv: 'Cambridge(0500)는 읽기 시험과 글쓰기 시험(또는 코스워크)으로, Edexcel은 Language A 시험 구성으로 봐요.', ia: '', st: ['요약 문항에서 자기 말로 줄이는 게 어려워요.', '작가의 단어 선택 효과를 구체적으로 설명하지 못해요.', '묘사 글에서 표현이 단조로워요.', '시험 시간 안에 글 두 편을 끝내지 못해요.'] },
  'igcse-english-as-a-second-language': { ko: 'IGCSE 영어(제2언어)', u: ['읽기', '쓰기: 이메일·기사·보고서', '듣기', '말하기(학교 선택에 따라 별도 평가)'], adv: '', ia: '', st: ['글 유형별 형식을 맞추는 데서 감점돼요.', '듣기 세부 정보 문항에서 놓치는 게 많아요.', '쓰기에서 문법 실수가 반복돼요.'] },
  'igcse-english-literature': { ko: 'IGCSE 영어 문학', u: ['지정 시 작품 분석', '지정 산문(소설) 분석', '지정 희곡 분석', '처음 보는 지문 분석(시험 기관에 따라)'], adv: '', ia: '', st: ['작품 줄거리는 아는데 인용을 근거로 쓰지 못해요.', '시 분석에서 형식과 의미를 연결하지 못해요.', '에세이 구조(서론·논지·결론)가 흔들려요.'] },
  'a-level-english-literature': { ko: 'A Level 영어 문학', u: ['지정 시·산문·희곡 작품 비평', '처음 보는 지문 분석', '비평 관점과 맥락 읽기'], adv: '', ia: '', st: ['비평 관점을 에세이에 자연스럽게 넣지 못해요.', '처음 보는 지문 분석에서 시간이 모자라요.', '작품 비교 에세이 구조가 약해요.'] },
  'a-level-english-language': { ko: 'A Level 영어 언어', u: ['언어 분석 용어와 틀', '언어 변이와 사회', '언어 습득·언어 변화', '창작·논평 글쓰기'], adv: '', ia: '', st: ['언어학 용어를 정확히 쓰는 데 익숙하지 않아요.', '자료 분석을 이론과 연결하지 못해요.'] },
  'ib-biology': { ko: 'IB 생물', u: ['주제 A 통일성과 다양성: 물·핵산, 세포 구조, 종 분류', '주제 B 형태와 기능: 탄수화물·단백질, 기체 교환, 수송', '주제 C 상호작용과 상호의존: 효소·대사, 신경·호르몬, 생태계', '주제 D 연속성과 변화: DNA 복제, 유전, 진화, 항상성'], adv: 'HL은 같은 주제 안에서 더 깊은 내용이 추가돼요.', ia: '과학 탐구(IA)는 학생이 직접 설계한 연구를 최대 3,000단어 보고서로 써요.', st: ['정확한 생물 용어로 서술해야 점수가 나와서 답이 흐려지면 감점돼요.', 'Paper 1B·2의 낯선 실험 자료(그래프·표) 해석이 어려워요.', '외울 양이 많아서 단원 간 연결이 끊겨요.', 'IA 연구 질문과 변인 통제를 구체적으로 잡지 못해요.'] },
  'ib-chemistry': { ko: 'IB 화학', u: ['구조 1: 입자 모델, 원자 구조, 몰', '구조 2: 이온·공유·금속 결합 모델', '구조 3: 주기율표, 유기 화합물 분류', '반응성 1: 반응 에너지(엔탈피·엔트로피)', '반응성 2: 반응 속도와 평형', '반응성 3: 산·염기, 산화·환원, 반응 메커니즘'], adv: 'HL은 같은 주제 안에서 더 깊은 내용(엔트로피·깁스 에너지, 유기 반응 메커니즘 등)이 추가돼요.', ia: '과학 탐구(IA)는 직접 설계한 실험을 최대 3,000단어 보고서로 써요.', st: ['몰 계산·화학량론에서 단위와 유효숫자 실수가 나와요.', '평형과 속도 개념이 섞여요.', '유기 반응 메커니즘의 화살표 표기가 어려워요(HL).', 'IA에서 오차 분석과 불확도 처리가 약해요.'] },
  'ib-physics': { ko: 'IB 물리', u: ['주제 A 공간·시간·운동: 역학, 운동량, 회전(HL), 상대성(HL)', '주제 B 입자로 본 물질: 열, 기체, 열역학(HL)', '주제 C 파동: 진동, 파동 모델, 정상파, 도플러 효과', '주제 D 장: 중력장, 전기장·자기장, 전자기 유도(HL)', '주제 E 핵·양자 물리: 원자 구조, 방사능, 핵분열·핵융합'], adv: 'HL은 회전 운동, 상대성, 열역학, 전자기 유도 같은 내용이 더해져요.', ia: '과학 탐구(IA)는 직접 설계한 실험을 최대 3,000단어 보고서로 써요.', st: ['공식은 아는데 상황을 말로 설명하는 서술형에서 막혀요.', '그래프 기울기·넓이가 무엇을 뜻하는지 해석하지 못해요.', '불확도 계산과 오차 막대 처리가 약해요.', '장(field) 단원의 벡터 개념이 어려워요.'] },
  'ib-environmental-systems-and-societies': { ko: 'IB ESS(환경 시스템과 사회)', u: ['기초: 관점, 시스템, 지속가능성', '생태학', '생물다양성과 보전', '물', '토지', '대기와 기후 변화', '천연자원', '인구와 도시 시스템'], adv: '그룹 3·4 겸용 학제 간 과목이라 과학과 사회 과목 요건을 같이 채울 수 있어요.', ia: '개인 탐구(IA)는 환경 문제 하나를 연구 질문으로 잡아 자료를 모으고 분석하는 보고서예요.', st: ['사례 연구를 외웠는데 문항에 맞게 꺼내 쓰지 못해요.', '자료(지도·그래프) 해석 문항에서 근거를 빼먹어요.', '관점(environmental value systems) 서술이 막연해요.', 'IA 자료 수집 방법을 정하지 못해요.'] },
  'ib-computer-science': { ko: 'IB 컴퓨터 과학', u: ['컴퓨터 시스템과 구조', '네트워크', '계산적 사고와 알고리즘', '프로그래밍(객체 지향 포함)', 'HL 추가: 자료구조 심화, 사례 연구'], adv: '', ia: 'IA는 문제를 정하고 프로그램으로 해결하는 개발 프로젝트예요.', st: ['의사코드(pseudocode) 문항을 시험 형식대로 쓰지 못해요.', '이론 단원 용어를 정확히 서술하지 못해요.', 'IA 프로젝트 범위를 너무 크게 잡아요.', '재귀·자료구조 같은 HL 내용이 어려워요.'] },
  'ib-design-technology': { ko: 'IB 디자인 테크놀로지', u: ['인간 중심 디자인과 인체공학', '재료와 제조 공정', '디자인 과정과 모델링', '혁신과 지속가능한 디자인'], adv: '', ia: 'IA는 문제 정의부터 시제품·평가까지 이어지는 디자인 프로젝트예요.', st: ['디자인 프로젝트 보고서에서 과정 기록이 부족해요.', '재료·공정 이론 용어를 정확히 쓰지 못해요.', '평가 기준(criteria)에 맞춰 보고서를 구성하지 못해요.'] },
  'ib-sports-exercise-and-health-science': { ko: 'IB 스포츠·운동·건강 과학(SEHS)', u: ['근골격·심폐계 해부와 생리', '에너지 시스템과 영양', '생체역학', '운동 기술 습득과 심리', '훈련과 건강'], adv: '', ia: '과학 탐구(IA)는 운동·건강 관련 실험을 직접 설계해 보고서로 써요.', st: ['생리학 용어가 많아 서술형에서 정확도가 떨어져요.', '생체역학 계산 문항이 낯설어요.', 'IA에서 피험자 실험 설계와 변인 통제가 어려워요.'] },
  'ib-food-science-and-technology': { ko: 'IB 식품 과학과 기술', u: ['식품 성분과 영양', '식품 가공과 보존', '식품 안전과 품질', '식품 개발'], adv: '', ia: '내부평가로 식품 관련 실험·탐구 과제가 있어요.', st: ['화학·생물 개념을 식품 맥락에 적용하는 서술이 약해요.', '실험 보고서 구조를 잡지 못해요.'] },
  'ap-biology': { ko: 'AP 생물', u: ['생명의 화학', '세포 구조와 기능', '세포 에너지(광합성·호흡)', '세포 신호와 세포 주기', '유전', '유전자 발현과 조절', '자연선택', '생태학'], adv: '', ia: '', st: ['서술형에서 실험 설계·결과 해석 문항이 어려워요.', '유전자 발현 조절처럼 과정이 긴 단원을 순서대로 설명하지 못해요.', '자료 그래프를 근거로 주장하는 문장이 약해요.', '통계(카이제곱) 문항을 놓쳐요.'] },
  'ap-chemistry': { ko: 'AP 화학', u: ['원자 구조와 성질', '화합물 구조와 성질', '분자 간 힘과 성질', '화학 반응', '반응 속도', '열화학', '화학 평형', '산과 염기', '열역학의 활용(엔트로피·전기화학)'], adv: '', ia: '', st: ['계산 문항에서 단위와 유효숫자 실수가 나와요.', '평형 상수와 반응 지수(Q) 비교가 헷갈려요.', '서술형에서 입자 수준 설명을 빠뜨려요.', '산·염기 적정 곡선 해석이 어려워요.'] },
  'ap-physics-1': { ko: 'AP 물리 1', u: ['운동학', '힘과 병진 운동', '일·에너지·일률', '선운동량', '돌림힘과 회전 운동', '회전계의 에너지와 운동량', '진동', '유체'], adv: '', ia: '', st: ['계산보다 개념 설명형 서술(문단 논증)에서 점수가 빠져요.', '실험 설계 문항에서 측정·그래프 계획을 쓰지 못해요.', '회전 운동 단원에서 개념이 섞여요.', '그래프 선형화 문항이 낯설어요.'] },
  'ap-physics-2': { ko: 'AP 물리 2', u: ['열역학', '전기력·전기장·전위', '전기 회로', '자기와 전자기 유도', '기하 광학', '파동·소리·물리 광학', '현대 물리'], adv: '', ia: '', st: ['전기장·전위 개념을 그림으로 설명하지 못해요.', '회로 문제에서 키르히호프 법칙 적용이 흔들려요.', '현대 물리 단원은 개념이 낯설어 외우기만 해요.'] },
  'ap-physics-c-mechanics': { ko: 'AP 물리 C 역학', u: ['운동학', '힘과 병진 운동', '일·에너지·일률', '선운동량', '돌림힘과 회전 운동', '회전계의 에너지와 운동량', '진동'], adv: '미적분을 써서 푸는 역학이라 미적분 진도와 같이 봐요.', ia: '', st: ['미분·적분을 물리 상황에 쓰는 단계에서 막혀요.', '변하는 힘 문제를 적분식으로 세우지 못해요.', '회전 관성 계산이 어려워요.'] },
  'ap-physics-c-electricity-and-magnetism': { ko: 'AP 물리 C 전자기', u: ['전하·전기장·가우스 법칙', '전위', '도체와 축전기', '전기 회로(RC 회로)', '자기장과 전자기', '전자기 유도'], adv: '미적분을 써서 푸는 전자기학이에요.', ia: '', st: ['가우스 법칙 대칭 설정이 어려워요.', 'RC 회로 미분방정식 풀이에서 막혀요.', '앙페르 법칙·패러데이 법칙 적용이 헷갈려요.'] },
  'ap-physics': { ko: 'AP 물리', u: ['역학(물리 1·C 역학)', '전기·자기(물리 2·C 전자기)', '열·파동·광학·현대 물리(물리 2)'], adv: '학교 과목표에 번호 없이 적혀 있어서, 물리 1·2·C 중 어느 시험인지 먼저 확인해요.', ia: '', st: ['어느 AP 물리 시험인지 모른 채 공부를 시작해요.', '개념 설명형 서술에서 점수가 빠져요.'] },
  'ap-environmental-science': { ko: 'AP 환경과학', u: ['생태계', '생물다양성', '개체군', '지구 시스템과 자원', '토지·물 이용', '에너지 자원과 소비', '대기 오염', '수질·토양 오염', '지구 환경 변화'], adv: '', ia: '', st: ['서술형에서 해결책을 구체적으로 제시하지 못해요.', '계산 문항(에너지·인구 증가율)에서 단위 환산 실수가 나와요.', '용어가 많아 단원끼리 섞여요.'] },
  'ap-computer-science-a': { ko: 'AP 컴퓨터 과학 A', u: ['객체와 메서드 사용', '조건문과 반복문', '클래스 만들기', '자료 모음: 배열, ArrayList, 2차원 배열'], adv: 'Java로 코드를 읽고 쓰는 과목이에요.', ia: '', st: ['손으로 코드를 쓰는 서술형에서 문법 실수가 나와요.', '배열 경계(인덱스) 실수가 반복돼요.', '코드 추적(tracing) 문항에서 시간이 걸려요.'] },
  'ap-computer-science-principles': { ko: 'AP 컴퓨터 과학 원리', u: ['창작 개발', '데이터', '알고리즘과 프로그래밍', '컴퓨터 시스템과 네트워크', '컴퓨팅의 영향'], adv: '', ia: 'Create 수행 과제는 학생이 만든 프로그램과 설명을 제출하는 과제예요.', st: ['Create 과제 프로그램 범위를 정하지 못해요.', '객관식 의사코드 문항 형식이 낯설어요.'] },
  'ap-computer-science': { ko: 'AP 컴퓨터 과학', u: ['A라면 Java 프로그래밍', 'Principles라면 컴퓨팅 원리와 Create 과제'], adv: '학교 과목표에 A·Principles 구분이 없어서 어느 쪽인지 먼저 확인해요.', ia: '', st: ['어느 과목인지 확인하지 않고 준비를 시작하는 경우가 있어요.'] },
  'igcse-biology': { ko: 'IGCSE 생물', u: ['생물의 특징과 분류', '세포, 물질 이동', '생체 분자와 효소', '식물·사람의 영양', '수송, 질병과 면역', '기체 교환, 호흡, 배설', '신경·호르몬 조절', '생식, 유전, 변이와 선택', '생태계와 인간의 영향, 생명공학'], adv: 'Cambridge는 Core·Extended 단계가 있고, 실험 시험(또는 실험 대체 필기)이 따로 있어요.', ia: '', st: ['정확한 용어로 서술하지 않아 감점돼요.', '실험 대체 필기 문항(변인·표·그래프)이 어려워요.', '외울 내용이 많아 단원별 정리가 밀려요.'] },
  'igcse-chemistry': { ko: 'IGCSE 화학', u: ['물질의 상태, 원자 구조', '화학량론(몰 계산)', '전기화학', '반응 에너지와 반응 속도', '산·염기·염', '주기율표와 금속', '환경 화학', '유기화학', '실험 기법과 분석'], adv: 'Cambridge는 Core·Extended 단계가 있고, 실험 시험(또는 실험 대체 필기)이 따로 있어요.', ia: '', st: ['몰 계산이 막히면 뒤 단원까지 어려워져요.', '이온 반응식을 정확히 쓰지 못해요.', '실험 관찰 결과를 설명하는 문장이 약해요.'] },
  'igcse-physics': { ko: 'IGCSE 물리', u: ['운동·힘·에너지', '열 물리', '파동(빛·소리)', '전기와 자기', '핵물리', '우주 물리'], adv: 'Cambridge는 Core·Extended 단계가 있고, 실험 시험(또는 실험 대체 필기)이 따로 있어요.', ia: '', st: ['공식에 넣기 전에 단위 변환을 놓쳐요.', '전기 회로 문항이 어려워요.', '실험 설계와 오차 설명 문항이 약해요.'] },
  'igcse-combined-science': { ko: 'IGCSE 통합 과학', u: ['생물 단원', '화학 단원', '물리 단원'], adv: 'Co-ordinated(2배 인정)·Combined 등 학교가 고른 과목에 따라 범위가 달라요.', ia: '', st: ['세 과목 진도를 동시에 따라가기 벅차요.', '과목마다 서술 방식이 달라서 헷갈려요.'] },
  'igcse-computer-science': { ko: 'IGCSE 컴퓨터 과학', u: ['자료 표현(2진수·16진수)', '자료 전송, 하드웨어, 소프트웨어', '인터넷과 보안', '알고리즘 설계와 의사코드', '프로그래밍, 데이터베이스, 논리 회로'], adv: '', ia: '', st: ['의사코드와 순서도를 시험 형식대로 쓰지 못해요.', '논리 회로·진리표 문항에서 실수해요.', '이론 용어를 정확히 설명하지 못해요.'] },
  'igcse-design-technology': { ko: 'IGCSE 디자인 테크놀로지', u: ['디자인 과정', '재료와 부품', '제조 공정', '디자인 프로젝트(코스워크)'], adv: '', ia: '', st: ['코스워크 디자인 기록이 부족해요.', '재료 특성을 이유와 함께 설명하지 못해요.'] },
  'a-level-biology': { ko: 'A Level 생물', u: ['생체 분자와 효소', '세포 구조와 세포 분열', '물질 수송과 기체 교환', '면역', '에너지와 호흡·광합성', '항상성과 조절', '유전과 진화', '생태계'], adv: 'AS·A2 외부 시험과 실험 기술 평가(시험 기관마다 다름)가 있어요.', ia: '', st: ['A2 서술형에서 과정 설명이 길어지면 논리가 흔들려요.', '실험 기술 문항(통계 검정 포함)이 어려워요.'] },
  'a-level-chemistry': { ko: 'A Level 화학', u: ['원자 구조와 몰', '결합과 구조', '에너지론과 반응 속도', '평형과 산·염기', '주기율표와 전이 금속', '유기화학과 분석(스펙트럼)'], adv: 'AS·A2 외부 시험과 실험 기술 평가(시험 기관마다 다름)가 있어요.', ia: '', st: ['유기 합성 경로 문항에서 막혀요.', '스펙트럼(NMR·IR) 해석이 어려워요.', '평형·전기화학 계산 실수가 나와요.'] },
  'a-level-physics': { ko: 'A Level 물리', u: ['역학과 재료', '파동과 빛', '전기', '원운동과 진동', '열물리', '장(중력·전기·자기)', '핵·입자 물리'], adv: 'AS·A2 외부 시험과 실험 기술 평가(시험 기관마다 다름)가 있어요.', ia: '', st: ['장 단원에서 개념과 식이 섞여요.', '실험 불확도 계산이 약해요.', '긴 서술형 설명 문항에서 감점돼요.'] },
  'a-level-computer-science': { ko: 'A Level 컴퓨터 과학', u: ['자료 표현과 자료구조', '알고리즘', '프로그래밍 패러다임', '컴퓨터 구조와 네트워크', '프로그래밍 프로젝트(시험 기관에 따라)'], adv: '', ia: '', st: ['알고리즘 효율(빅오) 설명이 어려워요.', '프로젝트 문서화가 밀려요.'] },
  'a-level-design-technology': { ko: 'A Level 디자인 테크놀로지', u: ['디자인 이론', '재료와 제조', '디자인 프로젝트'], adv: '', ia: '', st: ['프로젝트 기록과 평가가 부족해요.'] },
};
// 같은 학교 안 앞 단계 과목 → 이어지는 설명
const PREV = {
  'ib-math-aa': [['igcse-additional-mathematics', 'Additional Mathematics에서 배운 미분·삼각 항등식이 AA 미적분·삼각 단원으로 바로 이어져요'], ['igcse-mathematics', 'IGCSE Extended 대수·함수가 AA 1년차 기초가 돼요']],
  'ib-math-ai': [['igcse-mathematics', 'IGCSE 통계·확률 단원이 AI 통계로 이어져요']],
  'a-level-mathematics': [['igcse-additional-mathematics', 'Additional Mathematics의 미분·적분 기초가 A Level Pure로 이어져요'], ['igcse-mathematics', 'IGCSE Extended 대수가 A Level Pure 1의 출발점이에요']],
  'a-level-further-mathematics': [['a-level-mathematics', 'A Level 수학과 같이 들으면서 진도를 맞춰요']],
  'ap-calculus-ab': [['ap-precalculus', 'AP Precalculus의 함수 단원이 미적분의 바탕이에요']],
  'ap-calculus-bc': [['ap-precalculus', 'AP Precalculus의 극좌표·함수 단원이 BC 단원으로 이어져요']],
  'ib-english-a-language-and-literature': [['igcse-english-language', 'IGCSE 영어에서 연습한 언어 효과 분석이 Paper 1로 이어져요'], ['igcse-english-literature', 'IGCSE 문학 에세이 구조가 Paper 2 비교 에세이의 바탕이에요']],
  'ib-english-a-literature': [['igcse-english-literature', 'IGCSE 문학에서 연습한 작품 에세이가 바로 이어져요']],
  'ib-english-b': [['igcse-english-as-a-second-language', 'IGCSE 제2언어 영어의 글 유형 연습이 Paper 1로 이어져요']],
  'a-level-english-literature': [['igcse-english-literature', 'IGCSE 문학 에세이가 A Level 비평의 출발점이에요']],
  'ib-biology': [['igcse-biology', 'IGCSE 생물 개념 위에 IB 주제가 쌓여요'], ['igcse-combined-science', 'IGCSE 통합 과학 생물 단원이 바탕이에요']],
  'ib-chemistry': [['igcse-chemistry', 'IGCSE 몰 계산·결합 개념이 IB 구조 단원의 출발점이에요'], ['igcse-combined-science', 'IGCSE 통합 과학 화학 단원이 바탕이에요']],
  'ib-physics': [['igcse-physics', 'IGCSE 역학·전기 개념이 IB 주제 A·D로 이어져요'], ['igcse-combined-science', 'IGCSE 통합 과학 물리 단원이 바탕이에요']],
  'ib-computer-science': [['igcse-computer-science', 'IGCSE 의사코드·자료 표현이 IB 이론으로 이어져요']],
  'a-level-biology': [['igcse-biology', 'IGCSE 생물이 AS 단원의 바탕이에요']],
  'a-level-chemistry': [['igcse-chemistry', 'IGCSE 화학이 AS 단원의 바탕이에요']],
  'a-level-physics': [['igcse-physics', 'IGCSE 물리가 AS 단원의 바탕이에요']],
  'a-level-computer-science': [['igcse-computer-science', 'IGCSE 컴퓨터 과학이 A Level의 바탕이에요']],
  'ap-physics-2': [['ap-physics-1', '물리 1에서 배운 역학을 바탕으로 이어 들어요']],
  'ap-physics-c-electricity-and-magnetism': [['ap-physics-c-mechanics', 'C 역학과 함께 보는 경우가 많아요']],
};
const DPX = { econ: 'Paper 1 에세이와 Paper 2 자료 분석 기출', hum: '에세이와 사료·자료 문항 기출', math: 'Paper 1·2 기출', english: 'Paper 1 지문 분석과 Paper 2 에세이', science: 'Paper 1(객관식·자료 문항)과 Paper 2 서술형' };
const UKY = (S) => /Year\s*1[0-3]|Year 13|Y1[0-3]/i.test(String(S.grades || '') + ' ' + JSON.stringify((S.raw && S.raw.programmes) || ''));
const yrOf = (S, P) => P === 'IB DP' ? (UKY(S) ? 'Year 12~13' : '11~12학년') : P === 'IGCSE' ? (UKY(S) ? 'Year 10~11' : '9~10학년') : P === 'A Level' ? 'Year 12~13' : P === 'AP' ? '보통 10~12학년' : '';
const lvOf = (raw) => /HL\s*\/\s*SL|SL\s*\/\s*HL|HL\s*(and|&|,)\s*SL/i.test(raw) ? 'HL·SL 둘 다' : /\bHL\b/.test(raw) ? 'HL' : /\bSL\b/.test(raw) ? 'SL' : '';
const deepPlan = (S, k, x, D) => {
  const nm = S.nm, ko = D.ko;
  if (x.P === 'IB DP') return [`${nm} ${ko} 진도표와 최근 과제·시험지를 먼저 받아서, 지금 배우는 단원부터 시작해요.`, `단원이 끝날 때마다 ${DPX[k]}로 실제 시험 형식에 익숙해지게 해요.`, k === 'english' ? `IO와 HL 에세이는 ${nm} 내부 마감에 맞춰 주제·구조를 같이 잡아요. 글과 발표는 학생이 직접 해요.` : `IA는 ${nm} 내부 마감에 맞춰 주제·구조·자료 처리를 피드백해요. 보고서는 학생이 직접 써요.`];
  if (x.P === 'AP') return [`${nm} ${ko} 수업 단원과 학교 시험 일정부터 맞춰요.`, `학교 단원이 끝날 때마다 College Board 기출 서술형(FRQ)으로 채점 기준에 맞게 쓰는 연습을 해요.`, `5월 AP 시험 2~3달 전부터는 실전 시간에 맞춘 모의 연습으로 넘어가요.`];
  if (x.P === 'IGCSE') return [`${jo(nm, '이', '가')} 쓰는 시험 기관(Cambridge·Edexcel 등)과 단계(Core·Extended 또는 Foundation·Higher)부터 확인해요.`, `학교 진도 단원마다 해당 시험 기관 기출로 풀이 과정까지 써 보는 연습을 해요.`, `${UKY(S) ? 'Year 11' : '10학년'} 외부 시험 전에는 기출을 시간 재고 풀고 틀린 유형만 다시 정리해요.`];
  return [`${nm} ${jo(ko, '이', '가')} 어느 시험 기관·모듈인지(AS·A2)부터 확인해요.`, `모듈별 기출로 단원 정리와 서술 방식을 같이 연습해요.`, `외부 시험 전에는 기출을 시간 재고 풀어요.`];
};
const deepBlock = (S, k, x, peersTxt, rawTxt) => {
  const D = deepGet(x); const G = GUIDE[x.key] || (D && D.ex ? [0, D.ex] : null); const POOL = (S.subj[k] || (S.subjx && S.subjx[k]) || []);
  const lv = x.P === 'IB DP' ? lvOf(x.raw) : '';
  const yr = yrOf(S, x.P);
  const prevs = (PREV[x.key] || []).filter(([pk]) => POOL.some(y => y.key === pk));
  const ctxT = [`${jo(S.nm, '은', '는')} ${x.lab}${D ? `(${D.ko})` + jo(D.ko, '을', '를').slice(D.ko.length) : '를'} ${x.P} 과정에서 열어요${yr ? `(${yr})` : ''}.`, lv ? (lv === 'HL·SL 둘 다' ? 'HL과 SL이 둘 다 열려 있어서, 수준 선택부터 같이 봐요.' : `학교 과목표에는 ${lv}로 올라 있어요.`) : '', rawTxt ? rawTxt.trim() : '', prevs.length ? `${S.nm}에서는 ${POOL.find(y => y.key === prevs[0][0]).lab}를 먼저 들어요. ${prevs[0][1]}.` : '', peersTxt].filter(Boolean).join(' ');
  if (!D) return { ctx: ctxT, dd: '' };
  const st = D.st.length > 2 ? [D.st[hash(S.slug + x.key) % D.st.length], D.st[(hash(S.slug + x.key) + 1) % D.st.length], D.st[(hash(S.slug + x.key) + 2) % D.st.length]] : D.st;
  const plan = deepPlan(S, k, x, D);
  const A = G ? parseAssess(G[1]) : [];
  const dd = `<div class="x-dd">
<div class="c"><h4>${esc(S.nm)} ${esc(D.ko)}에서 배우는 내용</h4><ul class="un">${D.u.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${D.adv ? `<p>${esc(D.adv)}</p>` : ''}</div>
<div class="c"><h4>${esc(D.ko)} 평가 구성</h4>${A.length ? abar(A, true) : ''}${G ? `<p>${esc(G[1])}</p>` : ''}${D.ia ? `<p>${esc(D.ia)}</p>` : ''}</div>
<div class="c"><h4>${esc(S.nm)} ${esc(D.ko)}, 자주 막히는 곳</h4><ul>${st.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
<div class="c"><h4>${esc(S.nm)} ${esc(D.ko)} 과외는 이렇게 해요</h4><ol>${plan.map(t => `<li>${t}</li>`).join('')}</ol></div>
</div>`;
  return { ctx: ctxT, dd };
};
const DEEP_CSS = `
.x-cc.x-dc{display:block!important}
.x-cc.x-dc h3 small{display:block;font-family:inherit;font-size:14px;font-weight:500;color:var(--l-mute,#777);margin-top:6px;letter-spacing:0}
.x-cc.x-dc>p{max-width:860px}
.x-dd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px;margin:6px 0 22px;border-top:1px solid var(--l-line,#e5e5e5)}
.x-dd .c{padding:20px 0;border-bottom:1px solid var(--l-line,#e5e5e5)}
.x-dd h4{font-size:15px;font-weight:700;margin:0 0 10px;color:var(--l-ink,#111);letter-spacing:-.01em}
.x-dd ul,.x-dd ol{margin:0;padding-left:18px}.x-dd li{font-size:14.5px;line-height:1.75;color:var(--l-mute,#555);margin:2px 0}
.x-dd ul.un{list-style:none;padding:0}.x-dd ul.un li{padding-left:14px;position:relative}.x-dd ul.un li:before{content:"";position:absolute;left:0;top:.8em;width:6px;height:1px;background:var(--l-acc,#999)}
.x-dd p{font-size:14px;line-height:1.75;color:var(--l-mute,#555);margin:10px 0 0}
.lux .x-dd .x-ab{grid-area:auto;border-left:0!important;padding:0!important;margin:0 0 6px!important}
.x-sis{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0 40px;border-top:1px solid var(--l-ink,#111)}
.x-sis a{display:block;padding:22px 0;border-bottom:1px solid var(--l-line,#e5e5e5);text-decoration:none;color:var(--l-ink,#111)}
.x-sis a b{display:block;font-family:"Noto Serif KR",Georgia,serif;font-size:19px;font-weight:600}.x-sis a small{display:block;margin-top:6px;font-size:13.5px;color:var(--l-mute,#666)}
.lux .x-sp .x-hero h1 em{display:block;font-size:.6em;line-height:1.35;margin-top:10px}
@media(max-width:900px){.x-dd{grid-template-columns:1fr}}
`;
const SIS = { math: ['https://xn--9d0b4b115il9l.kr', '국제학교.kr', '수학·경제'], english: ['https://ontutor.kr', 'ontutor.kr', '영어·사회·외국어'], science: ['https://intlschool.co.kr', 'intlschool.co.kr', '과학'] };


// ── 추가 과목군 (2026-12-30): 국제학교.kr = 수학 + 경제·경영, ontutor = 영어 + 사회 + 외국어. 같은 학교×과목 키워드는 한 사이트에만. ──
const XGRP = { math: [['econ', '경제']], english: [['hum', '사회'], ['lang', '외국어']], science: [] };
const LANGS = { korean: '한국어', chinese: '중국어', mandarin: '중국어', japanese: '일본어', french: '프랑스어', spanish: '스페인어', german: '독일어', italian: '이탈리아어', latin: '라틴어', 'classical greek': '고전 그리스어', dutch: '네덜란드어', indonesian: '인도네시아어', malay: '말레이어', arabic: '아랍어', hindi: '힌디어', russian: '러시아어', swedish: '스웨덴어', hebrew: '히브리어', tamil: '타밀어', vietnamese: '베트남어' };
const LRE = /\b(korean|chinese|mandarin|japanese|french|spanish|german|italian|latin|classical greek|dutch|indonesian|malay|arabic|hindi|russian|swedish|hebrew|tamil|vietnamese)\b/i;
const xgOf = (c0) => {
  const c = cleanC(c0); if (/english|art history|btec|pre-ib|선택|\//i.test(c)) return null;
  if (LRE.test(c) && !/history/i.test(c)) return 'lang';
  if (/econom|business|accounting|personal finance/i.test(c)) return 'econ';
  if (/history|geograph|psycholog|politic|government|philosoph|anthropolog|religio|sociolog|digital soc/i.test(c)) return 'hum';
  return null;
};
const tcw = (s) => s.replace(/\b([a-z])/g, (m) => m.toUpperCase());
const canonX = (g, P, c0) => {
  let c = cleanC(c0).replace(/^(IGCSE|International GCSE|AS\/A Level|A Level|IB)\s*:?\s*/i, '').replace(/\s*\((Grade|Year) \d+\)/i, '').replace(/\s*-\s*/g, ' - ').trim();
  let lab = null;
  if (g === 'econ') {
    if (P === 'AP') lab = /macro/i.test(c) && /micro/i.test(c) || /^AP Economics$/i.test(c) ? 'AP Economics (Micro·Macro)' : /macro/i.test(c) ? 'AP Macroeconomics' : /micro/i.test(c) ? 'AP Microeconomics' : /personal finance/i.test(c) ? 'AP Business with Personal Finance' : null;
    else { const b = /business/i.test(c) ? (P === 'IB DP' ? 'Business Management' : P === 'IGCSE' ? 'Business Studies' : 'Business') : /accounting/i.test(c) ? 'Accounting' : /econom/i.test(c) ? 'Economics' : null; if (b) lab = PFX[P] + ' ' + b; }
  } else if (g === 'hum') {
    if (P === 'AP') lab = /comparative/i.test(c) ? 'AP Comparative Government and Politics' : /(u\.?s\.?|united states)\b.*(gov|politic)|gov.*\bus\b/i.test(c) ? 'AP US Government and Politics' : /gov|politic/i.test(c) ? 'AP Government and Politics' : /(u\.?s\.?|united states).*history/i.test(c) ? 'AP US History' : /world history/i.test(c) ? 'AP World History: Modern' : /european/i.test(c) ? 'AP European History' : /human geog/i.test(c) ? 'AP Human Geography' : /psycholog/i.test(c) ? 'AP Psychology' : null;
    else { const m = c.match(/history|geography|psychology|global politics|politics|philosophy|digital society|social and cultural anthropology|world religions|religious studies|sociology/i); if (m) lab = PFX[P] + ' ' + tcw(m[0].toLowerCase()).replace(' And ', ' and '); }
  } else if (g === 'lang') {
    const m = c.match(LRE); if (!m || !/^(korean|chinese|mandarin|japanese|french|spanish|german|latin)$/i.test(m[1])) return null; const L = tcw(m[1].toLowerCase());
    if (P === 'IB DP') {
      const t = /ab\.? ?initio/i.test(c) ? 'ab initio' : /\bB\b|language b/i.test(c) ? 'B' : /lit/i.test(c) && !/lang\w*\s*(and|&)\s*lit|language and literature|\bLAL\b/i.test(c) ? 'A: Literature' : /lang\w*\s*(and|&)\s*lit|A:? Lang|\bA\b/i.test(c) ? 'A: Language and Literature' : /^(latin|classical greek)$/i.test(L) ? '' : 'B';
      lab = 'IB ' + L + (t ? ' ' + t : '');
    } else if (P === 'AP') lab = /latin/i.test(L) ? 'AP Latin' : /lit/i.test(c) ? `AP ${L} Literature and Culture` : `AP ${L === 'Mandarin' ? 'Chinese' : L} Language and Culture`;
    else if (P === 'IGCSE') lab = `IGCSE ${L === 'Mandarin' ? 'Chinese' : L}` + (/first/i.test(c) ? ' (First Language)' : /second/i.test(c) ? ' (Second Language)' : /foreign/i.test(c) ? ' (Foreign Language)' : '');
    else lab = `A Level ${L === 'Mandarin' ? 'Chinese' : L}`;
    return { key: slugify(lab), lab, P, raw: c0, L, lk: LANGS[L.toLowerCase()] || L };
  }
  if (!lab) return null;
  return { key: slugify(lab), lab, P, raw: c0 };
};
const prepX = (S) => {
  if (S.subjx) return; S.subjx = { econ: [], hum: [], lang: [] }; const seen = {};
  for (const [p, c] of S.courses) { const g = xgOf(c); if (!g) continue; const x = canonX(g, p, c); if (!x || seen[x.key]) continue; seen[x.key] = 1; S.subjx[g].push(x); }
};
const EX_AP_HIS = '객관식 40% + 단답형 20% + 문서 기반 에세이(DBQ) 25% + 서술형 에세이(LEQ) 15%, 매년 5월 시험(1~5점).';
const DEEPX = {
  'ib-economics': { ko: 'IB 경제', u: ['경제학 입문: 희소성과 선택, 경제 모델', '미시경제: 수요·공급, 탄력성, 시장 실패, 정부 개입', '거시경제: GDP, 실업·인플레이션, 재정·통화 정책', '세계 경제: 무역, 환율, 국제수지, 경제 발전'], adv: 'HL은 계산 문항과 심화 이론이 더해지고, 정책을 제안하는 Paper 3이 붙어요.', ia: 'IA는 실제 뉴스 기사로 경제 개념을 분석하는 논평 3편(포트폴리오)이에요.', ex: 'SL: Paper 1(에세이) 30% + Paper 2(자료 분석) 40% + IA 30%. HL: Paper 1 20% + Paper 2 30% + Paper 3(정책 제안) 30% + IA 20%.', st: ['그래프를 그리고 그 그래프로 설명을 이어 쓰는 게 약해요.', '에세이에 실제 사례(real-world example)를 구체적으로 넣지 못해요.', '평가(evaluation) 문단 없이 설명에서 끝나요.', 'IA 논평에 맞는 기사를 고르는 데 시간이 걸려요.'] },
  'ib-business-management': { ko: 'IB 경영', u: ['경영 입문: 기업 형태, 이해관계자, 성장', '인적 자원 관리', '재무와 회계: 손익·현금흐름, 투자 평가', '마케팅', '운영 관리'], adv: 'HL은 경영 도구가 더 많고, 사회적 기업 사례를 다루는 Paper 3이 붙어요.', ia: 'IA는 실제 기업 하나를 경영 개념으로 분석하는 연구 보고서예요.', ex: 'SL: Paper 1(사전 공개 사례) 35% + Paper 2(정량 문항) 35% + IA 30%. HL: Paper 1 25% + Paper 2 30% + Paper 3(사회적 기업 사례) 25% + IA 20%.', st: ['재무 계산(비율 분석·투자 평가)에서 실수가 나와요.', '사례 지문에 맞춰 경영 도구를 고르는 게 어려워요.', '답이 일반론으로 흘러서 사례 근거가 빠져요.'] },
  'ap-macroeconomics': { ko: 'AP 거시경제', u: ['기본 경제 개념', '경제 지표와 경기 순환', '국민소득과 물가 결정', '금융 부문', '안정화 정책의 장단기 효과', '개방 경제: 국제 무역과 금융'], ex: '객관식 66.7% + 서술형 33.3%, 매년 5월 시험(1~5점).', st: ['서술형에서 그래프를 정확히 그리고 축·곡선 이름을 다는 걸 놓쳐요.', '통화 정책과 재정 정책 효과가 섞여요.', '연쇄 효과(A가 오르면 B, C가 어떻게 되는지)를 순서대로 쓰지 못해요.'] },
  'ap-microeconomics': { ko: 'AP 미시경제', u: ['기본 경제 개념', '수요와 공급', '생산·비용과 완전경쟁', '불완전경쟁', '생산요소 시장', '시장 실패와 정부 역할'], ex: '객관식 66.7% + 서술형 33.3%, 매년 5월 시험(1~5점).', st: ['비용 곡선(MC·ATC·AVC) 관계를 그래프로 그리지 못해요.', '독점·과점 그래프에서 이윤 넓이를 잘못 잡아요.', '게임 이론 문항이 낯설어요.'] },
  'ap-economics-micro-macro': { ko: 'AP 경제(미시·거시)', u: ['미시경제: 수요·공급, 시장 구조, 생산요소 시장', '거시경제: 경제 지표, 국민소득, 금융, 안정화 정책, 개방 경제'], adv: '학교 과목표에 미시·거시가 묶여 있어서, 어느 시험(또는 둘 다)을 보는지 먼저 확인해요.', ex: '미시·거시 각각 객관식 66.7% + 서술형 33.3%, 매년 5월 시험(1~5점).', st: ['미시와 거시 그래프가 섞여요.', '서술형에서 그래프 이름과 축 표시를 빼먹어요.'] },
  'ap-business-with-personal-finance': { ko: 'AP 경영·개인 금융', u: ['기업 경영 기초', '개인 금융: 예산, 신용, 저축과 투자'], st: ['금융 계산과 개념 서술을 같이 준비해야 해요.'] },
  'igcse-economics': { ko: 'IGCSE 경제', u: ['기본 경제 문제: 희소성, 기회비용', '자원 배분: 시장과 가격', '개인·기업·노동자', '정부와 경제', '경제 발전', '국제 무역과 세계화'], ex: '객관식 시험과 서술형(자료·에세이) 시험으로 구성돼요(시험 기관마다 다름).', st: ['그래프를 근거로 설명하는 문항에서 감점돼요.', '"분석하라·평가하라" 지시어에 맞춰 답을 쓰지 못해요.', '수요·공급 이동과 곡선 위 이동을 헷갈려요.'] },
  'igcse-business-studies': { ko: 'IGCSE 경영', u: ['기업 활동 이해', '인적 자원', '마케팅', '운영 관리', '재무 정보와 의사결정', '외부 영향'], ex: '단답·자료 문항 시험과 사례 연구 시험으로 구성돼요(시험 기관마다 다름).', st: ['사례 지문의 기업 상황을 답에 넣지 못하고 일반론으로 써요.', '손익·현금흐름 계산 문항에서 실수해요.'] },
  'igcse-accounting': { ko: 'IGCSE 회계', u: ['회계 기초와 복식부기', '원장과 시산표', '오류 수정', '재무제표 작성', '재무제표 분석'], st: ['차변·대변 기록 원칙이 헷갈려요.', '재무제표 형식을 정확히 맞추지 못해요.'] },
  'a-level-economics': { ko: 'A Level 경제', u: ['미시: 시장 메커니즘, 시장 실패', '거시: 국민소득, 거시 정책', '국제 경제: 무역, 환율'], ex: 'AS·A2 외부 시험, 시험 기관마다 구성이 달라요.', st: ['긴 에세이에서 평가 문단을 충분히 쓰지 못해요.', '자료 문항 시간 배분이 어려워요.'] },
  'a-level-business': { ko: 'A Level 경영', u: ['기업과 환경', '인적 자원 관리', '마케팅', '운영 관리', '재무와 회계', '전략 경영'], ex: 'AS·A2 외부 시험, 시험 기관마다 구성이 달라요.', st: ['사례 연구 에세이에 근거를 엮지 못해요.', '재무 비율 해석이 약해요.'] },
  'a-level-accounting': { ko: 'A Level 회계', u: ['재무 회계', '원가·관리 회계'], st: ['원가 계산 문항이 어려워요.'] },
  'ib-history': { ko: 'IB 역사', u: ['지정 주제(Prescribed subjects): 사료 분석 단원', '세계사 주제(World history topics): 학교가 고른 20세기 주제(전쟁, 권위주의 국가, 냉전 등)', 'HL 지역사: 학교가 고른 지역(아시아·오세아니아, 유럽 등)'], ia: 'IA는 학생이 고른 역사 질문을 2,200단어로 탐구하는 역사 연구(Historical Investigation)예요.', ex: 'SL: Paper 1(사료 분석) 30% + Paper 2(에세이) 45% + IA 25%. HL: Paper 1 20% + Paper 2 25% + Paper 3(지역사 에세이) 35% + IA 20%.', st: ['사료의 기원·목적·가치·한계(OPVL) 분석이 약해요.', '에세이에서 사실 나열만 하고 논지가 흐려져요.', '여러 역사가의 해석을 비교해 쓰지 못해요.', 'IA 질문을 좁히는 데 시간이 오래 걸려요.'] },
  'ib-geography': { ko: 'IB 지리', u: ['인구와 이주', '기후 변화와 자원', '도시·담수·해양 등 학교가 고른 선택 주제', 'HL 추가: 세계화와 상호작용'], ia: 'IA는 직접 현장 조사(Fieldwork)를 하고 결과를 분석하는 보고서예요.', ex: '외부 시험(선택 주제·핵심 주제) + 현장 조사 IA로 구성돼요.', st: ['사례 지역(case study)을 구체적인 숫자·지명으로 쓰지 못해요.', '지도·그래프 자료 해석 문항에서 근거를 빼먹어요.', '현장 조사 IA 자료 처리가 약해요.'] },
  'ib-psychology': { ko: 'IB 심리학', u: ['생물학적 관점: 뇌, 호르몬, 유전', '인지적 관점: 기억, 의사결정', '사회문화적 관점', '연구 방법과 윤리', '응용 맥락: 건강, 인간관계, 발달, 학습 등'], ia: 'IA는 간단한 실험을 직접 설계·실행해 보고서로 쓰는 과제예요.', ex: '외부 시험(연구 근거 에세이·단답) + 실험 연구 IA로 구성돼요.', st: ['연구(study) 이름과 결과를 외웠는데 질문에 맞게 연결하지 못해요.', '연구 방법의 장단점 평가가 약해요.', 'IA 실험 통계(서술·추론 통계) 처리에서 막혀요.'] },
  'ib-global-politics': { ko: 'IB 세계 정치', u: ['권력·주권·국제관계', '인권', '발전', '평화와 분쟁'], ia: 'IA는 정치 문제에 직접 참여·조사한 활동을 보고서로 정리하는 과제(Engagement Activity)예요.', ex: '외부 시험 + 참여 활동 IA로 구성돼요(HL은 추가 과제).', st: ['개념(정당성·주권 등)을 실제 사례에 적용하는 서술이 약해요.', '참여 활동 IA 주제를 정하지 못해요.'] },
  'ib-philosophy': { ko: 'IB 철학', u: ['핵심 주제: 인간이란 무엇인가', '선택 주제: 윤리학, 정치철학, 인식론 등', '지정 철학 텍스트 읽기'], ia: 'IA는 철학 밖의 자료(영화·기사 등)를 철학적으로 분석하는 글이에요.', ex: '외부 시험(철학 에세이·지정 텍스트) + 철학 분석 IA로 구성돼요.', st: ['반론과 재반론을 넣어 논증을 세우는 게 어려워요.', '지정 텍스트 원문 독해에 시간이 걸려요.'] },
  'ib-digital-society': { ko: 'IB 디지털 사회', u: ['개념: 변화, 표현, 정체성, 권력 등', '콘텐츠: 데이터, 알고리즘, 미디어, 네트워크', '맥락: 문화, 경제, 환경, 건강, 정치'], ia: 'IA는 디지털 시스템이 사람과 사회에 미치는 영향을 탐구하는 프로젝트예요.', ex: '외부 시험 + 탐구 프로젝트 IA로 구성돼요.', st: ['사례를 개념과 연결해 분석하는 서술이 약해요.', '탐구 프로젝트 범위를 좁히지 못해요.'] },
  'ib-social-and-cultural-anthropology': { ko: 'IB 사회문화 인류학', u: ['인류학 핵심 개념', '민족지 읽기', '현장 조사 방법'], st: ['민족지 사례를 개념과 연결하지 못해요.'] },
  'ib-world-religions': { ko: 'IB 세계 종교', u: ['여러 종교의 신념과 실천', '종교 텍스트 읽기'], st: ['종교별 개념을 비교해 쓰는 게 어려워요.'] },
  'ap-us-history': { ko: 'AP 미국사', u: ['1491~1607 원주민과 유럽인의 접촉', '1607~1754 식민지 시대', '1754~1800 독립과 건국', '1800~1848 공화국의 성장', '1844~1877 남북전쟁과 재건', '1865~1898 산업화와 도시화', '1890~1945 세계대전과 대공황', '1945~1980 냉전과 민권 운동', '1980~현재'], ex: EX_AP_HIS, st: ['DBQ에서 사료를 주장 근거로 엮지 못해요.', '사실만 외우고 시대 흐름(인과·연속과 변화)을 정리하지 못해요.', 'LEQ 논지를 한 문장으로 세우지 못해요.'] },
  'ap-world-history-modern': { ko: 'AP 세계사', u: ['1200~1450 세계 각 지역', '1450~1750 해양 제국과 육상 제국', '1750~1900 혁명, 산업화, 제국주의', '1900~현재 세계대전, 냉전, 탈식민, 세계화'], ex: EX_AP_HIS, st: ['지역 간 비교 문항에서 공통점·차이점 근거가 약해요.', 'DBQ 사료의 관점(POV) 분석을 빼먹어요.', '범위가 넓어서 시대별 정리가 밀려요.'] },
  'ap-european-history': { ko: 'AP 유럽사', u: ['르네상스와 대항해', '종교개혁', '절대주의, 과학혁명, 계몽주의', '프랑스혁명과 산업혁명', '19세기 민족주의와 제국주의', '20세기 세계대전, 냉전, 현대 유럽'], ex: EX_AP_HIS, st: ['사상사(계몽주의 등) 단원을 사건과 연결하지 못해요.', 'DBQ 시간 배분이 어려워요.'] },
  'ap-human-geography': { ko: 'AP 인문지리', u: ['지리적 사고와 지도', '인구와 이주', '문화', '정치 지리', '농업과 토지 이용', '도시', '산업과 경제 발전'], ex: '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', st: ['모델(인구 변천 모형 등)을 실제 사례에 적용하지 못해요.', '서술형에서 지시어(identify·explain)에 맞게 답하지 못해요.'] },
  'ap-psychology': { ko: 'AP 심리학', u: ['행동의 생물학적 기초', '인지: 기억, 사고, 지능', '발달과 학습', '사회 심리와 성격', '정신 건강과 신체 건강'], ex: '객관식 66.7% + 서술형 2문항(논문 분석·근거 기반 에세이) 33.3%, 매년 5월 시험(1~5점).', st: ['비슷한 용어(예: 고전적·조작적 조건형성)를 헷갈려요.', '연구 논문 요약을 보고 연구 방법을 분석하는 서술형이 낯설어요.'] },
  'ap-us-government-and-politics': { ko: 'AP 미국 정부와 정치', u: ['헌법과 연방제', '의회·대통령·법원·관료제', '시민의 자유와 권리', '정치 이념과 신념', '정치 참여: 선거, 정당, 이익집단, 미디어'], ex: '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', st: ['필수 대법원 판례와 기초 문서를 사례로 쓰지 못해요.', '논증 에세이(argument essay) 구조가 약해요.'] },
  'ap-comparative-government-and-politics': { ko: 'AP 비교 정부와 정치', u: ['정치 체제, 정권, 정부', '정치 제도', '정치 문화와 참여', '정당·선거·시민사회', '정치·경제 변화'], adv: '영국·러시아·중국·이란·멕시코·나이지리아 여섯 나라를 비교해요.', ex: '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).', st: ['여섯 나라 사례가 섞여요.', '개념을 두 나라 비교에 적용하는 서술이 약해요.'] },
  'ap-government-and-politics': { ko: 'AP 정부와 정치', u: ['미국 정부와 정치 또는 비교 정부와 정치(학교 배정에 따라)'], adv: '학교 과목표에 미국·비교 구분이 없어서, 어느 시험인지 먼저 확인해요.', st: ['어느 시험인지 확인하지 않고 준비를 시작해요.'] },
  'igcse-history': { ko: 'IGCSE 역사', u: ['20세기 국제관계(핵심 내용)', '심화 연구: 학교가 고른 나라·시기'], ex: '사료 문항과 서술형 시험으로 구성돼요(시험 기관마다 다름).', st: ['사료 문항에서 출처 분석이 약해요.', '서술형에 구체적인 사실 근거가 부족해요.'] },
  'igcse-geography': { ko: 'IGCSE 지리', u: ['인구와 정주', '자연 환경: 지형, 기후, 생태', '경제 발전과 자원', '지리 기술: 지도 읽기, 현장 조사'], ex: '주제 시험, 지리 기술 시험, 현장 조사 관련 평가로 구성돼요(시험 기관마다 다름).', st: ['지형도 읽기 문항에서 실수해요.', '사례 지역을 구체적으로 쓰지 못해요.'] },
  'igcse-psychology': { ko: 'IGCSE 심리학', u: ['핵심 연구와 심리학 접근', '연구 방법'], st: ['핵심 연구 내용을 질문에 맞게 꺼내지 못해요.'] },
  'igcse-sociology': { ko: 'IGCSE 사회학', u: ['사회학 연구 방법', '가족, 교육, 범죄, 미디어 등'], st: ['사회학 관점을 비교해 쓰는 게 어려워요.'] },
  'igcse-religious-studies': { ko: 'IGCSE 종교학', u: ['종교의 신념과 실천'], st: ['종교별 개념을 비교해 쓰는 게 어려워요.'] },
  'a-level-history': { ko: 'A Level 역사', u: ['학교가 고른 시기·주제의 역사', '사료 분석과 역사 해석'], ex: 'AS·A2 외부 시험(시험 기관마다 다름)이고, 연구 과제가 있는 경우도 있어요.', st: ['역사가 해석 비교 에세이가 약해요.'] },
  'a-level-geography': { ko: 'A Level 지리', u: ['자연 지리', '인문 지리', '현장 조사'], ex: 'AS·A2 외부 시험(시험 기관마다 다름).', st: ['긴 에세이에서 사례 근거가 부족해요.'] },
  'a-level-psychology': { ko: 'A Level 심리학', u: ['핵심 연구와 접근', '연구 방법과 통계', '선택 응용 분야'], ex: 'AS·A2 외부 시험(시험 기관마다 다름).', st: ['연구 평가 서술이 약해요.', '통계 문항이 낯설어요.'] },
  'a-level-sociology': { ko: 'A Level 사회학', u: ['사회학 이론과 연구 방법', '가족·교육·범죄 등 주제'], st: ['이론끼리 비교·평가하는 에세이가 어려워요.'] },
  'a-level-politics': { ko: 'A Level 정치', u: ['정치 이념', '정부와 정치 제도', '세계 정치'], st: ['개념을 실제 사례에 적용하는 서술이 약해요.'] },
};
const deepGet = (x) => DEEP[x.key] || DEEPX[x.key] || null;
// 외국어: 언어별로 묶는다 ("학교명 + 중국어 + 과외")
const LTYPE = (x) => x.P === 'IB DP' ? (/A: Language/.test(x.lab) ? 'A1' : /A: Literature/.test(x.lab) ? 'A2' : /ab initio/.test(x.lab) ? 'AB' : /Latin|Greek/.test(x.lab) ? 'CL' : 'B') : x.P === 'AP' ? (/Latin/.test(x.lab) ? 'APL' : /Literature/.test(x.lab) ? 'APLIT' : 'APC') : x.P === 'IGCSE' ? (/First/.test(x.lab) ? 'IF' : 'IFL') : 'AL';
const LTX = {
  A1: ['모국어 수준 언어와 문학(그룹 1). 문학 작품과 기사·광고 같은 비문학 글을 함께 분석해요.', 'SL: Paper 1 35% + Paper 2 35% + 개별 구술(IO) 30%. HL: Paper 1 35% + Paper 2 25% + HL 에세이 20% + IO 20%.'],
  A2: ['모국어 수준 문학(그룹 1). 시·소설·희곡과 번역 작품을 깊게 읽어요.', 'SL: Paper 1 35% + Paper 2 35% + 개별 구술(IO) 30%. HL: Paper 1 35% + Paper 2 25% + HL 에세이 20% + IO 20%.'],
  B: ['외국어로 배우는 과목(그룹 2). 정체성·경험·인간의 독창성·사회 조직·지구 공유 다섯 주제로 읽고 쓰고 말해요.', 'Paper 1(쓰기) 25% + Paper 2(듣기·읽기) 50% + 개별 구술 25%.'],
  AB: ['처음 배우는 학생용 입문 과목(그룹 2, SL만). 같은 다섯 주제를 기초 어휘·문법으로 다뤄요.', 'Paper 1(쓰기) 25% + Paper 2(듣기·읽기) 50% + 개별 구술 25%.'],
  CL: ['고전어 과목(그룹 2). 원문을 읽고 번역하고 작품 맥락을 공부해요.', '외부 시험(원문 독해·번역·분석) + 연구 과제 내부평가로 구성돼요.'],
  APC: ['AP 언어와 문화. 가족과 공동체, 개인과 공공 정체성, 아름다움과 미학, 과학과 기술, 현대 생활, 세계적 과제 여섯 주제로 공부해요.', '객관식(듣기·읽기) 50% + 서술형(쓰기·말하기) 50%, 매년 5월 시험(1~5점).'],
  APLIT: ['AP 문학과 문화. 지정 작품을 읽고 분석해요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).'],
  APL: ['AP 라틴어. 지정 라틴어 원문(베르길리우스·카이사르)을 읽고 번역·분석해요.', '객관식 50% + 서술형 50%, 매년 5월 시험(1~5점).'],
  IF: ['IGCSE 모국어 수준 과목. 읽기와 쓰기 중심이에요.', '읽기·쓰기 시험으로 구성돼요(시험 기관마다 다름).'],
  IFL: ['IGCSE 외국어(또는 제2언어) 과목. 듣기·읽기·말하기·쓰기 네 영역을 봐요.', '듣기·읽기·말하기·쓰기 영역 시험으로 구성돼요(시험 기관마다 다름).'],
  AL: ['A Level 언어 과목. 언어 능력과 함께 문학·문화 주제를 다뤄요.', 'AS·A2 외부 시험(시험 기관마다 다름).'],
};
const LST = {
  A1: '처음 보는 비문학 지문 분석(Paper 1)에서 분석 틀을 세우지 못해요.', A2: '비교 에세이(Paper 2)에 쓸 작품 조합을 미리 정해두지 않아요.',
  B: '글 유형(이메일·기사·블로그)마다 형식을 맞추는 게 헷갈려요.', AB: '기초 문법과 어휘가 쌓이기 전에 진도가 빨라요.', CL: '원문 문법 분석과 번역에 시간이 오래 걸려요.',
  APC: '이메일 답장과 논설 에세이를 시간 안에 쓰는 연습이 부족해요.', APLIT: '작품 분석 에세이를 그 언어로 쓰는 데 시간이 걸려요.', APL: '지정 원문 범위를 번역할 만큼 문법이 정리되지 않았어요.',
  IF: '모국어라도 시험 형식(요약·지시형 글쓰기)은 따로 연습해야 해요.', IFL: '듣기·말하기 시험 형식에 익숙하지 않아요.', AL: '문학·문화 주제 에세이를 그 언어로 쓰는 게 어려워요.',
};
const langBlocks = (S, lst, L) => {
  const fam = {}; for (const x of lst) (fam[x.lk] ||= []).push(x);
  return Object.entries(fam).map(([lk, xs]) => {
    const types = [...new Set(xs.map(LTYPE))];
    const isKo = lk === '한국어';
    const peers = L.filter(p => p !== S && p.ckey === S.ckey && (prepX(p), p.subjx.lang.some(y => y.lk === lk)));
    const ctxT = `${S.nm} 과목표에서 확인한 ${lk} 과목은 ${xs.map(x => esc(x.lab)).join(', ')}이에요.${isKo && types.some(t => t === 'A1' || t === 'A2') ? ' 한국 학생에게는 IB 국어에 해당하는 과목이라, 모국어여도 분석 에세이와 구술 형식은 따로 준비해야 해요.' : ''}${types.includes('B') && types.includes('AB') ? ` ${lk} B와 입문(ab initio)이 둘 다 있어서, 학생 수준에 맞는 반 배정부터 확인해요.` : ''} ${peers.length ? `같은 ${esc(S.city || S.country)}에서 ${peers.slice(0, 2).map(p => `<a href="${sHref(p)}">${esc(p.nm)}</a>`).join(', ')}${peers.length > 2 ? ` 등 ${peers.length}곳` : ''}도 ${lk} 과목을 열어요.` : ''}`;
    const st = [...new Set(types.map(t => LST[t]))].concat(types.some(t => /^(A1|A2|B|AB)$/.test(t)) ? ['구술 시험에서 발췌·사진을 보고 바로 말을 이어가기 어려워요.'] : []).slice(0, 3);
    const hasIB = xs.some(x => x.P === 'IB DP');
    const plan = [`${S.nm} ${lk} 수업 교재와 최근 과제부터 받아서, 학생이 듣는 과목(${xs.map(x => esc(x.lab.replace(/^(IB|AP|IGCSE|A Level) /, ''))).slice(0, 3).join('·')}) 수준에 맞춰 시작해요.`, hasIB ? 'Paper 1 쓰기와 Paper 2 듣기·읽기(그룹 1은 지문 분석과 비교 에세이)를 실제 시험 형식으로 연습해요.' : '시험 영역별로 기출 형식에 맞춰 연습해요.', '구술 시험은 화상으로 실제처럼 말하기 연습을 해요.'];
    const dd = `<div class="x-dd">
<div class="c"><h4>${esc(S.nm)} ${lk} 과목 구성</h4><ul class="un">${xs.map(x => `<li><b>${esc(x.lab)}</b> · ${esc(LTX[LTYPE(x)][0])}${cleanC(x.raw) !== x.lab.replace(/^(IB|AP|IGCSE|A Level) /, '') ? ` (학교 표기 ${esc(x.raw)})` : ''}</li>`).join('')}</ul></div>
<div class="c"><h4>${lk} 평가 구성</h4>${[...new Set(types)].map(t => `<p><b>${{ A1: '언어와 문학(A)', A2: '문학(A)', B: 'B', AB: '입문(ab initio)', CL: '고전어', APC: 'AP 언어와 문화', APLIT: 'AP 문학', APL: 'AP 라틴어', IF: 'IGCSE 모국어', IFL: 'IGCSE 외국어', AL: 'A Level' }[t]}</b> · ${esc(LTX[t][1])}</p>`).join('')}</div>
<div class="c"><h4>${esc(S.nm)} ${lk}, 자주 막히는 곳</h4><ul>${st.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
<div class="c"><h4>${esc(S.nm)} ${lk} 과외는 이렇게 해요</h4><ol>${plan.map(t => `<li>${t}</li>`).join('')}</ol></div>
</div>`;
    return `<article class="x-cc x-dc"><div class="top"><span class="x-sico sm">${SVG_SPEECH}</span><span class="pg">${esc([...new Set(xs.map(x => x.P))].join(' · '))}</span></div><h3>${esc(S.nm)} ${lk} 과외<small>${esc(xs.map(x => x.lab).join(' · '))} 과외${isKo && types.some(t => t === 'A1' || t === 'A2') ? ' · IB 국어(한국어 A) 과외' : ''}</small></h3><p>${ctxT}</p>${dd}<div class="lk"><a class="c" href="${T(S.nm + ' ' + lk + ' 과외')}">이 과목 상담</a></div></article>`;
  }).join('');
};
const SVG_SPEECH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>';
const XSEC = { econ: ['ECONOMICS', '경제', '학교 과목표의 경제·경영 과목이에요. 수학과 같이 보는 학생이 많아서 이 사이트에서 함께 정리했어요.'], hum: ['HUMANITIES', '사회', '역사·지리·심리학 같은 사회 과목이에요. 에세이와 사료 분석이 많아서 영어 과외와 같이 정리했어요.'], lang: ['LANGUAGES', '외국어', '한국어·중국어·스페인어 같은 언어 과목이에요. 언어별로 학교 과목(A·B·입문)을 묶었어요.'] };

const xBlock = (S, g, x, L) => {
  const peers = L.filter(p => p !== S && p.ckey === S.ckey && (prepX(p), p.subjx[g].some(y => y.key === x.key)));
  const pt = peers.length ? `같은 ${esc(S.city || S.country)}에서 ${peers.slice(0, 2).map(p => `<a href="${sHref(p)}">${esc(p.nm)}</a>`).join(', ')}${peers.length > 2 ? ` 등 ${peers.length}곳` : ''}도 이 과목을 열어요.` : '';
  const bareL = x.lab.replace(/^(IB|AP|IGCSE|A Level) /, '').toLowerCase();
  const raw = cleanC(x.raw).toLowerCase() !== bareL && !cleanC(x.raw).toLowerCase().endsWith(bareL) ? ` 학교 표기는 "${esc(x.raw)}"예요.` : '';
  const DB = deepBlock(S, g, x, pt, raw); const D = deepGet(x); const lvx = x.P === 'IB DP' ? lvOf(x.raw) : '';
  return `<article class="x-cc x-dc"><div class="top"><span class="x-sico sm">${sIcon(x.key, 18)}</span><span class="pg">${esc(x.P)}${lvx ? ' · ' + lvx.replace(' 둘 다', '') : ''}</span></div><h3>${esc(S.nm)} ${esc(x.lab)} 과외${D ? `<small>${esc(D.ko)} 과외</small>` : ''}</h3><p>${DB.ctx}</p>${DB.dd}<div class="lk"><a class="c" href="${T(S.nm + ' ' + x.lab + ' 과외')}">이 과목 상담</a></div></article>`;
};

const subjSchool = (S, k, X, ctx, o, L) => {
  const file = 'school/' + S.slug + '.html', V = VAR[k];
  const C = S.subj[k], n = C.length;
  const sh = S.short && S.short !== S.ko ? `(${S.short})` : '';
  const top = C.slice(0, 2).map(x => x.lab).join(' · ');
  const progs = S.progs.filter(p => PROG[p]);
  const topKo = C.slice(0, 3).map(x => DEEP[x.key] ? DEEP[x.key].ko : x.lab).join('·');
  prepX(S); const XP = XGRP[k].filter(([g]) => S.subjx[g].length);
  const xKo = XP.flatMap(([g]) => g === 'lang' ? [...new Set(S.subjx.lang.map(y => y.lk))].slice(0, 2) : S.subjx[g].slice(0, 1).map(y => (deepGet(y) || {}).ko || y.lab));
  const title = (`${S.ko}${sh} ${X}과외 | ${[C.slice(0, 2).map(x => DEEP[x.key] ? DEEP[x.key].ko : x.lab).join('·'), xKo.join('·')].filter(Boolean).join(' · ') || progs.join('·')} 과외 | ${o.siteName}`).replace(/\s+/g, ' ');
  const lead = (V.lead(S, X, C, n, progs) + (XP.length ? ` ${XP.map(([g, X2]) => X2).join('·')} 과목(${esc(xKo.join(', '))} 등)도 아래에 학교 과목 이름 그대로 정리했어요.` : '')).replace(/\s+/g, ' ').trim();
  const stRows = ORDS.filter(p => S.progs.includes(p)).map(p => { const cs = C.filter(x => x.P === p); return [p, PROG[p][0], cs.length ? cs.map(x => GUIDE[x.key] ? `<a href="${gHref(x.key)}">${esc(x.lab)}</a>` : esc(x.lab)).join(', ') : (STAGEX[k][p] || '과목 목록 비공개')]; });
  const secP = stRows.length > 1 || (stRows.length && !n) ? sec('PATHWAY', `${S.nm} 학년별 ${X} 흐름`, `${jo(S.nm, '이', '가')} 운영하는 과정 순서대로 ${jo(X, '이', '가')} 어떻게 이어지는지 정리했어요.`, tbl(['과정', '단계', `${S.nm} ${X}`], stRows), true) : '';
  const blocks = C.map((x) => {
    const peers = L.filter(p => p !== S && p.ckey === S.ckey && p.subj[k].some(y => y.key === x.key)).sort((a, b) => hash(S.slug + x.key + a.slug) - hash(S.slug + x.key + b.slug));
    const STD = /^(Mathematics: (Analysis and Approaches|Applications and Interpretation)|English A: (Language and Literature|Literature)|English B|Biology|Chemistry|Physics|Computer Science|Design Technology|Environmental Systems and Societies|Sports, Exercise and Health Science)$/;
    const raw = cleanC(x.raw) !== x.lab && !STD.test(cleanC(x.raw)) && !x.lab.endsWith(cleanC(x.raw)) ? ` 학교 표기는 "${esc(x.raw)}"예요.` : '';
    const pt = peers.length ? pick([`같은 ${S.city || S.country}에서 ${peers.slice(0, 2).map(p => `<a href="${sHref(p)}">${esc(p.nm)}</a>`).join(', ')}${peers.length > 2 ? ` 등 ${peers.length}곳` : ''}도 이 과목을 열어요.`, `${S.city || S.country} 학교 중 ${peers.length}곳이 이 과목을 같이 열어요(예: <a href="${sHref(peers[0])}">${esc(peers[0].nm)}</a>).`], S.slug + x.key) : `정리된 ${S.city || S.country} 학교 중 이 과목은 ${S.nm}에서만 확인돼요.`;
    const DB = deepBlock(S, k, x, pt, raw); const lvx = x.P === 'IB DP' ? lvOf(x.raw) : '';
    return `<article class="x-cc x-dc"><div class="top"><span class="x-sico sm">${sIcon(x.key, 18)}</span><span class="pg">${esc(x.P)}${lvx ? ' · ' + lvx.replace(' 둘 다', '') : ''}</span></div><h3>${esc(S.nm)} ${esc(x.lab)} 과외${DEEP[x.key] ? `<small>${esc(DEEP[x.key].ko)} 과외 · 학교 표기 ${esc(cleanC(x.raw) || x.raw)}</small>` : ''}</h3><p>${DB.ctx}</p>${DB.dd}<div class="lk">${GUIDE[x.key] ? `<a href="${gHref(x.key)}">평가 구성 보기</a>` : ''}<a class="c" href="${T(S.nm + ' ' + x.lab + ' 과외')}">이 과목 상담</a></div></article>`;
  }).join('');
  const secC = n ? sec('COURSES', `${S.nm} ${X} 과목별 과외`, pick([`학교 공식 과목표에 있는 ${X} ${n}개를 과목마다 나눴어요.`, `${n}개 과목, 학교 표기 그대로예요.`, `${S.nm} ${X} 과목 ${n}개예요.`], S.slug + k), `<div class="x-ccards${n === 1 ? ' one' : ''}">${blocks}</div>`) : '';
  const secX = XP.map(([g, X2]) => sec(XSEC[g][0], `${S.nm} ${X2} 과외`, XSEC[g][2], `<div class="x-ccards">${g === 'lang' ? langBlocks(S, S.subjx.lang, L) : S.subjx[g].map(x => xBlock(S, g, x, L)).join('')}</div>`)).join('\n');
  const pts = choicePts(S, k);
  const secQ = pts.length ? sec('CHECK', `${S.nm} ${X}, 먼저 확인할 것`, '', `<div class="x-pts">${pts.map(t => `<div><span>✓</span><p>${t}</p></div>`).join('')}</div>`, true) : '';
  const tk = S.tests.filter(t => TESTK[k].test(t));
  let facts = [];
  if (k === 'math') facts = [tk.length ? ['입학 수학 평가', esc(tk.join(', ')), link(sv(S.raw.admission_tests), '출처')] : null, S.results ? ['학교 공개 결과', esc(S.results), link(sv(S.raw.results), '출처')] : null, S.grades ? ['학년 범위', esc(S.grades), link(sv(S.raw.grades), '출처')] : null, S.founded ? ['개교', S.founded + '년', link(sv(S.raw.founded), '출처')] : null, S.students ? ['학생 수', esc(S.students), link(sv(S.raw.students), '출처')] : null, S.area ? ['위치', esc(where(S)), S.website ? link(S.website, host(S.website)) : ''] : null];
  else if (k === 'english') facts = [tk.length ? ['입학 영어 평가', esc(tk.join(', ')), link(sv(S.raw.admission_tests), '출처')] : null, S.langp ? ['언어 수업', esc(S.langp), link(sv(S.raw.language_policy), '출처')] : null, S.nats ? ['학생 국적', esc(S.nats), link(sv(S.raw.nationalities), '출처')] : null, S.yearStart ? ['학년 시작', esc(S.yearStart), link(sv(S.raw.year_start), '출처')] : null];
  else { facts = [S.accr.length ? ['인증', esc(S.accr.join(', ')), link(sv(S.raw.accreditation), '출처')] : null, S.boarding !== null && S.boarding !== undefined ? ['기숙사', S.boarding === true ? '있음' : S.boarding === false ? '없음' : esc(S.boarding), link(sv(S.raw.boarding), '출처')] : null, S.website ? ['학교 사이트', link(S.website, host(S.website)), ''] : null, S.yearStart ? ['학년 시작', esc(S.yearStart), link(sv(S.raw.year_start), '출처')] : null]; }
  facts = facts.filter(Boolean);
  const secF = facts.length ? sec('SCHOOL', pick([`${S.nm} ${X} 수업 전에 볼 학교 정보`, `${S.nm} 학교 정보(${X} 관련)`], S.slug + k), '', tbl(['항목', '내용', k === 'science' ? '' : '자료'], facts)) : '';
  const near = L.filter(p => p !== S && p.ckey === S.ckey).sort((a, b) => hash(k + S.slug + a.slug) - hash(k + S.slug + b.slug)).slice(0, 4);
  const sis = Object.entries(SUBJ).filter(([sk, v]) => v[0] !== k && eligible(S, v[0])).map(([sk, v]) => { const Z = SIS[v[0]]; return `<a href="${Z[0]}/school/${S.slug}.html"><b>${esc(S.nm)} ${Z[2]} 과외</b><small>${Z[1]} · ${S.subj[v[0]].length ? esc(S.subj[v[0]].slice(0, 3).map(y => DEEP[y.key] ? DEEP[y.key].ko : y.lab).join(', ')) : Z[2] + ' 과정 상담'}</small></a>`; });
  const secSis = sis.length ? sec('OTHER SUBJECTS', `${S.nm} 다른 과목 과외`, `${S.nm} 학생이 같이 많이 묻는 과목이에요. 과목마다 전문 사이트에서 같은 방식으로 정리했어요.`, `<div class="x-sis">${sis.join('')}</div>`) : '';
  const secN = near.length ? sec('NEARBY', `${S.city || S.country} 다른 국제학교 ${X} 과외`, '', ncards(near, k, X), true) : '';
  const faq = [];
  if (n && !(k === 'math' && n === C.filter(x => /Math A[AI]/.test(x.lab)).length)) faq.push([`${S.nm} ${jo(X, '은', '는')} 어떤 과목이 있어요?`, `${C.map(x => x.lab).join(', ')}${n > 1 ? `, ${n}개` : ''}예요(학교 공개 과목표 기준).`]);
  if (tk.length) faq.push([`${S.nm} 입학할 때 ${X} 평가가 있어요?`, `학교 입학 안내에 ${esc(tk.join(', '))}${/[가-힣]$/.test(tk[tk.length - 1]) ? jo(tk[tk.length - 1], '이', '가').slice(tk[tk.length - 1].length) : '가'} 적혀 있어요.`]);
  if (k === 'math' && C.some(x => x.P === 'AP')) faq.push([`${S.nm} AP 수학 시험은 언제예요?`, `AP 시험은 매년 5월 College Board 일정이에요. ${S.nm}의 AP 수학은 ${C.filter(x => x.P === 'AP').map(x => x.lab).join(', ')}이에요.`]);
  if (k === 'math' && C.some(x => /Math A[AI]/.test(x.lab))) faq.push(pick([[`${S.nm} IB 수학은 AA·AI 중 뭐가 있어요?`, `${C.filter(x => /Math A[AI]/.test(x.lab)).map(x => x.lab).join('와 ')}가 과목표에 있어요. SL·HL 수준은 학생별로 정해요.`], [`${S.nm}에서 IB 수학은 어떤 과목으로 들어요?`, `학교 과목표 기준 ${C.filter(x => /Math A[AI]/.test(x.lab)).map(x => x.lab).join(', ')}이에요.`]], S.slug, 3));
  if (k === 'english' && S.eal) faq.push([`${S.nm}에 영어 지원(EAL)이 있어요?`, esc(S.eal)]);
  if (k === 'english' && C.some(x => /English B/.test(x.lab))) faq.push([`${S.nm}에서 English A와 B는 어떻게 달라요?`, `English A는 모국어 수준 문학·언어 과목이고, English B는 영어를 외국어로 배우는 과목이에요. ${S.nm}에는 둘 다 있어서 배정을 먼저 확인해요.`]);
  if (k === 'science' && C.some(x => x.P === 'IB DP')) faq.push([`${S.nm} IB 과학 IA도 봐줘요?`, `${C.filter(x => x.P === 'IB DP').slice(0, 3).map(x => x.lab.replace('IB ', '')).join(', ')} 같은 ${S.nm} 과목 기준으로 연구 질문, 실험 설계, 데이터 처리를 피드백해요. 보고서는 학생이 직접 써요.`]);
  if (k === 'science' && C.some(x => x.P === 'AP')) faq.push([`${S.nm} AP 과학은 몇 과목이에요?`, `공개 목록 기준 ${C.filter(x => x.P === 'AP').length}개(${C.filter(x => x.P === 'AP').map(x => x.lab.replace('AP ', '')).join(', ')})예요.`]);
  for (const [g, X2] of XP) faq.push([`${S.nm} ${X2} 과외도 해요?`, `네. ${S.nm} 과목표에 있는 ${esc(g === 'lang' ? [...new Set(S.subjx.lang.map(y => y.lk))].join(', ') : S.subjx[g].map(y => y.lab).slice(0, 4).join(', '))} 기준으로 1:1 화상 수업을 해요.`]);
  faq.push(V.faqEnd(S));
  const srcs = srcFor(S, k === 'math' ? ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'results', 'admission_tests', 'grades'] : k === 'english' ? ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'eal', 'language_policy', 'admission_tests', 'nationalities', 'year_start'] : ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'programmes', 'year_start']);
  const secS = sec('SOURCES', `${S.nm} ${X} 자료 출처`, '', (srcs.length ? `<ul class="x-notes">${srcs.slice(0, 5).map(u => `<li>${link(u, esc(host(u)) + ' · ' + esc((() => { const pth = u.replace(/^https?:\/\/[^/]+/, ''); try { return decodeURI(pth); } catch (e) { return pth; } })().slice(0, 50) || '/'))}</li>`).join('')}</ul>` : '') + `<p class="x-src">${V.disc(S)}</p>`);
  const box = sbox(S, k, X, C, [S.grades ? ['학년', esc(S.grades)] : null, k === 'english' ? ['EAL', S.eal ? '있음' : '공개 자료 없음'] : null, S.yearStart ? ['학년 시작', esc(S.yearStart)] : null, k === 'math' && tk.length ? ['입학 수학', esc(tk.slice(0, 2).join(', '))] : null].filter(Boolean).slice(0, 3));
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 ${X} 과외</a> › <a href="/country/${S.cslug}.html">${esc(S.country)}</a> › ${esc(S.nm)}`, `${esc(S.city || S.country)} · ${esc(progs.join('·') || '국제학교')}`, `${esc(S.ko)} ${X}과외<br><em>${S.nm !== S.ko ? esc(S.nm) + ' ' : ''}${esc(top || progs.join('·') || X)}${top ? ' 과외' : ''}</em>`, lead, T(S.nm + ' ' + X + ' 과외'), `${esc(S.nm)} ${X} 상담 →`, box)}${trustBar(TRUSTX[k])}
${pick([[secC, secP, secQ, secF], [secQ, secC, secF, secP], [secC, secF, secQ, secP]], S.slug + k, 6).join('\n')}
${secX}
${secSis}${secN}${faqHtml(faq.slice(0, 7), `${esc(S.nm)} ${X} 과외 자주 묻는 질문`)}${secS}
${endBlk(V.end(S), S.nm + ' ' + X + ' 과외', '과외 상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko} ${X} 과외: ${n ? C.map(x => x.lab).slice(0, 4).join(', ') : progs.join('·')}. 학교 공식 과목표 기준 1:1 온라인 수업.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 7)), crumbLd(o.origin, [[`학교별 ${X} 과외`, 'schools.html'], [S.country, 'country/' + S.cslug + '.html'], [S.nm, file]])] };
};

// ── 학교 찾기(검색 + 탭 + 카드) ──
const fcard = (S, sub) => `<a class="x-fc" href="${sHref(S)}" data-n="${esc([S.nm, S.ko, S.en, S.short, S.city, S.country].filter(Boolean).join(' ').toLowerCase())}"><b>${esc(S.nm)}</b><small>${sub}</small></a>`;
const finder = (groups, card, ph) => {
  const all = groups.reduce((a, [, l]) => a + l.length, 0);
  const tabs = groups.length > 1 ? `<div class="x-ftabs"><button type="button" data-g="*">전체 <i>${all}</i></button>${groups.map(([g, l], i) => `<button type="button" data-g="${i}">${esc(g)} <i>${l.length}</i></button>`).join('')}</div>` : '';
  return `<div class="x-find" data-find data-def="${groups.length > 1 ? '0' : '*'}"><div class="x-fbar"><label class="x-fsearch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" placeholder="${ph}" aria-label="${ph}"></label>${tabs}</div>${groups.map(([g, l], i) => `<div class="x-fgrp" data-g="${i}"><h3>${esc(g)} <small>${l.length}곳</small></h3><div class="x-fcards">${l.map(card).join('')}</div></div>`).join('')}<p class="x-fnone" hidden>찾는 학교가 없어요. 목록에 없는 학교도 <a href="/contact.html#form">상담</a>할 수 있어요.</p></div>`;
};
const FIND_JS = `<script>(function(){document.querySelectorAll('[data-find]').forEach(function(f){var tabs=f.querySelectorAll('.x-ftabs button'),grps=f.querySelectorAll('.x-fgrp'),inp=f.querySelector('input'),none=f.querySelector('.x-fnone'),cur=f.getAttribute('data-def')||'*';
function draw(){var q=(inp.value||'').trim().toLowerCase(),any=0;f.classList.toggle('one',!q&&cur!=='*');f.classList.toggle('q',!!q);grps.forEach(function(g){var sg=q||cur==='*'||g.getAttribute('data-g')===cur,vis=0;g.querySelectorAll('.x-fc').forEach(function(c){var ok=sg&&(!q||c.getAttribute('data-n').indexOf(q)>-1);c.hidden=!ok;if(ok)vis++});g.hidden=!vis;any+=vis});none.hidden=!!any;tabs.forEach(function(t){var on=!q&&t.getAttribute('data-g')===cur;t.classList.toggle('on',on);t.setAttribute('aria-pressed',on?'true':'false')})}
tabs.forEach(function(t){t.addEventListener('click',function(){cur=t.getAttribute('data-g');inp.value='';draw()})});inp.addEventListener('input',draw);draw()})})();</script>`;
const FIND_CSS = `
.x-find{background:#fff;border:1px solid #eadfe3;border-radius:22px;padding:22px}
.x-fbar{display:flex;flex-direction:column;gap:14px;padding-bottom:18px;margin-bottom:6px;border-bottom:1px solid #eadfe3}
.x-fsearch{display:flex;align-items:center;gap:10px;border:1px solid #eadfe3;border-radius:14px;padding:0 14px;background:#fbf8f6;color:#6b5e63}.x-fsearch:focus-within{border-color:#8c1d40;background:#fff}
.x-fsearch input{flex:1;border:0;background:transparent;font:inherit;font-size:15px;padding:13px 0;outline:none;color:#1d1418}
.x-ftabs{display:flex;flex-wrap:wrap;gap:8px}.x-ftabs button{font:inherit;font-size:14px;font-weight:600;color:#4a3d42;background:#fff;border:1px solid #eadfe3;border-radius:999px;padding:8px 14px;cursor:pointer}
.x-ftabs button i{font-style:normal;font-size:12px;color:#6b5e63;margin-left:2px}.x-ftabs button:hover{border-color:#8c1d40}
.x-ftabs button.on{background:#8c1d40;border-color:#8c1d40;color:#fff}.x-ftabs button.on i{color:#f2e6ea}
.x-fgrp{padding-top:16px}.x-fgrp h3{font-size:16px;margin:0 0 10px;color:#1d1418}.x-fgrp h3 small{font-size:13px;color:#8c1d40;font-weight:700;margin-left:4px}.x-find.one .x-fgrp h3{display:none}.x-find.q .x-fgrp h3 small{display:none}
.x-fcards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.x-fc{display:flex;flex-direction:column;gap:3px;padding:14px 16px;border:1px solid #eadfe3;border-radius:14px;background:#fbf8f6;text-decoration:none;color:#1d1418;transition:border-color .15s,background .15s}.x-fc:hover{border-color:#8c1d40;background:#fff}
.x-fc b{font-size:15px;line-height:1.35}.x-fc small{font-size:12.5px;color:#6b5e63;line-height:1.4}.x-fc[hidden],.x-fgrp[hidden]{display:none}
.x-fnone{margin:16px 0 0;color:#6b5e63;font-size:14.5px}
@media(max-width:900px){.x-fcards{grid-template-columns:1fr 1fr}.x-find{padding:16px}.x-ftabs{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.x-ftabs button{flex:none}}
`;
const cOrder = (byC) => Object.entries(byC).sort((a, b) => (a[0] === '한국' ? -1 : b[0] === '한국' ? 1 : b[1].length - a[1].length));

const subjGuide = (key, k, X, L, o) => {
  const g = GUIDE[key]; const list = L.filter(S => S.subj[k].some(x => x.key === key)); if (!g || !list.length) return null;
  const lab = list[0].subj[k].find(x => x.key === key).lab, file = 'subject/' + key + '.html';
  const byC = {}; for (const S of list) (byC[S.country] ||= []).push(S);
  const ord = cOrder(byC); const topC = Object.entries(byC).sort((a, b) => b[1].length - a[1].length)[0];
  const A = parseAssess(g[1]); const kind = kindOf(lab);
  const card = `<aside class="x-acard"><div class="hd"><span class="x-sico">${sIcon(key, 24)}</span><div><small>${kind} ${X} 과목</small><b>${esc(shortLab(lab))}</b></div></div>
<div class="bd"><p class="ttl">${A.length ? '평가 비율' : '평가 구성'}</p>${A.length ? abar(A) : `<p class="txt">${g[1]}</p>`}</div>
<div class="nums"><div><b>${list.length}</b><small>개설 학교</small></div><div><b>${ord.length}</b><small>나라</small></div><div><b>${topC[1].length}</b><small>${esc(topC[0])}</small></div></div></aside>`;
  const hero = `<section class="x-hero"><div class="wrap x-grid"><div><div class="x-crumb"><a href="/schools.html">학교별 ${X} 과외</a> › ${esc(lab)}</div><span class="x-eye">${kind} · ${X} 과목 안내</span>
<h1>${esc(lab)} 과외<br><em>개설 학교 ${list.length}곳</em></h1><p class="x-sub">${g[0]} 아래에서 학교를 고르면 그 학교 과목표 기준 ${esc(lab)} 과외 안내로 이어져요.</p>
<div class="x-cta"><a class="x-btn p" href="${T(lab + ' 과외')}"><span>${esc(shortLab(lab))} 상담 →</span></a><a class="x-btn s" href="#find">개설 학교 찾기</a></div></div>${card}</div></section>`;
  const tt = g[2].split(/,\s*/).filter(Boolean);
  const secT = sec('TUTORING', `${esc(lab)} 과외에서 하는 것`, '학교 진도와 과제·시험 일정에 맞춰 1:1 화상으로 진행해요.', `<div class="x-tcards">${tt.map(t => `<div><b>${esc(t)}</b></div>`).join('')}</div><p class="x-src" style="margin-top:18px">평가 구성: ${g[1]} 과목 시험 기관(IBO·College Board·Cambridge 등)이 공개한 구조 기준이고, 학교마다 수업 순서와 학년이 다를 수 있어요.</p>`);
  const rel = {}; for (const S of L) for (const x of S.subj[k]) if (x.key !== key && GUIDE[x.key]) (rel[x.key] ||= [x.lab, 0])[1]++;
  const relL = Object.entries(rel).sort((a, b) => b[1][1] - a[1][1]).slice(0, 8).map(([g2, [l2, n2]]) => [g2, l2, n2]);
  const secR = relL.length ? sec('MORE', `다른 ${X} 과목도 봐요`, '', gcards(relL), true) : '';
  const faq = [[`${lab}는 어떤 과목이에요?`, g[0]], [`${lab} 평가는 어떻게 해요?`, g[1]], [`${lab}를 여는 국제학교는 어디예요?`, `이 사이트에 정리된 학교 중 ${list.length}곳이에요. ${list.slice(0, 5).map(S => S.nm).join(', ')} 등이에요.`]];
  const body = `<div class="x-sp">${hero}
<section class="x-blk x-white" id="find"><div class="wrap"><div class="x-sh"><span>SCHOOLS</span><h2>${esc(lab)}를 여는 국제학교 ${list.length}곳</h2><p>나라를 고르거나 학교 이름으로 찾아보세요. 학교 공식 과목표에서 확인된 곳만 넣었어요.</p></div>${finder(ord, S => fcard(S, `${esc(S.city || S.country)} · ${esc(lab)} 과외`), '학교 이름으로 찾기 (예: 덜위치, NLCS)')}</div></section>${FIND_JS}
${secT}${secR}${faqHtml(faq, `${esc(lab)} 과외 자주 묻는 질문`)}${endBlk(`${esc(lab)}, 학교 진도대로 같이 가요`, lab + ' 과외', '상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title: `${lab} 과외 | 개설 국제학교 ${list.length}곳 · 평가 구성 | ${o.siteName}`, desc: `${lab} 과외 안내: ${g[1]}`.slice(0, 160), body, jsonld: [faqLd(faq), crumbLd(o.origin, [[`학교별 ${X} 과외`, 'schools.html'], [lab, file]])] };
};

const subjCountry = (c, list, k, X, o) => {
  const file = 'country/' + cslug(c) + '.html';
  const cities = {}; for (const S of list) (cities[S.city || c] ||= []).push(S);
  const blocks = Object.entries(cities).sort((a, b) => b[1].length - a[1].length).map(([ci, l]) => sec('CITY', `${esc(ci)} 국제학교 ${X} 과외 ${l.length}곳`, '', tbl(['학교', `${X} 과목`, '과정'], l.map(S => [`<a href="${sHref(S)}"><b>${esc(S.nm)} ${X} 과외</b></a>`, esc(labs(S, k, 4)), esc(S.progs.filter(p => PROG[p]).join('·') || '-')]))));
  const cnt = {}; for (const S of list) for (const x of S.subj[k]) cnt[x.lab] = (cnt[x.lab] || 0) + 1;
  const topC = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const faq = [[`${c}에서 ${X} 과외 안내가 있는 국제학교는 몇 곳이에요?`, `${Object.keys(cities).length}개 도시 ${list.length}곳이에요.`]];
  if (topC.length) faq.push([`${c} 국제학교에서 많이 여는 ${X} 과목은?`, topC.map(([l, n]) => `${l} ${n}곳`).join(', ') + '이에요(학교 공개 과목표 기준).']);
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 ${X} 과외</a> › ${esc(c)}`, `${esc(c)} · ${list.length}곳`, `${esc(c)} 국제학교<br><em>${X} 과외 ${list.length}곳</em>`, `${Object.keys(cities).join(', ')} 국제학교의 ${X} 과목을 학교 공식 과목표로 정리했어요. 학교를 누르면 과목별 ${X} 과외 안내가 나와요.`, T(c + ' 국제학교 ' + X + ' 과외'), `${X} 과외 상담 →`, [`${esc(c)} ${X}`, [['학교', list.length + '곳'], ...topC.slice(0, 3).map(([l, n]) => [esc(l), n + '곳'])]])}
${sec('SCHOOLS', `${esc(c)} 학교별 ${X} 과외`, Object.keys(cities).length > 1 ? '도시를 고르거나 학교 이름으로 찾아보세요.' : '학교를 누르면 과목별 안내가 나와요.', finder(Object.entries(cities).sort((a, b) => b[1].length - a[1].length), S => fcard(S, esc(labs(S, k, 2)) || esc(S.progs.filter(p => PROG[p]).join('·') || X + ' 과외')), '학교 이름으로 찾기'), true)}${FIND_JS}${faqHtml(faq, `${esc(c)} 국제학교 ${X} 과외 자주 묻는 질문`)}${endBlk(`${esc(c)} 국제학교 ${X}, 같이 준비해요`, c + ' ' + X + ' 과외', '상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title: `${c} 국제학교 ${X} 과외 | 학교 ${list.length}곳 과목별 | ${o.siteName}`, desc: `${c} ${Object.keys(cities).slice(0, 4).join('·')} 국제학교 ${list.length}곳의 ${X} 과목과 과목별 과외 안내.`.slice(0, 160), body, jsonld: [faqLd(faq), crumbLd(o.origin, [[`학교별 ${X} 과외`, 'schools.html'], [c, file]])] };
};

const subjHub = (k, X, L, guides, o) => {
  const byC = {}; for (const S of L) (byC[S.country] ||= []).push(S);
  const order = Object.entries(byC).sort((a, b) => (a[0] === '한국' ? -1 : b[0] === '한국' ? 1 : b[1].length - a[1].length));
  const blocks = order.map(([c, l]) => sec(`<a href="/country/${cslug(c)}.html">${esc(c)} →</a>`, `${esc(c)} ${l.length}곳`, '', tbl(['학교', '도시', `${X} 과목`], l.map(S => [`<a href="${sHref(S)}"><b>${esc(S.nm)} ${X} 과외</b></a>`, esc(S.city || '-'), esc(labs(S, k))]))));
  const gl = guides.length ? sec('SUBJECTS', `${X} 과목별 안내`, '과목을 고르면 평가 구성과 그 과목을 여는 학교가 나와요.', gcards(guides), true) : '';
  const lead = `국제학교 ${L.length}곳의 ${X} 과목을 학교 공식 과목표로 정리했어요. 학교를 고르면 그 학교 ${X} 과목마다 과외 안내가 나와요.`;
  const body = `<div class="x-sp">${hero('학교별 ' + X + ' 과외', `학교별 ${X} 과외`, `우리 학교 ${X},<br><em>과목 이름 그대로</em>`, lead, T('학교별 ' + X + ' 과외'), `${X} 과외 상담 →`, ['나라별 학교 수', order.slice(0, 6).map(([c, l]) => [c, l.length + '곳'])])}${sec('SCHOOLS', `국제학교 ${L.length}곳 ${X} 과외`, '나라를 고르거나 학교 이름으로 찾아보세요.', finder(order, S => fcard(S, `${esc(S.city || S.country)}${S.subj[k].length ? ' · ' + esc(labs(S, k, 2)) : ''}`), '학교 이름으로 찾기 (예: 덜위치, NLCS)'))}${FIND_JS}${gl}</div>`;
  return { file: 'schools.html', path: '/schools.html', cls: 'x-home', title: `학교별 ${X} 과외 | 국제학교 ${L.length}곳 ${X} 과목 기준 | ${o.siteName}`, desc: lead.slice(0, 160), body, jsonld: [crumbLd(o.origin, [[`학교별 ${X} 과외`, 'schools.html']])] };
};

const META = {};
const ORIG = (key) => ({ origin: SITES[key].origin || ('https://' + SITES[key].domain), siteName: SITES[key].name });
const build = async (key) => {
  const ctx = await load(); prepSubj(ctx); const o = ORIG(key); const [k, X] = SUBJ[key]; const pages = [];
  const L = ctx.L.filter(S => eligible(S, k));
  for (const S of L) pages.push(subjSchool(S, k, X, ctx, o, L));
  const cnt = {}; for (const S of L) for (const x of S.subj[k]) { (cnt[x.key] ||= [x.lab, 0])[1]++; }
  const guides = [];
  for (const [key, [lab, n]] of Object.entries(cnt).sort((a, b) => b[1][1] - a[1][1])) { const p = subjGuide(key, k, X, L, o); if (p) { pages.push(p); guides.push([key, lab, n]); } }
  const byC = {}; for (const S of L) (byC[S.country] ||= []).push(S);
  for (const [c, l] of Object.entries(byC)) pages.push(subjCountry(c, l, k, X, o));
  pages.push(subjHub(k, X, L, guides, o));
  META[key] = { L, guides, byC, k, X, o };
  return pages;
};

const PREP = {};
const prepare = async () => { for (const k of ['kukje', 'ontutor', 'intl']) PREP[k] = await build(k); return Object.fromEntries(Object.entries(PREP).map(([k, v]) => [k, v.length])); };
// 과목 전문 사이트: 이름·메뉴·홈 교체 + 페이지 합치기
if (SITES.intl) { SITES.intl.name = 'IntlSchool 과학'; SITES.intl.short = 'IntlSchool 과학'; }
const BRAND = {
  kukje: { about: '국제학교 수학 전문. IB Math AA·AI, AP 미적분, IGCSE·A Level 수학을 학교 과목표 그대로 1:1로 준비해요.', title: (n) => `국제학교 수학 과외 | 학교별 IB·AP·IGCSE 수학 ${n}곳 | 국제학교.kr`, nav: [['/schools.html', '학교별 수학 과외'], ['/subject/ib-math-aa.html', 'IB 수학'], ['/subject/ap-calculus-ab.html', 'AP 수학'], ['/subject/igcse-mathematics.html', 'IGCSE·A레벨 수학'], ['/korea/', '한국 국제학교'], ['/contact.html', '수학 상담']] },
  ontutor: { about: '국제학교 영어 전문. IB English A·B, AP English, IGCSE 영어를 학교 과목표 그대로 1:1로 준비해요.', title: (n) => `국제학교 영어 과외 | 학교별 IB English·AP 영어 ${n}곳 | ontutor`, nav: [['/schools.html', '학교별 영어 과외'], ['/subject/ib-english-a-language-and-literature.html', 'IB English A'], ['/subject/ib-english-b.html', 'IB English B'], ['/subject/ap-english-language.html', 'AP 영어'], ['/about.html', '선생님·수업'], ['/contact.html', '영어 상담']] },
  intl: { about: '국제학교 과학 전문. IB·AP·IGCSE 물리·화학·생물과 실험 보고서(IA)를 학교 과목표 그대로 1:1로 준비해요.', logo: '<span class="mark mk-i">i</span><span>Intl<b>School</b> 과학</span>', title: (n) => `국제학교 과학 과외 | 학교별 IB·AP 물리·화학·생물 ${n}곳 | IntlSchool 과학`, nav: [['/schools.html', '학교별 과학 과외'], ['/subject/ib-biology.html', 'IB 생물'], ['/subject/ib-chemistry.html', 'IB 화학'], ['/subject/ib-physics.html', 'IB 물리'], ['/subject/ap-biology.html', 'AP 과학'], ['/contact.html', '과학 상담']] },
};
const HOWX = {
  kukje: { h: '수학 과외는 이렇게 시작해요', items: [['과목·수준부터', 'IB Math AA·AI와 SL·HL, AP Calculus AB·BC처럼 학생이 듣는 수학 과목과 수준을 먼저 정리해요.'], ['단원과 시험 범위', '학교 진도표와 다음 시험 범위를 받아서 단원별로 수업 순서를 짜요.'], ['IA·서술형', 'IB 탐구 보고서(IA)는 주제와 구조를 피드백하고, AP 서술형은 풀이 쓰는 법을 연습해요.']],
    faq: [['IB 수학 AA와 AI 중 어느 쪽이든 돼요?', '네, 학생 학교 과목표에 있는 과목 기준으로 수업해요. SL·HL도 학생 수준에 맞춰요.'], ['AP 미적분도 해요?', 'AP Calculus AB·BC, AP Statistics, AP Precalculus를 학교 수업 진도에 맞춰 준비해요.'], ['수업은 어디서 해요?', '1:1 화상 수업이에요. 학생이 있는 나라 시간대에 맞춰요.']] },
  ontutor: { h: '영어 과외는 이렇게 시작해요', items: [['지금 쓰는 글부터', '학생이 쓰고 있는 에세이나 읽기 과제를 먼저 받아서 무엇이 막히는지 봐요.'], ['과목 기준 맞추기', 'IB English A·B, AP English Language·Literature처럼 학교 과목에 따라 평가 기준이 달라서 그 기준으로 피드백해요.'], ['구술·발표', 'IB 개별 구술(IO)이나 English B 구술처럼 말하기 평가도 연습해요.']],
    faq: [['IB English A와 B는 어떻게 달라요?', 'English A는 모국어 수준의 문학·언어 과목이고, English B는 영어를 외국어로 배우는 과목이에요. 학교가 배정한 과목 기준으로 수업해요.'], ['에세이 대필도 해줘요?', '아니요. 구조와 근거, 표현을 피드백하고 글은 학생이 직접 써요.'], ['수업 시간은요?', '학생이 있는 나라 시간대에 맞춘 1:1 화상 수업이에요.']] },
  intl: { h: '과학 과외는 이렇게 시작해요', items: [['과목·수준 확인', 'IB Biology·Chemistry·Physics(SL·HL), AP Physics 1·2·C처럼 학생 과목과 수준을 먼저 확인해요.'], ['실험 보고서(IA)', 'IB 과학 IA는 연구 질문, 실험 설계, 데이터 처리와 오차 분석을 단계별로 피드백해요.'], ['시험 문항', '계산 문항, 자료 분석, 서술형을 학교 시험과 외부 시험 형식에 맞춰 연습해요.']],
    faq: [['과학 과목 여러 개를 같이 봐줄 수 있어요?', '학생이 듣는 과학 과목마다 범위를 나눠서 수업해요.'], ['IA 보고서를 대신 써줘요?', '아니요. 연구 질문과 설계, 데이터 처리를 피드백하고 보고서는 학생이 직접 써요(IB 학업 윤리 규정).'], ['수업은 어디서 해요?', '1:1 화상 수업이고 학생이 있는 나라 시간대에 맞춰요.']] },
};
const PICK6 = {
  kukje: ['ib-math-aa', 'ib-math-ai', 'ap-calculus-ab', 'ap-calculus-bc', 'ap-statistics', 'igcse-mathematics', 'a-level-mathematics'],
  ontutor: ['ib-english-a-language-and-literature', 'ib-english-a-literature', 'ib-english-b', 'ap-english-language', 'ap-english-literature', 'igcse-english-language', 'igcse-english-as-a-second-language'],
  intl: ['ib-biology', 'ib-chemistry', 'ib-physics', 'ap-biology', 'ap-chemistry', 'ap-physics-1', 'igcse-physics'],
};
const HEROX = {
  kukje: { eye: '국제학교 수학 전문 · 1:1 화상과외', h1: '국제학교 수학,<br><em>학교 과목 그대로</em><br>1:1로 준비해요', q: '어떤 수학 과목을 들어요?' },
  ontutor: { eye: '국제학교 영어 전문 · 1:1 화상과외', h1: '국제학교 영어,<br><em>에세이와 구술까지</em><br>1:1로 준비해요', q: '어떤 영어 과목을 들어요?' },
  intl: { eye: '국제학교 과학 전문 · 1:1 화상과외', h1: '국제학교 과학,<br><em>실험 보고서까지</em><br>1:1로 준비해요', q: '어떤 과학 과목을 들어요?' },
};
const specHome = (key) => {
  const { L, guides, byC, k, X, o } = META[key]; const HX = HOWX[key]; const HZ = HEROX[key];
  const order = Object.entries(byC).sort((a, b) => (a[0] === '한국' ? -1 : b[0] === '한국' ? 1 : b[1].length - a[1].length));
  const gmap = Object.fromEntries(guides.map(([g, lab, n]) => [g, [lab, n]]));
  let keys = PICK6[key].filter(g => gmap[g] && GUIDE[g]); for (const [g] of guides) { if (keys.length >= 6) break; if (!keys.includes(g) && GUIDE[g]) keys.push(g); } keys = keys.slice(0, 6);
  const opts = keys.map(g => {
    const [lab, n] = gmap[g]; const G = GUIDE[g]; const P = /^IB /.test(lab) ? 'IB DP' : /^AP /.test(lab) ? 'AP' : /^IGCSE /.test(lab) ? 'IGCSE' : 'A Level';
    const ex = L.filter(S => S.subj[k].some(x => x.key === g)).slice(0, 2).map(S => S.nm);
    return { k: g, t: shortLab(lab), sm: `개설 학교 ${n}곳`, ic: ICX(P), file: 'subject/' + g + '.html', topic: lab + ' 과외', pk: shortLab(lab), pt: G[0].split('.')[0].replace(/이에요$|예요$/, ''), st: [['평가 구성', G[1]], ['수업에서 하는 것', G[2]], ['학교 진도 맞춤', '학교 과제·시험 일정에 맞춰 1:1 화상으로 진행해요']], pq: `<b>개설 학교 ${n}곳</b> · ${ex.join(', ')} 등. 학교 공식 과목표 기준이에요.`, li: G[2].split(/,\s*/).slice(0, 3), who: `${ex.join(', ')} 등 ${n}곳` };
  });
  const mid = `<section class="x-blk x-white" id="schools"><div class="wrap"><div class="x-sh"><span>SCHOOLS</span><h2>학교별 ${X} 과외</h2><p>학교를 누르면 그 학교 ${X} 과목마다 과외 안내가 나와요. ${order.length}개 나라 ${L.length}곳.</p></div>
<div class="x-cty">${order.slice(0, 6).map(([c, l]) => `<div class="cc"><div class="h"><b>${esc(c)}</b><span>${l.length}곳</span></div><ul>${l.slice(0, 6).map(S => `<li><a href="${sHref(S)}">${esc(S.nm)} ${X} 과외</a><small>${esc(S.city || c)}${S.subj[k].length ? ' · ' + esc(S.subj[k].slice(0, 2).map(x => shortLab(x.lab)).join(', ')) : ''}</small></li>`).join('')}</ul><a class="all" href="/country/${cslug(c)}.html">${esc(c)} 전체 ${l.length}곳 →</a></div>`).join('')}</div>
${order.length > 6 ? `<div class="x-more">${order.slice(6).map(([c, l]) => `<a href="/country/${cslug(c)}.html">${esc(c)} · ${l.length}곳</a>`).join('')}<a href="/schools.html"><b>전체 학교 보기 →</b></a></div>` : ''}
</div></section>
<section class="x-blk"><div class="wrap"><div class="x-sh"><span>ALL SUBJECTS</span><h2>${X} 과목 안내 ${guides.length}개</h2><p>과목마다 평가 구성과 그 과목을 여는 학교를 정리했어요.</p></div>${gcards(guides)}</div></section>`;
  const faq = [[`어느 학교 ${X} 과외를 하나요?`, `${order.length}개 나라 국제학교 ${L.length}곳의 ${X} 과목이 정리돼 있어요. 목록에 없는 학교도 상담할 수 있어요.`]].concat(HX.faq);
  const c = {
    eye: HZ.eye, h1: HZ.h1, sub: `국제학교 ${L.length}곳의 ${X} 과목을 학교 공식 과목표로 정리했어요. 과목을 고르면 평가 구성과 수업 순서가 보여요.`, q: HZ.q,
    opts, cta: `${X} 상담 신청`, cta2: ['/schools.html', `학교별 ${X} 과외`], chips: [`학교 ${L.length}곳`, `과목 안내 ${guides.length}개`, `${order.length}개 나라`, '1:1 화상 · 시차 맞춤'],
    img: IMGX[k], planNote: '과목 시험 기관 공개 구조 기준이에요.', planLink: '과목 안내 보기',
    trust: TRUSTX[k], cards: { span: 'SUBJECTS', h2: `많이 듣는 ${X} 과목`, p: `국제학교 과목표에 가장 많이 나오는 ${X} 과목이에요.`, cta: '이 과목 상담' },
    mid, flow: { span: 'HOW', h2: HX.h, p: '', items: HX.items }, faq, end: [`국제학교 ${X}, 학교 과목 그대로 준비해요`, `학교 이름과 과목만 알려 주셔도 돼요.`, '상담 신청'],
  };
  return { spec: true, file: 'index.html', path: '/', cls: 'home x-home', title: BRAND[key].title(L.length), desc: `국제학교 ${X} 전문 1:1 과외. ${L.length}개 학교의 ${X} 과목을 학교 공식 과목표로 정리했어요.`, body: KIT.HOME(c), jsonld: [faqLd(faq), { '@context': 'https://schema.org', '@type': 'WebSite', name: o.siteName, url: o.origin + '/' }] };
};
// ── LUX 디자인 (2026-12-29): 에디토리얼 · 세리프 · 헤어라인 ──
const LUXK = { kukje: 'k', ontutor: 'o', intl: 'i' };
const LUXEN = { kukje: 'International School · Mathematics', ontutor: 'International School · English', intl: 'International School · Science' };
const LUXH1 = { kukje: '국제학교 수학,<br>학교 과목 그대로.', ontutor: '국제학교 영어,<br>읽고 쓰는 힘까지.', intl: '국제학교 과학,<br>실험 보고서까지.' };
const luxHome = (key) => {
  const { L, guides, byC, k, X, o } = META[key]; const HX = HOWX[key];
  const order = cOrder(byC);
  const gmap = Object.fromEntries(guides.map(([g, lab, n]) => [g, [lab, n]]));
  let keys = PICK6[key].filter(g => gmap[g] && GUIDE[g]); for (const [g] of guides) { if (keys.length >= 6) break; if (!keys.includes(g) && GUIDE[g]) keys.push(g); } keys = keys.slice(0, 6);
  const first = (t) => String(t).split(/\.\s/)[0].replace(/이에요\.?$|예요\.?$|에요\.?$/, '').replace(/\.$/, '');
  const rows = keys.map((g, i) => { const [lab, n] = gmap[g]; return `<a class="l-row" href="/subject/${g}.html"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t"><small>${esc(kindOf(lab))}</small><b>${esc(shortLab(lab))}</b><em>${esc(first(GUIDE[g][0]))}</em></span><span class="m">개설 학교 <b>${n}</b>곳</span><span class="ar" aria-hidden="true">→</span></a>`; }).join('');
  const more = guides.filter(([g]) => !keys.includes(g)).slice(0, 12).map(([g, lab, n]) => `<a href="/subject/${g}.html">${esc(shortLab(lab))} <i>${n}</i></a>`).join('');
  const cols = order.slice(0, 6).map(([c, l]) => `<div class="l-col"><h3><a href="/country/${cslug(c)}.html">${esc(c)}</a><span>${l.length}</span></h3><ul>${l.slice(0, 5).map(S => `<li><a href="${sHref(S)}">${esc(S.nm)} ${X} 과외</a></li>`).join('')}</ul><a class="l-all" href="/country/${cslug(c)}.html">${esc(c)} 전체 보기</a></div>`).join('');
  const others = order.slice(6).map(([c, l]) => `<a href="/country/${cslug(c)}.html">${esc(c)} <i>${l.length}</i></a>`).join('');
  const dl = L.map(S => `<option value="${esc(S.nm)}"></option>`).join('');
  const map = Object.fromEntries(L.map(S => [S.nm, sHref(S)]));
  const faq = [[`어느 학교 ${X} 과외를 하나요?`, `${order.length}개 나라 국제학교 ${L.length}곳의 ${X} 과목이 정리돼 있어요. 목록에 없는 학교도 상담할 수 있어요.`]].concat(HX.faq);
  const body = `<section class="l-hero"><div class="l-hbg" style="background-image:url(/assets/img/lux-hero.jpg)" role="img" aria-label="${esc(IMGX[k][1])}"></div><div class="wrap l-hin">
<p class="l-kick">${LUXEN[key]}</p><h1>${LUXH1[key]}</h1>
<p class="l-lede">국제학교 ${L.length}곳의 ${X} 과목을 학교 공식 과목표로 정리했어요. 학생이 듣는 과목 이름 그대로, 1:1 화상 수업으로 준비해요.</p>
<form class="l-find" action="/schools.html" data-lfind><label><span>학교 찾기</span><input list="l-dl" placeholder="다니는 학교 이름 (예: 덜위치, NLCS, SAS)" aria-label="학교 이름"></label><button type="submit">${X} 과외 보기</button><datalist id="l-dl">${dl}</datalist></form>
</div></section>
<section class="l-stats"><div class="wrap"><div><b>${L.length}</b><span>정리된 국제학교</span></div><div><b>${guides.length}</b><span>${X} 과목 안내</span></div><div><b>${order.length}</b><span>나라</span></div><div><b>1:1</b><span>화상 수업 · 시차 맞춤</span></div></div></section>
<section class="l-sec"><div class="wrap l-two"><header class="l-head"><span class="l-no">01</span><h2>많이 듣는<br>${X} 과목</h2><p>국제학교 과목표에 가장 자주 나오는 과목이에요. 과목을 누르면 평가 비율과 그 과목을 여는 학교가 나와요.</p></header>
<div><div class="l-rows">${rows}</div>${more ? `<div class="l-tags">${more}</div>` : ''}</div></div></section>
<section class="l-split"><div class="l-simg" style="background-image:url(/assets/img/lux-lesson.jpg)" role="img" aria-label="온라인 수업 장면 (연출 이미지)"></div><div class="l-stxt"><span class="l-no">02</span><h2>${HX.h.replace('는 이렇게 시작해요', ',<br>이렇게 시작해요')}</h2><ol class="l-steps">${HX.items.map(([b, t], i) => `<li><span>${['I', 'II', 'III'][i] || i + 1}</span><div><b>${b}</b><p>${t}</p></div></li>`).join('')}</ol><a class="l-btn l-ink" href="${T('국제학교 ' + X + ' 과외')}">${X} 상담 신청</a></div></section>
<section class="l-sec"><div class="wrap"><header class="l-head l-wide"><span class="l-no">03</span><h2>학교별 ${X} 과외</h2><p>${order.length}개 나라 ${L.length}곳. 학교를 누르면 그 학교 ${X} 과목마다 안내가 나와요.</p></header>
<div class="l-cols">${cols}</div>${others ? `<div class="l-tags">${others}<a href="/schools.html"><b>전체 학교 보기 →</b></a></div>` : ''}</div></section>
<section class="l-sec l-faqs"><div class="wrap l-two"><header class="l-head"><span class="l-no">04</span><h2>자주 묻는<br>질문</h2></header><div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="l-cta"><div class="wrap"><p class="l-kick">Consultation</p><h2>학교 이름과 과목만<br>알려 주세요.</h2><div class="l-act"><a class="l-btn l-gold" href="/contact.html#form">상담 신청</a><a class="l-btn l-ghost" href="tel:01020685776">010-2068-5776</a></div></div></section>
<script>(function(){var M=${JSON.stringify(map)};var f=document.querySelector('[data-lfind]');if(!f)return;var i=f.querySelector('input');function go(){var v=(i.value||'').trim();if(M[v]){location.href=M[v];return true}var k=Object.keys(M).filter(function(n){return n.toLowerCase().indexOf(v.toLowerCase())>-1});if(v&&k.length===1){location.href=M[k[0]];return true}return false}
i.addEventListener('change',go);f.addEventListener('submit',function(e){if(go())e.preventDefault()})})();</script>`;
  return { spec: true, file: 'index.html', path: '/', cls: 'home l-home', title: BRAND[key].title(L.length), desc: `국제학교 ${X} 전문 1:1 과외. ${L.length}개 학교의 ${X} 과목을 학교 공식 과목표로 정리했어요.`, body, jsonld: [faqLd(faq), { '@context': 'https://schema.org', '@type': 'WebSite', name: o.siteName, url: o.origin + '/' }] };
};
const LUXV = {
  k: '--l-ink:#0e1b2c;--l-deep:#0a1422;--l-bg:#f6f3ec;--l-paper:#fbf9f4;--l-acc:#a8834e;--l-acc2:#c9ab7a;--l-mute:#5f6672;--l-line:rgba(14,27,44,.13);--l-tint:#ece6da',
  o: '--l-ink:#16322b;--l-deep:#0e231e;--l-bg:#f4f1e8;--l-paper:#faf8f2;--l-acc:#a5864c;--l-acc2:#c8ae7c;--l-mute:#5e6964;--l-line:rgba(22,50,43,.14);--l-tint:#e8e3d4',
  i: '--l-ink:#0d3440;--l-deep:#092630;--l-bg:#f1f4f3;--l-paper:#f9fbfa;--l-acc:#b2703f;--l-acc2:#d29a6e;--l-mute:#5a6a6f;--l-line:rgba(13,52,64,.14);--l-tint:#e3eae8',
};
const LUX_CSS = `
body.lux{${'@@V@@'};--brand:var(--l-ink);--brand2:var(--l-deep);--accent:var(--l-acc);--soft:var(--l-tint);--line:var(--l-line);--ink:var(--l-ink);--sub:var(--l-mute);--bg:var(--l-bg);--deep:var(--l-deep);--fh:"Noto Serif KR",Georgia,serif;background:var(--l-bg);color:var(--l-ink);font-size:16.5px;letter-spacing:-.005em}
body.lux-k{${'@@K@@'}}body.lux-o{${'@@O@@'}}body.lux-i{${'@@I@@'}}
.lux h1,.lux h2,.lux h3{font-family:"Noto Serif KR",Georgia,serif;font-weight:600;letter-spacing:-.02em;color:var(--l-ink)}
.lux .wrap{max-width:1200px}
/* header */
.lux header.site{background:rgba(246,243,236,.82);background:color-mix(in srgb,var(--l-bg) 84%,transparent);border-bottom:1px solid var(--l-line);box-shadow:none}
.lux .top{height:76px}
.lux .logo{font-family:"Noto Serif KR",Georgia,serif;font-size:21px;font-weight:600;letter-spacing:-.02em;color:var(--l-ink);gap:10px}
.lux .logo .mark{width:30px;height:30px;border-radius:50%;background:none!important;border:1px solid var(--l-acc);color:var(--l-acc);box-shadow:none;font-family:"Noto Serif KR",Georgia,serif;font-style:normal;font-size:14px;font-weight:600}
.lux .logo b,.lux .logo em{color:var(--l-acc);font-style:normal;font-weight:600}
.lux .gnb a{font-size:14.5px;font-weight:500;color:var(--l-mute);border-radius:0;padding:8px 13px;background:none!important}
.lux .gnb a:hover{color:var(--l-ink)}
.lux .gnb a.cta-nav{background:var(--l-ink)!important;color:var(--l-bg)!important;border-radius:2px;box-shadow:none;padding:11px 20px;letter-spacing:.02em}
/* common type */
.lux .x-eye,.lux .l-kick{display:inline-flex;align-items:center;gap:12px;background:none!important;border:0!important;padding:0!important;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--l-acc)!important;font-family:"Pretendard Variable",Pretendard,sans-serif}
.lux .x-eye:before,.lux .l-kick:before{content:"";width:28px;height:1px;background:var(--l-acc);display:inline-block}
.lux .x-eye:after{display:none}
.lux .x-eye i,.lux .x-eye b{display:none}
.lux h1 em,.lux .x-hero h1 em{font-style:normal;color:var(--l-acc);background:none!important;box-shadow:none!important;text-decoration:none;padding:0}
.lux h1 em:after,.lux h1 em:before{display:none!important}
/* buttons */
.lux .x-btn,.lux .l-btn{border-radius:2px!important;box-shadow:none!important;font-weight:600;letter-spacing:.02em;transform:none!important;padding:16px 26px;font-size:15px;display:inline-flex;align-items:center;gap:10px;text-decoration:none;transition:background .2s,color .2s,border-color .2s}
.lux .x-btn.p,.lux .l-ink{background:var(--l-ink)!important;color:var(--l-bg)!important;border:1px solid var(--l-ink)!important}
.lux .x-btn.p:hover,.lux .l-ink:hover{background:var(--l-deep)!important}
.lux .x-btn.s{background:transparent!important;color:var(--l-ink)!important;border:1px solid var(--l-line)!important}
.lux .x-btn.s:hover{border-color:var(--l-ink)!important}
.lux .x-btn.g,.lux .l-gold{background:var(--l-acc)!important;color:#fff!important;border:1px solid var(--l-acc)!important}
.lux .x-btn.o,.lux .l-ghost{background:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.45)!important}
.lux .x-btn.o:hover,.lux .l-ghost:hover{border-color:#fff!important}
/* page hero */
.lux .x-hero{background:var(--l-bg)!important;padding:84px 0 92px;border-bottom:1px solid var(--l-line)}
.lux .x-hero:before,.lux .x-hero:after{display:none!important}
.lux .x-hero .x-grid{grid-template-columns:1.15fr .85fr;gap:72px;align-items:center}
.lux .x-hero h1{font-size:clamp(34px,4.4vw,56px);line-height:1.22;font-weight:600;margin:22px 0 22px}
.lux .x-sub{font-size:17px;line-height:1.85;color:var(--l-mute);max-width:560px}
.lux .x-crumb{font-size:13px;color:var(--l-mute);margin-bottom:26px;letter-spacing:.01em}.lux .x-crumb a{color:var(--l-mute)}.lux .x-crumb a:hover{color:var(--l-ink)}
.lux .x-cta{gap:12px;margin-top:34px}
/* right cards in hero */
.lux .x-sbox,.lux .x-acard,.lux .x-whobox{background:var(--l-paper)!important;border:1px solid var(--l-line)!important;border-radius:2px!important;box-shadow:0 1px 0 var(--l-line),0 40px 80px -60px rgba(0,0,0,.35)!important;overflow:hidden}
.lux .x-sbox .hd,.lux .x-acard .hd{background:none!important;color:var(--l-ink)!important;border-bottom:1px solid var(--l-line);padding:26px 30px}
.lux .x-sbox .hd small,.lux .x-acard .hd small{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--l-acc);opacity:1;margin-bottom:8px;font-weight:600}
.lux .x-sbox .hd b,.lux .x-acard .hd b{font-family:"Noto Serif KR",Georgia,serif;font-size:24px;font-weight:600}
.lux .x-acard .hd .x-sico{background:none!important;border:1px solid var(--l-line);color:var(--l-acc)!important;border-radius:50%}
.lux .x-sbox .bd,.lux .x-acard .bd{padding:26px 30px}
.lux .x-sbox .tg{gap:0;flex-direction:column}
.lux .x-sbox .tg li{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:12px 0!important;font-family:"Noto Serif KR",Georgia,serif;font-size:17px;font-weight:500;justify-content:space-between;display:flex!important;width:100%}
.lux .x-sbox .tg li:last-child{border-bottom:0!important}
.lux .x-sbox .tg li i{order:2;background:none!important;color:var(--l-acc)!important;font-family:"Pretendard Variable",Pretendard,sans-serif;font-size:11.5px;letter-spacing:.12em;padding:0!important}
.lux .x-sbox dl{border-top:1px solid var(--l-line)!important;margin-top:8px}.lux .x-sbox dt{color:var(--l-mute)}.lux .x-sbox dd{color:var(--l-ink)}
.lux .x-sbox .ft,.lux .x-acard .nums{border-top:1px solid var(--l-line)!important}
.lux .x-sbox .ft a{color:var(--l-acc)!important}
.lux .x-acard .ttl{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--l-mute)!important}
.lux .x-acard .nums div{border-color:var(--l-line)!important}.lux .x-acard .nums b{font-family:"Noto Serif KR",Georgia,serif;font-weight:600;font-size:28px;color:var(--l-ink)}
.lux .x-whobox h3{color:var(--l-acc)!important;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.lux .x-whobox li:before{background:none!important;color:var(--l-acc)!important;border:1px solid var(--l-line)}
/* assessment bars */
.lux .x-ab .x-abt{height:6px!important;border-radius:0!important;gap:3px}
.lux .x-ab .x-abt span{font-size:0!important}
.lux .x-ab .s0{background:var(--l-ink)!important}.lux .x-ab .s1{background:var(--l-acc)!important}.lux .x-ab .s2{background:var(--l-acc2)!important}.lux .x-ab .s3{background:var(--l-mute)!important}
.lux .x-ab:not(.mini) .lg{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:12px;margin-top:14px}
.lux .x-ab:not(.mini) .lg em{flex-direction:column;align-items:flex-start;gap:2px;font-size:12.5px;color:var(--l-mute);border-left:1px solid var(--l-line);padding-left:10px}
.lux .x-ab:not(.mini) .lg em i{display:none}
.lux .x-ab .lv{font-size:11.5px!important;letter-spacing:.14em;color:var(--l-acc)!important}
.lux .x-ab .lg i{border-radius:0!important;width:8px!important;height:8px!important}
/* trust band */
.lux .x-trust{background:var(--l-deep)!important;color:rgba(255,255,255,.72)!important;padding:6px 0}
.lux .x-trust .wrap>div{border-color:rgba(255,255,255,.12)!important;padding:26px 24px!important}
.lux .x-trust b{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;color:#fff;font-size:16.5px;letter-spacing:-.01em}
/* sections */
.lux .x-blk{padding:110px 0!important;background:var(--l-bg)!important;border-top:1px solid var(--l-line)}
.lux .x-blk.x-white{background:var(--l-paper)!important}
.lux .x-sh{margin-bottom:46px;max-width:760px}
.lux .x-sh span{display:inline-flex;align-items:center;gap:12px;font-size:12px!important;font-weight:600;letter-spacing:.18em;color:var(--l-acc)!important;background:none!important;padding:0!important}
.lux .x-sh span:before{content:"";width:28px;height:1px;background:var(--l-acc)}
.lux .x-sh h2{font-size:clamp(28px,3vw,40px);font-weight:600;line-height:1.3;margin:16px 0 14px}
.lux .x-sh p{color:var(--l-mute);font-size:16px;line-height:1.8}
/* course cards → editorial rows */
.lux .x-ccards{display:block!important;border-top:1px solid var(--l-ink)}
.lux .x-cc{display:grid!important;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-areas:"top top" "h ab" "p ab" "lk ab";column-gap:56px;background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:34px 0!important;box-shadow:none!important}
.lux .x-cc:hover{box-shadow:none!important}
.lux .x-cc>.top{grid-area:top;margin:0 0 10px!important}
.lux .x-cc .x-sico{background:none!important;color:var(--l-acc)!important;width:auto!important;height:auto!important}
.lux .x-cc .pg{background:none!important;color:var(--l-acc)!important;font-size:11.5px!important;letter-spacing:.16em;padding:0!important;text-transform:uppercase}
.lux .x-cc h3{grid-area:h;font-size:24px!important;font-weight:600;margin:0 0 12px!important;line-height:1.35}
.lux .x-cc>p{grid-area:p;color:var(--l-mute);font-size:15.5px!important;line-height:1.8;margin:0 0 18px!important}
.lux .x-cc .x-ab{grid-area:ab;align-self:center;margin:0!important;padding:18px 0 18px 32px;border-left:1px solid var(--l-line)}
.lux .x-cc .x-ab .x-abt{height:4px!important}
.lux .x-cc .lk{grid-area:lk;gap:20px!important}
.lux .x-cc .lk a{border:0!important;background:none!important;padding:0 0 3px!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;color:var(--l-ink)!important;font-weight:600;font-size:14px!important}
.lux .x-cc .lk a.c{color:var(--l-acc)!important;border-bottom-color:var(--l-acc)!important}
.lux .x-cc .lk a:after{content:" →"}
.lux .x-ccards.one .x-cc{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)}
/* check points */
.lux .x-pts{gap:0!important;border-top:1px solid var(--l-line);grid-template-columns:repeat(auto-fit,minmax(300px,1fr))!important}
.lux .x-pts>div{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:24px 24px 24px 0!important}
.lux .x-pts span{background:none!important;color:var(--l-acc)!important;border:1px solid var(--l-acc);font-size:11px!important}
.lux .x-pts p{font-family:"Noto Serif KR",Georgia,serif;font-size:17px!important;line-height:1.7!important;color:var(--l-ink)!important}
/* tables */
.lux .x-tw{border:0!important;box-shadow:none!important;background:none!important;border-radius:0!important}
.lux .x-tbl{background:none!important;border-radius:0!important;border-top:1px solid var(--l-ink)!important}
.lux .x-tbl th{background:none!important;color:var(--l-mute)!important;font-size:11.5px!important;letter-spacing:.14em;text-transform:uppercase;padding:16px 14px 14px 0!important;border-bottom:1px solid var(--l-line)}
.lux .x-tbl td{border-top:0!important;border-bottom:1px solid var(--l-line)!important;padding:18px 14px 18px 0!important;font-size:15px}
.lux .x-tbl td:first-child{color:var(--l-mute)}
.lux .x-tbl a{color:var(--l-ink);text-decoration:none;border-bottom:1px solid var(--l-line)}
/* faq */
.lux .x-faq{max-width:none}
.lux .x-faq details{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:0!important;margin:0!important}
.lux .x-faq details:first-child{border-top:1px solid var(--l-ink)!important}
.lux .x-faq summary{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:18.5px!important;padding:26px 40px 26px 0!important;color:var(--l-ink)}
.lux .x-faq summary:after{color:var(--l-acc)!important;background:none!important;font-weight:300}
.lux .x-faq details p{padding:0 40px 26px 0!important;color:var(--l-mute);line-height:1.85}
/* closing CTA */
.lux .x-end,.lux .l-cta{background:var(--l-deep)!important;padding:120px 0!important;text-align:center;position:relative;overflow:hidden}
.lux .x-end:before,.lux .x-end:after{display:none!important}
.lux .x-end h2,.lux .l-cta h2{color:#fff!important;font-size:clamp(28px,3.2vw,44px)!important;font-weight:500!important;line-height:1.35}
.lux .x-end p{color:rgba(255,255,255,.65)!important}
/* finder */
.lux .x-find{background:none!important;border:0!important;border-radius:0!important;padding:0!important}
.lux .x-fbar{border-bottom:1px solid var(--l-ink)!important;padding-bottom:0!important;gap:22px!important}
.lux .x-fsearch{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:0 0 0 2px!important}
.lux .x-fsearch input{font-family:"Noto Serif KR",Georgia,serif;font-size:20px!important;padding:16px 0!important}
.lux .x-ftabs{gap:0 26px!important}
.lux .x-ftabs button{background:none!important;border:0!important;border-radius:0!important;padding:12px 0 14px!important;color:var(--l-mute)!important;font-weight:500!important;border-bottom:2px solid transparent!important;margin-bottom:-1px}
.lux .x-ftabs button i{color:var(--l-acc)!important;font-size:11.5px!important;vertical-align:top}
.lux .x-ftabs button.on{color:var(--l-ink)!important;border-bottom-color:var(--l-ink)!important}
.lux .x-fgrp h3{font-size:13px!important;letter-spacing:.14em;text-transform:uppercase;color:var(--l-acc)!important;font-family:"Pretendard Variable",Pretendard,sans-serif;margin:18px 0 0!important}
.lux .x-fcards{grid-template-columns:repeat(3,1fr)!important;gap:0 40px!important}
.lux .x-fc{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:18px 0!important;flex-direction:row!important;justify-content:space-between;align-items:baseline;gap:12px!important}
.lux .x-fc b{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:17px!important}
.lux .x-fc small{font-size:12.5px!important;text-align:right;color:var(--l-mute)!important}
.lux .x-fc:hover b{color:var(--l-acc)}
/* subject rows (gcards) + nearby + tcards */
.lux .x-gcards,.lux .x-ncards{grid-template-columns:repeat(2,1fr)!important;gap:0 48px!important;border-top:1px solid var(--l-ink)}
.lux .x-gcards a,.lux .x-ncards a{background:none!important;border:0!important;border-bottom:1px solid var(--l-line)!important;border-radius:0!important;padding:20px 0!important;transform:none!important}
.lux .x-gcards .x-sico{background:none!important;border:1px solid var(--l-line);border-radius:50%!important;color:var(--l-acc)!important}
.lux .x-gcards i{color:var(--l-acc)!important;letter-spacing:.14em}
.lux .x-gcards b,.lux .x-ncards b{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:18px!important}
.lux .x-gcards a:hover b,.lux .x-ncards a:hover b{color:var(--l-acc)}
.lux .x-tcards{gap:0!important;border-top:1px solid var(--l-ink);grid-template-columns:repeat(3,1fr)!important}
.lux .x-tcards div{background:none!important;border:0!important;border-right:1px solid var(--l-line)!important;border-radius:0!important;padding:30px 30px 30px 0!important;margin-right:30px}
.lux .x-tcards div:last-child{border-right:0!important}
.lux .x-tcards div:before{font-family:"Noto Serif KR",Georgia,serif;font-size:30px!important;font-weight:500;color:var(--l-acc)!important;margin-bottom:18px!important}
.lux .x-tcards b{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:19px!important}
.lux .x-src{color:var(--l-mute)!important}
.lux .x-notes li{color:var(--l-mute)}
.lux .x-sico{border-radius:50%!important}
/* footer, fab */
.lux footer.site{background:var(--l-deep)!important;color:rgba(255,255,255,.6)!important;border-top:0}
.lux footer.site h4{color:#fff!important;font-family:"Noto Serif KR",Georgia,serif;font-weight:500}
.lux footer.site a{color:rgba(255,255,255,.78)!important}
.lux footer.site .flogo{font-family:"Noto Serif KR",Georgia,serif;color:#fff!important}
.lux footer.site .flogo .mark{background:none!important;border:1px solid var(--l-acc2);color:var(--l-acc2);border-radius:50%}
.lux footer.site .fbot{border-color:rgba(255,255,255,.12)!important;color:rgba(255,255,255,.45)!important}
.lux .chat-fab{background:var(--l-ink)!important;color:var(--l-bg)!important;border-radius:999px!important;box-shadow:0 18px 40px -18px rgba(0,0,0,.6)!important;border:1px solid rgba(255,255,255,.12)}
.lux .chat-fab .fab-t{font-weight:500;letter-spacing:.01em}
.lux .mbar{background:var(--l-paper)!important;border-top:1px solid var(--l-line)!important}
.lux .mbar a{color:var(--l-ink)!important}.lux .mbar a:last-child{background:var(--l-ink)!important;color:var(--l-bg)!important}
/* ── LUX HOME ── */
.l-hero{position:relative;min-height:min(84vh,780px);display:flex;align-items:flex-end;color:#fff;overflow:hidden}
.l-hbg{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.03);animation:lzoom 18s ease-out forwards}
@keyframes lzoom{to{transform:scale(1)}}
.l-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,12,18,.86) 0%,rgba(6,12,18,.62) 38%,rgba(6,12,18,.12) 72%),linear-gradient(0deg,rgba(6,12,18,.55),transparent 45%)}
.l-hin{position:relative;z-index:1;padding:120px 24px 90px;width:100%}
.l-hero .l-kick{color:var(--l-acc2)!important}.l-hero .l-kick:before{background:var(--l-acc2)}
.l-hero h1{color:#fff!important;font-size:clamp(40px,5.6vw,76px);line-height:1.16;font-weight:500;margin:26px 0 26px;letter-spacing:-.03em}
.l-lede{max-width:540px;font-size:17.5px;line-height:1.85;color:rgba(255,255,255,.78)}
.l-act{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}
.l-cta .l-act{justify-content:center}
.l-find{display:flex;margin-top:46px;max-width:720px;background:rgba(255,255,255,.96);border-radius:2px;box-shadow:0 30px 60px -30px rgba(0,0,0,.6)}
.l-find label{flex:1;display:flex;flex-direction:column;padding:16px 22px 14px;color:var(--l-ink)}
.l-find label span{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--l-acc);font-weight:600}
.l-find input{border:0;outline:none;background:none;font-family:"Noto Serif KR",Georgia,serif;font-size:19px;padding:6px 0 0;color:var(--l-ink)}
.l-find button{border:0;background:var(--l-ink);color:var(--l-bg);font:inherit;font-weight:600;padding:0 30px;cursor:pointer;letter-spacing:.02em}
.l-find button:hover{background:var(--l-deep)}
.l-stats{background:var(--l-paper);border-bottom:1px solid var(--l-line)}
.l-stats .wrap{display:grid;grid-template-columns:repeat(4,1fr)}
.l-stats .wrap>div{padding:44px 28px;border-left:1px solid var(--l-line)}.l-stats .wrap>div:first-child{border-left:0;padding-left:0}
.l-stats b{display:block;font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:48px;line-height:1;color:var(--l-ink);letter-spacing:-.03em}
.l-stats span{display:block;margin-top:12px;font-size:13.5px;color:var(--l-mute);letter-spacing:.02em}
.l-sec{padding:120px 0;border-bottom:1px solid var(--l-line)}
.l-two{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:72px;align-items:start}
.l-head{position:sticky;top:110px}.l-head.l-wide{position:static;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:72px;align-items:end;margin-bottom:54px}
.l-head.l-wide .l-no{grid-column:1/-1;margin:0}.l-head.l-wide h2{grid-column:1;margin:0}.l-head.l-wide p{grid-column:2;margin:0}
.l-no{display:block;font-family:"Noto Serif KR",Georgia,serif;font-size:14px;color:var(--l-acc);letter-spacing:.1em;margin-bottom:18px}
.l-head h2,.l-stxt h2{font-size:clamp(30px,3.2vw,44px);line-height:1.25;font-weight:500;margin:0 0 18px}
.l-head p{color:var(--l-mute);line-height:1.85;font-size:15.5px;max-width:360px}
.l-rows{border-top:1px solid var(--l-ink)}
.l-row{display:grid;grid-template-columns:54px minmax(0,1fr) 150px 30px;gap:18px;align-items:center;padding:28px 0;border-bottom:1px solid var(--l-line);color:var(--l-ink);text-decoration:none;transition:padding .25s}
.l-row .n{font-family:"Noto Serif KR",Georgia,serif;color:var(--l-acc);font-size:14px}
.l-row .t small{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--l-acc);font-weight:600}
.l-row .t b{display:block;font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:25px;letter-spacing:-.02em;margin:6px 0 4px}
.l-row .t em{display:block;font-style:normal;font-size:14.5px;color:var(--l-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.l-row .m{font-size:13.5px;color:var(--l-mute);text-align:right}.l-row .m b{font-family:"Noto Serif KR",Georgia,serif;font-size:20px;color:var(--l-ink);font-weight:500;margin:0 2px}
.l-row .ar{color:var(--l-acc);font-size:18px;transition:transform .25s}
.l-row:hover{padding-left:10px}.l-row:hover .ar{transform:translateX(6px)}.l-row:hover .t b{color:var(--l-acc)}
.l-tags{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:28px}
.l-tags a{font-size:14.5px;color:var(--l-ink);text-decoration:none;border-bottom:1px solid var(--l-line);padding-bottom:3px}
.l-tags a i{font-style:normal;color:var(--l-acc);font-size:12px;margin-left:3px}.l-tags a:hover{border-color:var(--l-ink)}
.l-split{display:grid;grid-template-columns:1fr 1fr;min-height:640px;background:var(--l-paper);border-bottom:1px solid var(--l-line)}
.l-simg{background-size:cover;background-position:center}
.l-stxt{padding:110px 8% 110px 7%;display:flex;flex-direction:column;justify-content:center}
.l-steps{list-style:none;margin:20px 0 40px;padding:0;border-top:1px solid var(--l-ink)}
.l-steps li{display:grid;grid-template-columns:56px 1fr;gap:10px;padding:24px 0;border-bottom:1px solid var(--l-line)}
.l-steps li>span{font-family:"Noto Serif KR",Georgia,serif;color:var(--l-acc);font-size:18px}
.l-steps b{font-family:"Noto Serif KR",Georgia,serif;font-weight:500;font-size:19px;display:block;margin-bottom:6px}
.l-steps p{margin:0;color:var(--l-mute);font-size:15px;line-height:1.8}
.l-stxt .l-btn{align-self:flex-start}
.l-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:0 56px;border-top:1px solid var(--l-ink)}
.l-col{padding:30px 0 34px;border-bottom:1px solid var(--l-line)}
.l-col h3{display:flex;justify-content:space-between;align-items:baseline;font-size:24px!important;font-weight:500!important;margin:0 0 16px}
.l-col h3 a{color:var(--l-ink);text-decoration:none}.l-col h3 span{font-family:"Pretendard Variable",Pretendard,sans-serif;font-size:13px;color:var(--l-acc);letter-spacing:.06em}
.l-col ul{list-style:none;margin:0 0 18px;padding:0}.l-col li{padding:7px 0}
.l-col li a{color:var(--l-mute);text-decoration:none;font-size:15px}.l-col li a:hover{color:var(--l-ink)}
.l-all{font-size:13.5px;font-weight:600;color:var(--l-acc);text-decoration:none;letter-spacing:.02em}.l-all:after{content:" →"}
.l-faqs{background:var(--l-paper)}
.l-cta .l-kick{justify-content:center;color:var(--l-acc2)!important}.l-cta .l-kick:before{background:var(--l-acc2)}
.l-cta h2{margin:22px 0 10px}
.lux .reveal{opacity:0;transform:translateY(18px);transition:opacity .9s ease,transform .9s ease}.lux .reveal.in{opacity:1;transform:none}
@media(max-width:960px){
 .lux .x-hero .x-grid{grid-template-columns:1fr;gap:40px}.lux .x-hero{padding:56px 0 64px}
 .l-two,.l-head.l-wide{grid-template-columns:1fr;gap:28px}.l-head{position:static}
 .l-split{grid-template-columns:1fr}.l-simg{min-height:320px}.l-stxt{padding:64px 24px}
 .l-cols{grid-template-columns:1fr}.l-stats .wrap{grid-template-columns:1fr 1fr}.l-stats .wrap>div{padding:28px 18px}.l-stats .wrap>div:nth-child(3){border-left:0;padding-left:0}.l-stats b{font-size:36px}
 .l-row{grid-template-columns:36px minmax(0,1fr) 24px}.l-row .m{display:none}.l-row .t b{font-size:21px}
 .l-find{flex-direction:column}.l-find button{padding:16px}
 .lux .x-cc{grid-template-columns:1fr!important;grid-template-areas:"top" "h" "ab" "p" "lk"!important}.lux .x-cc .x-ab{border-left:0;padding:0 0 16px}
 .lux .x-fcards{grid-template-columns:1fr!important}.lux .x-gcards,.lux .x-ncards{grid-template-columns:1fr!important}
 .lux .x-tcards{grid-template-columns:1fr!important}.lux .x-tcards div{border-right:0!important;border-bottom:1px solid var(--l-line)!important;margin:0}
 .lux .x-blk{padding:72px 0!important}.l-sec{padding:72px 0}.l-hin{padding:110px 20px 56px}
}
`;
const LUX_JS = `<script>(function(){if(!('IntersectionObserver' in window))return;var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.lux .x-blk .wrap,.lux .l-sec .wrap,.lux .l-stxt,.lux .l-stats .wrap').forEach(function(el){el.classList.add('reveal');o.observe(el)})})();</script>`;

const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  const add = PREP[s.key];
  if (!add || !add.length) return _ws(s, pages, css);
  const B = BRAND[s.key]; const paths = new Set(add.map(p => p.path).concat(pages.map(p => p.path)));
  const nav = B.nav.filter(([h]) => h.startsWith('/contact') || paths.has(h) || paths.has(h + 'index.html'));
  s = Object.assign({}, s, { nav, about: B.about, tagline: B.about }, B.logo ? { logo: B.logo, name: 'IntlSchool 과학', short: 'IntlSchool 과학' } : {});
  const c = KIT.sites && KIT.sites[s.key]; if (c) { c.nav = nav; c.home = null; }
  const home = luxHome(s.key);
  const addPaths = new Set(add.map(p => p.path));
  const base = pages.filter(p => p.path !== '/' && p.path !== '/index.html' && !addPaths.has(p.path));
  return _ws(s, [home].concat(base, add), (css || '') + ((globalThis.SCHOOL && SCHOOL.CSS) || '') + (KIT.theme ? KIT.theme(DESIGN2_CSS + FIND_CSS + DESIGN3_CSS, s.key) : DESIGN2_CSS + FIND_CSS + DESIGN3_CSS) + LUX_CSS.replace('@@V@@;', '').replace('@@K@@', LUXV.k).replace('@@O@@', LUXV.o).replace('@@I@@', LUXV.i) + 'body.lux header.site{border-top:0!important}' + DEEP_CSS + '.x-notes li{margin:6px 0}.x-chips2{display:flex;flex-wrap:wrap;gap:8px}.x-chips2 a,.x-chips2 span{display:inline-block;padding:8px 14px;border:1px solid var(--line,#e3e3e3);border-radius:999px;background:#fff;font-size:14px;line-height:1.4}.x-chips2 a:hover{border-color:var(--brand)}.x-tbl td small{color:var(--sub,#777);margin-left:4px}.x-cblk{padding:16px 0;border-top:1px solid var(--line,#e8e8e8)}.x-cblk:first-child{border-top:0}.x-cblk h3{font-size:19px;margin:0 0 6px}.x-cblk p{margin:4px 0}');
};
const CSSV = Date.now().toString(36);
const _layS = globalThis.layout;
globalThis.layout = (s, o) => { let h = _layS(s, o); if (!(PREP[s.key] && typeof h === 'string')) return h; h = h.split('href="/assets/site.css"').join('href="/assets/site.css?v=' + CSSV + '"'); h = h.replace('<link rel="stylesheet" href="/assets/site.css', '<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="/assets/site.css').replace(/<body class="/, '<body class="lux lux-' + LUXK[s.key] + ' ').replace('</body>', LUX_JS + '</body>'); return h; };
globalThis.INTLSCH = { load, prepare, build, PREP };
})();
