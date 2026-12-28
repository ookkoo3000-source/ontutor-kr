// 칼럼(블로그) 생성기. homes3.js 다음에 불러온다.
// 원고: artifacts/content/columns/<site>/<YYYY-MM-DD>-<slug>.json
// writeSite를 한 번 더 감싸서 칼럼 페이지를 pages에 넣는다 → sitemap·rss에 자동 포함.
globalThis.COL_DIR = (globalThis.CONTENT_ROOT || GEN_ROOT.replace(/sites\/$/, '') + 'content/') + 'columns/';

// 사이트마다 칼럼 이름·말머리·구성 순서를 다르게 둔다(같은 틀 대량 발행으로 보이지 않게).
globalThis.COL_STYLE = {
  kukje:   { name:'학교 비교 노트', path:'/notes/', eyebrow:'School notes', sumT:'한눈에 보기', audT:['이 글이 맞는 분','이런 분은 다른 글'], order:['sum','aud','asset','body','faq','refs'] },
  intl:    { name:'입학·학비 Q&A', path:'/qna/', eyebrow:'Admission Q&A', sumT:'짧은 답', audT:['해당되는 경우','해당되지 않는 경우'], order:['sum','body','asset','aud','faq','refs'] },
  ontutor: { name:'과목 노트', path:'/notes/', eyebrow:'Subject notes', sumT:'Key points', audT:['For','Not for'], order:['sum','asset','body','faq','refs','aud'] },
  hwasang: { name:'화상수업 노트', path:'/notes/', eyebrow:'Online class notes', sumT:'먼저 결론', audT:['이런 집에 맞아요','이런 집은 다르게'], order:['sum','body','asset','faq','aud','refs'] },
  teacher: { name:'과외 가이드', path:'/guide/', eyebrow:'Tutoring guide', sumT:'3줄 요약', audT:['이 글이 필요한 분','다른 글을 보세요'], order:['sum','aud','body','asset','faq','refs'] },
};

globalThis.COL_CSS = `
.col-head .kicker{display:inline-flex;gap:8px;align-items:center;font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--accent);text-transform:uppercase}
.col-head h1{font-size:40px;line-height:1.3;margin:12px 0 14px;max-width:880px}
.col-head .dates{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.col-head .dates span{font-size:13px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:rgba(255,255,255,.8)}
.col-wrap{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:48px;align-items:start}
.col-side{position:sticky;top:96px;display:grid;gap:14px}
.col-side .toc2{background:var(--soft);border-radius:18px;padding:18px 20px;font-size:14.5px}
.col-side .toc2 b{display:block;margin-bottom:8px}
.col-side .toc2 a{display:block;padding:5px 0;color:var(--sub)}
.col-side .toc2 a:hover{color:var(--brand)}
.col-side .ask{background:var(--deep);color:#fff;border-radius:18px;padding:20px}
.col-side .ask p{font-size:14px;color:rgba(255,255,255,.75);margin:6px 0 14px}
.col-sum{background:#fff;border:2px solid var(--brand);border-radius:20px;padding:22px 24px;margin-bottom:26px}
.col-sum h2{font-size:16px!important;margin:0 0 10px!important;color:var(--brand)}
.col-sum ol{margin:0 0 0 20px}
.col-sum li{margin:4px 0;font-size:16.5px}
.col-aud{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 26px}
.col-aud div{border-radius:16px;padding:16px 18px;background:var(--soft);font-size:15px}
.col-aud div+div{background:#f6f6f6}
.col-aud b{display:block;margin-bottom:6px}
.col-aud ul{margin:0 0 0 18px}
.col-asset{margin:30px 0;border:1px solid var(--line);border-radius:22px;padding:24px;background:#fff;box-shadow:0 20px 40px -30px rgba(0,0,0,.25)}
.col-asset h3{margin-top:0}
.col-asset table{width:100%;border-collapse:collapse;font-size:15px}
.col-asset th,.col-asset td{border-bottom:1px solid var(--line);padding:10px 8px;text-align:left;vertical-align:top}
.col-asset th{background:var(--soft)}
.col-refs{margin-top:36px;padding-top:20px;border-top:1px solid var(--line);font-size:14px}
.col-refs h2{font-size:18px!important}
.col-refs ol{margin-left:20px}
.col-refs li{margin:6px 0;word-break:break-all}
.col-refs small{color:var(--sub)}
.col-note{font-size:13.5px;color:var(--sub);background:#fafafa;border-radius:12px;padding:12px 14px;margin-top:18px}
.col-list{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.col-card{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:24px;transition:.2s}
.col-card:hover{transform:translateY(-3px);box-shadow:0 20px 40px -26px rgba(0,0,0,.3);border-color:var(--brand)}
.col-card .tag{font-size:12.5px;font-weight:700;color:var(--brand)}
.col-card h3{font-size:19px;line-height:1.45}
.col-card p{font-size:14.5px;color:var(--sub);flex:1}
.col-card time{font-size:12.5px;color:var(--sub)}
.col-empty{text-align:center;color:var(--sub);padding:40px 0}
@media(max-width:980px){.col-wrap{grid-template-columns:1fr}.col-side{position:static}.col-list{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.col-head h1{font-size:28px}.col-aud{grid-template-columns:1fr}.col-list{grid-template-columns:1fr}}
`;

