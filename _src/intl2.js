/* intl2.js — intlschool.co.kr 를 "국제학교 입학·전학 1:1 과외" 사이트로 전환 (2026-12-26 사용자 승인 시안)
   - 축: 상황 단위(입학시험·인터뷰 / 해외 이주 전 / 전학 후 적응 / 귀국 편입), 전 세계 한국 학생 대상 온라인
   - 국제학교.kr(학교 단위), ontutor.kr(과목·시험 단위)와 겹치지 않게
   - 학비·자격 페이지는 입구 역할로 유지
   로드 순서: polish.js 다음 마지막 */
(() => {
const S = SITES.intl;
S.tagline = '국제학교 입학·전학 1:1 과외';
S.about = '국제학교 입학시험·인터뷰, 해외 이주 전 준비, 전학 후 적응, 귀국 편입을 돕는 1:1 화상과외. 전 세계 시차 맞춤.';
S.nav = [['/#situ', '상황별 준비'], ['/#flow', '무료 테스트'], ['/price.html', '수업료'], ['/admission.html', '지원 자격'], ['/tuition.html', '학비 비교'], ['/contact.html', '상담 신청']];
const f = (n) => n.toLocaleString('ko-KR') + '원';
const R = RATE_INTL;
const T = (t) => '/contact.html?topic=' + encodeURIComponent(t) + '#form';

const SIT = [
  { k: 'test', id: 's-test', t: '입학시험·인터뷰', sm: '지원 학교가 정해졌어요', ic: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    pk: '입학시험·인터뷰 준비', pt: '지원 4~8주 전부터 이렇게 준비해요',
    st: [['지원 학교 기준 확인', '학교 공식 안내에서 시험 과목·인터뷰 여부 확인'], ['평가 유형 연습', '영어 읽기·작문, 수학 배치 평가 유형 익히기'], ['인터뷰 리허설', '자기소개, 좋아하는 과목과 이유 말하기']],
    q: '영어 읽기·말하기와 수학 수준을 보고, 남은 기간에 맞는 주당 횟수를 알려드려요.',
    li: ['영어·수학 배치 평가 유형 익히기', '짧은 작문(Writing sample) 연습', '영어 인터뷰 질문에 답하기'], who: '지원 학교와 학년이 정해진 경우' },
  { k: 'move', id: 's-move', t: '해외 이주 전 준비', sm: '몇 달 뒤 출국해요', ic: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    pk: '해외 이주 전 준비', pt: '출국 3~6개월 전부터 이렇게 준비해요',
    st: [['갈 학교 교육과정 확인', 'IB, 영국식, 미국식 중 어느 쪽인지부터'], ['수업 영어 익히기', '수학·과학 용어, 지시문 읽기'], ['진도 맞추기', '현지 학년 기준으로 빠진 단원 채우기']],
    q: '갈 학교 교육과정을 기준으로 지금 수준과 빈 곳을 짚어 드려요.',
    li: ['그 나라 학교 교육과정 미리 보기', '수업 영어·과목 용어 먼저 익히기', '현지 학년 기준 수학 진도 맞추기'], who: '출국 3~6개월 전' },
  { k: 'eal', id: 's-eal', t: '전학 후 수업 적응', sm: '영어 수업이 버거워요', ic: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M8 7h8M8 11h6"/>',
    pk: '전학 후 수업 적응', pt: '첫 1~2학기 이렇게 도와요',
    st: [['학교 과제 함께 정리', '이번 주 과제와 마감부터 같이 보기'], ['과목 영어 따라잡기', '교과서 읽기와 핵심 용어'], ['혼자 하는 습관', '수업 노트 쓰기, 질문하는 법 연습']],
    q: '실제 학교 과제 하나를 같이 보며 어디서 막히는지 확인해요.',
    li: ['학교 과제·숙제 함께 정리', '과목별 영어 용어와 읽기', 'EAL 수업과 정규 수업 사이 메우기'], who: '전학 후 첫 1~2학기' },
  { k: 'back', id: 's-back', t: '귀국 후 편입', sm: '국내 국제학교로 옮겨요', ic: '<path d="M3 12h13M10 5l-7 7 7 7"/><path d="M21 4v16"/>',
    pk: '귀국 후 편입', pt: '국내 국제학교로 옮길 때 이렇게 준비해요',
    st: [['지원 자격 확인', '국적·해외 거주 기간 기준 먼저 확인'], ['교육과정 이어가기', '해외에서 하던 과정이 끊기지 않게'], ['편입 평가 준비', '영어·수학 평가와 인터뷰']],
    q: '해외 학교 성적표를 기준으로 지금 수준을 보고 준비 순서를 알려드려요.',
    li: ['국내 국제학교 지원 자격 먼저 확인', '해외에서 하던 교육과정 이어가기', '편입 평가·인터뷰 준비'], who: '해외 학교에서 국내로 옮길 때' },
];
const svg = (p, s = 19) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const FAQ = [
  ['해외에 살아도 수업할 수 있나요?', '네. 수업은 모두 1:1 화상으로 하고, 사는 나라의 시차에 맞춰 시간을 잡아요.'],
  ['지원할 학교가 아직 안 정해졌어요.', '괜찮아요. 상담 때 국적과 해외 거주 기간으로 지원 자격부터 같이 확인하고, 그다음 준비 순서를 잡아요.'],
  ['합격을 보장하나요?', '아니요. 저희는 학교 입학처가 아니라서 합격을 약속하지 않아요. 지원 학교 기준에 맞춰 준비 순서와 수업을 도와드려요.'],
  ['중간에 그만둘 수 있나요?', '네. 위약금 없이 그만둘 수 있고, 남은 수업료는 학원법 기준보다 불리하지 않게 정산해요.'],
];

const HOME = () => `
<section class="x-hero"><div class="wrap x-grid">
 <div>
  <span class="x-eye">국제학교 입학·전학 1:1 과외 · 전 세계 온라인</span>
  <h1>국제학교 <em>입학부터<br>첫 학기까지</em>,<br>1:1로 준비해요</h1>
  <p class="x-sub">입학시험과 영어 인터뷰, 전학 직후 수업 따라가기까지. 지금 상황을 고르면 무엇부터 준비할지 바로 보여드려요.</p>
  <p class="x-q" id="x-q">지금 우리 아이 상황은?</p>
  <div class="x-sit" role="group" aria-labelledby="x-q">${SIT.map((x, i) => `<button type="button" class="${i ? '' : 'on'}" data-k="${x.k}" aria-pressed="${i ? 'false' : 'true'}"><span class="ic">${svg(x.ic)}</span><span><b>${x.t}</b><small>${x.sm}</small></span></button>`).join('')}</div>
  <div class="x-cta"><a class="x-btn p" id="x-go" href="${T('입학시험·인터뷰')}"><span><span class="d">20분 </span>무료 테스트 신청 →</span></a><a class="x-btn s" href="/price.html">수업료 보기</a></div>
  <div class="x-chip"><span><b>시간당 ${f(R.base)}</b></span><span>3개월 이상 10% 할인</span><span>중도 해지 위약금 없음</span><span>나라별 시차 맞춤</span></div>
 </div>
 <div class="x-plan" aria-live="polite">
  <div class="ph"><img src="/assets/img/docs.jpg" alt="여권과 준비 체크리스트가 놓인 책상 (연출 이미지)" width="960" height="720"><span class="tag">연출 이미지</span><h3><small id="x-pk"></small><span id="x-pt"></span></h3></div>
  <div class="bd"><ol class="x-steps" id="x-ps"></ol><div class="x-test" id="x-pq"></div></div>
  <div class="ft"><span>예시 순서예요. 학교·학년마다 달라요.</span><a id="x-go2" href="${T('입학시험·인터뷰')}">맞춤 순서 받기 →</a></div>
 </div>
</div></section>

<div class="x-trust"><div class="wrap">
 <div><b>수업료 전부 공개</b>시간당 금액과 4주 합계를 숨기지 않아요</div>
 <div><b>20분 무료 테스트</b>수준을 먼저 보고 결정, 비용 없어요</div>
 <div><b>위약금 없음</b>중도 해지 가능, 환불은 학원법 기준 이상</div>
 <div><b>운영 ${OPERATOR}</b>상담 ${PHONE} · 실시간 채팅</div>
</div></div>

<section class="x-blk" id="situ"><div class="wrap">
 <div class="x-sh"><span>WHAT WE PREPARE</span><h2>상황마다 준비할 게 달라요</h2><p>학교마다 보는 시험과 기준이 달라서, 지원 학교의 공식 안내를 먼저 확인하고 그 기준에 맞춰 수업 순서를 짜요.</p></div>
 <div class="x-cards">${SIT.map((x, i) => `<div class="x-card" id="${x.id}"><span class="n">0${i + 1}</span><h3>${x.t}</h3><ul>${x.li.map(l => `<li>${l}</li>`).join('')}</ul><div class="who">${x.who}</div><a href="${T(x.t)}">이 상황으로 상담받기 →</a></div>`).join('')}</div>
 <p class="x-note">시험 이름과 방식은 학교마다 다릅니다. MAP Growth, CAT4 같은 평가를 쓰는 학교도 있고 자체 시험을 보는 학교도 있어서, 상담 때 지원 학교 공식 안내를 같이 확인해요.</p>
</div></section>

<section class="x-blk x-white" id="flow"><div class="wrap">
 <div class="x-sh"><span>FREE TEST</span><h2>무료 테스트는 이렇게 진행돼요</h2><p>등록 전에 선생님과 20분 먼저 수업해 보고 결정하세요. 비용은 없어요.</p></div>
 <ol class="x-flow">
  <li><b>신청</b><p>학년, 상황, 사는 곳(시간대)을 남겨 주세요. 학교 이름은 선택이에요.</p></li>
  <li><b>20분 테스트</b><p>화상으로 영어·수학 수준과 지금 막힌 곳을 확인해요.</p></li>
  <li><b>맞춤 순서 안내</b><p>남은 기간에 맞는 준비 순서와 주당 횟수, 수업료를 글로 보내 드려요.</p></li>
  <li><b>결정</b><p>맞으면 시작하고, 아니면 그대로 끝이에요. 등록을 권하는 연락은 하지 않아요.</p></li>
 </ol>
</div></section>

<section class="x-blk"><div class="wrap x-price">
 <div class="x-sh" style="margin:0"><span>TUITION</span><h2>수업료</h2><p>상황과 과목에 상관없이 같은 기준이에요. 같은 조건이면 누구나 같은 금액이에요.</p><a class="x-more" href="/price.html">수업료 자세히 보기 →</a></div>
 <div class="x-pt">
  <div><small>1개월</small><b>${f(R.base)}</b><span>시간당 · 주 2회 60분 4주 ${f(R.base * 8)}</span></div>
  <div class="best"><small>3개월 이상</small><b>${f(R.long)}</b><span>시간당 · 10% 할인 · 위약금 없음</span></div>
 </div>
</div></section>

<section class="x-blk x-white"><div class="wrap">
 <div class="x-sh"><span>FAQ</span><h2>자주 묻는 질문</h2></div>
 <div class="x-faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="x-blk"><div class="wrap">
 <div class="x-sh"><span>SCHOOL INFO</span><h2>학교 정보도 정리해 뒀어요</h2><p>준비 전에 알아 두면 좋은 자료예요. 학교 공식 안내와 법령 원문 기준이에요.</p></div>
 <div class="x-info">
  <a href="/admission.html"><b>지원 자격 확인</b><small>국적·해외 거주 기간으로 갈 수 있는 학교 유형</small><i>자격 보기 →</i></a>
  <a href="/tuition.html"><b>학교별 학비 비교</b><small>학교 공식 안내 기준, 확인일 표기</small><i>학비 표 보기 →</i></a>
  <a href="/recognition.html"><b>국내 학력 인정</b><small>졸업 후 국내 학력이 인정되는 학교</small><i>인정 여부 보기 →</i></a>
 </div>
</div></section>

<section class="x-end"><div class="wrap"><h2>먼저 20분만 수업해 보세요</h2><p>학년과 상황만 알려 주셔도 돼요. 맞지 않으면 등록하지 않으셔도 됩니다.</p><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="/contact.html#form">무료 테스트 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>

<script>(function(){var P=${JSON.stringify(Object.fromEntries(SIT.map(x => [x.k, [x.pk, x.pt, x.st, x.q, x.t]])))};
function show(k){var d=P[k];document.getElementById('x-pk').textContent=d[0];document.getElementById('x-pt').textContent=d[1];
document.getElementById('x-ps').innerHTML=d[2].map(function(s,i){return '<li data-n="'+(i+1)+'"><b>'+s[0]+'</b><p>'+s[1]+'</p></li>'}).join('');
document.getElementById('x-pq').innerHTML='<b>무료 테스트 20분</b>에서 '+d[3];
var u='/contact.html?topic='+encodeURIComponent(d[4])+'#form';document.getElementById('x-go').href=u;document.getElementById('x-go2').href=u;}
document.querySelectorAll('.x-sit button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.x-sit button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');show(b.dataset.k)})});
show('test');})();</script>`;

const CSS = `
/* intl2: 입학·전학 과외 홈 */
.x-hero{position:relative;background:radial-gradient(1100px 480px at 88% -12%,#f6e3c0 0,transparent 60%),linear-gradient(180deg,#fff 0,#fbf8f6 100%);padding:54px 0 64px;overflow:hidden}
.x-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:start}
.x-eye{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:#8c1d40;background:#f7e9ee;padding:7px 13px;border-radius:999px}.x-eye:before{content:"";width:7px;height:7px;border-radius:50%;background:#e0a526}
.x-hero h1{font-size:50px;line-height:1.16;font-weight:800;letter-spacing:-.035em;margin:18px 0 16px;color:#1d1418}
.x-hero h1 em{font-style:normal;color:#8c1d40;background:linear-gradient(transparent 68%,#f5dda6 68%)}
.x-sub{font-size:17.5px;line-height:1.65;color:#6b5e63;max-width:540px}
.x-q{margin:28px 0 10px;font-size:14px;font-weight:700;color:#4a3d42}
.x-sit{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:560px}
.x-sit button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:1.5px solid #eadfe3;border-radius:14px;padding:14px 16px;display:flex;gap:12px;align-items:center;transition:.15s}
.x-sit button:hover{border-color:#d8b9c4}.x-sit button:focus-visible{outline:3px solid #e0a526;outline-offset:2px}
.x-sit button.on{border-color:#8c1d40;box-shadow:0 0 0 3px #f3dbe3;background:#fffafb}
.x-sit .ic{width:38px;height:38px;flex:0 0 38px;border-radius:10px;background:#f7e9ee;color:#8c1d40;display:grid;place-items:center}.x-sit button.on .ic{background:#8c1d40;color:#fff}
.x-sit b{display:block;font-size:15.5px;color:#1d1418}.x-sit small{display:block;font-size:12.5px;color:#6b5e63;margin-top:2px}
.x-cta{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.x-btn{display:inline-flex;align-items:center;gap:8px;padding:16px 26px;border-radius:14px;font-weight:800;font-size:16px;text-decoration:none;cursor:pointer;border:0;font-family:inherit}
.x-btn.p{background:#8c1d40;color:#fff;box-shadow:0 10px 24px -10px rgba(140,29,64,.6)}.x-btn.s{background:#fff;border:1.5px solid #eadfe3;color:#1d1418}
.x-btn.g{background:#e0a526;color:#2a0b16}.x-btn.o{background:transparent;border:1.5px solid rgba(255,255,255,.4);color:#fff}
.x-chip{margin-top:16px;display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13.5px;color:#6b5e63}.x-chip b{color:#1d1418}.x-chip span:before{content:"✓ ";color:#8c1d40;font-weight:800}
.x-plan{position:relative;background:#fff;border:1px solid #eadfe3;border-radius:24px;box-shadow:0 30px 60px -30px rgba(42,11,22,.35);overflow:hidden}
.x-plan .ph{position:relative;height:170px;overflow:hidden}.x-plan .ph img{width:100%;height:100%;object-fit:cover;display:block}
.x-plan .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(42,11,22,.05) 20%,rgba(42,11,22,.82))}
.x-plan .tag{position:absolute;top:12px;right:12px;z-index:2;font-size:11px;font-weight:700;color:#fff;background:rgba(0,0,0,.45);padding:4px 9px;border-radius:999px}
.x-plan h3{position:absolute;left:22px;bottom:16px;right:22px;z-index:2;color:#fff;font-size:20px;font-weight:800;margin:0}
.x-plan h3 small{display:block;font-size:12.5px;font-weight:600;color:#f5dda6;margin-bottom:4px}
.x-plan .bd{padding:20px 22px 22px}
.x-steps{list-style:none;margin:0;padding:0}.x-steps li{position:relative;padding:0 0 16px 34px}.x-steps li:last-child{padding-bottom:4px}
.x-steps li:before{content:attr(data-n);position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#8c1d40;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center}
.x-steps li:after{content:"";position:absolute;left:10.5px;top:24px;bottom:2px;width:1px;background:#eadfe3}.x-steps li:last-child:after{display:none}
.x-steps b{font-size:15px}.x-steps p{font-size:13.5px;color:#6b5e63;margin:3px 0 0;line-height:1.5}
.x-test{margin-top:14px;background:#fbf4e6;border-radius:14px;padding:14px 16px;font-size:13.5px;line-height:1.55}.x-test b{color:#7a5410}
.x-plan .ft{display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid #eadfe3;padding:13px 22px;font-size:12.5px;color:#6b5e63}.x-plan .ft a{color:#8c1d40;font-weight:700;white-space:nowrap}
.x-trust{background:#2a0b16;color:#f2e6ea}.x-trust .wrap{display:grid;grid-template-columns:repeat(4,1fr)}
.x-trust .wrap>div{padding:20px 18px;border-left:1px solid rgba(255,255,255,.1);font-size:13px;color:#cdb8c0}.x-trust .wrap>div:first-child{border-left:0}.x-trust b{display:block;font-size:16px;color:#fff;margin-bottom:3px}
.x-blk{padding:72px 0;background:#fbf8f6}.x-white{background:#fff;border-top:1px solid #eadfe3;border-bottom:1px solid #eadfe3}
.x-sh{max-width:640px;margin-bottom:30px}.x-sh>span{font-size:13px;font-weight:800;color:#8c1d40;letter-spacing:.08em}.x-sh h2{font-size:32px;font-weight:800;letter-spacing:-.03em;margin:8px 0 10px}.x-sh p{color:#6b5e63;line-height:1.65;margin:0}
.x-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.x-card{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:22px;display:flex;flex-direction:column;scroll-margin-top:90px}.x-card .n{font-size:12px;font-weight:800;color:#c08a16}.x-card h3{font-size:18px;margin:8px 0 10px;letter-spacing:-.02em}
.x-card ul{list-style:none;font-size:14px;color:#4a3d42;line-height:1.55;margin:0;padding:0}.x-card li{padding:6px 0;border-top:1px dashed #eadfe3}.x-card li:first-child{border-top:0}
.x-card .who{margin-top:12px;font-size:12.5px;color:#6b5e63;background:#fbf8f6;border-radius:10px;padding:9px 11px}
.x-card>a{margin-top:auto;padding-top:14px;font-size:13.5px;font-weight:700;color:#8c1d40}
.x-note{font-size:12.5px;color:#6b5e63;margin-top:14px}
.x-flow{list-style:none;counter-reset:fl;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:0;padding:0}
.x-flow li{counter-increment:fl;position:relative;background:#fbf8f6;border-radius:18px;padding:22px 20px 20px}
.x-flow li:before{content:"STEP " counter(fl);display:block;font-size:11.5px;font-weight:800;color:#c08a16;letter-spacing:.06em;margin-bottom:8px}
.x-flow b{font-size:17px}.x-flow p{font-size:14px;color:#6b5e63;line-height:1.55;margin:6px 0 0}
.x-price{display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:center}
.x-more{display:inline-block;margin-top:14px;font-weight:700;color:#8c1d40}
.x-pt{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.x-pt>div{background:#fff;border:1px solid #eadfe3;border-radius:20px;padding:24px}.x-pt>div.best{border-color:#8c1d40;box-shadow:0 0 0 3px #f3dbe3}
.x-pt small{font-size:13px;font-weight:700;color:#8c1d40}.x-pt b{display:block;font-size:30px;font-weight:800;letter-spacing:-.03em;margin:6px 0}.x-pt span{font-size:13.5px;color:#6b5e63}
.x-faq{display:grid;gap:10px;max-width:820px}
.x-faq details{background:#fbf8f6;border-radius:14px;padding:16px 20px}.x-faq summary{cursor:pointer;font-weight:700;font-size:16px;list-style:none}.x-faq summary::-webkit-details-marker{display:none}
.x-faq summary:after{content:"+";float:right;color:#8c1d40;font-weight:800}.x-faq details[open] summary:after{content:"−"}.x-faq p{margin:10px 0 0;color:#4a3d42;line-height:1.65;font-size:15px}
.x-info{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.x-info a{background:#fff;border:1px solid #eadfe3;border-radius:16px;padding:18px 20px;display:block;text-decoration:none;color:#1d1418}
.x-info b{display:block;font-size:16px}.x-info small{color:#6b5e63;font-size:13px;line-height:1.5;display:block;margin-top:5px}.x-info i{font-style:normal;color:#8c1d40;font-size:13px;font-weight:700;display:block;margin-top:10px}
.x-end{background:#2a0b16;color:#fff;text-align:center;padding:64px 0}.x-end h2{font-size:30px;font-weight:800;margin:0 0 10px;color:#fff}.x-end p{color:#cdb8c0;margin:0}

/* 정보 페이지 본문: 새 홈 톤 */
.prose{font-size:16.5px;line-height:1.8;color:#4a3d42}
.prose h2{font-size:25px;font-weight:800;letter-spacing:-.03em;color:#1d1418;margin:44px 0 14px;padding-top:26px;border-top:1px solid #eadfe3}
.prose h2:first-child{border-top:0;padding-top:0;margin-top:8px}
.prose h3{font-size:19px;color:#1d1418;margin:28px 0 10px}
.prose ul{padding-left:0;list-style:none}.prose ul li{position:relative;padding:6px 0 6px 22px}.prose ul li:before{content:"";position:absolute;left:4px;top:17px;width:7px;height:7px;border-radius:50%;background:#8c1d40}
.prose table{width:100%;border-collapse:collapse;font-size:14.5px;background:#fff;border:1px solid #eadfe3;border-radius:14px;overflow:hidden;margin:16px 0}
.prose th{background:#f7e9ee;color:#6e1532;text-align:left;padding:11px 13px;font-size:13px}.prose td{padding:12px 13px;border-top:1px solid #eadfe3;vertical-align:top}
.prose .callout,.callout{background:#fbf4e6;border:0;border-left:4px solid #e0a526;border-radius:12px;padding:16px 18px;color:#4a3d42}
.prose .src,.src{font-size:12.5px;color:#6b5e63}.prose a{color:#8c1d40}
.cta.reveal{background:#2a0b16!important;border-radius:22px!important}/* 하위 페이지 상단: 새 홈과 같은 밝은 톤 */
.page-head{background:radial-gradient(900px 380px at 90% -20%,#f6e3c0 0,transparent 62%),linear-gradient(180deg,#fff 0,#fbf8f6 100%)!important;color:#1d1418!important;border-bottom:1px solid #eadfe3}
.page-head:before{opacity:.16!important}
.page-head:after{color:rgba(29,20,24,.45)!important}
.page-head h1{color:#1d1418!important;letter-spacing:-.03em}
.page-head p{color:#6b5e63!important}
.page-head .meta{background:#f7e9ee!important;color:#8c1d40!important;border:0!important}
.crumb{background:#fff!important}.crumb,.crumb a{color:#6b5e63!important}@media(max-width:900px){
 .x-hero{padding:26px 0 36px}.x-grid{grid-template-columns:1fr;gap:26px}.x-hero h1{font-size:33px}.x-sub{font-size:15.5px}
 .x-sit{gap:8px}.x-sit button{padding:12px;gap:9px;flex-direction:column;align-items:flex-start}.x-sit .ic{width:32px;height:32px;flex-basis:32px}.x-sit b{font-size:14.5px}.x-sit small{font-size:12px}
 .x-cta .x-btn{flex:1;justify-content:center;padding:15px 12px}.x-btn .d{display:none}.x-plan .ph{height:130px}
 .x-trust .wrap{grid-template-columns:1fr 1fr}.x-trust .wrap>div:nth-child(3){border-left:0}.x-trust .wrap>div{border-top:1px solid rgba(255,255,255,.08)}
 .x-cards,.x-info,.x-flow,.x-price,.x-pt{grid-template-columns:1fr}.x-sh h2{font-size:25px}.x-blk{padding:48px 0}.x-price{gap:20px}
}`;

const CONTACT = (s) => `<div class="narrow"><div class="crumb"><a href="/">홈</a> › 상담 신청</div><div class="page-head"><h1>무료 테스트·입학 준비 상담</h1><p>학년과 지금 상황만 남겨 주셔도 돼요. 20분 무료 테스트 일정과 준비 순서를 안내해 드려요.</p></div>
<div id="form"></div>${formShell(s, '상담하면 이렇게 받아요', [['20분 무료 테스트', '화상으로 영어·수학 수준과 막힌 곳을 확인해요'], ['맞춤 준비 순서', '지원 학교 기준과 남은 기간에 맞춰 순서를 잡아요'], ['수업료 안내', `시간당 ${f(R.base)}, 3개월 이상 ${f(R.long)}. 글로 보내 드려요`]], consultForm(s, SIT.map(x => x.t).concat(['학교 과목 수업', '아직 잘 모르겠어요']), ['초등 (G1~G5)', '중등 (G6~G8)', '고등 (G9~G12)', '유치·기타']))}<div style="margin-top:50px"></div>
${processSteps([['신청', '학년, 상황, 사는 곳(시간대)을 남겨 주세요'], ['20분 테스트', '화상으로 수준과 막힌 곳을 확인해요'], ['준비 순서 안내', '주당 횟수와 수업료를 글로 보내 드려요'], ['결정', '맞으면 시작, 아니면 그대로 끝이에요']])}
<p class="note" style="margin-top:16px">전화: <a href="tel:${PHONE_TEL}" style="text-decoration:underline">${PHONE}</a> · 학교 입학처가 아니며 합격을 약속하지 않습니다.</p></div>`;


const PRICE = () => {
  const b = R.base, l = R.long, row = (lbl, n) => `<tr><td>${lbl}</td><td>${n}시간</td><td>${f(b * n)}</td></tr>`;
  const PF = [
    ['상황마다 수업료가 다른가요?', `아니요. 입학시험 준비, 이주 전 준비, 전학 후 적응, 귀국 편입 모두 시간당 ${f(b)}이 기준이에요.`],
    ['3개월 등록 후 중간에 그만두면요?', '위약금이 없고 이미 받은 할인을 돌려 달라고 하지 않아요. 남은 수업료는 학원법 기준보다 불리하지 않게 정산하고, 방법은 시작 전에 글로 안내해 드려요.'],
    ['해외에 살아도 같은 금액인가요?', '네. 화상수업이라 사는 곳과 관계없이 같아요. 수업 시간만 그 나라 시차에 맞춰 잡아요.'],
    ['무료 테스트 뒤에 꼭 등록해야 하나요?', '아니요. 테스트 뒤 준비 순서와 수업료를 글로 보내 드리고, 결정은 그다음에 하시면 돼요.'],
  ];
  return { file: 'price.html', path: '/price.html', cls: 'x-pricep',
    title: `국제학교 입학·전학 과외 수업료 | 시간당 ${f(b)} · 20분 무료 테스트 | IntlSchool`,
    desc: `국제학교 입학시험·인터뷰, 이주 전 준비, 전학 후 적응 1:1 화상수업 수업료. 시간당 ${f(b)}, 3개월 이상 ${f(l)}(10% 할인), 주 2회 60분 4주 ${f(b * 8)}, 위약금 없음.`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: PF.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body: `<div class="narrow"><div class="crumb"><a href="/">홈</a> › 수업료</div><div class="page-head"><h1>수업료</h1><p>입학·전학 준비 1:1 화상수업의 수업료를 그대로 공개해요. 같은 조건이면 누구나 같은 금액이에요.</p><div class="meta">2026-12-26 기준</div></div>
<div class="x-pt" style="margin:8px 0 26px"><div><small>1개월</small><b>${f(b)}</b><span>시간당 · 주 2회 60분 4주 ${f(b * 8)}</span></div><div class="best"><small>3개월 이상</small><b>${f(l)}</b><span>시간당 · 10% 할인 · 위약금 없음</span></div></div>
<h2 class="x-h2">4주 기준 예시</h2>
<table class="x-tbl"><thead><tr><th>수업 횟수</th><th>4주 수업 시간</th><th>1개월 등록</th></tr></thead><tbody>${row('주 1회 60분', 4)}${row('주 2회 60분', 8)}${row('주 2회 90분', 12)}${row('주 3회 60분', 12)}</tbody></table>
<p class="x-note">계산: 시간당 금액 × 주당 횟수 × 회당 시간 × 4주. 3개월 이상 등록하면 시간당 ${f(l)}으로 계산해요 (예: 주 2회 60분 12주 ${f(l * 24)}).</p>
<h2 class="x-h2">자주 묻는 질문</h2>
<div class="x-faq">${PF.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
<div class="x-end" style="border-radius:22px;margin:40px 0"><h2>먼저 20분만 수업해 보세요</h2><p>비용 없이 수준을 확인하고, 준비 순서와 수업료를 글로 받아 보세요.</p><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="/contact.html#form">무료 테스트 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></div>` };
};
const PRICE_CSS = `
.x-h2{font-size:22px;font-weight:800;margin:30px 0 12px}
.x-tbl{width:100%;border-collapse:collapse;background:#fff;border:1px solid #eadfe3;border-radius:14px;overflow:hidden;font-size:15px}
.x-tbl th{background:#f7e9ee;color:#6e1532;text-align:left;padding:12px 14px;font-size:13.5px}.x-tbl td{padding:12px 14px;border-top:1px solid #eadfe3}.x-tbl td:last-child{font-weight:800}
@media(max-width:900px){.x-pricep .x-pt{grid-template-columns:1fr}}`;

// trust.js 가 intl 홈에 넣는 "운영자 수업 안내" 블록은 새 홈에서 수업료 섹션과 겹치므로 뺀다
const _lay = globalThis.layout;
globalThis.layout = (s, o) => {
  if (s.key === 'intl' && o.path === '/' && o.body) o = Object.assign({}, o, { body: o.body.replace(/<section class="blk tight"><div class="wrap"><div class="svc[\s\S]*?<\/section>/g, '') });
  return _lay(s, o);
};

// 정보 페이지(자격·학비·학력 인정) 끝에 "준비는 이렇게 도와드려요" 연결 블록
const BRIDGE = (lead) => `<div class="x-bridge"><div class="x-sh" style="margin-bottom:18px"><span>NEXT STEP</span><h2>${lead}</h2><p>자료 확인이 끝났다면, 지금 상황에 맞춰 준비 순서를 잡아 드려요. 20분 무료 테스트로 시작해요.</p></div>
<div class="x-bl">${SIT.map(x => `<a href="${T(x.t)}"><span class="ic">${svg(x.ic, 18)}</span><b>${x.t}</b><small>${x.who}</small></a>`).join('')}</div>
<div class="x-cta"><a class="x-btn p" href="/contact.html#form">무료 테스트 신청 →</a><a class="x-btn s" href="/price.html">수업료 보기</a></div></div>`;
const BRIDGE_CSS = `
.x-bridge{max-width:1080px;margin:56px auto 64px;padding:34px 32px;background:#fbf8f6;border:1px solid #eadfe3;border-radius:24px}
.x-bl{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.x-bl a{background:#fff;border:1.5px solid #eadfe3;border-radius:14px;padding:16px;text-decoration:none;color:#1d1418;display:block;transition:.15s}.x-bl a:hover{border-color:#8c1d40}
.x-bl .ic{width:34px;height:34px;border-radius:10px;background:#f7e9ee;color:#8c1d40;display:grid;place-items:center;margin-bottom:10px}
.x-bl b{display:block;font-size:15px}.x-bl small{display:block;font-size:12.5px;color:#6b5e63;margin-top:3px}
@media(max-width:900px){.x-bridge{margin:40px 16px;padding:24px 18px}.x-bl{grid-template-columns:1fr 1fr}}`;
const BRIDGE_AT = { '/admission.html': '자격이 되면, 이제 입학 준비예요', '/tuition.html': '학교를 골랐다면, 이제 입학 준비예요', '/recognition.html': '학교를 정했다면, 준비는 이렇게 도와드려요' };
globalThis.X_CSS_HOME = CSS;
const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  if (s.key !== 'intl') return _ws(s, pages, css);
  pages = pages.map(p => {
    if (p.path === '/' && !p.spec) return Object.assign({}, p, { cls: 'home x-home', body: HOME(),
      title: '국제학교 입학·전학 과외 | 입학시험·영어 인터뷰·첫 학기 1:1 | IntlSchool',
      desc: '국제학교 입학시험·영어 인터뷰 준비, 해외 이주 전 준비, 전학 후 수업 적응, 귀국 편입까지 1:1 화상과외로 도와드려요. 전 세계 시차 맞춤, 20분 무료 테스트.',
      jsonld: [].concat(p.jsonld || [], [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]) });
    if (p.path === '/contact.html') return Object.assign({}, p, { body: CONTACT(s), title: '무료 테스트·입학 준비 상담 신청 | IntlSchool', desc: '국제학교 입학시험·인터뷰, 해외 이주 전 준비, 전학 후 적응, 귀국 편입. 학년과 상황을 남기면 20분 무료 테스트와 준비 순서를 안내합니다.' });
    if (BRIDGE_AT[p.path]) return Object.assign({}, p, { body: p.body + BRIDGE(BRIDGE_AT[p.path]) });
    return p;
  }).filter(p => p.path !== '/price.html').concat([PRICE()]);
  return _ws(s, pages, (css || '') + CSS + PRICE_CSS + BRIDGE_CSS);
};
})();
