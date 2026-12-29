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

const subjSchool = (S, k, X, ctx, o, L) => {
  const file = 'school/' + S.slug + '.html', V = VAR[k];
  const C = S.subj[k], n = C.length;
  const sh = S.short && S.short !== S.ko ? `(${S.short})` : '';
  const top = C.slice(0, 2).map(x => x.lab).join(' · ');
  const progs = S.progs.filter(p => PROG[p]);
  const title = pick([
    `${S.ko}${sh} ${X} 과외 | ${top || progs.join('·')} | ${o.siteName}`,
    `${S.nm} ${X}과외 · ${top || progs.join('·')} | ${S.city || S.country} 국제학교 | ${o.siteName}`,
    `${S.nm} ${X} 과외 | ${n ? `학교 ${X} 과목 ${n}개 기준` : progs.join('·') + ' 기준'} | ${o.siteName}`,
  ], S.slug + k).replace(/\s+/g, ' ');
  const lead = V.lead(S, X, C, n, progs).replace(/\s+/g, ' ').trim();
  const stRows = ORDS.filter(p => S.progs.includes(p)).map(p => { const cs = C.filter(x => x.P === p); return [p, PROG[p][0], cs.length ? cs.map(x => GUIDE[x.key] ? `<a href="${gHref(x.key)}">${esc(x.lab)}</a>` : esc(x.lab)).join(', ') : (STAGEX[k][p] || '과목 목록 비공개')]; });
  const secP = stRows.length > 1 || (stRows.length && !n) ? sec('PATHWAY', `${S.nm} 학년별 ${X} 흐름`, `${jo(S.nm, '이', '가')} 운영하는 과정 순서대로 ${jo(X, '이', '가')} 어떻게 이어지는지 정리했어요.`, tbl(['과정', '단계', `${S.nm} ${X}`], stRows), true) : '';
  const blocks = C.map((x) => {
    const peers = L.filter(p => p !== S && p.ckey === S.ckey && p.subj[k].some(y => y.key === x.key)).sort((a, b) => hash(S.slug + x.key + a.slug) - hash(S.slug + x.key + b.slug));
    const STD = /^(Mathematics: (Analysis and Approaches|Applications and Interpretation)|English A: (Language and Literature|Literature)|English B|Biology|Chemistry|Physics|Computer Science|Design Technology|Environmental Systems and Societies|Sports, Exercise and Health Science)$/;
    const raw = cleanC(x.raw) !== x.lab && !STD.test(cleanC(x.raw)) && !x.lab.endsWith(cleanC(x.raw)) ? ` 학교 표기는 "${esc(x.raw)}"예요.` : '';
    const pt = peers.length ? pick([`같은 ${S.city || S.country}에서 ${peers.slice(0, 2).map(p => `<a href="${sHref(p)}">${esc(p.nm)}</a>`).join(', ')}${peers.length > 2 ? ` 등 ${peers.length}곳` : ''}도 이 과목을 열어요.`, `${S.city || S.country} 학교 중 ${peers.length}곳이 이 과목을 같이 열어요(예: <a href="${sHref(peers[0])}">${esc(peers[0].nm)}</a>).`], S.slug + x.key) : `정리된 ${S.city || S.country} 학교 중 이 과목은 ${S.nm}에서만 확인돼요.`;
    return `<article class="x-cc"><div class="top"><span class="x-sico sm">${sIcon(x.key, 18)}</span><span class="pg">${esc(x.P)}</span></div><h3>${esc(S.nm)} ${esc(x.lab)} 과외</h3>${GUIDE[x.key] ? abar(parseAssess(GUIDE[x.key][1]).slice(0, 1), true) : ''}<p>${pick(BLK, S.slug + x.key)(S, x, pt, raw)}</p><div class="lk">${GUIDE[x.key] ? `<a href="${gHref(x.key)}">평가 구성 보기</a>` : ''}<a class="c" href="${T(S.nm + ' ' + x.lab + ' 과외')}">이 과목 상담</a></div></article>`;
  }).join('');
  const secC = n ? sec('COURSES', `${S.nm} ${X} 과목별 과외`, pick([`학교 공식 과목표에 있는 ${X} ${n}개를 과목마다 나눴어요.`, `${n}개 과목, 학교 표기 그대로예요.`, `${S.nm} ${X} 과목 ${n}개예요.`], S.slug + k), `<div class="x-ccards${n === 1 ? ' one' : ''}">${blocks}</div>`) : '';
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
  faq.push(V.faqEnd(S));
  const srcs = srcFor(S, k === 'math' ? ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'results', 'admission_tests', 'grades'] : k === 'english' ? ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'eal', 'language_policy', 'admission_tests', 'nationalities', 'year_start'] : ['dp_subjects', 'ap_courses', 'igcse_alevel_subjects', 'programmes', 'year_start']);
  const secS = sec('SOURCES', `${S.nm} ${X} 자료 출처`, '', (srcs.length ? `<ul class="x-notes">${srcs.slice(0, 5).map(u => `<li>${link(u, esc(host(u)) + ' · ' + esc((() => { const pth = u.replace(/^https?:\/\/[^/]+/, ''); try { return decodeURI(pth); } catch (e) { return pth; } })().slice(0, 50) || '/'))}</li>`).join('')}</ul>` : '') + `<p class="x-src">${V.disc(S)}</p>`);
  const box = sbox(S, k, X, C, [S.grades ? ['학년', esc(S.grades)] : null, k === 'english' ? ['EAL', S.eal ? '있음' : '공개 자료 없음'] : null, S.yearStart ? ['학년 시작', esc(S.yearStart)] : null, k === 'math' && tk.length ? ['입학 수학', esc(tk.slice(0, 2).join(', '))] : null].filter(Boolean).slice(0, 3));
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 ${X} 과외</a> › <a href="/country/${S.cslug}.html">${esc(S.country)}</a> › ${esc(S.nm)}`, `${esc(S.city || S.country)} · ${esc(progs.join('·') || '국제학교')}`, `${esc(S.nm)} ${X} 과외<br><em>${esc(top || progs.join('·') || X)}</em>`, lead, T(S.nm + ' ' + X + ' 과외'), `${esc(S.nm)} ${X} 상담 →`, box)}${trustBar(TRUSTX[k])}
${pick([[secC, secP, secQ, secF], [secQ, secC, secF, secP], [secC, secF, secQ, secP]], S.slug + k, 6).join('\n')}
${secN}${faqHtml(faq.slice(0, 5), `${esc(S.nm)} ${X} 과외 자주 묻는 질문`)}${secS}
${endBlk(V.end(S), S.nm + ' ' + X + ' 과외', '과외 상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko} ${X} 과외: ${n ? C.map(x => x.lab).slice(0, 4).join(', ') : progs.join('·')}. 학교 공식 과목표 기준 1:1 온라인 수업.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 5)), crumbLd(o.origin, [[`학교별 ${X} 과외`, 'schools.html'], [S.country, 'country/' + S.cslug + '.html'], [S.nm, file]])] };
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
const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  const add = PREP[s.key];
  if (!add || !add.length) return _ws(s, pages, css);
  const B = BRAND[s.key]; const paths = new Set(add.map(p => p.path).concat(pages.map(p => p.path)));
  const nav = B.nav.filter(([h]) => h.startsWith('/contact') || paths.has(h) || paths.has(h + 'index.html'));
  s = Object.assign({}, s, { nav, about: B.about, tagline: B.about }, B.logo ? { logo: B.logo, name: 'IntlSchool 과학', short: 'IntlSchool 과학' } : {});
  const c = KIT.sites && KIT.sites[s.key]; if (c) { c.nav = nav; c.home = null; }
  const home = specHome(s.key);
  const addPaths = new Set(add.map(p => p.path));
  const base = pages.filter(p => p.path !== '/' && p.path !== '/index.html' && !addPaths.has(p.path));
  return _ws(s, [home].concat(base, add), (css || '') + ((globalThis.SCHOOL && SCHOOL.CSS) || '') + (KIT.theme ? KIT.theme(DESIGN2_CSS + FIND_CSS + DESIGN3_CSS, s.key) : DESIGN2_CSS + FIND_CSS + DESIGN3_CSS) + '.x-notes li{margin:6px 0}.x-chips2{display:flex;flex-wrap:wrap;gap:8px}.x-chips2 a,.x-chips2 span{display:inline-block;padding:8px 14px;border:1px solid var(--line,#e3e3e3);border-radius:999px;background:#fff;font-size:14px;line-height:1.4}.x-chips2 a:hover{border-color:var(--brand)}.x-tbl td small{color:var(--sub,#777);margin-left:4px}.x-cblk{padding:16px 0;border-top:1px solid var(--line,#e8e8e8)}.x-cblk:first-child{border-top:0}.x-cblk h3{font-size:19px;margin:0 0 6px}.x-cblk p{margin:4px 0}');
};
const CSSV = Date.now().toString(36);
const _layS = globalThis.layout;
globalThis.layout = (s, o) => { const h = _layS(s, o); return PREP[s.key] && typeof h === 'string' ? h.split('href="/assets/site.css"').join('href="/assets/site.css?v=' + CSSV + '"') : h; };
globalThis.INTLSCH = { load, prepare, build, PREP };
})();
