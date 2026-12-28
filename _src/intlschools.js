/* intlschools.js — 국제학교 3개 사이트 학교 페이지 (2026-12-28)
   데이터: data/intl/<group>.json (학교 공식 자료, 값마다 src)
   kukje  (국제학교.kr)     : 학교 안내  /school/<slug>.html, 나라 /country/<c>.html, /schools.html
   ontutor(ontutor.kr)      : 과목 과외  /school/<slug>.html + /school/<slug>/{math,english,science}.html, /schools.html
   intl   (intlschool.co.kr): 입학·전학  /school/<slug>.html, /schools.html
   같은 학교라도 사이트마다 다른 질문에 답한다. 사이트끼리 서로 링크하지 않는다. */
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
const groupOf = (c) => { for (const [k, , re] of GROUPS) if (re.test(c)) return k; return 'other'; };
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
 <aside class="x-whobox"><h3>${box[0]}</h3><ul>${box[1].filter(Boolean).map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul></aside>
</div></section>`;
const endBlk = (h, topic, label) => `<section class="x-end"><div class="wrap"><h2>${h}</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${T(topic)}">${label}</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>`;

/* ───────── 국제학교.kr : 학교 안내 ───────── */
const kukjeSchool = (S, ctx, o) => {
  const file = 'school/' + S.slug + '.html';
  const sh = S.short && S.short !== S.ko ? `(${S.short})` : '';
  const sysKo = /식|IB|한국|복합/.test(S.system || '') ? S.system : { American: '미국식', British: '영국식', IB: 'IB', Canadian: '캐나다식', Australian: '호주식', Korean: '한국', French: '프랑스식', German: '독일식', Mixed: '복합' }[S.system] || (S.system || '');
  const title = pick([
    `${S.ko}${sh} | ${S.city || S.country} ${sysKo} 국제학교 커리큘럼·학년 | ${o.siteName}`,
    `${S.nm} ${S.city || S.country} 국제학교 | ${progTxt(S) || sysKo} · ${S.grades || '학년 정보'} | ${o.siteName}`,
    `${S.ko} 학교 안내 | ${where(S)} · ${progTxt(S) || sysKo} | ${o.siteName}`,
  ], S.slug);
  const lead = [`${jo(S.ko + (S.en && S.en !== S.ko ? '(' + S.en + ')' : ''), '은', '는')} ${where(S) || S.country}에 있는 ${sysKo ? sysKo + ' ' : ''}학교예요.`, S.founded ? `${S.founded}년에 문을 열었어요.` : '', S.grades ? `학년은 ${esc(S.grades)}이에요.` : ''].filter(Boolean).join(' ');
  const rows = [
    ['위치', esc(where(S) || '-'), S.website ? link(S.website, host(S.website)) : ''],
    S.founded ? ['개교', S.founded + '년', link(sv(S.raw.founded), '출처')] : null,
    S.grades ? ['학년', esc(S.grades), link(sv(S.raw.grades), '출처')] : null,
    S.system ? ['학제', esc(sysKo || S.system), link(sv(S.raw.system), '출처')] : null,
    S.progs.length ? ['프로그램', esc(S.progs.join(', ')), link([].concat(sv(S.raw.programmes) || [])[0], '출처')] : null,
    S.yearStart ? ['학년 시작', esc(S.yearStart), link(sv(S.raw.year_start), '출처')] : null,
    S.students ? ['학생 수', esc(S.students), link(sv(S.raw.students), '출처')] : null,
    S.nats ? ['국적', esc(S.nats), link(sv(S.raw.nationalities), '출처')] : null,
    S.accr.length ? ['인증', esc(S.accr.join(', ')), link(sv(S.raw.accreditation), '출처')] : null,
    S.boarding !== null && S.boarding !== undefined ? ['기숙사', S.boarding === true ? '있음' : S.boarding === false ? '없음' : esc(S.boarding), link(sv(S.raw.boarding), '출처')] : null,
  ].filter(Boolean);
  const secA = sec('PROFILE', `${S.nm} 한눈에 보기`, `${rows.length}개 항목을 학교 공식 자료로 확인했어요.`, tbl(['항목', '내용', '자료'], rows));
  const ORDP = ['IB PYP', 'IB MYP', 'IGCSE', 'IB DP', 'A Level', 'AP', 'IB CP', 'BTEC'];
  const flow = S.progs.filter(p => PROG[p]).sort((a, b) => ORDP.indexOf(a) - ORDP.indexOf(b));
  const early = flow.filter(p => ['IB PYP', 'IB MYP', 'IGCSE'].includes(p)), late = flow.filter(p => !['IB PYP', 'IB MYP', 'IGCSE'].includes(p));
  const flowTxt = !late.length && early.length > 1 ? `${early.join(' → ')} 순서예요.` : flow.length === 1 ? `${flow[0]} 과정을 운영해요.` : `${early.length ? early.join(' → ') + ' 다음에 ' : ''}${late.length > 1 ? late.join(', ') + ' 중에서 골라요.' : late.length ? late[0] + '로 이어져요.' : '로 이어져요.'}`;
  const secB = flow.length ? sec('PATHWAY', `${S.nm} 커리큘럼 흐름`, flowTxt, tbl(['프로그램', '단계', '내용'], flow.map(p => [p, PROG[p][0], PROG[p][1]])), true) : (S.korean && S.steps.length ? sec('ADMISSION', `${S.nm} 입학 전형`, '학교 입학 요강에 적힌 순서예요.', `<ol class="x-notes">${S.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`, true) : '');
  const pe = peersOf(ctx, S);
  const href = (p) => p.old ? '/korea/' + p.old + '.html' : '/school/' + p.slug + '.html';
  const secC = pe.length ? sec('NEARBY', `${S.city || S.country} 다른 국제학교`, `${jo(S.nm, '과', '와')} 과정이 겹치는 학교부터 골랐어요. 추천 순서는 아니에요.`, tbl(['학교', `${esc(S.nm)}와 같은 과정`, '개교'], pe.map(p => { const sh = progShow(p).filter(x => S.progs.includes(x)); return [`<a href="${href(p)}">${esc(p.ko)}</a>`, sh.length ? sh.join('·') : '다른 과정(' + esc(progTxt(p) || '-') + ')', p.founded || '-']; }))) : '';
  const secD = S.knote || S.eal ? sec('FOR KOREAN FAMILIES', `한국 학생이 ${S.nm}에 가려면`, '', `<ul class="x-notes">${[S.knote ? `<li><b>입학 자격</b> ${esc(S.knote)}</li>` : '', S.eal ? `<li><b>영어 지원</b> ${esc(S.eal)}</li>` : '', S.yearStart ? `<li><b>학년 시작</b> ${esc(S.yearStart)}</li>` : ''].join('')}</ul>`, true) : '';
  const faq = [];
  if (S.progs.length) faq.push([`${jo(S.nm, '은', '는')} 어떤 커리큘럼이에요?`, `${jo(S.progs.join(', '), '을', '를')} 운영해요. 학교 공식 안내 기준이에요.`]);
  if (S.grades) faq.push([`${jo(S.nm, '은', '는')} 몇 학년까지 있어요?`, `${esc(S.grades)}까지예요.`]);
  if (S.knote) faq.push([`한국 학생이 ${S.nm}에 가려면 무엇을 확인해요?`, esc(S.knote)]);
  if (S.yearStart) faq.push([`${S.nm} 새 학년은 언제 시작해요?`, `${esc(S.yearStart)}에 시작해요.`]);
  if (S.boarding === true) faq.push([`${S.nm}에 기숙사가 있어요?`, '네, 학교가 기숙 과정을 안내하고 있어요.']);
  if (pe.length) faq.push([`${S.nm}와 과정이 비슷한 ${S.city || S.country} 학교는?`, `${pe.slice(0, 3).map(p => p.ko).join(', ')}이 ${progShow(S).slice(0, 2).join('·') || '비슷한 과정'}을 운영해요.`]);
  const ld = [['국제학교 찾기', 'schools.html'], [S.country, 'country/' + S.cslug + '.html'], [S.ko, file]];
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">국제학교 찾기</a> › <a href="/country/${S.cslug}.html">${esc(S.country)}</a> › ${esc(S.nm)}`, `${esc(where(S) || S.country)} · ${esc(sysKo || '국제학교')}`, `${esc(S.ko)}<br><em>${esc(S.city || S.country)} ${esc(progTxt(S) || sysKo || '국제학교')}</em>`, lead, T(S.nm + ' 상담'), `${esc(S.nm)} 상담 신청 →`, [`${esc(S.nm)} 요약`, [S.grades ? ['학년', esc(S.grades)] : null, S.progs.length ? ['프로그램', esc(S.progs.join('·'))] : null, S.founded ? ['개교', S.founded + '년'] : null, S.yearStart ? ['학년 시작', esc(S.yearStart)] : null]], S.website ? `<a class="x-btn s" href="${esc(S.website)}" target="_blank" rel="nofollow noopener">학교 공식 사이트</a>` : '')}
${pick([[secA, secB, secD], [secB, secA, secD], [secA, secD, secB]], S.slug, 2).join('\n')}
${secC}
${faqHtml(faq.slice(0, 5), `${esc(S.nm)} 자주 묻는 질문`)}
${srcList(S)}
${endBlk(`${esc(S.nm)} 준비, 상담으로 정리해요`, S.nm + ' 상담', '상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko}${sh} ${where(S)} 국제학교. ${[S.grades ? '학년 ' + S.grades : '', progTxt(S), S.founded ? S.founded + '년 개교' : ''].filter(Boolean).join(', ')}. 학교 공식 자료로 정리했어요.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 5)), crumbLd(o.origin, ld), orgLd(S)] };
};
const kukjeCountry = (c, list, ctx, o) => {
  const file = 'country/' + cslug(c) + '.html';
  const cities = {}; for (const S of list) (cities[S.city || c] ||= []).push(S);
  const href = (p) => p.old ? '/korea/' + p.old + '.html' : '/school/' + p.slug + '.html';
  const blocks = Object.entries(cities).sort((a, b) => b[1].length - a[1].length).map(([ci, l]) => sec(ci.toUpperCase ? 'CITY' : 'CITY', `${esc(ci)} 국제학교 ${l.length}곳`, '', tbl(['학교', '프로그램', '학년'], l.map(p => [`<a href="${href(p)}"><b>${esc(p.ko)}</b></a>${p.short && p.short !== p.ko ? ' <small>' + esc(p.short) + '</small>' : ''}`, esc(progTxt(p) || '-'), esc(p.grades || '-')]))));
  const nIB = list.filter(p => p.progs.includes('IB DP')).length, nAP = list.filter(p => p.progs.includes('AP')).length, nUK = list.filter(p => p.progs.includes('A Level') || p.progs.includes('IGCSE')).length;
  const faq = [[`${c} 국제학교는 몇 곳 정리돼 있어요?`, `${Object.keys(cities).length}개 도시 ${list.length}곳이에요.`], [`${c}에서 IB 디플로마를 하는 학교는?`, nIB ? `${nIB}곳이에요. ${list.filter(p => p.progs.includes('IB DP')).slice(0, 5).map(p => p.nm).join(', ')} 등이에요.` : '정리된 학교 중에는 없어요.']];
  if (nAP) faq.push([`${c}에서 AP 과목을 여는 학교는?`, `${nAP}곳이에요. ${list.filter(p => p.progs.includes('AP')).slice(0, 5).map(p => p.nm).join(', ')} 등이에요.`]);
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">국제학교 찾기</a> › ${esc(c)}`, `${esc(c)} · ${list.length}곳`, `${esc(c)} 국제학교<br><em>${list.length}곳 한눈에</em>`, `${Object.keys(cities).join(', ')}의 국제학교를 학교 공식 자료로 정리했어요. IB 디플로마 ${nIB}곳, AP ${nAP}곳, 영국식(IGCSE·A Level) ${nUK}곳이에요.`, T(c + ' 국제학교 상담'), '학교 선택 상담 →', [`${esc(c)} 요약`, [['학교', list.length + '곳'], ['IB DP', nIB + '곳'], ['AP', nAP + '곳'], ['영국식', nUK + '곳']]])}
${blocks.join('\n')}${faqHtml(faq, `${esc(c)} 국제학교 자주 묻는 질문`)}${endBlk(`${esc(c)} 학교 고르기, 같이 봐요`, c + ' 국제학교 상담', '상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title: `${c} 국제학교 ${list.length}곳 | 도시별 IB·AP·영국식 학교 목록 | ${o.siteName}`, desc: `${c} ${Object.keys(cities).slice(0, 4).join('·')} 국제학교 ${list.length}곳의 커리큘럼과 학년을 학교 공식 자료로 정리했어요.`, body, jsonld: [faqLd(faq), crumbLd(o.origin, [['국제학교 찾기', 'schools.html'], [c, file]])] };
};

/* ───────── ontutor.kr : 학교 개설 과목 과외 ───────── */
const SUBK = { math: '수학', english: '영어', science: '과학' };
const ontutorSchool = (S, ctx, o) => {
  const file = 'school/' + S.slug + '.html';
  const n = S.courses.length, gk = GROUPS.filter(([k]) => (S.byGroup[k] || []).length);
  const progs = (() => { const a = S.progs.filter(p => /IB|AP|IGCSE|A Level/.test(p)); const ib = a.filter(p => /^IB/.test(p)); return (ib.length ? [ib.includes('IB DP') ? 'IB' : ib.join('·')] : []).concat(a.filter(p => !/^IB/.test(p))); })();
  const title = pick([
    `${S.nm} 과외 | ${progs.join('·')} 과목별 1:1 온라인 | ${o.siteName}`,
    `${S.ko} ${progs[0] || ''} 과외 | 학교 개설 과목 ${n || ''}${n ? '개' : ''} 기준 | ${o.siteName}`,
    `${S.nm} ${progs.join('·')} 과외 | ${S.city || S.country} 국제학교 과목 맞춤 | ${o.siteName}`,
  ], S.slug).replace(/\s+\|/g, ' |').replace(/기준 \|/, n ? '기준 |' : '기준 |');
  const lead = [`${jo(S.ko, '은', '는')} ${progs.join(', ')} 과정을 운영해요.`, n ? `학교가 공개한 과목 ${n}개를 과목군별로 나눴어요.` : '', S.results ? `학교 공개 결과: ${esc(S.results)}` : ''].filter(Boolean).join(' ');
  const secA = gk.length ? sec('COURSES', `${S.nm} 개설 과목`, `${gk.map(([, l]) => l + ' ' + S.byGroup[gk.find(g => g[1] === l)[0]].length).join(', ')}개예요.`, tbl(['과목군', '과목', '과정'], gk.map(([k, l]) => [SUBK[k] ? `<a href="/school/${S.slug}/${k}.html">${l}</a>` : l, esc(S.byGroup[k].map(x => x[1]).join(', ')), [...new Set(S.byGroup[k].map(x => x[0]))].join('·')]))) : sec('COURSES', `${S.nm} 과정`, '학교가 과목 목록을 공개하지 않아 과정 단위로 정리했어요.', tbl(['과정', '내용'], progs.map(p => [p, PROG[p] ? PROG[p][1] : '-'])));
  const chips = S.courses.slice().sort((a, b) => GORDER.indexOf(groupOf(a[1])) - GORDER.indexOf(groupOf(b[1]))).slice(0, 14).map(([p, c]) => `<span>${esc(S.nm)} ${esc(c.replace(/^AP /, 'AP '))} 과외</span>`).join('');
  const secB = chips ? sec('TUTORING', `${S.nm} 과목별 1:1 과외`, '학교 과목 이름 그대로 수업 범위를 잡아요.', `<div class="x-chips2">${chips}</div>`, true) : '';
  const subs = SUBS.filter(([k]) => (S.byGroup[k] || []).length);
  const secC = subs.length ? sec('SUBJECT PAGES', `${S.nm} 과목별 페이지`, '', `<div class="x-chips2">${subs.map(([k, l]) => `<a href="/school/${S.slug}/${k}.html">${esc(S.nm)} ${l} 과외 →</a>`).join('')}</div>`) : '';
  const same = ctx.L.filter(p => p !== S && p.country === S.country && p.progs.some(x => S.progs.includes(x) && /IB DP|^AP|IGCSE|A Level/.test(x))).sort((a, b) => hash(S.slug + a.slug) - hash(S.slug + b.slug)).slice(0, 4);
  const secD = same.length ? sec('SAME CURRICULUM', `${S.country}에서 같은 과정을 하는 학교`, '', tbl(['학교', '과정', '공개 과목 수'], same.map(p => [`<a href="/school/${p.slug}.html">${esc(p.nm)}</a>`, esc(p.progs.filter(x => /IB|AP|IGCSE|A Level/.test(x)).join('·')), p.courses.length ? p.courses.length + '개' : '-']))) : '';
  const faq = [];
  const mAA = S.dp.filter(c => /analysis/i.test(c)).length, mAI = S.dp.filter(c => /interpretation/i.test(c)).length;
  if (mAA || mAI) faq.push([`${S.nm} IB 수학은 AA와 AI 중 뭐가 있어요?`, `${[mAA ? 'Analysis and Approaches(AA)' : '', mAI ? 'Applications and Interpretation(AI)' : ''].filter(Boolean).join('와 ')}가 학교 과목표에 있어요.`]);
  if (S.ap.length) faq.push([`${S.nm}에는 AP 과목이 몇 개 있어요?`, `학교가 공개한 목록 기준 ${S.ap.length}개예요. ${S.ap.slice(0, 5).join(', ')} 등이에요.`]);
  if (S.uk.length) faq.push([`${S.nm} IGCSE·A Level 과목은 뭐가 있어요?`, `${S.uk.slice(0, 6).join(', ')} 등 ${S.uk.length}개가 공개돼 있어요.`]);
  if (S.results) faq.push([`${S.nm} 시험 결과는 공개돼 있어요?`, `학교가 공개한 내용은 이래요: ${esc(S.results)}`]);
  faq.push([`${S.nm} 학생은 ${S.country === '한국' ? '방과 후' : '현지 시간'}에 맞춰 수업할 수 있어요?`, `온라인 1:1이라 ${S.city || S.country} 시간대에 맞춰 요일과 시간을 정해요.`]);
  const ld = [['학교별 과외', 'schools.html'], [S.nm, file]];
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 과외</a> › ${esc(S.country)} › ${esc(S.nm)}`, `${esc(S.city || S.country)} · ${esc(progs.join('·'))}`, `${esc(S.nm)}<br><em>${esc(progs.join('·'))} 과외</em>`, lead, T(S.nm + ' 과외'), `${esc(S.nm)} 과외 상담 →`, [`${esc(S.nm)} 과목 메모`, [['과정', esc(progs.join('·'))], n ? ['공개 과목', n + '개'] : null, mAA || mAI ? ['IB 수학', [mAA ? 'AA' : '', mAI ? 'AI' : ''].filter(Boolean).join('·')] : null, S.ap.length ? ['AP', S.ap.length + '과목'] : null]], subs[0] ? `<a class="x-btn s" href="/school/${S.slug}/${subs[0][0]}.html">${esc(S.nm)} ${subs[0][1]} 과외</a>` : '')}
${pick([[secA, secC, secB], [secA, secB, secC], [secC, secA, secB]], S.slug, 3).join('\n')}
${secD}${faqHtml(faq.slice(0, 5), `${esc(S.nm)} 과외 자주 묻는 질문`)}${srcList(S, 5)}
${endBlk(`${esc(S.nm)} 과목, 학교 진도대로 같이 가요`, S.nm + ' 과외', '과외 상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko} ${progs.join('·')} 과외. ${n ? '학교 개설 과목 ' + n + '개' : '학교 과정'} 기준 1:1 온라인 수업, ${S.city || S.country} 시간대 맞춤.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 5)), crumbLd(o.origin, ld)] };
};
const TEST = {
  'IB DP': (c) => /analysis/i.test(c) ? 'SL: Paper 1(계산기 없음)·Paper 2 80% + IA 20% / HL: Paper 1~3 80% + IA 20%' : /interpretation/i.test(c) ? 'SL: Paper 1·2(계산기 사용) 80% + IA 20% / HL: Paper 1~3 80% + IA 20%' : /math/i.test(c) ? '외부 시험 80% + 내부평가(IA) 20%' : /language and literature|literature/i.test(c) ? 'SL: Paper 1·2 70% + 개별 구술(IO) 30% / HL: Paper 1·2 + HL 에세이 + IO' : /physics|chemistry|biology|sports/i.test(c) ? 'Paper 1·2 외부 시험 80% + 과학 탐구(IA) 20%' : /economics|history|geography|psychology|business|global politics/i.test(c) ? '외부 시험 + 내부평가(IA)' : '외부 시험 + 내부평가(IA)',
  'AP': (c) => /calculus|statistics|precalc/i.test(c) ? '객관식 50% + 서술형 50%, 5월 시험(1~5점)' : /english/i.test(c) ? '객관식 45% + 서술형 에세이 55%, 5월 시험' : /physics|chemistry|biology|environmental/i.test(c) ? '객관식 + 서술형(실험 설계 포함), 5월 시험' : '객관식 + 서술형, 5월 시험(1~5점)',
  'IGCSE': () => '학년 말 외부 시험(보통 Year 11 5~6월)', 'A Level': () => 'AS(Year 12)·A2(Year 13) 외부 시험',
};
const WHEN = { 'IB DP': '11~12학년(2년)', 'AP': '학교가 정한 학년(보통 10~12학년)', 'IGCSE': 'Year 10~11', 'A Level': 'Year 12~13' };
const ontutorSub = (S, k, ctx, o) => {
  const L = S.byGroup[k] || []; if (!L.length) return null;
  const X = SUBK[k], file = 'school/' + S.slug + '/' + k + '.html';
  const top = L.slice(0, 2).map(x => x[1]).join(' · ');
  const title = `${S.nm} ${X}과외 · ${top} | ${o.siteName}`.replace(/\s+/g, ' ');
  const byP = {}; for (const [p, c] of L) (byP[p] ||= []).push(c);
  const lead = `${S.ko} ${X} 과목은 ${Object.entries(byP).map(([p, l]) => `${p} ${l.length}개`).join(', ')}예요. 학교 과목 이름 그대로 범위를 잡아 1:1로 수업해요.`;
  const secA = sec('COURSES', `${S.nm} ${X} 과목`, '학교 공식 과목표 기준이에요.', tbl(['과목', '과정·학년', '평가 구성'], L.map(([p, c]) => [esc(c), p + '<br><small>' + (WHEN[p] || '') + '</small>', TEST[p] ? TEST[p](c) : '-'])));
  const others = ctx.L.filter(p => p !== S && p.ckey === S.ckey && (p.byGroup[k] || []).length).sort((a, b) => hash(S.slug + a.slug) - hash(S.slug + b.slug)).slice(0, 4);
  const og = GROUPS.filter(([kk]) => kk !== k && (S.byGroup[kk] || []).length);
  const secO = og.length ? sec('COMBINATION', `${S.nm}에서 ${jo(X, '과', '와')} 같이 고르는 과목`, `${S.nm} 과목표의 나머지 ${og.reduce((a, [kk]) => a + S.byGroup[kk].length, 0)}개예요. 과목 조합에 따라 ${X} 수업 시간을 나눠요.`, tbl(['과목군', '과목'], og.map(([kk, l]) => [l + ' ' + S.byGroup[kk].length, esc(S.byGroup[kk].map(x => x[1]).slice(0, 12).join(', ') + (S.byGroup[kk].length > 12 ? ' 외' : ''))])), true) : '';
  const facts = [S.results ? `<li><b>학교 공개 결과</b> ${esc(S.results)}</li>` : '', S.yearStart ? `<li><b>학년 시작</b> ${esc(S.yearStart)}</li>` : '', S.students ? `<li><b>학생 수</b> ${esc(S.students)}</li>` : '', S.grades ? `<li><b>학년</b> ${esc(S.grades)}</li>` : ''].filter(Boolean);
  const secF = facts.length ? sec('SCHOOL', `${S.nm} 기본 정보`, '', `<ul class="x-notes">${facts.join('')}</ul>`) : '';
  const secB = others.length ? sec('NEARBY', `${S.city || S.country} 다른 학교 ${X}과외`, '', `<div class="x-chips2">${others.map(p => `<a href="/school/${p.slug}/${k}.html">${esc(p.nm)} ${X}과외 · ${esc(p.byGroup[k][0][1])}${p.byGroup[k].length > 1 ? ' 외 ' + (p.byGroup[k].length - 1) : ''}</a>`).join('')}</div>`, true) : '';
  const sib = SUBS.filter(([kk]) => kk !== k && (S.byGroup[kk] || []).length);
  const secK = sec('KEYWORDS', `${S.nm} ${X} 수업 범위`, '학교 과목 이름 하나하나를 수업 단위로 잡아요.', `<div class="x-chips2">${L.map(([p, c]) => `<span>${esc(S.nm)} ${esc(c)} 과외</span>`).join('')}${sib.map(([kk, l]) => `<a href="/school/${S.slug}/${kk}.html">${esc(S.nm)} ${l}과외 →</a>`).join('')}</div>`);
  const faq = [[`${S.nm} ${jo(X, '은', '는')} 어떤 과목이 있어요?`, `${L.length > 6 ? L.map(x => x[1]).slice(0, 6).join(', ') + ' 등이에요' : L.map(x => x[1]).join(', ') + '가 있어요'}.`]];
  if (byP['IB DP']) faq.push(pick([[`${S.nm} IB ${X} IA도 같이 봐요?`, `${byP['IB DP'][0]} IA는 주제 잡기와 구조, 선생님 피드백 반영까지 같이 봐요. 글은 학생이 직접 써요(IB 학업 윤리 규정).`], [`${S.nm} ${X} 내부평가는 어떻게 준비해요?`, `${S.nm} 과목표의 ${byP['IB DP'].length}개 IB ${X} 과목 중 학생이 듣는 과목 기준으로 IA 주제부터 정해요. 대신 써 주지는 않아요.`]], S.slug + k));
  if (byP['AP']) faq.push([`${S.nm} AP ${X} 시험은 언제예요?`, 'AP 시험은 매년 5월 College Board 일정으로 치러요. 학교 수업 진도에 맞춰 3~4월부터 기출 위주로 정리해요.']);
  if (byP['IGCSE'] || byP['A Level']) faq.push([`${S.nm} ${X} IGCSE·A Level 준비는 어떻게 해요?`, '학교가 쓰는 시험 기관(Cambridge·Edexcel 등)의 기출과 채점 기준에 맞춰 준비해요.']);
  if (og.length) faq.push([`${S.nm}에서 ${X} 말고 다른 과목도 같이 봐줄 수 있어요?`, `${og.slice(0, 2).map(([kk, l]) => l + '(' + S.byGroup[kk][0][1] + ' 등)').join(', ')}도 같은 방식으로 수업해요.`]);
  else faq.push([`${S.nm} ${X}과외는 온라인으로 해요?`, `네, 1:1 화상 수업이고 ${S.city || S.country} 시간대에 맞춰요.`]);
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 과외</a> › <a href="/school/${S.slug}.html">${esc(S.nm)}</a> › ${X}`, `${esc(S.city || S.country)} · ${esc(S.nm)} ${X}`, `${esc(S.nm)} ${X}과외<br><em>${esc(L[0][1])}</em>`, lead, T(S.nm + ' ' + X + ' 과외'), `${esc(S.nm)} ${X} 상담 →`, [`${esc(S.nm)} ${X} 메모`, Object.entries(byP).map(([p, l]) => [p, l.length + '과목'])], sib.length ? `<a class="x-btn s" href="/school/${S.slug}/${sib[0][0]}.html">${esc(S.nm)} ${sib[0][1]}과외</a>` : '')}
${secA}${pick([[secO, secF, secK], [secF, secO, secK], [secK, secO, secF]], S.slug, 9).join('')}${secB}${faqHtml(faq.slice(0, 5), `${esc(S.nm)} ${X}과외 자주 묻는 질문`)}${endBlk(`${esc(S.nm)} ${X}, 학교 과목 그대로 준비해요`, S.nm + ' ' + X + ' 과외', '과외 상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko} ${X}과외: ${L.map(x => x[1]).slice(0, 4).join(', ')}. 학교 공식 과목표 기준 1:1 온라인.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 5)), crumbLd(o.origin, [['학교별 과외', 'schools.html'], [S.nm, 'school/' + S.slug + '.html'], [X, file]])] };
};

/* ───────── intlschool.co.kr : 입학·전학 ───────── */
const TESTD = [[/MAP/i, 'MAP Growth', '컴퓨터 적응형 수학·읽기 시험'], [/WIDA|MODEL|ACCESS/i, 'WIDA', '영어 4영역(듣기·말하기·읽기·쓰기) 수준 평가'], [/CAT4|CAT 4|cognitive/i, 'CAT4', '언어·수리·비언어·공간 추론 인지 검사'], [/ISEB|pretest/i, 'ISEB Pre-Test', '영국식 사립학교 입학 적성 시험'], [/interview|면접/i, '면접', '학생(·학부모) 면담'], [/writing|essay|에세이|작문/i, '작문', '영어 글쓰기 샘플'], [/math|수학/i, '수학 평가', '학교 자체 수학 시험'], [/english|reading|영어/i, '영어 평가', '학교 자체 영어 평가'], [/report|transcript|성적/i, '성적표', '이전 학교 성적 서류'], [/recommend|reference|추천/i, '추천서', '이전 학교 교사 추천서']];
const testRows = (tests) => { const out = []; for (const t of tests) { const m = TESTD.find(([re]) => re.test(t)); out.push([esc(t), m ? m[2] : '학교 안내 참고']); } return out; };
const intlSchool = (S, ctx, o) => {
  const file = 'school/' + S.slug + '.html';
  const title = pick([
    `${S.ko} 입학 | 입학 평가·나이 기준·EAL·전학 준비 | ${o.siteName}`,
    `${S.nm} 입학 준비 | ${S.tests.length ? S.tests.slice(0, 2).join('·') + ' 평가' : '지원 절차'}·학년 배정 | ${o.siteName}`,
    `${S.nm} 입학·전학 가이드 | ${S.city || S.country} ${S.yearStart ? S.yearStart + ' 학년 시작' : '지원 절차'} | ${o.siteName}`,
  ], S.slug);
  const lead = [S.yearStart ? `${jo(S.ko, '은', '는')} 새 학년이 ${esc(S.yearStart)}에 시작해요.` : `${S.ko} 입학 준비를 학교 공식 안내로 정리했어요.`, S.tests.length ? `입학 때 ${esc(S.tests.slice(0, 3).join(', '))}${S.tests.length > 3 ? ' 등' : ''}을 봐요.` : '', S.eal ? '영어 지원 과정이 있어요.' : ''].filter(Boolean).join(' ');
  const secA = S.steps.length ? sec('STEPS', `${S.nm} 지원 순서`, `학교 입학 안내에 적힌 ${S.steps.length}단계예요.`, `<ol class="x-notes">${S.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${S.fee ? `<p class="x-src">지원비: ${esc(S.fee)} · ${link(sv(S.raw.application_fee), '출처')}</p>` : ''}`) : '';
  const secB = S.tests.length ? sec('ASSESSMENT', `${S.nm} 입학 평가`, '평가 이름은 학교 표기 그대로예요.', tbl(['평가', '무엇을 보나'], testRows(S.tests)) + `<p class="x-src">${link(sv(S.raw.admission_tests), '학교 입학 평가 안내')}</p>`, true) : '';
  const secC = S.cutoff || S.yearStart ? sec('AGE & GRADE', `${S.nm} 나이·학년 기준`, '학년 배정은 생일 기준일로 정해요. 한국 학년과 다를 수 있어요.', `<ul class="x-notes">${[S.cutoff ? `<li><b>생일 기준</b> ${esc(S.cutoff)} · ${link(sv(S.raw.age_cutoff), '출처')}</li>` : '', S.yearStart ? `<li><b>학년 시작</b> ${esc(S.yearStart)}</li>` : '', S.grades ? `<li><b>학년 범위</b> ${esc(S.grades)}</li>` : ''].join('')}</ul>`) : '';
  const secD = S.eal || S.langp ? sec('ENGLISH SUPPORT', `${S.nm} 영어 지원(EAL)`, '', `<ul class="x-notes">${[S.eal ? `<li>${esc(S.eal)} · ${link(sv(S.raw.eal), '출처')}</li>` : '', S.langp ? `<li><b>언어 수업</b> ${esc(S.langp)}</li>` : ''].join('')}</ul>`, true) : '';
  const secE = S.knote ? sec('ELIGIBILITY', `한국 학생 ${S.nm} 입학 자격`, '', `<p>${esc(S.knote)}</p><p class="x-src">${link(sv(S.raw.korean_note), '출처')}</p>`) : '';
  const pe = peersOf(ctx, S).filter(p => p.tests.length || p.yearStart || p.eal);
  const secF = pe.length ? sec('COMPARE', `${S.city || S.country} 다른 학교 입학 비교`, '', tbl(['학교', '학년 시작', '입학 평가', '영어 지원'], pe.map(p => [`<a href="/school/${p.slug}.html">${esc(p.nm)}</a>`, esc(p.yearStart || '-'), esc(p.tests.slice(0, 3).join(', ') || '-'), p.eal ? '있음' : '-'])), true) : '';
  const faq = [];
  if (S.tests.length) faq.push([`${S.nm} 입학시험은 뭐예요?`, `${esc(S.tests.join(', '))}이에요. 학교 공식 입학 안내 기준이에요.`]);
  if (S.cutoff) faq.push([`${jo(S.nm, '은', '는')} 생일로 학년을 어떻게 정해요?`, esc(S.cutoff)]);
  if (S.eal) faq.push([`영어를 잘 못해도 ${S.nm}에 들어갈 수 있어요?`, esc(S.eal)]);
  if (S.knote) faq.push([`한국 학생이 ${S.nm}에 지원할 때 확인할 조건은?`, esc(S.knote)]);
  if (S.fee) faq.push([`${S.nm} 지원비는 얼마예요?`, `${esc(S.fee)}예요. 학교 공지 기준이고 바뀔 수 있어요.`]);
  if (S.yearStart) faq.push([`${S.nm}에 학기 중간에 전학할 수 있어요?`, `새 학년은 ${esc(S.yearStart)}에 시작해요. 학기 중 입학 가능 여부와 자리는 학교 입학처에 확인해야 해요.`]);
  const ld = [['학교별 입학 가이드', 'schools.html'], [S.nm, file]];
  const box = [S.yearStart ? ['학년 시작', esc(S.yearStart)] : null, S.tests.length ? ['입학 평가', esc(S.tests.slice(0, 3).join(', '))] : null, S.eal ? ['영어 지원', '있음'] : null, S.fee ? ['지원비', esc(S.fee)] : null];
  const body = `<div class="x-sp">${hero(`<a href="/schools.html">학교별 입학 가이드</a> › ${esc(S.country)} › ${esc(S.nm)}`, `${esc(S.city || S.country)} · 입학·전학`, `${esc(S.nm)} 입학,<br><em>무엇을 준비하나요</em>`, lead, T(S.nm + ' 입학 상담'), `${esc(S.nm)} 입학 상담 →`, [`${esc(S.nm)} 입학 메모`, box])}
${pick([[secB, secA, secC], [secA, secB, secC], [secC, secB, secA]], S.slug, 5).join('\n')}${secD}${secE}${secF}
${faqHtml(faq.slice(0, 5), `${esc(S.nm)} 입학 Q&amp;A`, 'Q&amp;A')}${srcList(S, 5)}
${endBlk(`${esc(S.nm)} 입학, 평가부터 같이 준비해요`, S.nm + ' 입학 상담', '입학 상담 신청 →')}</div>`;
  return { file, path: '/' + file, cls: 'x-home', title, desc: `${S.ko} 입학 가이드: ${[S.yearStart ? '학년 시작 ' + S.yearStart : '', S.tests.length ? '입학 평가 ' + S.tests.slice(0, 3).join('·') : '', S.eal ? 'EAL 영어 지원' : ''].filter(Boolean).join(', ')}. 학교 공식 안내 기준.`.slice(0, 160), body, jsonld: [faqLd(faq.slice(0, 5)), crumbLd(o.origin, ld)] };
};

/* 허브 /schools.html */
const hub = (key, ctx, o, L, href, cols, row, title, h1, lead, note) => {
  const byC = {}; for (const S of L) (byC[S.country] ||= []).push(S);
  const order = Object.entries(byC).sort((a, b) => (a[0] === '한국' ? -1 : b[0] === '한국' ? 1 : b[1].length - a[1].length));
  const blocks = order.map(([c, l]) => sec(key === 'kukje' ? `<a href="/country/${cslug(c)}.html">${esc(c)} →</a>` : 'COUNTRY', `${esc(c)} ${l.length}곳`, '', tbl(cols, l.map(row))));
  const body = `<div class="x-sp">${hero(h1.crumb, h1.eye, h1.h, lead, T(h1.topic), h1.cta, [h1.boxT, order.slice(0, 6).map(([c, l]) => [c, l.length + '곳'])])}${blocks.join('\n')}${note || ''}</div>`;
  return { file: 'schools.html', path: '/schools.html', cls: 'x-home', title, desc: lead.slice(0, 160), body, jsonld: [crumbLd(o.origin, [[h1.eye, 'schools.html']])] };
};

const ORIG = (key) => ({ origin: SITES[key].origin || ('https://' + SITES[key].domain), siteName: SITES[key].name });
const build = async (key) => {
  const ctx = await load(); const o = ORIG(key); const pages = [];
  if (key === 'kukje') {
    const L = ctx.L;
    for (const S of L) if (!S.old) pages.push(kukjeSchool(S, ctx, o));
    for (const [c, l] of Object.entries(ctx.byCountry)) pages.push(kukjeCountry(c, l, ctx, o));
    pages.push(hub(key, ctx, o, L, null, ['학교', '도시', '프로그램', '학년'], (p) => [`<a href="${p.old ? '/korea/' + p.old + '.html' : '/school/' + p.slug + '.html'}"><b>${esc(p.ko)}</b></a>`, esc(p.city || '-'), esc(progTxt(p) || '-'), esc(p.grades || '-')],
      `국제학교 찾기 | 한국·해외 국제학교 ${L.length}곳 커리큘럼·학년 | ${o.siteName}`, { crumb: '국제학교 찾기', eye: '국제학교 찾기', h: `국제학교 ${L.length}곳,<br><em>나라별로 찾기</em>`, topic: '국제학교 선택 상담', cta: '학교 선택 상담 →', boxT: '나라별 학교 수' },
      `한국과 해외에서 한국 학생이 많이 찾는 국제학교 ${L.length}곳을 학교 공식 자료로 정리했어요. 학교를 누르면 커리큘럼, 학년, 개교 연도, 같은 도시 학교 비교가 나와요.`));
  } else if (key === 'ontutor') {
    const L = ctx.L.filter(S => S.progs.some(p => /IB|AP|IGCSE|A Level/.test(p)));
    for (const S of L) { pages.push(ontutorSchool(S, ctx, o)); for (const [k] of SUBS) { const p = ontutorSub(S, k, ctx, o); if (p) pages.push(p); } }
    pages.push(hub(key, ctx, o, L, null, ['학교', '과정', '과목 과외'], (p) => [`<a href="/school/${p.slug}.html"><b>${esc(p.nm)}</b></a> <small>${esc(p.city || '')}</small>`, esc(p.progs.filter(x => /IB|AP|IGCSE|A Level/.test(x)).join('·')), SUBS.filter(([k]) => (p.byGroup[k] || []).length).map(([k, l]) => `<a href="/school/${p.slug}/${k}.html">${l}</a>`).join(' · ') || '-'],
      `학교별 IB·AP 과외 | 국제학교 ${L.length}곳 개설 과목 기준 | ${o.siteName}`, { crumb: '학교별 과외', eye: '학교별 과외', h: `우리 학교 과목 그대로,<br><em>학교별 IB·AP 과외</em>`, topic: '학교별 과외 상담', cta: '과외 상담 →', boxT: '나라별 학교 수' },
      `IB·AP·IGCSE·A Level을 운영하는 국제학교 ${L.length}곳의 개설 과목을 학교 공식 자료로 정리했어요. 학교와 과목을 고르면 그 과목 이름 그대로 1:1 수업 범위를 잡아요.`));
  } else if (key === 'intl') {
    const L = ctx.L.filter(S => S.tests.length || S.steps.length || S.yearStart || S.eal || S.knote || S.cutoff);
    for (const S of L) pages.push(intlSchool(S, ctx, o));
    pages.push(hub(key, ctx, o, L, null, ['학교', '학년 시작', '입학 평가', '영어 지원'], (p) => [`<a href="/school/${p.slug}.html"><b>${esc(p.nm)}</b></a> <small>${esc(p.city || '')}</small>`, esc(p.yearStart || '-'), esc(p.tests.slice(0, 3).join(', ') || '-'), p.eal ? '있음' : '-'],
      `학교별 입학 가이드 | 국제학교 ${L.length}곳 입학 평가·나이 기준·EAL | ${o.siteName}`, { crumb: '학교별 입학 가이드', eye: '학교별 입학 가이드', h: `국제학교 ${L.length}곳,<br><em>입학 준비 한눈에</em>`, topic: '국제학교 입학 상담', cta: '입학 상담 →', boxT: '나라별 학교 수' },
      `국제학교 ${L.length}곳의 입학 평가, 생일 기준, 학년 시작 월, 영어 지원(EAL), 한국 학생 입학 자격을 학교 공식 입학 안내로 정리했어요.`));
  }
  return pages;
};

const PREP = {};
const prepare = async () => { for (const k of ['kukje', 'ontutor', 'intl']) PREP[k] = await build(k); return Object.fromEntries(Object.entries(PREP).map(([k, v]) => [k, v.length])); };
// 메뉴에 학교 찾기 추가 + 페이지 합치기
const NAVADD = { kukje: ['/schools.html', '국제학교 찾기'], ontutor: ['/schools.html', '학교별 과외'], intl: ['/schools.html', '학교별 입학'] };
const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  const add = PREP[s.key];
  if (!add || !add.length) return _ws(s, pages, css);
  if (Array.isArray(s.nav) && !s.nav.some(n => n[0] === NAVADD[s.key][0])) s = Object.assign({}, s, { nav: [s.nav[0], NAVADD[s.key]].concat(s.nav.slice(1)) });
  const c = KIT.sites && KIT.sites[s.key]; if (c && Array.isArray(c.nav) && !c.nav.some(n => n[0] === NAVADD[s.key][0])) c.nav = [c.nav[0], NAVADD[s.key]].concat(c.nav.slice(1));
  const have = new Set(pages.map(p => p.path));
  return _ws(s, pages.concat(add.filter(p => !have.has(p.path))), (css || '') + ((globalThis.SCHOOL && SCHOOL.CSS) || '') + '.x-notes li{margin:6px 0}.x-chips2{display:flex;flex-wrap:wrap;gap:8px}.x-chips2 a,.x-chips2 span{display:inline-block;padding:8px 14px;border:1px solid var(--line,#e3e3e3);border-radius:999px;background:#fff;font-size:14px;line-height:1.4}.x-chips2 a:hover{border-color:var(--brand)}.x-tbl td small{color:var(--sub,#777);margin-left:4px}');
};
globalThis.INTLSCH = { load, prepare, build, PREP };
})();