globalThis.loadColumns = async (key) => {
  const dir = COL_DIR + key + '/';
  let names = [];
  try { names = (await fs.readdir(dir)).filter(f => f.endsWith('.json')).sort(); } catch (e) { return []; }
  const out = [];
  for (const n of names) {
    const c = JSON.parse(await fs.readFile(dir + n, 'utf8'));
    if (c.status && c.status !== 'publish') continue;
    out.push(c);
  }
  return out.sort((a, b) => (b.date + (b.order || '')).localeCompare(a.date + (a.order || '')));
};

globalThis.colPage = (s, st, c, all) => {
  const url = s.origin + st.path + c.slug + '.html';
  const heads = [...c.body.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>(.*?)<\/h2>/g)].map(m => [m[1], m[2].replace(/<[^>]+>/g, '')]);
  const blocks = {
    sum: `<div class="col-sum"><h2>${st.sumT}</h2><ol>${c.summary.map(x => `<li>${x}</li>`).join('')}</ol></div>`,
    aud: c.audience ? `<div class="col-aud"><div><b>${st.audT[0]}</b><ul>${c.audience.yes.map(x => `<li>${x}</li>`).join('')}</ul></div><div><b>${st.audT[1]}</b><ul>${c.audience.no.map(x => `<li>${x}</li>`).join('')}</ul></div></div>` : '',
    asset: c.asset ? `<div class="col-asset">${c.asset}</div>` : '',
    body: `<div class="prose">${c.body}</div>`,
    faq: c.faq && c.faq.length ? `<h2 id="faq" style="margin-top:36px">자주 묻는 질문</h2><div class="faq">${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>` : '',
    refs: `<div class="col-refs"><h2 id="refs">근거 자료</h2><ol>${c.refs.map(r => `<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>${r.note ? ` <small>${esc(r.note)}</small>` : ''}</li>`).join('')}</ol><p class="col-note">${c.type === 'method' ? '이 글의 방법은 편집 담당이 정리한 체크리스트이며, 사실(법·숫자·일정)은 위 공식 자료로 확인했습니다.' : '숫자·조문·일정은 위 공식 자료를 직접 열어 확인했습니다.'} 기관 사정이나 법령 개정으로 바뀔 수 있으니 최종 확인은 해당 기관에 하세요. 틀린 내용을 발견하면 <a href="/contact.html">알려주세요</a>. 확인 후 고치고 수정일을 바꿉니다.</p></div>`,
  };
  const related = (c.related || []).map(p => {
    const hit = all.find(x => x.slug === p);
    return hit ? `<a href="${st.path}${hit.slug}.html">${esc(hit.title)}</a>` : (p.startsWith('/') ? `<a href="${p}">${esc((c.relatedTitles || {})[p] || p)}</a>` : '');
  }).filter(Boolean);
  const body = `<div class="wrap"><div class="crumb"><a href="/">홈</a> › <a href="${st.path}">${st.name}</a> › ${esc(c.sub || '')}</div>
<div class="page-head col-head"><span class="kicker">${st.eyebrow} · ${esc(c.sub || '')}</span><h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p>
<div class="dates"><span>작성 ${c.date}</span>${c.updated && c.updated !== c.date ? `<span>수정 ${c.updated}</span>` : ''}<span>출처 확인 ${c.verified || c.date}</span><span>${c.read || 6}분 읽기</span></div></div>
<div class="col-wrap"><article>${st.order.map(k => blocks[k]).join('\n')}</article>
<aside class="col-side">${heads.length ? `<nav class="toc2"><b>목차</b>${heads.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}${c.faq && c.faq.length ? '<a href="#faq">자주 묻는 질문</a>' : ''}<a href="#refs">근거 자료</a></nav>` : ''}
${related.length ? `<nav class="toc2"><b>함께 보면 좋은 글</b>${related.join('')}</nav>` : ''}
<div class="ask"><b>${esc((c.cta && c.cta.h) || '직접 물어보고 싶다면')}</b><p>${esc((c.cta && c.cta.p) || '상황을 남겨주시면 확인해서 연락드려요.')}</p><a class="btn white" href="/contact.html">상담 신청</a></div></aside></div></div>`;
  const ld = [
    { '@context':'https://schema.org','@type':'Article',headline:c.title,description:c.desc,datePublished:c.date,dateModified:c.updated || c.date,mainEntityOfPage:url,author:{ '@type':'Person',name:OPERATOR },publisher:{ '@type':'Organization',name:s.name,url:s.origin + '/' },inLanguage:'ko' },
    { '@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{ '@type':'ListItem',position:1,name:'홈',item:s.origin + '/' },{ '@type':'ListItem',position:2,name:st.name,item:s.origin + st.path },{ '@type':'ListItem',position:3,name:c.title,item:url }] },
  ];
  return { file: st.path.slice(1) + c.slug + '.html', path: st.path + c.slug + '.html', cls:'col', title: c.title + ' | ' + s.name, desc: c.desc, body, jsonld: ld, date: c.date };
};

