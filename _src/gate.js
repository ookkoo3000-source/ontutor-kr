// gate.js - 칼럼 발행 게이트 (columns.js 다음에 로드)
// 1) 겹침: registry.json 전체(과외나루·인터튜터·5개 사이트) 제목 유사도 + 다른 칼럼 본문 8글자 겹침
// 2) 학부모 5문: 근거(출처·확인일) / 과장 없음 / 확인일·담당 / 바로 쓸 도구 / 우리 아이 예시
// 실패하면 그 칼럼은 빌드하지 않고 사유를 GATE_LOG 에 남긴다.

globalThis.REG_PATH = (globalThis.CONTENT_ROOT || GEN_ROOT.replace(/sites\/$/, '') + 'content/') + 'registry.json';
globalThis.GATE_LOG = [];

const _gNorm = (s) => String(s || '').toLowerCase()
  .replace(/20\d\d(-\d\d)?/g, ' ')
  .replace(/[|·,:;!?()\[\]'"“”‘’—–\-~…/<>.]/g, ' ')
  .replace(/(우리 아이|우리아이|에게|으로|에서|정리|총정리|한눈에|방법|가이드|기준|무엇|어떻게|까요|일까|할까|인가|은|는|이|가|을|를|과|와|의|도)(?=\s|$)/g, ' ')
  .replace(/\s+/g, '');
const _gBig = (s) => { const t = _gNorm(s), o = new Set(); for (let i = 0; i < t.length - 1; i++) o.add(t.slice(i, i + 2)); return o; };
const _gJac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
const _gText = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, '');
const _gSh = (t, k = 8) => { const o = new Set(); for (let i = 0; i + k <= t.length; i += 2) o.add(t.slice(i, i + k)); return o; };
const _gFlat = (v) => typeof v === 'string' ? v : Array.isArray(v) ? v.map(_gFlat).join(' ') : v && typeof v === 'object' ? Object.values(v).map(_gFlat).join(' ') : '';

const BANNED = ['합격 보장', '점수 보장', '100% 합격', '합격률', '업계 1위', '1위', '최고의 선생님', '무조건', '실제 후기', '수강 후기', '만족도 98', '만족도 99'];
const TEACHER_ONLY = ['교습자 신고 방법', '과외 선생님 세금', '종합소득세 신고', '과외 알바', '과외 구직', '학생 구하는 법'];

globalThis.colGate = async (key, c, peers) => {
  const why = [];
  let reg = [];
  try { reg = JSON.parse(await fs.readFile(REG_PATH, 'utf8')).items || []; } catch (e) { why.push('registry.json 없음'); }
  const me = c.slug || '';
  // 1-a 제목 유사도
  const A = _gBig(c.title);
  let top = { s: 0 };
  for (const x of reg) { if (me && String(x.url).includes(me)) continue; const s = _gJac(A, _gBig(x.title)); if (s > top.s) top = { s, x }; }
  if (top.s >= 0.45) why.push(`제목 겹침 ${top.s.toFixed(2)}: ${top.x.site} "${top.x.title}"`);
  else if (top.s >= 0.30 && !c.angle_note) why.push(`제목 유사 ${top.s.toFixed(2)}: ${top.x.site} "${top.x.title}" (angle_note 로 각도 차이 설명 필요)`);
  // 1-a2 핵심어 겹침(제목 문장이 달라도 같은 질문인 경우)
  const KS = (s) => new Set((String(s).match(/[가-힣A-Za-z0-9]{2,}/g) || []).map(w => w.replace(/(으로|에서|에게|까지|부터|은|는|이|가|을|를|과|와|의|도|에)$/, '').toLowerCase()).filter(w => w.length >= 2 && !['우리','아이','어떻게','무엇','정리','방법','기준','얼마','학부모','알아야','할까','들어가','2026','2027'].includes(w)));
  const myK = KS(c.title);
  for (const x of reg) { if (me && String(x.url).includes(me)) continue; const o = KS(x.title); const sh = [...myK].filter(w => o.has(w)); if (sh.length >= 3 && !c.angle_note) { why.push(`핵심어 겹침(${sh.join('·')}): ${x.site} "${x.title}" (angle_note 필요)`); break; } }
  // 1-b 본문 겹침 (다른 사이트 칼럼 + 과외나루 원고)
  const mine = _gSh(_gText(_gFlat(c.body)));
  for (const p of peers || []) {
    if (p.slug === c.slug && p.key === key) continue;
    const o = _gSh(_gText(_gFlat(p.body)));
    let n = 0; for (const x of mine) if (o.has(x)) n++;
    const r = n / (mine.size || 1);
    if (r >= 0.20) why.push(`본문 겹침 ${(r * 100).toFixed(0)}%: ${p.key}/${p.slug}`);
  }
  // 2 학부모 5문
  const all = _gFlat(c);
  const refs = Array.isArray(c.refs) ? c.refs : [];
  if (refs.filter(r => /https?:\/\//.test(_gFlat(r))).length < 1) why.push('5문-1 근거: 출처 링크 없음');
  const bad = BANNED.filter(w => all.includes(w)); if (bad.length) why.push('5문-2 과장 표현: ' + bad.join(', '));
  if (!c.verified) why.push('5문-3 확인일(verified) 없음');
  if (!c.asset && !/<table|class="(calc|check|fee-calc)/.test(_gFlat(c.body))) why.push('5문-4 바로 쓸 도구(표·계산기·체크리스트) 없음');
  if (!/(예를 들어|예시|우리 아이가|만약|가령)/.test(all)) why.push('5문-5 우리 아이 대입 예시 없음');
  const tch = TEACHER_ONLY.filter(w => String(c.title).includes(w));
  if (tch.length && c.audience !== 'legacy') why.push('독자: 선생님 대상 주제');
  return why;
};

globalThis.loadColumnsRaw = async (key) => {
  const dir = COL_DIR + key + '/'; let names = [];
  try { names = (await fs.readdir(dir)).filter(f => f.endsWith('.json')); } catch (e) { return []; }
  const out = []; for (const n of names) { const c = JSON.parse(await fs.readFile(dir + n, 'utf8')); c.key = key; out.push(c); } return out;
};

const _loadColumnsNoGate = loadColumns;
globalThis.loadColumns = async (key) => {
  const list = await _loadColumnsNoGate(key);
  const peers = [];
  for (const k of ['kukje', 'intl', 'ontutor', 'hwasang', 'teacher']) peers.push(...await loadColumnsRaw(k));
  const ok = [];
  for (const c of list) {
    if (c.gate_waiver) { ok.push(c); continue; }
    const why = await colGate(key, c, peers);
    if (why.length) { GATE_LOG.push({ key, slug: c.slug, why }); console.log('[gate hold]', key, c.slug, why.join(' | ')); }
    else ok.push(c);
  }
  return ok;
};
