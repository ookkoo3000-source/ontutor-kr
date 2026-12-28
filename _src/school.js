globalThis.KND = (S) => S.kind === '고등학교' ? '고등학교' : '중학교';
globalThis.LVS = (S) => S.kind === '고등학교' ? '고등' : '중등';
globalThis.RATEO = (S) => RATE_K12.online[S.kind === '고등학교' ? 2 : 1];
globalThis.RATEV = (S) => RATE_K12.visit[S.kind === '고등학교' ? 2 : 1];
globalThis.GL = (S) => S.gl || S.gu.split(' ').pop();
globalThis.GLF = (S) => S.glf || (S.sido.replace(/특별시|광역시|특별자치도|특별자치시/, '') + ' ' + S.gu.split(' ').pop());
/* school.js — 학교별 과외 페이지 자동 생성 (나이스 교육정보 개방 포털 데이터), 2026-12-26 시범
   원칙: 학교마다 실제 데이터로 문장이 갈린다. 동의어 바꾸기 금지. 데이터 없는 항목은 "없음"이라고 쓰고 지어내지 않는다.
   입력: globalThis.SCHOOL_DATA = { code: {...} }  (data/school-pilot.json 형식)
   사용: KIT.sites.<site>.extraPages 에 SCHOOL.pages(site) 를 넣는다 (SCHOOL_PILOT 일 때만). */