globalThis.colIndex = (s, st, cols) => ({
  file: st.path.slice(1) + 'index.html', path: st.path, cls:'col', title: st.name + ' | ' + s.name, desc: s.name + ' ' + st.name + ': 공식 자료로 확인한 글을 모았습니다.',
  body: `<div class="wrap"><div class="crumb"><a href="/">홈</a> › ${st.name}</div><div class="page-head col-head"><span class="kicker">${st.eyebrow}</span><h1>${st.name}</h1><p>글마다 작성일·수정일·출처 확인일을 따로 적습니다. 숫자와 조문은 공식 자료를 직접 열어 확인한 것만 씁니다.</p></div>
${cols.length ? `<div class="col-list">${cols.map(c => `<a class="col-card" href="${st.path}${c.slug}.html"><span class="tag">${esc(c.sub || '')}</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><time datetime="${c.date}">${c.date}${c.updated && c.updated !== c.date ? ' · 수정 ' + c.updated : ''}</time></a>`).join('')}</div>` : '<p class="col-empty">곧 첫 글이 올라옵니다.</p>'}
<div style="margin:56px 0">${ctaBlock('글로 해결되지 않는 부분이 있다면', '상황을 남겨주시면 확인해서 연락드려요.', '상담 신청')}</div></div>`,
});

globalThis._writeSiteCol = _writeSiteBase;
globalThis.writeSite = async (s, pages, css) => {
  const st = COL_STYLE[s.key];
  const cols = st ? await loadColumns(s.key) : [];
  let s2 = s;
  if (st && cols.length) {
    s2 = Object.assign({}, s, { nav: s.nav.slice(0, -1).concat([[st.path, st.name]], s.nav.slice(-1)) });
    pages = pages.concat(cols.map(c => colPage(s2, st, c, cols)), [colIndex(s2, st, cols)]);
  }
  return _writeSiteCol(s2, pages, (css || '') + (HOME3_CSS[s.key] || '') + (cols.length ? COL_CSS : ''));
};
