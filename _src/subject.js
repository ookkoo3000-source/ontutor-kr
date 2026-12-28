/* subject.js — 학교별 과목 페이지 (예: 대치중학교 수학과외), 2026-12-26
   SUBJECT.page(style, S, sub, o, opt, ctx)  style: 'online'(화상과외.kr) | 'visit'(과외선생님.kr), sub: 'math' | 'english'
   학교마다 다른 데이터: 학년별 그 과목 주당 시간, 같은 시군구 평균·최다와 순위, (고교) 시간표에 나온 실제 과목명, 시험 날짜로 계산한 대비 일정 */
(() => {
const { f } = KIT;
const U = () => NATION.util;
const XN = { math: '수학', english: '영어' };
const REL = { math: /수학|미적분|확률과\s*통계|기하|대수/, english: /영어|영미/ };
const STEPS = {
  online: {
    math: [[28, '교과서 개념·예제 다시 풀기'], [14, '학교 프린트·기출 유형'], [4, '서술형 풀이 과정 쓰기']],
    english: [[21, '본문 암기·어휘 정리'], [10, '문법·변형 문제'], [3, '서술형 영작 점검']],
  },
  visit: {
    math: [[35, '첫 방문: 진도·오답 확인'], [17, '단원별 시험지 풀이'], [6, '실수 유형 마무리']],
    english: [[28, '첫 방문: 본문 범위 확인'], [12, '본문 변형·문법 정리'], [5, '서술형 직접 써 보기']],
  },
};
const statCache = {};
const regStat = (ctx, S, X) => {
  const k = S.reg + '|' + S.kind + '|' + X;
  if (statCache[k]) return statCache[k];
  const L = ctx.byReg[S.reg].filter(p => p.kind === S.kind);
  const r = {};
  for (const g of [1, 2, 3]) { const v = L.map(p => [p, ((p.hours || {})[g] || {})[X]]).filter(x => x[1]); if (!v.length) continue; const nums = v.map(x => x[1]); r[g] = { n: v.length, avg: nums.reduce((a, b) => a + b, 0) / nums.length, max: Math.max(...nums), maxS: v.filter(x => x[1] === Math.max(...nums)).map(x => x[0]), list: v }; }
  return statCache[k] = r;
};

const page = (style, S, sub, o, opt, ctx) => {
  const { md, back, sn, jo, pick, tbl, faqHtml, faqLd, crumbLd, endHtml, gender, cls } = U();
  const st = NATION.STYLES[style], X = XN[sub], isV = style === 'visit';
  const F = SCHOOL.facts(S), nm = S.name, s = sn(nm), gl = S.gl, KSx = S.kind === '고등학교' ? '고등' : '중등';
  const file = 'school/' + ctx.slugOf[S.code] + '/' + sub + '.html';
  const H = S.hours || {}, rs = regStat(ctx, S, X);
  const h2 = (H[2] || {})[X], h1 = (H[1] || {})[X], h3 = (H[3] || {})[X];
  const rate = st.rate(S.kind);
  // 순위 (2학년, 없으면 1학년)
  const gRef = h2 ? 2 : h1 ? 1 : null, own = gRef ? (H[gRef] || {})[X] : null, R = gRef ? rs[gRef] : null;
  const more = R ? R.list.filter(x => x[1] > own).length : 0, same = R ? R.list.filter(x => x[1] === own).length : 0;
  const Xe = jo(X, '은', '는'), Xr = jo(X, '을', '를');
  const rankLine = R && R.n > 1 ? `${gRef}학년 ${Xe} 주 ${own}시간으로, ${gl} ${S.kind} ${R.n}곳 평균(${R.avg.toFixed(1)}시간)${own > R.avg + 0.05 ? '보다 많아요' : own < R.avg - 0.05 ? '보다 적어요' : '과 비슷해요'}. ${more ? `${more}곳이 더 많이 배우고` : '이 지역에서 가장 많이 배우는 편이고'}, 같은 시간인 학교는 ${same - 1}곳이에요.` : own ? `${gRef}학년 ${Xe} 주 ${own}시간이에요.` : `${jo(nm, '은', '는')} 나이스에 2학기 시간표가 없어서 ${X} 시간을 확인하지 못했어요.`;
  // 다음 시험
  const ex = F.ex.filter(x => x.grades === '학년 표시 없음' || !/^3(학년)?$/.test(x.grades));
  const ref = F.g12late || ex.filter(x => x.sem === 2).pop() || ex[ex.length - 1] || null;
  const steps = STEPS[style][sub];
  // 학교 고유 데이터: 시험 기간 일수, 방학, 행사, 개교, 학급
  const dt = (d) => new Date(d.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3'));
  const dgap = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
  const exDays = (x) => (S.exams || []).filter(([d, n]) => n.replace(/\s+/g, '') === x.n && d >= x.start && d <= x.end).length || 1;
  const rng = (x) => x.start === x.end ? md(x.start) : md(x.start) + '~' + md(x.end).replace(/^(\d+)월 /, (m, mo) => +mo === +x.start.slice(4, 6) ? '' : m);
  const vacI = (k) => S.vac && S.vac[k] && S.vac[k][0] && S.vac[k][1] ? { s: S.vac[k][0], e: S.vac[k][1], n: dgap(S.vac[k][0], S.vac[k][1]) + 1 } : null;
  const vS = vacI('sum'), vW = vacI('win');
  const EVN = /체육|축제|예술제|한마당|수학여행|테마|수련|현장체험|교류|발표대회|합창|스포츠|졸업식|캠프|박람회|토론|과학의 날|독서/;
  const evN = (S.evs || []).filter(e => EVN.test(e[1]) && !/예비소집|휴업|수능|수학능력|학력평가|모의/.test(e[1])).filter((e, i, a) => a.findIndex(y => y[1] === e[1]) === i);
  const preEv = ref ? evN.filter(e => { const g = dgap(e[0], ref.start); return g > 0 && g <= 21; }) : [];
  const yrO = S.opened ? +S.opened.slice(0, 4) : null;
  const gv = [1, 2, 3].map(g => (S.byG || {})[g]).filter(Boolean);
  const clsTxt = gv.length === 3 ? (gv[0] === gv[1] && gv[1] === gv[2] ? `학년마다 ${gv[0]}학급` : `1·2·3학년 ${gv.join('·')}학급`) : '';
  // 제목·H1
  const T = isV ? [
    `${nm} ${X}과외 | ${gl} 집으로 오는 ${X} 방문 1:1 | ${o.siteName}`,
    `${s} ${X}과외 방문 선생님 | ${S.dong || gl} ${KSx} ${X} | ${o.siteName}`,
    ref ? `${nm} ${X} 방문과외 | 시험 ${md(ref.start)} 기준 ${steps[0][0] / 7 | 0}주 전 시작 | ${o.siteName}` : null,
  ] : [
    `${nm} ${X}과외 | ${gl} ${KSx} 1:1 화상 ${X} | ${o.siteName}`,
    own ? `${s} ${X}과외 | ${gRef}학년 주 ${own}시간·시험 일정 맞춤 | ${o.siteName}` : null,
    `${gl} ${nm} ${X}과외 | 학교 시험 대비 1:1 화상 | ${o.siteName}`,
  ];
  const Tf = T.filter(Boolean); const title = S.dupName ? (Tf.find(t => t.includes(gl)) || Tf[0]) : pick(Tf, S.code, sub.length);
  const hh = pick(isV ? [`${nm}<br><em>${X} 방문과외</em>`, `${s} ${X},<br><em>선생님이 집으로</em> 가요`, `${gl} ${s}<br><em>${X}과외</em> 선생님`] : [`${nm}<br><em>${X}과외</em>`, `${s} ${X},<br><em>학교 시간표</em>에 맞춰요`, `${s} ${X} 시험,<br><em>날짜부터</em> 거꾸로 준비`], S.code, sub.length + 1);
  const adv = own ? (own >= 5 ? [2, 90] : own >= 4 ? [2, 60] : own === 3 ? [1, 90] : [1, 60]) : null;
  const lead = isV ? [yrO && clsTxt ? `${S.dong ? S.dong + ' ' : ''}${jo(s, '은', '는')} ${yrO}년 개교, ${clsTxt}인 ${S.fond} ${jo(gender(S.coedu), '이에요', '예요')}.` : `${jo(nm, '은', '는')} ${S.glf}${S.dong ? ' ' + S.dong : ''}의 ${S.fond} ${jo(gender(S.coedu), '이에요', '예요')}.`, adv ? `${gRef}학년이 ${Xr} 주 ${own}시간 배워서 주 ${adv[0]}회 ${adv[1]}분 방문부터 시작해요.` : '', ref ? `${X} 대비 첫 방문은 ${back(ref.start, steps[0][0])}쯤이에요.` : ''].filter(Boolean).join(' ') : [yrO && clsTxt ? `${yrO}년에 문을 연 ${jo(s, '은', '는')} ${clsTxt}이에요.` : '', ref ? `1·2학년 2학기 기말은 ${rng(ref)}, ${exDays(ref)}일 동안 봤어요.` : '', own ? `${gRef}학년 ${Xe} 주 ${own}시간이에요.` : ''].filter(Boolean).join(' ');
  // A. 학년별 시간 비교
  const rk = (g) => { const v = (H[g] || {})[X]; if (!v || !rs[g] || rs[g].n < 2) return '-'; const hi = rs[g].list.filter(x => x[1] > v).length, eq = rs[g].list.filter(x => x[1] === v).length; return `${hi + 1}위 / ${rs[g].n}곳`; };
  const gRows = [1, 2, 3].filter(g => (H[g] || {})[X]).map(g => [g + '학년', '주 ' + H[g][X] + '시간', (S.byG || {})[g] ? S.byG[g] + '학급' : '-', rk(g)]);
  const secA = gRows.length ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>${isV ? 'WEEKLY' : 'HOURS'}</span><h2>${s} ${X} 주당 시간, ${jo(gl, '과', '와')} 비교</h2><p>${h1 && h3 && h1 !== h3 ? `${Xe} 1학년 ${h1}시간, 3학년 ${h3}시간이에요. ` : ''}${R && R.n > 1 ? gl + ' ' + R.n + '곳 기준이에요.' : ''}</p></div>${tbl(['학년', X + ' 시간', '학급 수', gl + ' 순위'], gRows)}</div></section>` : '';
  // B. 고교: 실제 과목명
  let secB = '';
  if (S.kind === '고등학교') {
    const cr = [1, 2, 3].map(g => [g, ((S.subs || {})[g] || []).filter(n => REL[sub].test(n))]).filter(x => x[1].length);
    if (cr.length) secB = `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>COURSES</span><h2>${s} 학년별 ${X} 과목</h2><p>2학기 1반 시간표 기준이에요.</p></div>${tbl(['학년', '시간표에 나온 과목'], cr.map(([g, l]) => [g + '학년', l.join(', ')]))}</div></section>`;
  }
  // C. 시험 대비 일정
  const exRows = ex.map(x => [`${x.sem}학기 ${x.kind.replace('고사', '')}${x.grades !== '학년 표시 없음' ? ' (' + x.grades + ')' : ''}`, md(x.start), ...steps.map(([d]) => back(x.start, d))]);
  const secC = exRows.length ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>${isV ? 'PLAN' : 'SCHEDULE'}</span><h2>${s} ${X} 시험 대비 일정</h2><p>2026학년도 정기고사 ${ex.length}번 기준이에요.</p></div>${tbl(['시험', '시작일', ...steps.map(([d, t]) => t)], exRows)}</div></section>` : `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>SCHEDULE</span><h2>${s} ${X} 시험 날짜는 학교 공지로 확인해요</h2><p>나이스에 2학기 시험 날짜가 없어요. 첫 상담 때 학교 평가계획으로 ${X} 시험 범위와 수행평가 비중을 보고 일정을 잡아요.</p></div></section>`;
  // 화상 전용: 시험·방학·행사 1년 달력
  let secL = '';
  if (!isV) {
    const rowsL = ex.map(x => [x.start, `${x.sem}학기 ${x.kind}${x.grades !== '학년 표시 없음' ? ' (' + x.grades + ')' : ''}`, `${rng(x)} · ${exDays(x)}일`, `${X} 대비 ${back(x.start, steps[0][0])}부터`]);
    if (vS) rowsL.push([vS.s, '여름방학', `${md(vS.s)}~${md(vS.e)} · ${vS.n}일`, `2학기 ${X} 범위 미리 보기`]);
    if (vW) rowsL.push([vW.s, '겨울방학', `${md(vW.s)}~${md(vW.e)} · ${vW.n}일`, `다음 학년 ${X} 준비`]);
    for (const e of evN.slice(0, 6)) { const nx = ex.find(x => x.start > e[0]); const g = nx ? dgap(e[0], nx.start) : null; rowsL.push([e[0], e[1], md(e[0]), g && g <= 21 ? `시험 ${g}일 전, 수업 시간 옮기기` : '']); }
    rowsL.sort((a, b) => a[0].localeCompare(b[0]));
    if (rowsL.length >= 3) secL = `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>YEAR</span><h2>${s} 2026학년도 시험·방학·행사</h2><p>${vS && vW ? `여름방학 ${vS.n}일, 겨울방학 ${vW.n}일이에요.` : '나이스 학사일정 기준이에요.'}${preEv.length ? ` 2학기 기말 3주 안에 ${preEv.map(e => e[1]).join('·')}이 있어요.` : ''}</p></div>${tbl(['일정', '날짜', '화상 수업 메모'], rowsL.map(r => [r[1], r[2], r[3]]))}</div></section>`;
  }
  // 방문과외 전용: 방문 계획·비용, 2학기 달력
  let secV1 = '', secV2 = '';
  if (isV) {
    const advise = (n) => n >= 5 ? [2, 90] : n >= 4 ? [2, 60] : n === 3 ? [1, 90] : [1, 60];
    const wk = vS && ref ? Math.max(1, Math.floor(dgap(vS.e, ref.start) / 7)) : 4;
    const vr = [1, 2, 3].filter(g => (H[g] || {})[X]).map(g => { const [c, m] = advise(H[g][X]); return [g + '학년', '학교 주 ' + H[g][X] + '시간', '주 ' + c + '회 ' + m + '분', wk * c + '회', f(Math.round(rate * m / 60 * c * wk))]; });
    if (vr.length) secV1 = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>VISITS</span><h2>${s} 학년별 ${X} 방문 계획과 비용</h2><p>${vS && ref ? `여름방학이 끝난 ${md(vS.e)} 다음 날부터 2학기 기말 ${md(ref.start)}까지 ${wk}주로 계산했어요.` : '4주 기준으로 계산했어요.'} 시간당 ${f(rate)}.</p></div>${tbl(['학년', '학교 수업', '제안 방문', '기말까지 횟수', '기말까지 수업료'], vr)}</div></section>`;
    const cal = ex.map(x => [x.start, `${x.sem}학기 ${x.kind}${x.grades !== '학년 표시 없음' ? ' (' + x.grades + ')' : ''} · ${exDays(x)}일`, back(x.start, steps[0][0]) + ' 첫 방문']).concat(vS ? [[vS.s, `여름방학 ${vS.n}일`, '방문 늘리기']] : [], vW ? [[vW.s, `겨울방학 ${vW.n}일`, '방문 늘리기']] : [], evN.slice(0, 6).map(e => [e[0], e[1], ex.some(x => { const g = dgap(e[0], x.start); return g > 0 && g <= 21; }) ? '요일 옮기기' : ''])).sort((a, b) => a[0].localeCompare(b[0]));
    if (cal.length >= 2) secV2 = `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>CALENDAR</span><h2>${s} 2026학년도 시험·방학·행사 달력</h2><p>행사 주에는 방문 요일을 미리 옮겨요.${ref ? ' ' + X + ' 대비는 ' + back(ref.start, steps[0][0]) + '부터예요.' : ''}</p></div>${tbl(['날짜', '일정', '방문 메모'], cal.map(([d, n, m]) => [md(d), n, m]))}</div></section>`;
  }
  // D. 같은 지역 학교 같은 과목
  const peersX = ctx.byReg[S.reg].filter(p => p.kind === S.kind && p.code !== S.code).map(p => [p, (((p.hours || {})[gRef || 2]) || {})[X] || 0]);
  const near = (S.dslug ? peersX.filter(x => x[0].dslug === S.dslug) : []).concat(peersX.filter(x => x[0].dslug !== S.dslug).sort((a, b) => { const dd = (p) => S.fin && p.fin ? Math.abs(+p.fin - +S.fin) : 1e9; return dd(a[0]) - dd(b[0]) || a[0].name.localeCompare(b[0].name, 'ko'); })).slice(0, 8);
  const nearV = isV ? peersX.filter(x => x[0].dslug && x[0].dslug === S.dslug).slice(0, 8) : near;
  const nearO = near.slice(0, 4);
  const secD = isV ? (nearV.length ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>TOWN</span><h2>${S.dong} 다른 ${S.kind} ${X} 방문과외</h2></div><div class="x-chips2">${nearV.map(([p]) => `<a href="${opt.subHref(p.code, sub)}">${p.name} ${X}과외</a>`).join('')}</div><p class="x-src"><a href="${opt.areaHref}">${gl} 학교 전체 →</a></p></div></section>` : `<p class="x-src" style="text-align:center"><a href="${opt.areaHref}">${gl} 학교 전체 보기 →</a></p>`) : near.length ? `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>NEARBY</span><h2>${gl} 다른 ${S.kind} ${X}${st.word}</h2><p>${s} 기말(${S.fin ? md(S.fin) : '-'})과 비교한 날짜예요.</p></div><div class="x-chips2">${nearO.map(([p, v]) => { const g = p.fin && S.fin ? dgap(S.fin, p.fin) : null; return `<a href="${opt.subHref(p.code, sub)}">${sn(p.name)} ${X}과외${g === null ? '' : g === 0 ? ' · 기말 같은 날' : ' · 기말 ' + Math.abs(g) + '일 ' + (g > 0 ? '늦음' : '빠름')}</a>`; }).join('')}</div><p class="x-src"><a href="${opt.href(S.code)}">${nm} 시험 일정 전체 보기 →</a>${S.dslug ? ` · <a href="/${st.dongDir}/${S.dslug}.html">${S.dong} 학교 모두 보기</a>` : ''}</p></div></section>` : '';
  // FAQ
  const q = [];
  if (ref) q.push([`${s} 2학기 기말고사는 며칠 동안 봐요?`, `1·2학년은 ${rng(ref)}, ${exDays(ref)}일이에요.${F.g3late && F.g3late.start !== ref.start ? ` 3학년은 ${rng(F.g3late)}에 먼저 봤어요.` : ''}`]);
  if (ref) q.push([`${s} ${X} 시험 준비는 언제 시작해요?`, `2학기 기말(1·2학년)이 ${md(ref.start)}이었으니 ${steps[0][0]}일 전인 ${back(ref.start, steps[0][0])}부터 시작해요. 첫 단계는 ${jo(steps[0][1], '이에요', '예요')}.`]);
  if (S.kind === '고등학교') { const c2 = ((S.subs || {})[2] || []).filter(n => REL[sub].test(n)); if (c2.length) q.push([`${s} 2학년 ${X} 과목은 뭐예요?`, `2026학년도 2학기 1반 시간표에 나온 과목은 ${c2.join(', ')}. 학교 진도대로 같이 봐요.`]); }
  if (h1 && h3) q.push([`${s} 1학년과 3학년 ${X} 시간은 달라요?`, h1 === h3 ? `둘 다 주 ${h1}시간이에요.` : `1학년 주 ${h1}시간, 3학년 주 ${h3}시간이에요.`]);
  else if (F.ex.length) q.push([`${jo(s, '은', '는')} 1년에 시험을 몇 번 봐요?`, `2026학년도 나이스 학사일정에 정기고사가 ${F.ex.length}번(학년별 일정 포함) 있어요.`]);
  if (vW) q.push([`${s} 겨울방학은 며칠이에요?`, `${md(vW.s)}부터 ${md(vW.e)}까지 ${vW.n}일이에요.${vS ? ` 여름방학은 ${vS.n}일이었어요.` : ''}`]);
  if (preEv.length) q.push([`${s} 기말 직전에 행사가 있어요?`, `${preEv.map(e => md(e[0]) + ' ' + e[1]).join(', ')}이 기말 3주 안에 있어요. 그 주는 수업 시간을 미리 옮겨요.`]);
  if (isV) { q.length = 0;
    if (own) { const [c, m] = own >= 5 ? [2, 90] : own >= 4 ? [2, 60] : own === 3 ? [1, 90] : [1, 60]; q.push([`${s} ${X} 방문은 주 몇 번이 좋아요?`, `${gRef}학년이 학교에서 ${Xr} 주 ${own}시간 배워서 주 ${c}회 ${m}분부터 권해요. 4주에 ${f(Math.round(rate * m / 60 * c * 4))}이에요.`]); }
    if (ref) q.push([`${s} 2학기 기말 대비 첫 방문은 언제예요?`, `${md(ref.start)} 시험 기준 ${back(ref.start, steps[0][0])}에 첫 방문해서 ${steps[0][1].replace('첫 방문: ', '')}부터 해요.`]);
    if (S.kind === '고등학교') { const c2 = ((S.subs || {})[2] || []).filter(n => REL[sub].test(n)); if (c2.length) q.push([`${s} 2학년 ${X} 선생님은 어떤 과목을 봐줘요?`, `2학기 시간표 과목(${c2.join(', ')})을 학교 진도대로 봐요.`]); }
    if (vW) q.push([`${s} 겨울방학에도 방문해요?`, `방학이 ${md(vW.s)}~${md(vW.e)}(${vW.n}일)라 이 기간에 방문 횟수를 늘릴 수 있어요.`]);
    if (preEv.length) q.push([`${s} 행사 주에는 방문을 어떻게 해요?`, `${preEv.map(e => md(e[0]) + ' ' + e[1]).join(', ')} 주에는 요일을 바꿔서 방문해요.`]);
    q.push([`${S.dong || gl}까지 ${X} 선생님이 와요?`, `주소와 가능한 요일을 남겨 주시면 ${S.dong || gl}로 다닐 수 있는 ${X} 선생님을 찾아요.`]);
    q.push(['첫 방문 때 무엇을 확인해요?', '개인과외 선생님의 신고증명서와 교습비·환불 기준을 글로 확인해요(학원법 제14조의2, 제15조).']);
  }
  const faq = q.slice(0, 5);
  const ord = isV ? pick([[0, 1, 2], [1, 2, 0], [0, 2, 1]], S.code, sub.length + 5).map(i => [secV1, secB, secV2 || secC][i]) : pick([[0, 1, 2, 3], [1, 0, 3, 2], [0, 3, 1, 2], [3, 0, 2, 1]], S.code, sub.length + 3).map(i => [secA, secB, secC, secL][i]);
  const body = `<div class="x-sp">
<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb">${opt.crumb} › <a href="${opt.href(S.code)}">${s}</a> › ${X}</div><span class="x-eye">${S.glf}${S.dong ? ' ' + S.dong : ''} · ${s} ${X}${isV ? ' 방문과외' : ' 1:1 화상과외'}</span>
  <h1>${hh}</h1><p class="x-sub">${lead}</p>
  <div class="x-cta"><a class="x-btn p" href="${st.cta(s + ' ' + X)}"><span>${s} ${X} ${isV ? '상담' : '체험'} 신청 →</span></a><a class="x-btn s" href="${opt.subHref(S.code, sub === 'math' ? 'english' : 'math')}">${s} ${sub === 'math' ? '영어' : '수학'}과외 보기</a></div></div>
 <aside class="x-whobox"><h3>${s} ${X} 메모</h3><ul>${isV ? [adv ? `<li><b>제안 방문</b> 주 ${adv[0]}회 ${adv[1]}분</li>` : '', S.dong ? `<li><b>동네</b> ${S.glf} ${S.dong}</li>` : '', `<li><b>${KSx} 방문</b> 시간당 ${f(rate)}</li>`].join('') : [own ? `<li><b>${gRef}학년 ${X}</b> 주 ${own}시간</li>` : '', ref ? `<li><b>2학기 기말</b> ${rng(ref)} (${exDays(ref)}일)</li>` : '', vW ? `<li><b>겨울방학</b> ${vW.n}일</li>` : '', ref ? `<li><b>대비 시작</b> ${back(ref.start, steps[0][0])}</li>` : '', `<li><b>${KSx} 화상</b> 시간당 ${f(rate)}</li>`].join('')}</ul></aside>
</div></section>
${ord.join('\n')}
${secD}
${faqHtml(faq, `${s} ${X}${st.word} ${isV ? 'Q&amp;A' : '자주 묻는 질문'}`, isV ? 'Q&amp;A' : 'FAQ')}
${endHtml(st, `${s} ${X}, ${ref ? '시험 날짜에 맞춰' : '학교 진도에 맞춰'} 준비해요`, s + ' ' + X + ' ' + st.word)}</div>`;
  const desc = `${nm}(${S.glf}${S.dong ? ' ' + S.dong : ''}) ${X}과외${isV ? ' 방문' : ' 1:1 화상'}. ${own ? `${gRef}학년 ${X} 주 ${own}시간` : '학년별 ' + X + ' 시간'}, ${gl} 평균과 비교, 2026학년도 시험 날짜로 계산한 ${X} 대비 일정을 나이스 자료로 정리했어요.`;
  return { file, path: '/' + file, cls: 'x-home', title, desc, body, jsonld: [faqLd(faq), crumbLd(o.origin, opt.ld.concat([[s, 'school/' + ctx.slugOf[S.code] + '.html'], [X, file]]))] };
};
globalThis.SUBJECT = { page };
})();