(() => {
const { SRC, f, T, svg, IC } = KIT;
const NEIS = 'https://open.neis.go.kr/';
const COMMON = new Set(['국어', '수학', '영어', '과학', '사회', '역사', '도덕', '기술·가정', '정보', '체육', '음악', '미술']);
const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const pick = (arr, seed, salt = 0) => arr[(hash(seed) + salt) % arr.length];
const md = (d) => +d.slice(4, 6) + '월 ' + +d.slice(6) + '일';
const wkOf = (d) => { const day = +d.slice(6); return ['첫째', '둘째', '셋째', '넷째', '다섯째'][Math.min(4, Math.floor((day - 1) / 7))] + ' 주'; };
const minus = (d, n) => { const t = new Date(d.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3T00:00:00Z')); t.setUTCDate(t.getUTCDate() - n); return (t.getUTCMonth() + 1) + '월 ' + t.getUTCDate() + '일'; };
const slug = (S) => (S.eng || (S.kind === '고등학교' ? 'high school' : 'middle school')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + S.code;
const shortName = (n) => n.replace(/여자고등학교$/, '여고').replace(/여자중학교$/, '여중').replace(/고등학교$/, '고').replace(/중학교$/, '중').replace(/학교$/, '');           // 대치중학교 → 대치중
const jo = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); };
const gender = (c) => c === '남' ? '남학교' : c === '여' ? '여학교' : '남녀공학';

/* 시험 일정 → 회차별로 묶기 */
const examGroups = (S) => {
  const g = []; for (const [d, n] of S.exams) { const key = n.replace(/\s+/g, ''); const last = g[g.length - 1]; const dd = (a, b) => (new Date(a.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) - new Date(b.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'))) / 864e5;
    if (last && last.n === key && dd(d, last.end) <= 7) last.end = d; else g.push({ n: key, label: n, start: d, end: d }); }
  return g.map(x => Object.assign(x, { sem: +x.start.slice(4, 6) >= 3 && +x.start.slice(4, 6) <= 8 ? 1 : 2, kind: /중간/.test(x.n) ? '중간고사' : '기말고사', grades: (x.label.match(/\(([^)]+)\)/) || [])[1] || '학년 표시 없음' }));
};

/* 학교 데이터 → 문장 재료 */
const facts = (S) => {
  const total = Object.values(S.byG).reduce((a, b) => a + b, 0);
  const yrs = 2026 - +S.opened.slice(0, 4);
  const ex = examGroups(S);
  const el = [...new Set(Object.values(S.subs).flat())].filter(x => !COMMON.has(x) && !/활동|휴업|추석|개천|공휴|한글날|보강|설날|성탄|어린이|현충|광복|선거/.test(x));
  const g1 = ex.filter(x => /1/.test(x.grades) || x.grades === '학년 표시 없음');
  const g3late = ex.find(x => x.sem === 2 && x.kind === '기말고사' && /^3/.test(x.grades));
  const g12late = (S.fin && ex.find(x => x.start === S.fin)) || ex.find(x => x.sem === 2 && x.kind === '기말고사' && x.grades !== '3학년' && !/^3/.test(x.grades) && +x.start.slice(4) >= 1115) || null;
  const g2n = ex.filter(x => x.grades === '학년 표시 없음' || /2/.test(x.grades)).length;
  const w = S.week || {}; const hw = !!(w['국어'] && w['수학'] && w['영어']);
  return { total, yrs, ex, el, g1, g3late, g12late, g2n, w, hw, sn: shortName(S.name) };
};

/* 제목·설명·H1: 틀 여러 개를 학교 코드로 고르고, 칸은 데이터로 채운다 */
const titleOf = (S, F, site) => {
  const lastEnd = F.ex.filter(x => x.sem === 2 && x.kind === '기말고사').pop();
  const hint = lastEnd ? `2학기 기말 ${+lastEnd.start.slice(4, 6)}월 ${+lastEnd.start.slice(6) <= 10 ? '초' : +lastEnd.start.slice(6) <= 20 ? '중순' : '말'}` : '학교 평가계획';
  const T0 = [
    `${F.sn} 수학과외·영어과외·국어과외 | ${GL(S)} ${KND(S)} 내신 1:1 화상 | ${site}`,
    `${F.sn} 과외 | ${hint} 일정 맞춘 국어·수학·영어 1:1 | ${site}`,
    `${GL(S)} ${F.sn} 내신 과외 | 주당 수업 시간·시험 기간 정리 | ${site}`,
    `${F.sn} 국어·영어·수학 과외 | ${S.fond} ${gender(S.coedu)} ${F.total}학급 맞춤 1:1 | ${site}`,
  ];
  const T = T0.filter((t, i) => !(i === 2 && !F.hw) && !(i === 3 && !F.total) && !(i === 1 && !lastEnd));
  return S.dupName ? (T.find(t => t.includes(GL(S))) || T0[0]) : pick(T, S.code);
};
const descOf = (S, F) => {
  const ex = F.ex.length ? `2026학년도 2학년 정기고사 ${F.g2n}회(마지막 ${md(F.ex.filter(x => x.grades === '학년 표시 없음' || /2/.test(x.grades)).pop()?.start || F.ex[F.ex.length - 1].start)})` : '나이스에 시험 일정이 올라와 있지 않은 학교';
  return `${S.name}(${GL(S)}, ${S.fond}·${gender(S.coedu)}${F.total ? ', ' + F.total + '학급' : ''}) 국어·수학·영어 1:1 화상과외. ${ex}${F.hw ? `, 2학년 주당 국어 ${F.w['국어']}·수학 ${F.w['수학']}·영어 ${F.w['영어']}시간` : ''}을 나이스 자료로 정리했어요.`;
};
const h1Of = (S, F) => pick(F.ex.length ? [
  `${S.name}<br><em>국어·수학·영어 과외</em>,<br>학교 일정에 맞춰요`,
  `${F.sn} 내신,<br><em>시험 기간부터</em><br>거꾸로 준비해요`,
  `${S.name} 학생을 위한<br><em>1:1 화상과외</em>`,
  `${F.sn} 시험,<br><em>날짜를 알고</em><br>미리 준비해요`,
  `${GL(S)} ${F.sn},<br><em>우리 학교 진도</em>에<br>맞춘 1:1 수업`,
] : [
  `${S.name} 학생을 위한<br><em>1:1 화상과외</em>`,
  `${GL(S)} ${F.sn},<br><em>우리 학교 진도</em>에<br>맞춘 1:1 수업`,
  `${F.sn} 국어·수학·영어,<br><em>시간표에 맞춰</em><br>매주 따라가요`,
], S.code, 3);

/* 첫 문단: 그 학교에서 가장 눈에 띄는 데이터 하나로 시작 */
const leadOf = (S, F) => {
  const c = [];
  if (F.g3late && F.g12late) { const gap = Math.round((new Date(F.g12late.start.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) - new Date(F.g3late.start.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'))) / 864e5 / 7); c.push(`${S.name} 3학년 2학기 기말고사는 ${md(F.g3late.start)}로, 1·2학년보다 약 ${gap}주 빨라요.`); }
  if (!F.ex.length) c.push(`${S.name}는 나이스 학사일정에 시험 일정을 올리지 않아서, 학교 홈페이지 공지와 평가계획을 직접 확인하고 맞춰야 해요.`);
  if (F.w['국어'] > F.w['수학']) c.push(`2학년은 국어를 주 ${F.w['국어']}시간으로 수학(${F.w['수학']}시간)보다 많이 배워요.`);
  if (F.w['영어'] >= 4) c.push(`2학년 영어가 주 ${F.w['영어']}시간이라 수학·과학과 같은 비중이에요.`);
  c.push(`${S.gu} ${S.fond} ${gender(S.coedu)}${F.total ? ', ' + F.total + '학급' : ''} 학교예요.`);
  return c.slice(0, 2).join(' ') + '';
};

/* 섹션들 */
const secOverview = (S, F) => `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SCHOOL</span><h2>${F.sn} 한눈에</h2></div>
<div class="x-kv"><div><small>설립·구분</small><b>${S.fond}</b><p>${gender(S.coedu)}</p></div><div><small>학급 수</small><b>${F.total ? F.total + '학급' : '-'}</b><p>${Object.entries(S.byG).map(([g, n]) => g + '학년 ' + n).join(' · ')}</p></div><div><small>위치</small><b>${GL(S)}</b><p>${S.office.replace(/^.*교육청/, '')}</p></div><div><small>개교</small><b>${S.opened.slice(0, 4)}년</b><p>올해로 ${F.yrs}년째</p></div></div>
${S.hp ? `<p class="x-src">${SRC(S.hp.startsWith('http') ? S.hp : 'http://' + S.hp, S.name + ' 홈페이지')}</p>` : ''}</div></section>`;

const secExams = (S, F) => {
  if (!F.ex.length) return `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>EXAMS</span><h2>${F.sn} 시험 일정</h2><p>${S.name}는 나이스 학사일정에 정기고사 날짜를 올리지 않았어요(2026학년도 기준, 등록된 일정 ${S.evCount}건). 시험 날짜는 학교 홈페이지 학사일정이나 가정통신문으로 확인하세요. 상담 때 받은 날짜를 기준으로 준비 일정을 짜 드려요.</p></div></div></section>`;
  const xd = (x) => (S.exams || []).filter(([d, n]) => n.replace(/\s+/g, '') === x.n && d >= x.start && d <= x.end).length || 1;
  const rows = F.ex.map(x => [x.sem + '학기', x.kind, x.grades === '학년 표시 없음' ? '전 학년' : x.grades, md(x.start) + (x.end !== x.start ? ' ~ ' + md(x.end) : '') + ' (' + xd(x) + '일)', minus(x.start, 21) + '부터']);
  const totD = new Set((S.exams || []).map(e => e[0])).size;
  const notes = [];
  const sem1 = F.ex.filter(x => x.sem === 1); if (sem1.length && sem1.every(x => !/1/.test(x.grades) && x.grades !== '학년 표시 없음')) { const f1 = F.ex.find(x => x.sem === 2 && (/1/.test(x.grades) || x.grades === '학년 표시 없음')); notes.push('1학년은 1학기 정기고사가 나이스 일정에 없어요.' + (f1 ? ` 첫 정기고사는 2학기 ${md(f1.start)}이에요.` : '')); }
  if (!F.ex.some(x => x.sem === 1 && x.kind === '중간고사')) notes.push('1학기 중간고사는 나이스 일정에 없어요. 학교 평가계획으로 확인하세요.');
  if (F.g3late) notes.push(`3학년 2학기 기말이 ${md(F.g3late.start)}이라 3학년은 9월부터 준비를 시작해야 해요.`);
  return `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>EXAMS</span><h2>${F.sn} 2026학년도 시험 일정</h2><p>${vacLine(S) ? vacLine(S) + '. ' : ''}정기고사 ${F.ex.length}회, 시험 보는 날은 1년에 모두 ${totD}일이에요.</p></div>
<div class="x-tw"><table class="x-tbl"><thead><tr><th>학기</th><th>시험</th><th>대상</th><th>날짜</th><th>3주 전</th></tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
${notes.length ? `<ul class="x-notes">${notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}
</div></section>`;
};

const secHours = (S, F) => {
  if (!F.hw) return '';
  const H = S.hours || { 2: F.w }, subs = ['국어', '수학', '영어', '과학', '사회', '역사', '기술·가정', '정보'].filter(k => [1, 2, 3].some(g => (H[g] || {})[k]));
  const chg = []; for (const k of ['국어', '수학', '영어', '과학']) { const v = [1, 2, 3].map(g => (H[g] || {})[k] || 0); if (v[0] && v[2] && v[0] !== v[2]) chg.push(`${jo(k, '은', '는')} ${v[0]}→${v[2]}시간`); }
  const g2e = Object.entries(H[2] || {}), g2max = Math.max(...g2e.map(x => x[1])), g2tops = g2e.filter(x => x[1] === g2max).map(x => x[0]);
  return `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>TIMETABLE</span><h2>${F.sn} 학년별 주당 수업 시간</h2><p>${chg.length ? '1학년에서 3학년으로 가며 ' + chg.join(', ') + '.' : '국어·수학·영어 시간이 세 학년 모두 같아요.'} 2학년은 ${jo(g2tops.join('·'), '이', '가')}${g2tops.length > 1 ? ' 나란히' : ''} 주 ${g2max}시간으로 가장 많아요.</p></div>
<div class="x-tw"><table class="x-tbl"><thead><tr><th>주당 시간</th><th>1학년</th><th>2학년</th><th>3학년</th></tr></thead><tbody>${subs.map(k => `<tr><td>${k}</td>${[1, 2, 3].map(g => `<td>${(H[g] || {})[k] || '-'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
${F.el.length ? `<p class="x-note" style="margin-top:16px"><b>학교 선택 과목:</b> ${F.el.join(', ')}</p>` : ''}
<p class="x-src">2학기 9~10월, 각 학년 1반 기준</p></div></section>`;
};

const secSubjects = (S, F) => {
  const last = F.g12late || F.ex.filter(x => x.kind === '기말고사').pop();
  const when = last ? `${md(last.start)} 기말 기준이면 ${minus(last.start, 28)}부터 개념, ${minus(last.start, 14)}부터 기출 형식으로` : '학교가 알려 준 시험 날짜 4주 전부터 개념, 2주 전부터 기출 형식으로';
  const card = (sub, body) => `<div class="x-fact"><h3>${sub} 과외${F.w[sub] ? ' · 주 ' + F.w[sub] + '시간' : ''}</h3><p>${body}</p></div>`;
  if (!F.hw) return `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>BY SUBJECT</span><h2>${F.sn} 국어·수학·영어, 이렇게 준비해요</h2><p>${S.name}는 나이스에 2학기 시간표가 없어요. 첫 상담 때 시간표와 교과서를 받아 진도를 맞춰요.</p></div><div class="x-facts">${card('수학', `${when} 준비해요.`)}${card('영어', '교과서 본문과 문법 단원을 학교 진도 순서로 정리해요.')}${card('국어', '교과서 작품과 문법 단원을 나눠서 준비해요.')}</div></div></section>`;
  return `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>BY SUBJECT</span><h2>${F.sn} 국어·수학·영어, 이렇게 준비해요</h2><p>${F.sn} 2학년 기준 국어 ${F.w['국어']}, 수학 ${F.w['수학']}, 영어 ${F.w['영어']}시간이에요.</p></div>
<div class="x-facts">
${card('수학', `${when} 준비해요.${(S.hours || {})[1]?.['수학'] && (S.hours || {})[3]?.['수학'] ? ` 1학년 주 ${S.hours[1]['수학']}시간, 3학년 주 ${S.hours[3]['수학']}시간이에요.` : ''}`)}
${card('영어', `${F.w['영어'] >= 4 ? '시간이 많은 만큼 범위도 넓어서 본문 암기보다 문법 정리를 먼저 해요.' : '범위가 좁은 대신 서술형 문장 쓰기 비중을 확인해요.'}${(() => { const m = F.ex.find(x => x.sem === 2 && x.kind === '중간고사'); return m ? ` 2학기 중간은 ${md(m.start)}이었어요.` : ''; })()}`)}
${card('국어', `${F.w['국어'] > F.w['수학'] ? '수학보다 시간이 많아 다루는 작품도 많아요. 갈래별로 묶어서 정리해요.' : F.w['국어'] === F.w['수학'] ? '수학과 같은 비중이라 교과서 작품과 문법 단원을 나눠서 준비해요.' : '시간이 적은 만큼 시험 직전 몰아서 하지 않게 단원마다 정리해요.'}`)}
</div></div></section>`;
};

const secEvents = (S, F) => {
  const EV0 = (S.evs || []).filter(e => !/개학|입학|종업|방학|재량휴업|수능|수학능력|학력평가|대체공휴|휴업/.test(e[1])); const E = (EV0.filter(e => /체육|축제|예술제|한마당|수학여행|테마|수련|현장체험|교류|발표|합창|스포츠|졸업|캠프|박람회|토론|과학|독서|공개|총회/.test(e[1])).length >= 4 ? EV0.filter(e => /체육|축제|예술제|한마당|수학여행|테마|수련|현장체험|교류|발표|합창|스포츠|졸업|캠프|박람회|토론|과학|독서|공개|총회/.test(e[1])) : EV0).slice(0, 9); if (E.length < 3) return '';
  const trip = E.find(e => /수학여행|수련/.test(e[1])), sport = E.find(e => /체육|스포츠/.test(e[1])), fest = E.find(e => /축제|한마당|예술제|축전/.test(e[1]));
  const line = [trip ? `${trip[1]}은 ${md(trip[0])}` : '', sport ? `${sport[1]}는 ${md(sport[0])}` : '', fest ? `${fest[1]}는 ${md(fest[0])}` : ''].filter(Boolean).join(', ');
  return `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>CALENDAR</span><h2>${F.sn} 2026학년도 주요 행사</h2><p>${line ? line + '였어요. ' : ''}${S.days ? '재량휴업일은 ' + S.days + '일이에요. ' : ''}등록된 일정은 모두 ${S.evCount}건이에요.</p></div>
<div class="x-tw"><table class="x-tbl"><thead><tr><th>날짜</th><th>행사</th></tr></thead><tbody>${E.map(e => `<tr><td>${md(e[0])}</td><td>${e[1]}</td></tr>`).join('')}</tbody></table></div></div></section>`;
};

const secNear = (S, F, opt = {}) => {
  const nm = (p) => opt.href && p.code !== S.code ? `<a href="${opt.href(p.code)}">${p.name.replace(/학교$/, '')}</a>` : p.name.replace(/학교$/, '');
  const P = S.peerStat || {}, gname = GL(S), w = (S.peers || []).filter(p => p.fin).sort((a, b) => a.fin.localeCompare(b.fin));
  if (!w.length) return `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>NEARBY</span><h2>${gname} ${KND(S)} ${(S.peers || []).length}곳</h2><p>${gname} ${KND(S)}는 나이스에 2학기 기말 날짜를 올린 곳이 없어요(${(S.peers || []).length}곳 중 0곳). 이 지역은 학교 홈페이지 공지로 시험 날짜를 확인해야 해요.</p></div>
<div class="x-chips2">${(S.peers || []).filter(p => p.code !== S.code).slice(0, 8).map(p => `<span>${nm(p)}</span>`).join('')}</div></div></section>`;
  const own = w.find(p => p.code === S.code);
  const pos = !own ? `${S.name}는 2학기 기말 날짜가 나이스에 없어요.` : P.later === 0 ? `${jo(F.sn, '은', '는')} ${gname}에서 2학기 기말이 가장 늦은 학교예요(${md(own.fin)}). 가장 빠른 학교보다 ${Math.round((new Date(own.fin.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) - new Date(P.first.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'))) / 864e5)}일 늦어요.` : P.earlier === 0 ? `${jo(F.sn, '은', '는')} ${gname}에서 2학기 기말이 가장 빠른 편이에요(${md(own.fin)}).` : `${F.sn}보다 먼저 기말을 본 학교는 ${P.earlier}곳, 같은 날 시작한 학교는 ${P.sameDay - 1}곳, 늦게 본 학교는 ${P.later}곳이에요.`;
  return `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>NEARBY</span><h2>${gname} ${KND(S)} 2학기 기말 비교</h2><p>${gname} ${KND(S)} ${P.total}곳 중 ${P.withFin}곳이 나이스에 1·2학년 2학기 기말 날짜를 올렸어요. ${pos}</p></div>
<div class="x-tw"><table class="x-tbl"><thead><tr><th>학교</th><th>2학기 기말 시작</th><th>${jo(F.sn, '과', '와')} 차이</th></tr></thead><tbody>${(() => { const i = w.findIndex(p => p.code === S.code); if (i < 0) return w.slice(0, 3); const a = Math.max(0, i - 2); return w.slice(a, a + 5); })().map(p => `<tr${p.code === S.code ? ' style="background:#fff3e8;font-weight:700"' : ''}><td>${nm(p)}</td><td>${md(p.fin)}</td><td>${!own || p.code === S.code ? '-' : (() => { const g = Math.round((new Date(p.fin.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')) - new Date(own.fin.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'))) / 864e5); return g === 0 ? '같은 날' : Math.abs(g) + '일 ' + (g > 0 ? '늦음' : '빠름'); })()}</td></tr>`).join('')}</tbody></table></div>
<p class="x-src">3학년만 보는 시험 제외 · ${opt.guHref ? `<a href="${opt.guHref}">${gname} ${KND(S)} ${P.total}곳 전체 보기 →</a>` : `앞뒤 학교만 표시`}</p></div></section>`;
};

const faqOf = (S, F) => {
  const q = [];
  q.push([`${F.sn} 시험은 보통 언제 봐요?`, F.ex.length ? `2026학년도에는 ${F.ex.map(x => `${x.sem}학기 ${x.kind}${x.grades === '학년 표시 없음' ? '' : '(' + x.grades + ')'} ${md(x.start)}`).join(', ')}에 봤어요. 나이스에 학교가 올린 날짜예요.` : `${S.name}는 나이스에 시험 일정을 올리지 않았어요. 학교 홈페이지 학사일정이나 가정통신문을 확인하세요.`]);
  if (F.hw) q.push([`${F.sn} 2학년은 수학을 주 몇 시간 배워요?`, `${F.sn} 2학년은 수학 주 ${F.w['수학']}시간이에요(1학년 ${(S.hours || {})[1]?.['수학'] || '-'}, 3학년 ${(S.hours || {})[3]?.['수학'] || '-'}).`]);
  if (F.el.length) q.push([`${F.sn}에는 어떤 선택 과목이 있어요?`, `${jo(F.el.join(', '), '이', '가')} 있어요.`]);
  if (S.peerStat && S.peerStat.withFin && S.peerStat.rank) q.push([`${GL(S)} 다른 ${KND(S)}보다 시험이 빨라요?`, `2026학년도 2학기 기말(1·2학년) 기준으로 ${GL(S)} ${S.peerStat.withFin}곳 중 ${F.sn}보다 먼저 본 학교가 ${S.peerStat.earlier}곳, 늦게 본 학교가 ${S.peerStat.later}곳이에요.`]);
  if (S.vac && (S.vac.sum || S.vac.win)) q.push([`${F.sn} 방학은 언제예요?`, `2026학년도 ${vacLine(S)}이에요. 방학 동안 다음 학기 진도를 미리 나가요.`]);
  { const e = (S.evs || []).find(e => /수학여행|수련|체육|축제/.test(e[1])); if (e) q.push([`${F.sn} ${e[1].replace(/\(.*\)/, '')}은 언제였어요?`, `2026학년도에는 ${md(e[0])}이었어요. 행사 주간에는 수업 진도를 미리 당겨요.`]); }
  if (q.length < 4) q.push([`${F.sn} 학생도 화상과외를 받을 수 있어요?`, `네. ${GL(S)}에서도 집에서 노트북이나 태블릿으로 1:1 수업을 받아요. ${LVS(S)} 시간당 ${f(RATEO(S))}이에요.`]);
  return q;
};

const vacLine = (S) => { const v = S.vac || {}; const a = []; if (v.sum) a.push('여름방학 ' + md(v.sum[0]) + '~' + md(v.sum[1])); if (v.win) a.push('겨울방학 ' + md(v.win[0]) + '부터'); return a.join(', '); };
const PAGE = (S, site, opt = {}) => {
  const F = facts(S), file = 'school/' + slug(S) + '.html', faq = faqOf(S, F), cta = T(S.name + ' 내신');
  const mids = [secExams(S, F), secHours(S, F), secSubjects(S, F), secEvents(S, F)];
  const ord = pick([[0, 1, 2, 3], [1, 0, 3, 2], [0, 3, 2, 1], [3, 0, 1, 2]], S.code, 2);
  const body = `<div class="x-sp">
<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb">${opt.crumb || `<a href="/">홈</a> › <a href="/${S.kind === '고등학교' ? 'high' : 'middle'}.html">${LVS(S)}</a> › ${GL(S)}`} › ${F.sn}</div>
  <span class="x-eye">${GLF(S)} · ${KND(S)} 1:1 화상과외</span>
  <h1>${h1Of(S, F)}</h1><p class="x-sub">${leadOf(S, F)}</p>
  <div class="x-chips2"><span>${S.fond} ${gender(S.coedu)}</span>${F.total ? `<span>${F.total}학급</span>` : ''}<span>${F.ex.length ? '2학년 정기고사 ' + F.g2n + '회' : '시험 일정 미공개'}</span><span>국어·수학·영어</span></div>
  <div class="x-cta"><a class="x-btn p" href="${cta}"><span>${F.sn} 무료 체험 신청 →</span></a><a class="x-btn s" href="/price.html">수업료 보기</a></div>
  </div>
 <aside class="x-whobox"><h3>${F.sn} 데이터 요약</h3><ul>${[F.g12late ? '1·2학년 2학기 기말 ' + md(F.g12late.start) : '시험 일정 나이스 미공개', F.hw ? '2학년 국·수·영 주 ' + F.w['국어'] + '·' + F.w['수학'] + '·' + F.w['영어'] + '시간' : S.fond + ' ' + gender(S.coedu), ((S.evs || []).find(e => /수학여행|수련|체육|축제/.test(e[1])) ? (() => { const e = S.evs.find(e => /수학여행|수련|체육|축제/.test(e[1])); return e[1] + ' ' + md(e[0]); })() : vacLine(S) || (S.peers || []).length + '곳 ' + KND(S) + '가 있는 ' + GL(S))].map(x => `<li>${x}</li>`).join('')}</ul></aside>
</div></section>
${secOverview(S, F)}
${ord.map(i => mids[i]).join('\n')}
${secNear(S, F, opt)}
<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>FAQ</span><h2>${F.sn} 과외, 자주 묻는 질문</h2></div>
<div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<p class="x-src" style="text-align:center;margin:0 0 28px">자료: ${SRC(NEIS, '나이스 교육정보 개방 포털')} 학교기본정보·학급정보·학사일정·시간표, 2026-12-26 조회</p>
<section class="x-end"><div class="wrap"><h2>${F.sn} ${F.g12late ? +F.g12late.start.slice(4, 6) + '월 기말' : '다음 시험'}, 일정부터 같이 잡아요</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${cta}">무료 체험 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>
</div>`;
  const base = 'https://' + site + '/';
  const ld = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: base }, { '@type': 'ListItem', position: 2, name: (opt.ld2 || ['중등'])[0], item: base + ((opt.ld2 || [, 'middle.html'])[1]) }, { '@type': 'ListItem', position: 3, name: F.sn, item: base + file }] }];
  return { file, path: '/' + file, cls: 'x-home', title: titleOf(S, F, site), desc: descOf(S, F), body, jsonld: ld, noindex: !F.hw && !F.ex.length };
};

const CSS = `.x-notes{margin:16px 0 0;padding:0 0 0 18px;color:#4a3f43;font-size:14.5px;line-height:1.7}.x-notes li{margin:4px 0}`;
if (globalThis.SCHOOL_DATA && KIT.sites.hwasang) { const hc = KIT.sites.hwasang; hc.extraPages = (hc.extraPages || []).concat(Object.values(globalThis.SCHOOL_DATA).map(S => () => PAGE(S, '화상과외.kr'))); hc.css = (hc.css || '') + `.x-notes{margin:16px 0 0;padding:0 0 0 18px;color:#4a3f43;font-size:14.5px;line-height:1.7}.x-notes li{margin:4px 0}`; }
globalThis.SCHOOL = { PAGE, facts, titleOf, slug, CSS, pages: (siteHost) => Object.values(globalThis.SCHOOL_DATA || {}).map(S => () => PAGE(S, siteHost)) };
})();
