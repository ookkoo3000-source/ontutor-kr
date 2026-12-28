/* visit.js — 과외선생님.kr 전국 중학교 방문과외 페이지, 2026-12-26
   화상과외.kr(nation.js + school.js)과 같은 나이스 데이터를 쓰지만 문장·구성은 따로 쓴다.
   - 학교 페이지: 시험 날짜로 거꾸로 계산한 시작 시점, 주당 수업 시간으로 보는 방문 횟수, 방문비 계산, 같은 동네 학교
   - 지역 페이지: /area/<시도>.html, /area/<시도>-<시군구>.html, 전국 /schools.html
   사용(run.cjs): await VISIT.prepare('teacher') → 빌드 → await VISIT.post('teacher') */
(() => {
const { SRC, f } = KIT;
const NEIS = 'https://open.neis.go.kr/';
const LAW = 'https://www.law.go.kr/법령/학원의설립ㆍ운영및과외교습에관한법률/제14조의2';
const md = (d) => +d.slice(4, 6) + '월 ' + +d.slice(6) + '일';
const toD = (d) => new Date(d.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3') + 'T00:00:00Z');
const back = (d, n) => { const x = toD(d); x.setUTCDate(x.getUTCDate() - n); return (x.getUTCMonth() + 1) + '월 ' + x.getUTCDate() + '일'; };
const jo = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b); };
const gender = (c) => c === '남' ? '남학교' : c === '여' ? '여학교' : '남녀공학';
const sn = (n) => n.replace(/여자고등학교$/, '여고').replace(/여자중학교$/, '여중').replace(/고등학교$/, '고').replace(/중학교$/, '중').replace(/학교$/, '');
const cls = (s) => Object.values(s.byG || {}).reduce((x, y) => x + y, 0);
const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const pick = (a, seed, salt = 0) => a[(hash(seed) + salt * 7) % a.length];
const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faqHtml = (faq, h = '자주 묻는 질문') => `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>Q&amp;A</span><h2>${h}</h2></div><div class="x-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (faq) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbLd = (origin, items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: origin + '/' + p })) });
let CUR = null; const RV = () => RATE_K12.visit[CUR && CUR.kind === '고등학교' ? 2 : 1];
const cta = (topic) => `/contact.html?topic=${encodeURIComponent(topic)}#form`;
const endHtml = (h, topic) => `<p class="x-src" style="text-align:center;margin:0 0 28px">학교 자료: ${SRC(NEIS, '나이스 교육정보 개방 포털')} 학교기본정보·학급정보·학사일정·시간표, 2026-12-26 조회</p><section class="x-end"><div class="wrap"><h2>${h}</h2><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${cta(topic)}">방문과외 상담 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>`;

/* 학교 페이지 */
const schoolPage = (S, o, opt) => {
  CUR = S; const LV = S.kind === '고등학교' ? '고등' : '중등';
  const F = SCHOOL.facts(S), file = 'school/' + SCHOOL.slug(S) + '.html';
  const gl = S.gl, glf = S.glf, total = cls(S);
  const ex = F.ex.filter(x => x.grades === '학년 표시 없음' || !/^3(학년)?$/.test(x.grades));
  const nextRef = F.g12late || ex.filter(x => x.sem === 2).pop() || ex[ex.length - 1] || null;
  const w = S.week || {}, h1g = (S.hours || {})[1] || {}, h3g = (S.hours || {})[3] || {};
  // 제목
  const T = [
    `${F.sn} 방문과외 | ${gl} 중학교 집으로 오는 1:1 | ${o.siteName}`,
    `${gl} ${F.sn} 과외 선생님 | 시험 4주 전 시작 방문 1:1 | ${o.siteName}`,
    nextRef ? `${F.sn} 수학·영어 방문과외 | 2학기 기말 ${md(nextRef.start)} 기준 일정 | ${o.siteName}` : null,
    total ? `${F.sn} 방문과외 | ${S.fond} ${gender(S.coedu)} ${total}학급 내신 1:1 | ${o.siteName}` : null,
  ].filter(Boolean);
  const title = S.dupName ? T.find(t => t.includes(gl)) || T[0] : pick(T, S.code, 3);
  const H = [
    `${F.sn} 방문과외,<br><em>시험 4주 전</em>부터 시작해요`,
    `${gl} ${F.sn} 학생,<br><em>집으로 오는</em> 1:1 선생님`,
    `${F.sn} 내신,<br><em>선생님이 집으로</em> 찾아가요`,
    `${S.name} 방문과외,<br><em>신고증명서부터</em> 확인해요`,
  ];
  const h1 = pick(H, S.code, 5);
  const lead = [`${jo(S.name, '은', '는')} ${glf}의 ${S.fond} ${gender(S.coedu)}${total ? '이고 ' + total + '학급' : ''}이에요.`,
    nextRef ? `2026학년도 1·2학년 2학기 기말이 ${md(nextRef.start)}에 시작해서, 거꾸로 4주를 잡으면 ${back(nextRef.start, 28)}부터 시험 대비를 시작하면 돼요.` : '나이스에 시험 날짜가 없어서 학교 평가계획을 보고 시작 시점을 잡아요.',
    w['수학'] ? `2학년 수학은 학교에서 주 ${w['수학']}시간 배워요.` : ''].filter(Boolean).join(' ');
  const box = [nextRef ? ['다음 시험 기준', `${md(nextRef.start)} 시험 → ${back(nextRef.start, 28)} 대비 시작`] : null, w['수학'] ? ['2학년 국·수·영', `주 ${w['국어'] || '-'}·${w['수학']}·${w['영어'] || '-'}시간`] : null, [LV + ' 방문과외', `시간당 ${f(RV())}`]].filter(Boolean);
  // 1. 시험 역산표
  let secA = '';
  if (ex.length) {
    const rows = ex.map(x => [`${x.sem}학기 ${x.kind.replace('고사', '')}${x.grades !== '학년 표시 없음' ? ' (' + x.grades + ')' : ''}`, md(x.start), back(x.start, 28), back(x.start, 14), back(x.start, 3)]);
    secA = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>COUNTDOWN</span><h2>${F.sn} 시험 날짜로 거꾸로 잡은 일정</h2><p>${jo(F.sn, '은', '는')} 2026학년도에 정기고사를 ${ex.length}번 봤어요(나이스 학사일정).${ex[0] ? ' 첫 시험은 ' + md(ex[0].start) + '였어요.' : ''}</p></div>${tbl(['시험', '시작일', '4주 전', '2주 전', '3일 전'], rows)}</div></section>`;
  } else {
    secA = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>COUNTDOWN</span><h2>${F.sn} 시험 일정은 학교 공지로 확인해요</h2><p>${jo(S.name, '은', '는')} 나이스에 2026학년도 시험 날짜를 올리지 않았어요. 첫 상담 때 학교 평가계획(시험 범위·수행평가 비중)을 같이 보고 시작 날짜를 정해요.</p></div></div></section>`;
  }
  // 2. 수업 시간으로 보는 방문 횟수
  let secB = '';
  const subj = ['국어', '수학', '영어', '과학'].filter(s => h1g[s] || w[s] || h3g[s]);
  if (subj.length) {
    const advise = (n) => !n ? '-' : n >= 4 ? '주 2회' : n === 3 ? '주 1~2회' : '주 1회';
    const rows = subj.map(s => [s, h1g[s] ? h1g[s] + '시간' : '-', w[s] ? w[s] + '시간' : '-', h3g[s] ? h3g[s] + '시간' : '-', advise(w[s] || h1g[s])]);
    const most = subj.slice().sort((a, b) => (w[b] || 0) - (w[a] || 0))[0];
    secB = `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>HOURS</span><h2>${F.sn} 주당 수업 시간과 방문 횟수</h2><p>${w[most] ? '2학년은 ' + jo(most, '이', '가') + ' 주 ' + w[most] + '시간으로 가장 많아요.' : ''}${h1g['수학'] && h3g['수학'] && h1g['수학'] !== h3g['수학'] ? ' 수학은 1학년 ' + h1g['수학'] + '시간, 3학년 ' + h3g['수학'] + '시간이에요.' : ''} 오른쪽 칸은 상담 때 제안하는 방문 횟수예요.</p></div>${tbl(['과목', '1학년', '2학년', '3학년', '상담 때 제안'], rows)}</div></section>`;
  }
  // 3. 방문비 계산
  const r = RV();
  const secC0 = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>COST</span><h2>${F.sn} 방문과외 비용 계산</h2><p>${LV} 방문과외는 시간당 ${f(r)}이에요. 4주 기준으로 계산했어요. 교습비와 환불 기준은 첫 수업 전에 글로 받아 두세요(<a href="/fee-guide.html">과외비·환불 기준</a>).</p></div>${tbl(['횟수', '1회 시간', '4주 수업료'], [['주 1회', '90분', f(r * 1.5 * 4)], ['주 2회', '60분', f(r * 2 * 4)], ['주 2회', '90분', f(r * 1.5 * 8)]])}</div></section>`;
  // 4. 같은 동네 학교
  const peers = (S.peers || []).filter(p => p.code !== S.code);
  const ordP = (S.peers || []).slice().sort((a, b) => (a.fin || '9').localeCompare(b.fin || '9') || a.name.localeCompare(b.name)); const me = ordP.findIndex(p => p.code === S.code); const near = ordP.slice(Math.max(0, me - 3), me + 4).filter(p => p.code !== S.code);
  const secD = near.length ? `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>NEARBY</span><h2>${gl} 다른 중학교 방문과외</h2><p>${jo(F.sn, '과', '와')} 2학기 기말 날짜가 가까운 ${gl} 학교예요(전체 ${peers.length + 1}곳).</p></div><div class="x-chips2">${near.map(p => `<a href="${opt.href(p.code)}">${sn(p.name)}${p.fin ? ' · ' + md(p.fin) : ''}</a>`).join('')}</div><p class="x-src"><a href="${opt.areaHref}">${gl} 중학교 ${peers.length + 1}곳 전체 보기 →</a></p></div></section>` : '';
  // 5. 첫 방문 확인
  const secE0 = `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>CHECK</span><h2>첫 방문 전에 세 가지만 확인해요</h2></div><div class="x-tw"><table class="x-tbl"><tbody><tr><td><b>신고증명서</b></td><td>개인과외 선생님은 교육청에 신고하고, 학생 집에서 가르칠 때 요청하면 신고증명서를 보여 줘야 해요. <a href="/check.html">확인 방법</a></td></tr><tr><td><b>교습비 서면</b></td><td>시간당 금액, 횟수, 환불 기준을 글로 받아요. <a href="/fee-guide.html">환불 기준</a></td></tr><tr><td><b>첫 수업 자리</b></td><td>보호자가 집에 있는 시간으로 잡고, 문을 열어 둔 공간에서 시작해요. <a href="/safety.html">방문 안전</a></td></tr></tbody></table></div></div></section>`;
  // 행사 (학교마다 다름)
  const evAll = (S.evs || []).filter(e => !/재량휴업|개교기념|입학|졸업|종업|시업|개학|휴업|듣기평가|진단/.test(e[1])); const evM = {}; for (const e of evAll) { const m = e[0].slice(4, 6); if (!evM[m]) evM[m] = e; } let evs = Object.values(evM); if (evs.length < 4) evs = evs.concat(evAll.filter(e => !evs.includes(e))).slice(0, 6); evs = evs.sort((a, b) => a[0].localeCompare(b[0])).slice(0, 8);
  const secC = evs.length >= 2 ? `<section class="x-blk"><div class="wrap"><div class="x-sh"><span>EVENTS</span><h2>${F.sn} 행사 주간 피해서 일정 잡기</h2><p>${evs.length}개 행사가 나이스에 있어요. 행사 주에는 과외 시간을 미리 옮겨요.${S.days ? ' 재량휴업일은 ' + S.days + '일이에요.' : ''}</p></div>${tbl(['날짜', '행사'], evs.map(e => [md(e[0]), e[1]]))}</div></section>` : '';
  // FAQ
  const q = [];
  if (nextRef) q.push([`${F.sn} 방문과외는 언제 시작하면 좋아요?`, `2026학년도 기준 1·2학년 2학기 기말이 ${md(nextRef.start)}이었어요. 4주 전인 ${back(nextRef.start, 28)}쯤 시작하면 진도 복습부터 범위 정리까지 할 수 있어요. 새 학년 일정은 학교 공지로 다시 확인해요.`]);
  if (w['수학']) q.push([`${F.sn} 2학년은 수학을 일주일에 몇 시간 배워요?`, `2026학년도 2학기 시간표 기준 주 ${w['수학']}시간이에요.${w['영어'] ? ' 영어는 주 ' + w['영어'] + '시간이에요.' : ''}`]);
  if (total && S.byG) q.push([`${jo(F.sn, '은', '는')} 한 학년에 몇 반이에요?`, `2026학년도 기준 ${Object.entries(S.byG).sort().map(([g, n]) => g + '학년 ' + n + '반').join(', ')}이에요.`]);
  if (F.g3late) q.push([`${F.sn} 3학년 2학기 기말은 언제였어요?`, `${md(F.g3late.start)}이었어요. 1·2학년보다 먼저 봐서 3학년은 일정을 따로 잡아요.`]);
  if (evs[0]) { const e = evs.find(e => /수학여행|수련|체육|축제|체험/.test(e[1])) || evs[0]; q.push([`${F.sn} ${e[1].replace(/\(.*\)/, '')}은 언제였어요?`, `2026학년도에는 ${md(e[0])}이었어요.`]); }
  q.push([`${F.sn} 방문과외 비용은?`, `${LV} 시간당 ${f(r)}이에요. 첫 수업 전에 교습비와 환불 기준을 글로 받아요.`]);
  if (S.vac && S.vac.win && q.length < 5) q.push([`${F.sn} 겨울방학은 언제부터예요?`, `2026학년도 겨울방학은 ${md(S.vac.win[0])}부터예요. 방학에는 다음 학년 진도를 미리 나가요.`]);
  if (q.length < 5) q.push([`선생님이 신고했는지 어떻게 확인해요?`, `첫 방문 때 신고증명서를 보여 달라고 요청하세요. 학생 집에서 가르치는 개인과외 선생님은 요청을 받으면 보여 줘야 해요(학원법 제14조의2).`]);
  const faq = q.slice(0, 5);
  const ord = pick([[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 0, 1]], S.code, 9).map(i => [secA, secB, secC][i]);
  const body = `<div class="x-sp">
<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb">${opt.crumb} › ${F.sn}</div><span class="x-eye">${glf} · ${F.sn} 방문과외</span>
  <h1>${h1}</h1><p class="x-sub">${lead}</p>
  <div class="x-cta"><a class="x-btn p" href="${cta(F.sn + ' 방문과외')}"><span>${F.sn} 방문과외 상담 →</span></a><a class="x-btn s" href="/check.html">선생님 신고 확인</a></div></div>
 <aside class="x-whobox"><h3>${F.sn} 방문과외 메모</h3><ul>${box.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul></aside>
</div></section>
${ord.join('\n')}
${secD}
${faqHtml(faq, `${F.sn} 방문과외 Q&amp;A`)}
${endHtml(`${F.sn} 학생, ${nextRef ? '시험 4주 전부터' : '학교 일정에 맞춰'} 같이 준비해요`, F.sn + ' 방문과외')}</div>`;
  const desc = `${S.name}(${glf}) 방문과외. 2026학년도 시험 날짜로 계산한 대비 시작 시점${w['수학'] ? ', 2학년 주당 수학 ' + w['수학'] + '시간' : ''}, ${LV} 방문과외 시간당 ${f(r)} 비용표를 정리했어요.`;
  const ld = [faqLd(faq), crumbLd(o.origin, opt.ld.concat([[F.sn, file]]))];
  return { file, path: '/' + file, cls: 'x-home', title, desc, body, jsonld: ld, noindex: !(w['수학']) && !F.ex.length };
};

globalThis.VISIT = {
  prepare: (key = 'teacher') => NATION.assemble(key, 'visit', (S, o, opt) => schoolPage(S, o, opt)),
  post: (key = 'teacher') => NATION.post(key, []),
};
})();
