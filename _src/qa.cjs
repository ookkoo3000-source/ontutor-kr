/* qa.cjs — 빌드 결과 자동 점검 (토큰 없이)
   사용: GEN_ARGS="<사이트 폴더>" node qa.cjs
   점검: 깨진 내부 링크, 제목 중복, 이상한 글자(undefined/NaN/null), 검색 제외 수, 사이트맵 수, 같은 지역 학교끼리 문장 겹침 */
const fs = require('fs');
const path = require('path');
const dir = (process.env.GEN_ARGS || process.argv[2]).replace(/\\/g, '/').replace(/\/?$/, '/');
const walk = (d, p = '') => fs.readdirSync(d + p, { withFileTypes: true }).flatMap(e => e.name.startsWith('.') ? [] : e.isDirectory() ? walk(d, p + e.name + '/') : [p + e.name]);
const files = walk(dir); const set = new Set(files);
const html = files.filter(f => f.endsWith('.html'));
const broken = {}, titles = {}, bad = [], noidx = [];
for (const f of html) {
  const h = fs.readFileSync(dir + f, 'utf8');
  const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  (titles[t] ||= []).push(f);
  if (/noindex/.test(h.slice(0, 3000))) noidx.push(f);
  const vis = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const m = vis.match(/[^\s]{0,20}(undefined|NaN|\bnull\b|\[object)[^\s]{0,20}/);
  if (m) bad.push(f + ' :: ' + m[0]);
  for (const [, u] of h.matchAll(/href="(\/[^"#?]*)/g)) {
    let p = u.slice(1); if (p === '' || p.endsWith('/')) p += 'index.html';
    if (!set.has(p) && !set.has(p + '.html')) (broken[u] ||= []).push(f);
  }
}
const dupT = Object.entries(titles).filter(([t, l]) => l.length > 1);
let sm = 0; try { sm = (fs.readFileSync(dir + 'sitemap.xml', 'utf8').match(/<loc>/g) || []).length; } catch (e) {}
// 같은 지역 학교 겹침 (5단어 묶음), 지역 페이지당 최대 8곳
const tx = h => (h.match(/<div class="x-sp">([\s\S]*)<\/div>\s*<\/main>/) || [, h])[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const sh = t => { const w = t.split(' '); const s = new Set(); for (let i = 0; i + 4 < w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
const ov = [];
const regs = html.filter(f => /^(region|area)\/[a-z]+-/.test(f));
for (const r of regs.filter((x, i) => i % 6 === 0)) {
  const h = fs.readFileSync(dir + r, 'utf8');
  const sch = [...new Set([...h.matchAll(/href="\/(school\/[^"\/]+\.html)"/g)].map(m => m[1].replace(/\.html$/, process.env.QA_SUB ? '/' + process.env.QA_SUB + '.html' : '.html')))].filter(f => fs.existsSync(dir + f)).slice(0, 8);
  const S = sch.map(f => sh(tx(fs.readFileSync(dir + f, 'utf8'))));
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const inter = [...S[i]].filter(x => S[j].has(x)).length; ov.push(Math.round(inter / Math.min(S[i].size, S[j].size) * 100)); }
}
ov.sort((a, b) => a - b);
// 다른 사이트와 같은 학교 페이지 겹침 (GEN_CMP=다른 사이트 폴더)
let cross = null; const cmp = process.env.GEN_CMP && process.env.GEN_CMP.replace(/\\/g, '/').replace(/\/?$/, '/');
if (cmp) { const cs = []; const sch = html.filter(f => f.startsWith('school/')); for (let i = 0; i < sch.length; i += 40) { const f = sch[i]; if (!fs.existsSync(cmp + f)) continue; const A = sh(tx(fs.readFileSync(dir + f, 'utf8'))), B = sh(tx(fs.readFileSync(cmp + f, 'utf8'))); const inter = [...A].filter(x => B.has(x)).length; cs.push(Math.round(inter / Math.min(A.size, B.size) * 100)); } cs.sort((a, b) => a - b); cross = cs.length ? { pairs: cs.length, median: cs[cs.length >> 1], p90: cs[Math.floor(cs.length * 0.9)], max: cs[cs.length - 1] } : null; }
console.log(JSON.stringify({ cross,
  html: html.length, sitemap: sm, noindex: noidx.length,
  brokenLinks: Object.keys(broken).length, brokenSample: Object.entries(broken).slice(0, 5).map(([u, l]) => u + ' <- ' + l[0] + ' (' + l.length + ')'),
  dupTitles: dupT.length, dupSample: dupT.slice(0, 3).map(([t, l]) => t + ' :: ' + l.slice(0, 3).join(',')),
  oddText: bad.length, oddSample: bad.slice(0, 5),
  overlap: ov.length ? { pairs: ov.length, median: ov[ov.length >> 1], p90: ov[Math.floor(ov.length * 0.9)], max: ov[ov.length - 1], over40: ov.filter(x => x >= 40).length } : null,
}, null, 1));
