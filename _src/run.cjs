/* run.cjs — 생성기를 Node로 실행 (REPL 없이, 토큰 없이)
   사용: node run.cjs [all|hwasang|teacher|kukje|intl|ontutor|...] [--out ../]
   - 생성기 파일(GEN_FILES)을 순서대로 불러오고 사이트를 빌드한다.
   - 데이터: .TF.json, .SJ.json, data/*.json
   - 출력: SITES_DIR/<repo>/ (기본: 이 폴더의 상위 폴더) */
const fsp = require('fs/promises');
const path = require('path');
const G = (process.env.GEN_DIR || (typeof __dirname !== 'undefined' ? __dirname : process.cwd())).replace(/\\/g, '/').replace(/\/?$/, '/');
const args = (process.env.GEN_ARGS ? process.env.GEN_ARGS.split(' ') : process.argv.slice(2)).filter(Boolean);
const outIdx = args.indexOf('--out');
const SITES_DIR = (outIdx >= 0 ? path.resolve(args[outIdx + 1]) : path.resolve(G, '..')).replace(/\\/g, '/') + '/';
const targets = args.filter((a, i) => !a.startsWith('--') && (outIdx < 0 || i !== outIdx + 1));

Object.assign(globalThis, {
  fs: fsp, path, G, SITES_DIR, OUT_ROOT: SITES_DIR,
  GEN_FILES: ['common.js', 'design.js', 'schools.js', 'kukje.js', 'intl.js', 'ontutor.js', 'hwasang.js', 'teacher.js', 'homes3.js', 'columns.js', 'gate.js', 'trust.js', 'polish.js', 'intl2.js', 'intl3.js', 'kit.js', 'kit-homes.js', 'kit-ontutor.js', 'kit-hwasang.js', 'kit-teacher.js', 'kit-kukje.js', 'school.js', 'subsite.js', 'nation.js', 'subject.js', 'visit.js', 'intlschools.js'],
  sleep: (ms) => new Promise(r => setTimeout(r, ms)),
  display: () => {},
  TODAY: process.env.TODAY || new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10),
});
globalThis.walk = async (d, p = '') => { const out = []; for (const e of await fsp.readdir(d + p, { withFileTypes: true })) { if (e.name.startsWith('.')) continue; if (e.isDirectory()) out.push(...await walk(d, p + e.name + '/')); else out.push(p + e.name); } return out; };

(async () => {
  const t0 = Date.now();
  const readJ = async (f, dflt) => { try { return JSON.parse(await fsp.readFile(G + f, 'utf8')); } catch (e) { return dflt; } };
  globalThis.TF = await readJ('.TF.json', null) || await readJ('TF.json', null);
  globalThis.SJ = await readJ('.SJ.json', null) || await readJ('SJ.json', null);
  try { await fsp.access(G + 'content/'); globalThis.CONTENT_ROOT = G + 'content/'; } catch (e) {}
  globalThis.SCHOOL_DATA = {};
  for (const f of GEN_FILES) {
    let src; try { src = await fsp.readFile(G + f, 'utf8'); } catch (e) { if (/^(nation|visit|subject|intlschools)\.js$/.test(f)) continue; throw e; }
    try { (0, eval)(src); } catch (e) { console.error('LOAD ERR', f, e.message); throw e; }
  }
  globalThis.TODAY = process.env.TODAY || new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const T = targets.length ? targets : ['all'];
  const has = (k) => T.includes('all') || T.includes(k);
  if (globalThis.NATION && has('hwasang')) console.log('nation', JSON.stringify(await NATION.prepare('hwasang')));
  if (globalThis.VISIT && has('teacher')) console.log('visit', JSON.stringify(await VISIT.prepare('teacher')));
  if (globalThis.INTLSCH && (has('kukje') || has('intl') || has('ontutor'))) console.log('intlsch', JSON.stringify(await INTLSCH.prepare()));
  if (has('kukje')) await buildKukje(SJ);
  if (has('intl')) await buildIntl(SJ);
  if (has('ontutor')) await buildOntutor(TF);
  if (has('hwasang')) { await buildHwasang(TF); if (globalThis.NATION) console.log('post', JSON.stringify(await NATION.post('hwasang', ['middle.html', 'high.html']))); }
  if (has('teacher')) { await buildTeacher(TF); if (globalThis.VISIT) console.log('post', JSON.stringify(await VISIT.post('teacher'))); }
  console.log('built', T.join(','), Math.round((Date.now() - t0) / 1000) + 's');
})().catch(e => { console.error(e.stack || e); process.exit(1); });
