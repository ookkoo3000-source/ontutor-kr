/* intl3.js — intlschool.co.kr 상황별 페이지 4개 (2026-12-26)
   입학시험·인터뷰 / 해외 이주 전 / 전학 후 적응(EAL) / 귀국 편입
   사실은 학교·시험 제작사·법령 공식 자료만, 확인일 2026-12-26. 학교 기출 전재·합격 보장 금지.
   로드 순서: intl2.js 다음 */
(() => {
const f = (n) => n.toLocaleString('ko-KR') + '원';
const R = RATE_INTL, CHK = '2026-12-26';
const T = (t) => '/contact.html?topic=' + encodeURIComponent(t) + '#form';
const svg = (p, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SRC = (u, t) => `<a href="${u}" target="_blank" rel="nofollow noopener">${t}</a>`;

const PAGES = [
/* ───────────── 1. 입학시험·인터뷰 ───────────── */
{ file: 'entrance-test.html', topic: '입학시험·인터뷰', short: '입학시험·인터뷰',
  title: '국제학교 입학시험 준비 | NLCS·KIS·브랭섬홀 MAP·CAT4·인터뷰 1:1 | IntlSchool',
  desc: '국제학교 입학 평가는 학교마다 달라요. MAP Growth, CAT4, 영어 시험, 작문, 인터뷰를 학교 공식 안내 기준으로 정리하고 4~8주 준비 순서와 20분 무료 테스트를 안내합니다.',
  eye: '입학시험·인터뷰 준비', h1: '국제학교 입학시험 준비,<br><em>학교가 보는 것</em>부터 맞춰요',
  lead: '같은 "입학시험"이라도 학교마다 보는 게 달라요. 지원 학교의 공식 안내를 먼저 확인하고, 그 평가에 맞춰 영어·수학·작문·인터뷰를 준비해요.',
  chips: ['MAP Growth', 'CAT4', '영어 작문', '1:1 인터뷰'],
  who: ['지원할 학교와 학년이 정해졌어요', '입학 평가까지 1~2달 남았어요', '해외에서 온라인으로 평가를 봐요'],
  facts: [
    ['MAP Growth', '답에 따라 문제 난이도가 바뀌는 적응형 시험이에요. 수학·읽기·언어·과학을 보고, 점수는 학년과 상관없이 위치를 보여 주는 RIT 점수로 나와요. NWEA 기준 과목마다 시간 제한은 없고 보통 45~55분 걸려요. 다만 학교가 시간을 따로 정하기도 해요(예: KIS Jeju는 MAP 수학 30분으로 안내).', SRC('https://www.nwea.org/resource-center/fact-sheet/46825/MAP-Growth-NWEA_factSheet.pdf', 'NWEA 공식 자료') + ' · ' + SRC('https://kis.ac/2026-27-admissions-process', 'KIS Jeju 입학 안내')],
    ['CAT4', '언어·수리·비언어·공간 4가지 추론 능력을 보는 시험이에요. 배운 지식보다 추론 능력을 보도록 만들어졌어요(언어 영역은 기본 어휘·상식도 일부 봐요).', SRC('https://support.gl-assessment.co.uk/knowledge-base/assessments/cat4-support/general-information/what-is-in-each-battery', 'GL Assessment 공식 자료')],
    ['영어 배치 평가', 'WIDA Screener처럼 듣기·읽기·말하기·쓰기 4영역을 보고 영어 지원(EAL)이 필요한지 판단하는 시험을 쓰는 학교도 있어요. WIDA는 EAL이 필요한 학생인지 가려내는 용도로 만들었다고 안내해요. 다만 Forest City처럼 입학 평가에 함께 쓰는 학교도 있어요.', SRC('https://wida.wisc.edu/sites/default/files/resource/WIDA-Screener-Interpretive-Guide.pdf', 'WIDA 공식 자료')],
    ['작문과 인터뷰', '많은 학교가 짧은 영어 작문과 1:1 또는 그룹 인터뷰를 함께 봐요. 해외 지원자는 온라인으로 보게 하는 학교도 있어요.', SRC('https://www.branksome.asia/admissions/admissions-process', 'Branksome Hall Asia 입학 안내')],
  ],
  extra: `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>SCHOOL EXAMPLES</span><h2>학교마다 이렇게 달라요</h2><p>학교 공식 입학 안내에 적힌 평가만 옮겼어요 (주로 2027-28학년도 모집 안내, ${CHK} 확인). 평가 구성은 해마다 바뀔 수 있어서 지원 전에 학교 안내를 꼭 다시 보세요.</p></div>
<div class="x-tw"><table class="x-tbl x-cmp"><thead><tr><th>학교</th><th>학년</th><th>학교가 안내한 평가</th></tr></thead><tbody>
<tr><td><b>NLCS Jeju</b><small>노스런던컬리지잇스쿨 제주</small></td><td>Year 6~9</td><td>CAT4 또는 MAP Growth 중 선택, PTM 수학, Pearson English Level Test → 2단계 온라인 1:1 영어 인터뷰<br><small>Year 10 이상은 CAT4만 가능</small></td></tr>
<tr><td><b>KIS Jeju</b><small>한국국제학교 제주 · 학교 현장 평가</small></td><td>G3~G8<br>G9 이상</td><td>MAP 수학·읽기, 작문, 그룹 인터뷰<br>MAP 수학, 작문, 그룹 인터뷰, ITP TOEFL</td></tr>
<tr><td><b>Branksome Hall Asia</b><small>브랭섬홀 아시아 · 제주</small></td><td>G6~G11</td><td>MAP 읽기·언어·수학, 영어 에세이, 1:1 인터뷰. 해외 지원자는 온라인 MAP 수학, 온라인 인터뷰, Duolingo 점수로 MAP 읽기·언어·에세이 대체. 한국 국적자는 한국어 에세이 추가</td></tr>
<tr><td><b>Forest City International School</b><small>포레스트시티 국제학교 · 말레이시아 조호르</small></td><td>G3 이상</td><td>30분 인터뷰, WIDA 영어 평가, 수학 평가(대면·온라인 가능). CAT4는 입학 후</td></tr>
</tbody></table></div>
<p class="x-src">출처: ${SRC('https://www.nlcsjeju.co.kr/admissions/assessment', 'NLCS Jeju')} · ${SRC('https://kis.ac/2026-27-admissions-process', 'KIS Jeju')} · ${SRC('https://www.branksome.asia/admissions/admissions-process', 'Branksome Hall Asia')} · ${SRC('https://cats-fc.org/admissions', 'Forest City International School')}</p></div></section>`,
  steps: [['1주차', '지원 학교 공식 안내 확인', '평가 과목과 인터뷰 형식을 확인하고, 무료 테스트로 영어·수학 위치를 봐요.'], ['2~3주차', '평가 형식 익히기', 'MAP의 적응형 방식, CAT4 추론 문제 유형, 학교 영어 시험 형식에 미리 익숙해져요.'], ['4~6주차', '작문 루틴과 수학 빈 곳', '주제를 받고 정해진 시간 안에 쓰고 고치는 연습을 해요. 학년 범위 수학에서 빠진 단원을 채워요.'], ['마지막 1~2주', '인터뷰 리허설', '자기소개, 좋아하는 과목과 이유, 최근 읽은 책을 영어로 설명해요. 실전 시간에 맞춰 풀어 봐요.']],
  test: ['영어 지문 1개를 읽고 짧게 말하기', '학년 범위 수학 몇 문제로 빈 곳 찾기', '지원 학교와 남은 기간 확인 → 주당 횟수 제안'],
  lesson: [['10분', '지난 과제 확인'], ['20분', '평가 유형 문제 (수학 또는 읽기)'], ['20분', '작문 쓰고 바로 고치기'], ['10분', '인터뷰 질문 하나 답해 보기']],
  nots: ['학교 시험 문제를 구해서 쓰지 않아요', '합격을 약속하지 않아요', 'CAT4 점수를 단기간에 올려 준다고 하지 않아요'],
  faq: [
    ['MAP 시험도 공부하면 점수가 오르나요?', 'MAP은 수학·읽기 같은 학년 범위 실력을 재는 시험이라, 빠진 단원을 채우고 읽기를 꾸준히 하면 실력이 그대로 반영돼요. 문제 형식에 미리 익숙해지는 것도 실전에서 도움이 돼요.'],
    ['CAT4는 준비가 필요 없나요?', 'CAT4는 배운 지식보다 추론 능력을 보도록 만들어져서 벼락치기로 크게 바뀌는 시험은 아니에요. 다만 처음 보는 문제 유형에 당황하지 않도록 형식을 미리 보는 건 의미가 있어요.'],
    ['해외에 사는데 평가를 온라인으로 보나요?', '학교마다 달라요. Branksome Hall Asia처럼 해외 지원자의 온라인 평가를 공식 안내하는 학교도 있어요. 지원 학교 안내를 같이 확인해 드려요.'],
    ['인터뷰에서는 뭘 물어보나요?', '질문을 공개하지 않는 학교가 많아요. 그래서 정답을 외우기보다 자기소개, 좋아하는 과목과 이유, 최근 읽은 책처럼 자기 생각을 영어로 설명하는 연습을 해요.'],
    ['몇 주 전부터 시작해야 하나요?', '보통 4~8주를 잡지만 영어 수준과 학교 기준에 따라 달라요. 20분 무료 테스트 뒤에 남은 기간에 맞는 주당 횟수를 제안해 드려요.'],
  ],
},
/* ───────────── 2. 해외 이주 전 ───────────── */
{ file: 'before-moving.html', topic: '해외 이주 전 준비', short: '해외 이주 전 준비',
  title: '국제학교 학년 계산기·해외 이주 전 준비 | Year·Grade 배정 1:1 | IntlSchool',
  desc: '출국 3~6개월 전부터 국제학교 첫 학기를 준비하세요. 9월 1일 기준 학년 배정 계산기, IB·영국식·미국식 교육과정 차이, 수업 영어와 수학 진도 맞추기를 안내합니다.',
  eye: '해외 이주 전 준비', h1: '해외 이주 전 국제학교 준비,<br><em>학년 확인</em>부터 첫 학기까지',
  lead: '국제학교는 학년을 정하는 기준도, 수업 방식도 한국과 달라요. 갈 학교의 학년과 교육과정을 먼저 확인하고, 수업 영어와 수학 진도를 미리 맞춰요.',
  chips: ['학년 배정', 'IB · 영국식 · 미국식', '수업 영어', '수학 진도'],
  who: ['주재원·이민으로 몇 달 뒤 출국해요', '갈 학교가 정해졌거나 고르는 중이에요', '아이가 영어 수업이 처음이에요'],
  facts: [
    ['학년은 생년월일로 정해요', '해외 국제학교는 9월 1일 기준 나이로 학년을 정하는 곳이 많지만 학교마다 달라요. 예를 들어 싱가포르 UWCSEA는 2027년 8월 입학 기준 2014년 9월 1일~2015년 8월 31일생을 Grade 7로 배정해요. 반면 제주 KIS·브랭섬홀은 한국 학교에서 오는 학생에게 출생연도(1~12월) 기준을 써요.', SRC('http://www.uwcsea.edu.sg/admissions/eligibility/age-and-grade', 'UWCSEA 학년 배정 안내') + ' · ' + SRC('https://kis.ac/2026-27-admissions-process', 'KIS Jeju 입학 안내')],
    ['한국과 학년이 달라질 수 있어요', '한국은 1~12월생이 같은 학년이고 3월에 학년이 바뀌어요. 그래서 9월 1일 기준 학교에서는 1~8월생의 학년 숫자가 한국보다 하나 높아요. 아래 계산기로 확인해 보세요.', ''],
    ['영국식은 Year, 미국식은 Grade', '영국식 Year 숫자는 같은 나이의 미국식 Grade보다 하나 커요(Year 7 = Grade 6). 영국식 학교는 보통 Year 10~11 두 해 동안 IGCSE를 공부해요.', SRC('https://www.uwcsea.edu.sg/admissions/eligibility/age-and-grade', 'UWCSEA 학년 비교표') + ' · ' + SRC('https://www.nordangliaeducation.com/bvis-hcmc/admissions/age-and-grade-comparison', 'BVIS 호찌민 학년표')],
    ['입학 평가를 출국 전에 보기도 해요', '해외 지원자에게 온라인 평가와 인터뷰를 안내하는 학교가 있어요. 평가가 있다면 출국 전 준비 일정에 넣어야 해요.', SRC('https://www.branksome.asia/admissions/admissions-process', 'Branksome Hall Asia 입학 안내')],
  ],
  extra: `<section class="x-blk x-white"><div class="wrap x-calcw"><div class="x-sh" style="margin:0"><span>GRADE CHECK</span><h2>우리 아이, 몇 학년으로 갈까?</h2><p>9월 1일 기준으로 학년을 정하는 학교를 예로 계산해요. 학교마다 기준일과 예외가 달라서 최종 학년은 학교가 정해요.</p></div>
<div class="x-calc" id="x-gc"><div class="row"><label>출생 연도<select id="gc-y">${Array.from({ length: 18 }, (_, i) => 2023 - i).map(y => `<option${y === 2015 ? ' selected' : ''}>${y}</option>`).join('')}</select></label><label>출생 월<select id="gc-m">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}"${i === 2 ? ' selected' : ''}>${i + 1}월</option>`).join('')}</select></label><label>입학 시기<select id="gc-s">${[2026, 2027, 2028].map(y => `<option value="${y}"${y === 2027 ? ' selected' : ''}>${y}년 8~9월</option>`).join('')}</select></label></div>
<div class="out" id="gc-o"></div><p class="x-note">계산 방법: 9월 1일 기준 학교(예: UWCSEA)의 학년표와 같은 방식. 한국 학년은 같은 해 9월 기준이에요. 제주 국제학교처럼 한국 학교 출신에게 출생연도 기준을 쓰는 학교는 결과가 달라요.</p></div>
<script>(function(){var y=document.getElementById('gc-y'),m=document.getElementById('gc-m'),s=document.getElementById('gc-s'),o=document.getElementById('gc-o');
function kr(n){if(n<1)return '초등 입학 전';if(n<=6)return '초'+n;if(n<=9)return '중'+(n-6);if(n<=12)return '고'+(n-9);return '고등 졸업 이후'}
function run(){var by=+y.value,bm=+m.value,sy=+s.value,c=bm>=9?by+1:by,g=sy-c-5,k=sy-by-6;
if(g<1||g>12){o.innerHTML='<p>이 조합은 Grade 1~12 범위를 벗어나요. 유치부·졸업 학년은 학교에 직접 확인해 주세요.</p>';return}
o.innerHTML='<div><small>Grade 학교</small><b>Grade '+g+'</b></div><div><small>영국식</small><b>Year '+(g+1)+'</b></div><div><small>같은 시기 한국</small><b>'+kr(k)+'</b></div>'+(g+0!==k?'<p class="diff">한국 학년과 다르게 배정될 수 있는 경우예요. 빠지는 단원이 없는지 상담 때 같이 봐요.</p>':'<p class="same">한국 학년과 같은 학년이에요.</p>')}
[y,m,s].forEach(function(e){e.addEventListener('change',run)});run();})();</script></div></section>`,
  steps: [['출국 3~6개월 전', '학교·학년·교육과정 확인', '갈 학교가 IB, 영국식, 미국식 중 무엇인지와 배정 학년을 확인하고 무료 테스트를 봐요.'], ['2~3개월 전', '수업 영어 익히기', '지시문 읽기와 수학·과학 용어처럼 수업에서 바로 쓰는 영어부터 익혀요.'], ['1~2개월 전', '수학 진도 맞추기', '현지 학년 기준으로 빠지는 단원을 채우고, 영어로 된 수학 문제를 읽고 설명해 봐요.'], ['출국 직전', '첫 주 준비', '선생님께 질문하기, 모르는 걸 다시 묻기처럼 첫 주에 필요한 표현을 연습해요.']],
  test: ['갈 학교 교육과정 기준으로 영어 읽기 확인', '현지 학년 기준 수학 빈 곳 찾기', '출국까지 남은 기간 → 준비 순서 제안'],
  lesson: [['10분', '이번 주 영어 표현 점검'], ['20분', '수업 지시문·과목 용어 읽기'], ['20분', '영어로 수학 문제 풀고 설명하기'], ['10분', '질문하는 표현 연습']],
  nots: ['교육과정 사이에 우열이 있다고 말하지 않아요', '학년 배정을 저희가 정해 드린다고 하지 않아요', '영어 실력을 몇 달 만에 원어민 수준으로 만든다고 하지 않아요'],
  faq: [
    ['한 학년 올리거나 내릴 수 있나요?', '학교마다 예외 기준이 달라요. 이전 학교에서 한 학년을 다 마쳤는지 등을 보고 개별로 정하는 학교도 있어요. 지원 학교에 직접 문의해야 하고, 상담 때 질문할 내용을 같이 정리해 드려요.'],
    ['영어를 얼마나 해 가야 하나요?', '학교마다 기준이 달라요. 영어 지원(EAL) 수업을 운영하는 학교가 많고, 추가 비용을 받는 학교도 있어요. 출국 전에는 수업 지시문과 과목 용어처럼 바로 쓰는 영어부터 준비하는 게 좋아요.'],
    ['한국 수학 진도가 빠르니 수학은 괜찮지 않나요?', '계산은 앞서 있어도 영어 지시문과 서술형 설명에서 막힐 수 있어요. 영어로 수학 문제를 읽고 풀이를 말로 설명하는 연습을 함께 해요.'],
    ['IB, 영국식, 미국식 중 뭐가 좋나요?', '우열보다는 아이 학년, 머무는 기간, 이후 진학 계획에 맞는지가 중요해요. 상담 때 상황을 듣고 각 과정에서 미리 준비할 것을 알려 드려요.'],
    ['언제부터 시작하면 좋나요?', '출국 3~6개월 전이 여유 있어요. 시간이 짧으면 수업 영어와 수학 빈 곳처럼 첫 학기에 바로 필요한 것부터 해요.'],
  ],
},
/* ───────────── 3. 전학 후 적응 (EAL) ───────────── */
{ file: 'eal-support.html', topic: '전학 후 수업 적응', short: '전학 후 수업 적응',
  title: '국제학교 EAL이란? 기간·비용·전학 후 수업 적응 1:1 | IntlSchool',
  desc: '친구랑은 말이 통하는데 수업은 버거울 때. 생활 영어와 학업 영어의 차이, 학교 EAL 지원 방식과 비용 사례, 과제·과목 영어를 따라잡는 1:1 화상수업을 안내합니다.',
  eye: '전학 후 수업 적응', h1: '국제학교 EAL, 친구랑은 말이 통하는데<br><em>수업은 버거울 때</em>',
  lead: '생활 영어와 수업에서 쓰는 영어는 익히는 데 걸리는 시간이 달라요. 학교 과제와 과목 영어를 기준으로, 아이가 혼자 수업을 따라갈 수 있을 때까지 1:1로 도와요.',
  chips: ['EAL', '과목 영어', '과제 관리', '서술형 쓰기'],
  who: ['국제학교로 옮긴 지 1~2학기 됐어요', 'EAL 수업을 받고 있어요', '과제 마감과 서술형 답이 어려워요'],
  facts: [
    ['생활 영어 1~2년, 학업 영어 5~7년', '친구와 대화하는 영어는 보통 1~2년이면 익숙해지지만, 교과서·에세이·시험에 쓰는 학업 영어는 5~7년 걸린다고 안내하는 학교가 많아요(SAS, 타이베이 유러피언 스쿨). 호주 NSW 교육부 자료는 약 6년, 학업이 끊겼던 학생은 더 길다고 봐요.', SRC('https://education.nsw.gov.au/content/dam/main-education/teaching-and-learning/curriculum/multicultural-education/eald/urh/What_are_BICS_and_CALP.pdf', '호주 NSW 교육부 자료') + ' · ' + SRC('https://www.sas.edu.sg/admissions/eal', 'SAS EAL 안내')],
    ['학교 EAL 지원은 방식이 여러 가지예요', '소그룹 수업과 교실 안 지원을 함께 하는 학교가 많아요. 싱가포르 SAS 초등부는 가장 기초 단계에서 소그룹 지도, 담임 교실 지원, 매일 영어 수업을 함께 하고, 윗 단계는 주로 교실 안에서 지원한다고 안내해요. 단계마다 약 2년이 걸리는 경우가 흔하대요.', SRC('https://www.sas.edu.sg/admissions/eal', 'SAS EAL 안내')],
    ['추가 비용을 받는 학교도 있어요', 'SAS는 초등부 기초 단계 EAL에 연 $6,990(2025-26학년도, 학교 표기 그대로)를, 타이베이 유러피언 스쿨 영국식 초등부는 학기당 NT$90,000(New to English) 또는 NT$75,000(Developing Competence)를 따로 받는다고 안내해요(2026-27, Competent 단계는 추가 비용 없음).', SRC('https://www.sas.edu.sg/admissions/eal', 'SAS') + ' · ' + SRC('https://resources.finalsite.net/images/v1787555896/taipeieuropeanschoolcom/j6clj3aedovzzbfrdqyb/2026BPS_EAL_0805.pdf', 'TES')],
    ['EAL이 끝나도 학업 영어는 계속 자라요', 'EAL 지원이 끝난 뒤에도 아이는 여전히 영어를 배우는 중이라고 안내하는 학교가 있어요. 수업 영어는 한동안 꾸준히 챙겨야 해요. 타이베이 유러피언 스쿨은 EAL 지원이 필요하다고 판정되면 선택이 아니라고 안내해요.', SRC('https://resources.finalsite.net/images/v1787555896/taipeieuropeanschoolcom/j6clj3aedovzzbfrdqyb/2026BPS_EAL_0805.pdf', 'TES EAL 안내')],
  ],
  extra: `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>WHERE IT GETS HARD</span><h2>수업에서 자주 막히는 곳</h2><p>생활 영어가 되는 아이도 아래에서 많이 막혀요. 무료 테스트에서 어디부터인지 같이 찾아요.</p></div>
<div class="x-two"><div class="x-bics"><div><small>생활 영어</small><b>1~2년</b><p>친구와 대화, 수업 중 간단한 지시 듣기, 운동·놀이</p></div><div class="hi"><small>학업 영어</small><b>5~7년</b><p>교과서 읽기, 과목 용어, 서술형 답, 에세이, 시험 문제</p></div></div>
<ul class="x-hard"><li><b>과목 용어</b>photosynthesis, equation, evaluate처럼 과목마다 새 단어가 쏟아져요</li><li><b>긴 지시문</b>무엇을 하라는 건지 몰라서 과제를 잘못 해 가요</li><li><b>서술형 답</b>아는 내용인데 영어 문장으로 설명을 못 해요</li><li><b>과제 마감</b>여러 과목 과제가 겹치면 순서를 못 잡아요</li><li><b>질문하기</b>모르는 걸 수업 중에 묻지 못하고 넘어가요</li></ul></div>
<p class="x-src">출처: ${SRC('https://education.nsw.gov.au/content/dam/main-education/teaching-and-learning/curriculum/multicultural-education/eald/urh/What_are_BICS_and_CALP.pdf', 'NSW 교육부 BICS·CALP 자료')} · ${SRC('https://www.sas.edu.sg/admissions/eal', 'SAS EAL')}</p></div></section>`,
  steps: [['매주 시작', '이번 주 과제 목록 확인', '학교 플랫폼의 과제와 마감을 같이 보고 순서를 정해요.'], ['수업 전', '다음 단원 용어 미리', '다음 주 배울 단원의 핵심 용어와 교과서 한 쪽을 먼저 읽어요.'], ['과제 중', '계획은 같이, 쓰기는 아이가', '과제를 대신 하지 않고, 무엇을 쓸지 같이 정한 뒤 아이가 쓴 문장을 고쳐요.'], ['매달', '혼자 하는 힘 점검', '도움 없이 할 수 있는 게 늘었는지 보고 수업 횟수를 줄여 가요.']],
  test: ['실제 학교 과제 하나를 같이 보기', '과목 용어·지시문 읽기에서 막히는 곳 찾기', '학교 EAL 지원 상황 확인 → 수업 방향 제안'],
  lesson: [['10분', '이번 주 과제·마감 점검'], ['20분', '다음 단원 핵심 용어와 읽기'], ['20분', '서술형 답 쓰고 고치기'], ['10분', '수업 중 질문할 문장 정리']],
  nots: ['학교 과제를 대신 해 주지 않아요', 'EAL을 빨리 끝내 준다고 약속하지 않아요', '학교 EAL 수업을 그만두라고 권하지 않아요'],
  faq: [
    ['학교 EAL을 받는데 과외가 또 필요한가요?', '꼭 필요한 건 아니에요. 학교 EAL은 학교가 정한 기준으로 돕고, 1:1 수업은 아이의 실제 과제와 과목에 맞춰 보충해요. 무료 테스트에서 지금 필요한지부터 같이 봐요.'],
    ['학교 과제를 대신 해 주나요?', '아니요. 무엇을 써야 하는지 같이 정리하고, 아이가 쓴 문장을 고치는 방식이에요. 대신 써 준 과제는 학교에서도 문제가 되고 아이 실력에도 남지 않아요.'],
    ['한국어로 설명해 주나요?', '네, 원하시면 한국어 설명을 섞어서 수업해요. 처음엔 한국어로 개념을 잡고, 점점 영어 비중을 늘리는 방식이 많아요.'],
    ['얼마나 오래 해야 하나요?', '아이마다 달라요. 혼자 과제를 계획하고 서술형 답을 쓸 수 있게 되면 횟수를 줄여요. 매달 점검해서 알려 드려요.'],
    ['학교 시간과 겹치지 않게 할 수 있나요?', '네. 화상수업이라 사는 나라 시차에 맞춰 방과 후나 주말로 잡아요.'],
  ],
},
/* ───────────── 4. 귀국 편입 ───────────── */
{ file: 'return-transfer.html', topic: '귀국 후 편입', short: '귀국 후 편입',
  title: '외국인학교 입학자격 해외 3년·귀국 후 국제학교 편입 | 제주·송도 비교 1:1 | IntlSchool',
  desc: '해외에서 국내 국제학교로 옮길 때. 외국인학교 해외 거주 3년 요건, 제주 국제학교·외국교육기관 자격 차이를 법령 원문으로 확인하고, 편입 평가와 교육과정 이어가기를 준비합니다.',
  eye: '귀국 후 국제학교 편입', h1: '귀국 후 국내 국제학교로,<br><em>자격 확인</em>부터 편입 평가까지',
  lead: '국내 "국제학교"(외국인학교·외국교육기관·제주 국제학교)는 법적 유형에 따라 지원 자격이 달라요. 해외 거주 기간과 국적으로 지원할 수 있는 학교를 먼저 확인하고, 학교 평가와 하던 교육과정을 이어서 준비해요.',
  chips: ['해외 3년 요건', '제주 국제학교', '외국교육기관', '편입 평가'],
  who: ['해외 국제학교에 다니다 귀국 예정이에요', '해외 거주 기간이 3년 언저리예요', '국내에서도 같은 교육과정을 잇고 싶어요'],
  facts: [
    ['외국인학교: 해외 거주 합계 3년', '한국 국적 학생은 원칙적으로 본인이 해외에서 산 기간이 합쳐 3년 이상이어야 외국인학교에 지원할 수 있어요(초·중등교육법 제60조의2, 외국인학교 규정 제2조·제10조). 복수국적이어도 한국 국적이 있으면 내국인으로 봐요.', SRC('https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=900331016', '초·중등교육법 제60조의2') + ' · ' + SRC('https://www.law.go.kr/법령/외국인학교및외국인유치원의설립·운영에관한규정', '외국인학교 규정')],
    ['내국인 비율에도 상한이 있어요', '해외 3년 요건으로 들어가는 내국인은 학생 정원의 30% 이내이고, 교육감이 시·도 교육규칙으로 20% 범위에서 높일 수 있어서 최대 정원의 50%까지 가능해요. 법정 상한이라 학교별 실제 빈자리와는 달라요.', SRC('https://isi.go.kr/isi/kr/isitBbs/SEstablish03_1K.do', '외국교육기관·외국인학교 종합안내')],
    ['제주 국제학교·외국교육기관은 조건이 달라요', '제주 국제학교는 해외 거주 요건과 내국인 비율 제한이 없고 전국에서 지원할 수 있어요. 송도 채드윅 같은 경제자유구역 외국교육기관도 해외 거주 요건으로 막지 않지만, 고등학교 이하는 내국인 정원 비율 안에서 뽑아요.', SRC('https://www.isi.go.kr/EgovPageLink.do?link=isi/kr/serviceIntro/service04&menuId=A004', '정부 학교 유형 비교표') + ' · ' + SRC('https://www.law.go.kr/법령/제주특별자치도설치및국제자유도시조성을위한특별법시행령/제62조', '제주특별법 시행령 제62조') + ' · ' + SRC('https://www.law.go.kr/법령/경제자유구역의지정및운영에관한특별법/제22조', '경제자유구역법 제22조')],
    ['증빙 방법은 학교마다 달라요', '법령은 "총 3년 이상"이라고만 정해요. 한국외국인학교 판교는 출입국사실증명으로 1,095일 이상을 보는 식으로, 실제 계산은 학교가 정해요.', SRC('https://www.kis.or.kr/admissions/faqs', '한국외국인학교 판교 FAQ') + ' · <a href="/admission.html">학교별 증빙 기준 보기</a>'],
  ],
  extra: `<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>QUICK CHECK</span><h2>지원할 수 있는 학교 유형</h2><p>법령 원문 기준 일반 원칙이에요. 학교별 증빙과 예외는 꼭 학교에 확인하세요.</p></div>
<div class="x-tw"><table class="x-tbl x-cmp"><thead><tr><th>학교 유형</th><th>한국 국적 학생 해외 거주 조건</th><th>예</th></tr></thead><tbody>
<tr><td><b>외국인학교</b></td><td>원칙적으로 본인 해외 거주 합계 3년 이상</td><td>서울외국인학교, 한국외국인학교, 서울드와이트 등</td></tr>
<tr><td><b>제주 국제학교</b></td><td>조건 없음</td><td>NLCS Jeju, KIS Jeju, Branksome Hall Asia, SJA Jeju</td></tr>
<tr><td><b>외국교육기관</b><small>경제자유구역</small></td><td>조건 없음, 내국인 정원 비율 안에서 선발</td><td>채드윅 송도, 대구국제학교</td></tr>
</tbody></table></div>
<p class="x-src">출처: ${SRC('https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=900331016', '초·중등교육법 제60조의2') + ' · ' + SRC('https://www.law.go.kr/법령/외국인학교및외국인유치원의설립·운영에관한규정', '외국인학교 규정')} · ${SRC('https://isi.go.kr/isi/kr/isitBbs/SEstablish03_1K.do', 'ISI 종합안내')} · <a href="/admission.html">IntlSchool 지원 자격 정리</a></p>
<div class="x-cmpnote"><b>편입 평가 예시</b> KIS Jeju는 G3~G8에 MAP 수학·읽기, 작문, 그룹 인터뷰를, NLCS Jeju는 Year 6~9 기준 CAT4 또는 MAP, 영어·수학 시험, 2단계 온라인 1:1 인터뷰를 안내해요. <a href="/entrance-test.html">입학시험 준비 보기 →</a></div></div></section>`,
  steps: [['귀국 6~12개월 전', '자격부터 확인', '출입국사실증명 등으로 해외 거주 일수를 세고, 지원 가능한 학교 유형을 추려요.'], ['3~6개월 전', '학교별 일정 확인', '지원 시기, 제출 서류, 평가 구성을 학교 공식 안내로 확인해요.'], ['2~3개월 전', '편입 평가 준비', 'MAP·작문·인터뷰 등 학교가 보는 평가에 맞춰 준비해요.'], ['귀국 직후', '교육과정 잇기', '해외에서 하던 과정(IB·영국식·미국식)이 끊기지 않게 과목 진도를 맞춰요.']],
  test: ['해외 학교 성적표 기준으로 영어·수학 수준 확인', '지원하려는 학교 유형과 평가 확인', '남은 기간에 맞는 준비 순서 제안'],
  lesson: [['10분', '지원 일정·서류 점검'], ['20분', '편입 평가 유형 문제'], ['20분', '작문 또는 과목 진도'], ['10분', '인터뷰 질문 연습']],
  nots: ['자격이 안 되는데 된다고 하지 않아요', '학교 입학처처럼 합격 여부를 판단하지 않아요', '특정 학교를 광고하지 않아요 (제휴 없음)'],
  faq: [
    ['해외에서 2년 반 살았는데 외국인학교에 갈 수 있나요?', '외국인학교는 원칙적으로 본인 해외 거주 합계 3년이 필요해요. 다만 제주 국제학교와 외국교육기관은 해외 거주 조건이 없어서 선택지가 달라져요. 상담 때 일수와 학교 유형을 같이 봐요.'],
    ['복수국적이면 외국인으로 지원하나요?', '한국 국적이 있으면 복수국적이어도 내국인으로 봐요. 그래서 해외 3년 요건이 적용돼요.'],
    ['해외 거주 일수는 어떻게 세나요?', '법령은 "총 3년 이상"이라고만 정하고, 일수 계산은 학교가 해요. 예를 들어 한국외국인학교 판교는 출입국사실증명으로 1,095일 이상을 봐요. 여러 번 나눠 산 기간을 어떻게 셀지는 지원 학교에 꼭 확인하세요.'],
    ['귀국하면 학년이 바뀔 수 있나요?', '그럴 수 있어요. KIS Jeju는 같은 G7이라도 국제학교 재학생은 2014년 8월~2015년 7월생, 한국 학교 재학생은 2014년 1~12월생으로 나눠 안내해요(2027-28학년도). 어느 학교에서 오느냐에 따라 기준이 달라요.'],
    ['해외에서 IB를 하다 왔는데 이어서 할 수 있나요?', '국내 학교마다 교육과정이 달라요. 지원 학교가 어떤 과정을 운영하는지 확인하고, 그 사이 진도가 끊기지 않게 과목 수업을 이어가요.'],
    ['합격할 수 있을지 판단해 주나요?', '아니요. 저희는 학교 입학처가 아니라 합격을 판단하거나 약속하지 않아요. 자격 원칙과 평가 준비를 도와드려요.'],
  ],
},
];

const CSS = `
.x-sp .x-hero{padding:44px 0 56px}
.x-crumb{font-size:13px;color:#6b5e63;margin-bottom:14px}.x-crumb a{color:#6b5e63}
.x-sp .x-hero h1{font-size:44px}
.x-chips2{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}.x-chips2 span{font-size:13px;font-weight:700;color:#6e1532;background:#fff;border:1px solid #eadfe3;padding:6px 11px;border-radius:999px}
.x-whobox{background:#fff;border:1px solid #eadfe3;border-radius:22px;padding:24px;box-shadow:0 30px 60px -34px rgba(42,11,22,.35)}
.x-whobox h3{font-size:15px;color:#8c1d40;margin:0 0 12px}.x-whobox ul{list-style:none;margin:0;padding:0}
.x-whobox li{padding:11px 0 11px 30px;border-top:1px dashed #eadfe3;position:relative;font-size:15px}.x-whobox li:first-child{border-top:0}
.x-whobox li:before{content:"✓";position:absolute;left:4px;top:10px;width:18px;height:18px;border-radius:50%;background:#f7e9ee;color:#8c1d40;font-size:11px;font-weight:800;display:grid;place-items:center}
.x-whobox .wm{margin-top:14px;padding-top:12px;border-top:1px solid #eadfe3;font-size:12.5px;color:#6b5e63}
.x-facts{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.x-fact{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:22px}.x-fact h3{font-size:18px;margin:0 0 8px;letter-spacing:-.02em}.x-fact p{margin:0;color:#4a3d42;line-height:1.7;font-size:15px}
.x-fact .s{margin-top:10px;font-size:12.5px;color:#6b5e63}.x-fact .s a,.x-src a{color:#8c1d40;text-decoration:underline}
.x-src{font-size:12.5px;color:#6b5e63;margin-top:12px}
.x-tw{overflow-x:auto}.x-cmp td:last-child{font-weight:500}.x-cmp td b{font-weight:800}.x-cmp td small{display:block;font-size:12px;color:#6b5e63;font-weight:400}.x-cmp td{vertical-align:top;line-height:1.55}
.x-cmpnote{margin-top:16px;background:#fbf4e6;border-radius:14px;padding:14px 16px;font-size:14px;line-height:1.6}.x-cmpnote b{color:#7a5410;margin-right:6px}.x-cmpnote a{color:#8c1d40;font-weight:700}
.x-tl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.x-tl li{background:#fff;border:1px solid #eadfe3;border-radius:18px;padding:20px;position:relative}
.x-tl small{display:inline-block;font-size:12px;font-weight:800;color:#fff;background:#8c1d40;border-radius:999px;padding:4px 10px}.x-tl b{display:block;font-size:17px;margin:12px 0 6px}.x-tl p{margin:0;font-size:14px;color:#6b5e63;line-height:1.6}
.x-two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.x-box{background:#fff;border:1px solid #eadfe3;border-radius:20px;padding:24px}.x-box h3{font-size:18px;margin:0 0 14px}
.x-box ol{margin:0;padding-left:20px;line-height:1.8;color:#4a3d42}
.x-lesson{display:grid;gap:8px}.x-lesson div{display:flex;gap:12px;align-items:center;background:#fbf8f6;border-radius:12px;padding:10px 14px;font-size:14.5px}.x-lesson b{min-width:46px;color:#8c1d40}
.x-nots{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.x-nots div{background:#2a0b16;color:#f2e6ea;border-radius:16px;padding:18px 18px 18px 46px;position:relative;font-size:15px;line-height:1.5}
.x-nots div:before{content:"✕";position:absolute;left:16px;top:16px;width:20px;height:20px;border-radius:50%;background:#e0a526;color:#2a0b16;font-size:11px;font-weight:900;display:grid;place-items:center}
.x-others{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.x-others a{background:#fff;border:1.5px solid #eadfe3;border-radius:14px;padding:16px 18px;text-decoration:none;color:#1d1418;display:flex;gap:12px;align-items:center}.x-others a:hover{border-color:#8c1d40}
.x-others .ic{width:34px;height:34px;flex:0 0 34px;border-radius:10px;background:#f7e9ee;color:#8c1d40;display:grid;place-items:center}.x-others b{font-size:15px}
.x-calcw{display:grid;grid-template-columns:.9fr 1.1fr;gap:36px;align-items:start}
.x-calc{background:#fbf8f6;border:1px solid #eadfe3;border-radius:20px;padding:22px}.x-calc .row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.x-calc label{font-size:13px;font-weight:700;color:#4a3d42;display:grid;gap:6px}.x-calc select{font:inherit;font-size:15px;padding:11px 12px;border:1.5px solid #eadfe3;border-radius:12px;background:#fff}
.x-calc .out{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.x-calc .out>div{background:#fff;border-radius:14px;padding:14px;border:1px solid #eadfe3}
.x-calc .out small{font-size:12px;color:#6b5e63;font-weight:700}.x-calc .out b{display:block;font-size:22px;margin-top:4px;color:#8c1d40}
.x-calc .out p{grid-column:1/-1;margin:0;font-size:13.5px;border-radius:12px;padding:10px 12px}.x-calc .diff{background:#fbf4e6;color:#7a5410}.x-calc .same{background:#eef6ef;color:#2c6b3a}@media(max-width:600px){.x-calc .out>div{padding:12px 10px}.x-calc .out b{font-size:19px;white-space:nowrap}}
.x-bics{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start}.x-bics>div{background:#fbf8f6;border-radius:16px;padding:18px}.x-bics .hi{background:#2a0b16;color:#f2e6ea}
.x-bics small{font-size:12.5px;font-weight:700;color:#8c1d40}.x-bics .hi small{color:#f5dda6}.x-bics b{display:block;font-size:28px;margin:4px 0 6px}.x-bics p{margin:0;font-size:13.5px;line-height:1.55;color:inherit;opacity:.85}
.x-hard{list-style:none;margin:0;padding:0;display:grid;gap:8px}.x-hard li{background:#fff;border:1px solid #eadfe3;border-radius:12px;padding:12px 14px;font-size:14px;color:#4a3d42;line-height:1.5}.x-hard b{display:block;color:#1d1418;font-size:15px}
@media(max-width:900px){
 .x-sp .x-hero h1{font-size:30px}.x-facts,.x-two,.x-calcw,.x-nots,.x-others,.x-bics{grid-template-columns:1fr}.x-tl{grid-template-columns:1fr 1fr}
 .x-calc .row,.x-calc .out{grid-template-columns:1fr 1fr 1fr}.x-calc .out b{font-size:18px}
}
@media(max-width:520px){.x-tl{grid-template-columns:1fr}.x-calc .row{grid-template-columns:1fr}}`;

const OTHERS = (cur) => PAGES.filter(p => p.file !== cur.file).map(p => `<a href="/${p.file}"><span class="ic">${svg('<path d="M5 12h14M13 6l6 6-6 6"/>')}</span><b>${p.short}</b></a>`).join('');

const BODY = (p) => `<div class="x-sp">
<section class="x-hero"><div class="wrap x-grid">
 <div><div class="x-crumb"><a href="/">홈</a> › <a href="/#situ">상황별 준비</a> › ${p.short}</div>
  <span class="x-eye">${p.eye} · 1:1 화상과외</span>
  <h1>${p.h1}</h1><p class="x-sub">${p.lead}</p>
  <div class="x-chips2">${p.chips.map(c => `<span>${c}</span>`).join('')}</div>
  <div class="x-cta"><a class="x-btn p" href="${T(p.topic)}"><span><span class="d">20분 </span>무료 테스트 신청 →</span></a><a class="x-btn s" href="/price.html">수업료 보기</a></div>
  <div class="x-chip"><span><b>시간당 ${f(R.base)}</b></span><span>3개월 이상 10% 할인</span><span>위약금 없음</span></div></div>
 <aside class="x-whobox"><h3>이런 상황이면 이 페이지예요</h3><ul>${p.who.map(w => `<li>${w}</li>`).join('')}</ul><div class="wm">학교·시험 제작사·법령 공식 자료 기준 · ${CHK} 확인</div></aside>
</div></section>

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>FIRST, THE FACTS</span><h2>먼저 알아 둘 것</h2><p>공식 자료에서 확인한 내용만 적었어요. 출처를 눌러 원문을 확인할 수 있어요.</p></div>
<div class="x-facts">${p.facts.map(([h, t, s]) => `<div class="x-fact"><h3>${h}</h3><p>${t}</p>${s ? `<div class="s">출처: ${s}</div>` : ''}</div>`).join('')}</div></div></section>

${p.extra}

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>HOW WE PREPARE</span><h2>준비 순서 (예시)</h2><p>남은 기간과 학년, 학교에 따라 순서와 기간은 달라져요. 무료 테스트 뒤 아이에게 맞춘 순서를 글로 보내 드려요.</p></div>
<ol class="x-tl">${p.steps.map(([w, b, t]) => `<li><small>${w}</small><b>${b}</b><p>${t}</p></li>`).join('')}</ol></div></section>

<section class="x-blk x-white"><div class="wrap x-two">
 <div class="x-box"><h3>20분 무료 테스트에서 하는 것</h3><ol>${p.test.map(t => `<li>${t}</li>`).join('')}</ol><p class="x-note" style="margin-top:12px">비용 없어요. 테스트 뒤 등록을 권하는 연락은 하지 않아요.</p><div class="x-cta" style="margin-top:14px"><a class="x-btn p" href="${T(p.topic)}">무료 테스트 신청 →</a></div></div>
 <div class="x-box"><h3>60분 수업은 이렇게 (예시)</h3><div class="x-lesson">${p.lesson.map(([m, t]) => `<div><b>${m}</b>${t}</div>`).join('')}</div><p class="x-note" style="margin-top:12px">1:1 화상수업, 사는 나라 시차에 맞춰 시간을 잡아요.</p></div>
</div></section>

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>OUR RULES</span><h2>이렇게는 하지 않아요</h2></div><div class="x-nots">${p.nots.map(n => `<div>${n}</div>`).join('')}</div></div></section>

<section class="x-blk x-white"><div class="wrap"><div class="x-sh"><span>FAQ</span><h2>자주 묻는 질문</h2></div>
<div class="x-faq">${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>

<section class="x-blk"><div class="wrap"><div class="x-sh"><span>OTHER SITUATIONS</span><h2>다른 상황도 있어요</h2></div><div class="x-others">${OTHERS(p)}</div></div></section>

<section class="x-end"><div class="wrap"><h2>먼저 20분만 수업해 보세요</h2><p>학년과 상황만 알려 주셔도 돼요. 맞지 않으면 등록하지 않으셔도 됩니다.</p><div class="x-cta" style="justify-content:center"><a class="x-btn g" href="${T(p.topic)}">무료 테스트 신청 →</a><button type="button" class="x-btn o" data-chat>실시간 채팅</button></div></div></section>
</div>`;

const toPage = (s, p) => ({ file: p.file, path: '/' + p.file, cls: 'x-home', title: p.title, desc: p.desc, body: BODY(p),
  jsonld: [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: 'https://intlschool.co.kr/' }, { '@type': 'ListItem', position: 2, name: p.short, item: 'https://intlschool.co.kr/' + p.file }] },
    { '@context': 'https://schema.org', '@type': 'Service', name: p.short + ' 1:1 화상과외', serviceType: '국제학교 입학·전학 과외', areaServed: '전 세계', provider: { '@type': 'Organization', name: 'IntlSchool', url: 'https://intlschool.co.kr/' }, offers: { '@type': 'Offer', price: R.base, priceCurrency: 'KRW', unitText: '시간' } },
  ] });

globalThis.INTL_SIT_PAGES = PAGES.map(p => ({ file: p.file, topic: p.topic, short: p.short }));
const MAP = { '입학시험·인터뷰': 'entrance-test.html', '해외 이주 전 준비': 'before-moving.html', '전학 후 수업 적응': 'eal-support.html', '귀국 후 편입': 'return-transfer.html' };

globalThis.X_CSS_SIT = CSS;
const _ws = globalThis.writeSite;
globalThis.writeSite = (s, pages, css) => {
  if (s.key !== 'intl') return _ws(s, pages, css);
  return _ws(s, pages.concat(PAGES.map(p => toPage(s, p))), (css || '') + CSS + `.x-card>a.more{color:#1d1418}.x-card>a.more+a{margin-top:0;padding-top:6px}`);
};
// 최종 본문(intl2 가 홈·연결 블록을 만든 뒤)에서 링크 정리
const _lay = globalThis.layout;
globalThis.layout = (s, o) => {
  if (s.key === 'intl' && o.body) {
    let b = o.body;
    for (const [t, file] of Object.entries(MAP)) {
      b = b.replace(`<a href="${T(t)}">이 상황으로 상담받기 →</a>`, `<a class="more" href="/${file}">자세히 보기 →</a><a href="${T(t)}">이 상황으로 상담받기 →</a>`);
      b = b.split(`<a href="${T(t)}"><span class="ic">`).join(`<a href="/${file}"><span class="ic">`);
    }
    if (b !== o.body) o = Object.assign({}, o, { body: b });
  }
  return _lay(s, o);
};
})();