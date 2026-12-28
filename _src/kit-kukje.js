/* kit-kukje.js — 국제학교.kr: 한국 15곳 + 해외 4개 권역 허브 (싱가포르 / 베트남 / 말레이시아 / 상하이), 2026-12-26
   근거: artifacts/research/kukje-abroad-gpt.md (학교·정부 공식 자료 17개교, 확인일 2026-12-26)
   원칙: 순위·추천·한국인 비율 금지, 학비는 학년도·통화 그대로(환율 환산 금지), 미확인은 '학교 확인'으로 */
(() => {
const { SRC } = KIT;
const S = SITES.kukje;
S.tagline = '한국·해외 국제학교, 공식 자료로 비교';
S.nav = [['/korea/', '한국'], ['/world/singapore.html', '싱가포르'], ['/world/vietnam.html', '베트남'], ['/world/malaysia.html', '말레이시아'], ['/world/shanghai.html', '상하이'], ['/guide/types.html', '학교 유형'], ['/contact.html', '상담 신청']];
const sec = (span, h2, p, inner, src, white) => `<section class="x-blk${white ? ' x-white' : ''}"><div class="wrap"><div class="x-sh"><span>${span}</span><h2>${h2}</h2>${p ? `<p>${p}</p>` : ''}</div>${inner}${src ? `<p class="x-src">출처: ${src}</p>` : ''}</div></section>`;
const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl x-cmp"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const SCH = (rows, src) => sec('SCHOOLS', '학교별 비교', '학교 공식 안내에 적힌 값만 옮겼어요. 학비는 학교가 적은 학년도와 통화 그대로이고, 환율로 바꾸거나 순위를 매기지 않았어요. 순서는 추천 순이 아니에요.',
  tbl(['학교', '교육과정', '연간 학비 (최저~최고 학년)', '학년 기준', '입학 평가', '영어 지원'], rows), src, true);
const NOTS = ['순위나 추천을 하지 않아요', '학비를 환율로 바꿔 비교하지 않아요', '학교로부터 홍보 대가를 받지 않아요'];

const C = KIT.sites.kukje = {
  host: '국제학교.kr',
  land: { crumb: '나라·도시별', eyeSuffix: ' · 공식 자료 비교', cta: '입학 준비 상담', cta2: ['/korea/', '한국 15곳 보기'], whoH: '이런 분께 맞는 페이지예요',
    whoMeta: '학교·정부 공식 자료 기준 · 2026-12-26 확인', othersH: '다른 나라·도시', otherLinks: [['/korea/', '한국 15곳'], ['/guide/types.html', '학교 유형 먼저 보기']],
    end: ['학교를 정했다면, 입학 준비는 이렇게', '학년, 지금 다니는 학교, 갈 나라를 알려 주시면 확인할 것과 준비 순서를 정리해 드려요.'] },
};

C.pages = [
/* ───── 싱가포르 ───── */
{ file: 'world/singapore.html', topic: '싱가포르 국제학교', short: '싱가포르',
  title: '싱가포르 국제학교 학비·입학 비교 | SAS·UWCSEA·탱글린·스탬포드 2026-27 | 국제학교.kr',
  desc: '싱가포르 국제학교 4곳의 2026-27 연간 학비(SGD), 교육과정, 9월 1일 학년 기준, 입학 평가, EAL을 학교 공식 자료로 비교했어요. Student\'s Pass 조건도 정리했어요.',
  eye: '싱가포르', h1: '싱가포르 국제학교,<br><em>학비와 입학 조건</em>을 공식 자료로',
  lead: '싱가포르 국제학교는 대부분 8월에 학년을 시작하고, 학년은 9월 1일 나이로 정하는 곳이 많아요. 학비는 수업료만 적은 학교와 기금·세금을 포함한 학교가 섞여 있어서 그대로 비교하면 안 돼요.',
  chips: ['SGD 2026-27', '9월 1일 기준', 'Student\'s Pass', 'EAL'],
  who: ['싱가포르 주재·이주를 앞두고 있어요', '학교별 학비 차이를 보고 싶어요', '아이 학년이 어떻게 배정될지 궁금해요'],
  facts: [
    ['학생 패스가 필요해요', '외국인 전일제 학생은 원칙적으로 Student\'s Pass를 신청해요. 다만 아이 본인이 유효한 DP·LTVP 등을 갖고 있으면 예외예요. 학교는 EduTrust 인증이 있어야 해요.', SRC("https://www.ica.gov.sg/information-and-e-services/long-term-visit-and-study/student-s-pass/student's-pass-application-renewal/foreign-system-schools-and-privately-funded-schools", 'ICA 학생 패스 안내')],
    ['학년은 8월에 시작', '예를 들어 Stamford 2026-27 첫 학기는 2026년 8월 11일에 시작해요.', SRC('https://www.sais.edu.sg/school-calendar/', 'Stamford 학사일정')],
    ['9월 1일 나이 기준이 많아요', 'UWCSEA와 Tanglin은 입학 연도 9월 1일 나이로 학년을 정해요. 한국은 3월에 학년이 시작해서 학년이 달라질 수 있어요.', SRC('https://www.uwcsea.edu.sg/admissions/eligibility/age-and-grade', 'UWCSEA 학년 배정') + ' · ' + SRC('https://www.tts.edu.sg/admissions/admissions-faqs', 'Tanglin FAQ')],
    ['SAS EAL은 3학년까지', 'Singapore American School은 4학년부터 영어 능력이 필요하고, 4학년을 넘는 학년에는 EAL 프로그램이 없다고 안내해요.', SRC('https://www.sas.edu.sg/admissions/entry-requirements/language-requirements', 'SAS 언어 요건')],
    ['수업료 외 비용도 확인', 'UWCSEA는 수업료와 별도로 개발분담금을 매년 받아요. 2026-27 첫해 SGD 9,537, 2년차부터 SGD 5,166이에요.', SRC('https://www.uwcsea.edu.sg/admissions/fees-and-scholarships/fees', 'UWCSEA 학비')],
    ['Tanglin은 별도 EAL 과정 없음', 'Tanglin은 영어를 처음 배우는 학생을 위한 별도 과정을 운영하지 않는다고 안내해요. Year 7부터는 진단평가가 필수예요.', SRC('https://www.tts.edu.sg/admissions/admissions-faqs', 'Tanglin FAQ')],
  ],
  extra: SCH([
    ['<b>Singapore American School</b><small>싱가포르 SAS</small>', 'AP·AT (미국식)', 'SGD 32,510 (유아) ~ 43,780 (G9~12)<small>2026-27 수업료만</small>', '유아~G1: 9월 1일 나이', '성적표·추천서. G4 이상 영어 능력 필수', 'EAL ~G3 (연 SGD 7,230)'],
    ['<b>UWC South East Asia</b><small>UWCSEA</small>', 'IB Diploma', 'SGD 39,069 (K1~G1) ~ 49,926 (G11~12)<small>2026-27. 별도: 입학금 4,992(1회), 개발분담금 첫해 9,537·2년차부터 매년 5,166</small>', '9월 1일 나이', '필요 시 연령별 평가·면담', 'EAL 운영'],
    ['<b>Tanglin Trust School</b><small>탱글린 트러스트</small>', 'A Level 또는 IB (영국식)', 'SGD 36,300 (Nursery) ~ 58,080 (Y12~13)<small>2026-27, 건물기금·GST 포함</small>', '9월 1일 나이', 'Y7부터 진단평가, 면담 가능', '별도 EAL 과정 없음'],
    ['<b>Stamford American</b><small>스탬포드 아메리칸</small>', 'IB MYP → IBDP 또는 AP·BTEC', 'SGD 20,420 (유아 주3일) ~ 56,110 (G9~12)<small>2026-27, 고교 기술비 포함</small>', '학교 문의', 'KG2~G5 WIDA, G6~10 SLATE Plus', 'EAL 운영'],
  ], SRC('https://www.sas.edu.sg/fs/resource-manager/view/6e3b9bb1-8f5d-4d00-b50f-07c79b7cd366', 'SAS 학비표') + ' · ' + SRC('https://www.uwcsea.edu.sg/admissions/fees-and-scholarships/fees', 'UWCSEA 학비') + ' · ' + SRC('https://www.tts.edu.sg/admissions/fees', 'Tanglin 학비') + ' · ' + SRC('https://www.sais.edu.sg/fees/', 'Stamford 학비') + ' · ' + SRC('https://www.sais.edu.sg/admissions-process/', 'Stamford 입학 절차')),
  nots: NOTS,
  faq: [
    ['부모와 함께 사는데 학생 패스를 또 받나요?', '아이 본인이 유효한 DP 등을 갖고 있으면 ICA 예외에 해당해요. 부모 체류증과 아이 체류증을 따로 확인하세요.'],
    ['G5인데 영어가 초보예요. SAS EAL을 받을 수 있나요?', 'SAS는 4학년부터 영어 능력이 필요하다고 안내해요. 4학년을 넘는 학년에는 EAL 프로그램이 없어요.'],
    ['UWCSEA 예산은 수업료만 잡으면 되나요?', '아니요. 2026-27 기준 입학금 SGD 4,992(1회), 개발분담금 첫해 SGD 9,537, 2년차부터 매년 SGD 5,166이 따로 있어요.'],
    ['Tanglin Year 7은 성적표만 내면 되나요?', 'Year 7부터는 진단평가가 필수이고, 추가 필기나 면담이 있을 수 있어요.'],
    ['9월 1일생은 어느 학년이 되나요?', '학교마다 표의 경계가 조금씩 달라요. 생일을 정확히 적어 입학처에 서면으로 확인받으세요.'],
  ] },

/* ───── 베트남 ───── */
{ file: 'world/vietnam.html', topic: '베트남 국제학교', short: '베트남',
  title: '호치민·하노이 국제학교 학비·입학 비교 | SSIS·BIS·ISHCMC·UNIS 2026-27 | 국제학교.kr',
  desc: '호치민(호찌민)·하노이 국제학교 5곳의 연간 학비(VND·USD), 교육과정, 학년 기준일, 입학 평가, EAL을 학교 공식 자료로 비교했어요. 한국 학년 대응표와 비자 절차도 정리했어요.',
  eye: '베트남 호찌민·하노이', h1: '호찌민·하노이 국제학교,<br><em>한국 학년과 Year</em>부터 맞춰요',
  lead: '호치민(호찌민)·하노이 국제학교는 8월에 시작하고, BIS 호찌민·하노이는 9월 1일~8월 31일 출생으로 학년을 나눠요. 한국 초1이 Year 2에 해당하는 식이라 학년부터 확인해야 해요.',
  chips: ['VND·USD', '8월 시작', '한국 학년 대응', 'EAL'],
  who: ['호찌민·하노이 주재를 앞두고 있어요', '영국식과 미국식 학교 중 고민해요', '한국 학년이 어떻게 바뀌는지 궁금해요'],
  facts: [
    ['비자는 학교 서류로', 'ISHCMC는 입학이 확정되면 학교가 비자 후원서·재학확인서·학업계획서를 준비하고, 보호자나 대리인이 이민국에 낸다고 안내해요. 다른 학교의 후원 여부는 학교에 확인하세요.', SRC('https://www.ishcmc.com/visa-support/', 'ISHCMC 비자 지원')],
    ['8월에 시작해요', '2026년 ISHCMC는 8월 11일, BIS Hanoi는 8월 13일이 첫 수업이에요.', SRC('https://www.ishcmc.com/academic-calendar/', 'ISHCMC 학사일정') + ' · ' + SRC('https://www.nordangliaeducation.com/bis-hanoi/parent-essentials/calendar', 'BIS Hanoi 학사일정')],
    ['한국 초1 = Year 2', 'BIS HCMC 비교표에서 한국 초1은 Year 2, 한국 고3은 Year 13에 해당해요. 학년 확정은 학교가 해요.', SRC('https://www.nordangliaeducation.com/bis-hcmc/admissions/grade-comparisons', 'BIS HCMC 학년 비교')],
    ['한국처럼 학사력이 다르면', 'UNIS Hanoi는 한국처럼 학년 시작이 다른 경우 나이와 그 학년을 얼마나 마쳤는지를 함께 본다고 안내해요.', SRC('https://www.unishanoi.org/admissions/how-to-apply/policies-and-placement', 'UNIS 배정 정책')],
    ['기준일은 학교마다', 'SSIS와 UNIS Hanoi는 8월 31일 나이, BIS HCMC·BIS Hanoi는 9월 1일~8월 31일 출생 구간으로 학년을 정해요.', SRC('https://www.ssis.edu.vn/admissions/faq', 'SSIS FAQ') + ' · ' + SRC('https://www.unishanoi.org/admissions/how-to-apply/policies-and-placement', 'UNIS 배정 정책')],
    ['한국어 연락 담당', 'ISHCMC는 입학 절차에 한국어 연락 담당자(Korean Liaison)를 안내해요.', SRC('https://www.ishcmc.com/admissions-process/', 'ISHCMC 입학 절차')],
  ],
  extra: SCH([
    ['<b>Saigon South International School</b><small>SSIS · 호찌민</small>', 'IB Diploma + AP', 'VND 530,192,000 (EC3~4) ~ 924,546,000 (G11~12)<small>2026-27, 분납 100% 기준</small>', '8월 31일 나이', '면담·선별평가. G2~12 영어 쓰기·이해, 수학', 'EAL 교사'],
    ['<b>British International School HCMC</b><small>BIS · 호찌민</small>', 'IGCSE → IB Diploma (영국식)', 'VND 246,500,000 (F1 반일) ~ 999,300,000 (Y12~13)<small>2026-27</small>', '9.1~8.31 출생', '온라인 시험·서면 과제·면담', 'F3부터 EAL 평가'],
    ['<b>International School HCMC</b><small>ISHCMC · 호찌민</small>', 'IB 전 과정', 'VND 287,400,000 (EE2 반일) ~ 1,055,300,000 (G11~12)<small>2026-27, G1~12 개발비 포함</small>', '학교 연령 지침', '연령별 평가·면담', 'EAL (유아~중등)'],
    ['<b>UNIS Hanoi</b><small>하노이</small>', 'IB Diploma', 'USD 18,050 (EY3~4) ~ 39,870 (G11~12)<small>2027-28, 연간 일시납</small>', '8월 31일 나이 (~G1 엄격)', 'MAP 선별검사 등, IBDP는 코디네이터 면담', 'EAL (정원 제한)'],
    ['<b>British International School Hanoi</b><small>BIS · 하노이</small>', '영국식 → IB Diploma', 'VND 253,600,000 (F1 반일) ~ 970,200,000 (Y13)<small>2026-27</small>', '9.1~8.31 출생', '학년별 상이. Y2는 CAT4·EAL 시험·관찰·면담', 'EAL 운영'],
  ], SRC('https://www.ssis.edu.vn/admissions/tuition-and-fees', 'SSIS 학비') + ' · ' + SRC('https://www.nordangliaeducation.com/bis-hcmc/admissions/entry-requirements', 'BIS HCMC 입학') + ' · ' + SRC('https://www.ishcmc.com/school-fees/', 'ISHCMC 학비') + ' · ' + SRC('https://www.unishanoi.org/admissions/tuition-fees', 'UNIS 학비') + ' · ' + SRC('https://www.nordangliaeducation.com/bis-hanoi/admissions/tuition-fees', 'BIS Hanoi 학비')),
  nots: NOTS,
  faq: [
    ['한국 초1이면 BIS HCMC Year 1에 지원하나요?', '학교 비교표상 Year 2에 해당해요. 생년월일과 함께 실제 배정 학년을 학교에 확인하세요.'],
    ['SSIS G2는 어떤 준비가 필요한가요?', '영어 쓰기·이해와 수학이 주요 선별 영역이에요.'],
    ['ISHCMC G1 학비에 개발비를 또 더하나요?', '아니요. 학교 표의 G1~12 연간 금액에 이미 개발비(VND 67,500,000)가 포함돼 있어요.'],
    ['UNIS 달러 학비를 다른 학교와 같은 해로 보면 되나요?', '아니요. UNIS 표는 2027-28 USD이고, 다른 학교는 2026-27 VND예요. 연도와 통화가 달라요.'],
    ['BIS Hanoi Year 2는 영어 시험만 보나요?', '아니요. CAT4, EAL 시험, 수업 관찰, 면담이 있어요.'],
  ] },

/* ───── 말레이시아 ───── */
{ file: 'world/malaysia.html', topic: '말레이시아 국제학교', short: '말레이시아',
  title: '말레이시아 국제학교 학비·입학 비교 | 쿠알라룸푸르·조호르 GIS·ISKL·말버러·넥서스 | 국제학교.kr',
  desc: '쿠알라룸푸르·조호르·푸트라자야 국제학교 4곳의 2026-27 연간 학비(MYR), 통학·기숙 구분, 8월 31일 학년 기준, 입학 평가, EAL과 학생 패스를 공식 자료로 정리했어요.',
  eye: '말레이시아 쿠알라룸푸르·조호르', h1: '말레이시아 국제학교,<br><em>통학과 기숙</em>을 나눠 봐요',
  lead: '말레이시아 국제학교는 8월에 시작하고 8월 31일 기준인 곳이 많아요. 2025년 7월부터 학생 1인당 연간 학비가 RM60,000을 넘으면 사립·국제학교 모두 6% SST가 붙어요. 표의 금액에 SST가 들어 있는지, 기숙비가 따로인지 학교마다 확인하세요.',
  chips: ['MYR 2026-27', '8월 31일 기준', 'Student Pass', '기숙'],
  who: ['말레이시아 이주·유학을 고민해요', '기숙학교도 알아보고 있어요', '영국식 학교 학비를 비교하고 싶어요'],
  facts: [
    ['만 3세부터 학생 패스', '말레이시아 이민국은 만 3세 이상 외국인 학생을 Student Pass 대상으로 안내해요. 학교 대리인, 부모, 법적 보호자가 신청할 수 있어요.', SRC('https://www.imi.gov.my/index.php/en/main-services/pass/student-pass/', '말레이시아 이민국')],
    ['8월에 시작해요', 'ISKL은 8월~6월이 한 학년이고, 조호르의 Marlborough College Malaysia도 8월에 시작해요.', SRC('https://www.iskl.edu.my/admissions/age-grade-calculator', 'ISKL 학년 계산기') + ' · ' + SRC('https://www.marlboroughcollegemalaysia.org/admissions/frequently-asked-questions/', 'MCM FAQ')],
    ['8월 31일 기준', 'Garden International School은 8월 31일 기준에 아이의 준비도를 함께 보고, ISKL도 보통 8월 31일을 기준으로 해요.', SRC('https://www.gardenschool.edu.my/admissions/application-process/', 'GIS 입학 절차') + ' · ' + SRC('https://www.iskl.edu.my/admissions/frequently-asked-questions', 'ISKL FAQ')],
    ['6% 서비스세 (SST)', 'GIS 안내에 따르면 2025년 7월 1일부터 학생 1인당 연간 학비가 RM60,000을 넘으면 국적과 관계없이 모든 사립·국제학교에 6% SST가 적용돼요.', SRC('https://www.gardenschool.edu.my/admissions/school-fees/', 'GIS 학비') + ' · ' + SRC('https://www.marlboroughcollegemalaysia.org/admissions/fees/', 'MCM 학비')],
    ['ISKL은 배치 평가', 'ISKL은 일반적인 입학시험 대신, 아이에게 필요한 지원을 알기 위한 배치 평가를 한다고 안내해요.', SRC('https://www.iskl.edu.my/admissions/frequently-asked-questions', 'ISKL FAQ')],
    ['위치를 꼭 확인', 'Nexus는 쿠알라룸푸르 시내가 아니라 푸트라자야, Marlborough는 조호르에 있어요. 통학권을 따로 확인하세요.', SRC('https://www.nexus.edu.my/', 'Nexus') + ' · ' + SRC('https://www.marlboroughcollegemalaysia.org/', 'MCM')],
  ],
  extra: SCH([
    ['<b>Garden International School</b><small>GIS · 쿠알라룸푸르</small>', '영국식 → IGCSE → A Level', 'MYR 52,440 (Nursery) ~ 126,870 (Y10~13)<small>2026-27, 3학기 수업료</small>', '8월 31일 + 준비도', '면담·온라인 진단·수업 관찰', '정규 과정 내 EAL'],
    ['<b>International School of Kuala Lumpur</b><small>ISKL</small>', 'IB Diploma', 'MYR 70,200 (Prep Reception) ~ 143,400 (G9~12)<small>2026-27, 등록 보증금 포함</small>', '보통 8월 31일', '배치 평가 (입학시험 아님)', 'EAL 지원'],
    ['<b>Marlborough College Malaysia</b><small>MCM · 조호르</small>', '영국식 → IGCSE → IB Diploma', 'MYR 63,000 (Nursery) ~ 166,800 (Sixth Form)<small>2026-27 통학. 전일 기숙 203,700 (Y5~6) ~ 259,800 (Sixth Form) 별도표</small>', '학교 문의', 'Prep(Y4~8): 영어 지필·면담·CAT, 필요 시 OPT', '별도 EAL 수업'],
    ['<b>Nexus International School</b><small>푸트라자야</small>', 'IGCSE → IB Diploma', 'MYR 46,050 (Nursery) ~ 108,420 (Y12~13)<small>2026-27 학교 연간 합계</small>', '학교 계산기', '학년별 평가, 면담 가능', '정규 과정 내 EAL'],
  ], SRC('https://www.gardenschool.edu.my/admissions/school-fees/', 'GIS 학비') + ' · ' + SRC('https://www.iskl.edu.my/admissions/iskl-fees', 'ISKL 학비') + ' · ' + SRC('https://www.marlboroughcollegemalaysia.org/admissions/fees/', 'MCM 학비') + ' · ' + SRC('https://www.marlboroughcollegemalaysia.org/admissions/apply/', 'MCM 입학') + ' · ' + SRC('https://www.nexus.edu.my/admissions/school-fees/', 'Nexus 학비')),
  nots: NOTS,
  faq: [
    ['학생 패스는 반드시 학교가 신청하나요?', '이민국 안내상 부모나 법적 보호자도 신청할 수 있어요.'],
    ['GIS에 학년 자리가 있으면 바로 입학하나요?', 'EAL이나 학습지원 자리가 부족해도 대기할 수 있다고 안내해요.'],
    ['ISKL도 입학시험 점수로 뽑나요?', '학교는 필요한 지원을 확인하는 배치 평가라고 설명해요.'],
    ['MCM 기숙비는 통학 학비에 더하는 건가요?', '학교 표는 전일 기숙 학생의 연간액을 따로 적어요(Y5~6 MYR 203,700). 통학표와 더하지 말고 청구 범위를 확인하세요.'],
    ['Nexus Y12 학비가 3학기 합과 왜 다른가요?', '학기 수업료와 기술비가 나뉘어 있어요. 연간 표는 MYR 108,420이에요. 기술비 청구 주기는 입학처에 확인하세요.'],
  ] },

/* ───── 상하이 ───── */
{ file: 'world/shanghai.html', topic: '상하이 국제학교', short: '상하이',
  title: '상하이 국제학교 입학 자격·학비 2026-27 | SAS·YCIS·콩코디아·웰링턴 | 국제학교.kr',
  desc: '상하이 외국인 자녀 학교는 부모가 상하이 취업허가·거류허가를 갖고 있으면 바로 지원하고, 그 밖에는 시 교육 당국 확인서가 필요해요. 4개 학교의 2026-27 학비(CNY), 학년 기준, 입학 평가, 영어 지원을 공식 자료로 정리했어요.',
  eye: '중국 상하이', h1: '상하이 국제학교,<br><em>입학 자격</em>부터 확인해요',
  lead: '부모가 상하이에서 합법적으로 일하며 취업허가·거류허가를 갖고 있으면 외국인 자녀 학교에 바로 지원할 수 있어요. 그 밖의 경우는 상하이시 교육 당국 확인서를 먼저 받는 경로가 따로 있어요.',
  chips: ['외국 여권', '부모 취업허가', '교육 당국 확인서', 'CNY 2026-27', '한국 학사력 배정'],
  who: ['상하이 주재가 정해졌어요', '입학 자격이 되는지 궁금해요', '한국에서 학기 중에 옮겨요'],
  facts: [
    ['여권 + 부모 취업허가', '상하이시 안내상 아이가 외국 여권을 갖고 부모가 상하이에서 합법 취업 중(취업허가·거류허가)이면 학교에 바로 지원해요. 그 밖의 경우는 시 교육 당국 확인서를 먼저 받아요.', SRC('https://english.shanghai.gov.cn/en-Individuals-BasicEducation/20260821/d4eafdd79f604a52a6f50bfde7204c6b.html', '상하이시 외국인 자녀 학교 안내')],
    ['학교마다 서류가 달라요', '예를 들어 Concordia는 학생·양친 여권, 학생·양친의 상하이 거류허가, 부모 한 명의 상하이 취업허가를 요구해요.', SRC('https://www.concordiashanghai.org/admissions/requirements', 'Concordia 입학 요건')],
    ['한국에서 옮기면 학년은', '상하이 SAS는 한국처럼 학사력이 다른 학교에서 오면, 신학기에는 지금 다니는 학년, 1월 합격이면 막 마친 학년으로 배정한다고 안내해요.', SRC('https://www.saschina.org/admissions/application-process', 'SAS 지원 절차')],
    ['8월에 시작해요', '상하이 SAS 2026-27은 K~G12가 8월 10일, Pre-K가 11일 첫 수업이에요.', SRC('https://www.saschina.org/sites/default/files/public/2026_2027_Calendar.pdf', 'SAS 2026-27 학사일정')],
    ['SAS 기준일은 9월 30일', '상하이 SAS 2027-28 배정표는 9월 30일이 경계예요. 예: G1은 2020.10.1~2021.9.30 출생.', SRC('https://www.saschina.org/admissions/application-process', 'SAS 지원 절차')],
    ['영어 지원 비용', 'Concordia는 K~G12 신규생 중 추가 영어 지원이 필요하면 일회성 CNY 20,000을 받아요.', SRC('https://www.concordiashanghai.org/admissions/tuition-payments', 'Concordia 학비')],
  ],
  extra: SCH([
    ['<b>Shanghai American School</b><small>상하이 SAS</small>', 'AP와 IB 모두', 'CNY 246,000 (Pre-K) ~ 311,000 (G9~12)<small>2026-27, 등록·입학비 별도</small>', '9월 30일 (2027-28표)', '자격 검토 후 일부 면담·평가, 위원회 심사', 'EAL 지원'],
    ['<b>Yew Chung International School</b><small>YCIS Shanghai</small>', '이중언어 → IGCSE → IB Diploma', 'CNY 166,900 (K2 주5일 반일) ~ 366,300 (Y12~13)<small>2026-27</small>', '생년월일 고려 (학교 확인)', '학업 이력·영어·사회정서 발달 등', 'EAL 범위 내 이수 가능해야'],
    ['<b>Concordia International School</b><small>콩코디아 상하이</small>', 'AP (미국식)', 'CNY 250,000 (Preschool·Pre-K) ~ 330,000 (G9~12)<small>2026-27 연납</small>', '유아~K: 9월 1일', '영어 평가 가능, WIDA 사용', 'ELL (신규 일회성 CNY 20,000)'],
    ['<b>Wellington College International</b><small>웰링턴 상하이</small>', 'IGCSE → IB Diploma', 'CNY 301,200 (Pre-Nursery~Reception) ~ 402,700 (Y12~13)<small>2026-27</small>', '9월 1일 나이', 'Y7~12: 인지검사·영어 이해·창작 글쓰기·면담', 'Y2부터 영어 지원 평가'],
  ], SRC('https://www.saschina.org/admissions/tuition-fees', 'SAS 학비') + ' · ' + SRC('https://osswebsite.ycyw.com/media-library/ycis-sh/school%20fee/26-27/2026-2027_school_year_fee_schedule_en.pdf', 'YCIS 학비') + ' · ' + SRC('https://www.concordiashanghai.org/admissions/tuition-payments', 'Concordia 학비') + ' · ' + SRC('https://wellington-prod.oss-cn-shanghai.aliyuncs.com/wellington/20260422/1776832454438_027805272500839695.pdf', 'Wellington 학비')),
  nots: NOTS,
  faq: [
    ['한국 여권만 있으면 지원할 수 있나요?', '부모가 상하이에서 합법 취업 중이면 바로 지원할 수 있어요. 그렇지 않으면 상하이시 교육 당국 확인서를 먼저 받는 경로를 확인하세요. 필요한 서류는 학교마다 달라요.'],
    ['부모 한 명만 상하이에서 일하면요?', 'Concordia는 부모 한 명의 취업허가 외에 학생과 양친의 상하이 거류허가를 요구해요. 학교별로 확인하세요.'],
    ['한국에서 1월에 SAS로 옮기면 다음 학년이 되나요?', '학교는 직전 학교에서 막 마친 학년으로 배정한다고 안내해요. 실제 수료일과 성적표를 내세요.'],
    ['YCIS K2 최저 학비는 종일반인가요?', '아니요. 주 5일 반일반이 CNY 166,900, 종일반이 CNY 246,300이에요(2026-27).'],
    ['Wellington Year 11에도 지원할 수 있나요?', 'Year 11은 개별 검토예요. 이미 이수한 시험 과목부터 문의하세요.'],
  ] },
];

/* ───── 홈 ───── */
const city = (k, t, sm, file, pt, st, li, who) => ({ k, t, sm, ic: 'pin', file, href: '/' + file, pk: t + ' 국제학교', pt, st, pq: '<b>공식 자료 기준</b> · 2026-12-26 확인. 학비는 학교가 적은 학년도·통화 그대로예요.', li, who });
C.home = {
  title: '국제학교 비교 | 한국 15곳·싱가포르·베트남·말레이시아·상하이 학비·입학 | 국제학교.kr',
  desc: '한국 국제학교 15곳과 싱가포르·호찌민·하노이·쿠알라룸푸르·상하이 국제학교의 학비, 교육과정, 학년 기준, 입학 평가를 학교 공식 자료로 비교해요. 확인일과 출처를 함께 적었어요.',
  eye: '국제학교 비교 · 한국과 해외 4개 권역',
  h1: '국제학교,<br><em>공식 자료로</em><br>비교하세요',
  sub: '학비, 학년 기준, 입학 평가를 학교 원문에서 확인한 값만 정리했어요. 나라를 고르면 무엇부터 확인할지 보여 드려요.',
  q: '어느 나라 학교를 보세요?',
  cta: '학교 비교 보기', cta2: ['/guide/types.html', '학교 유형 먼저 보기'],
  chips: ['학교 공식 자료만', '확인일 표기', '순위·추천 없음', '한국 + 해외 4개 권역'],
  img: ['/assets/img/library.jpg', '국제학교 도서관 (연출 이미지)'],
  planNote: '확인할 순서예요. 학교마다 달라요.', planLink: '학교 비교 보기',
  opts: [
    { k: 'korea', t: '한국', sm: '15곳 · 학비·자격', ic: 'home', href: '/korea/', file: 'korea/', pk: '한국 국제학교', pt: '학교 유형과 지원 자격부터', st: [['학교 유형 확인', '외국인학교·제주 국제학교·외국교육기관'], ['지원 자격', '해외 거주 3년 등 유형별 조건'], ['학비·교육과정 비교', '15곳 공식 자료']], pq: '<b>공식 자료 기준</b> · 학교 안내, ISI 공시, 법령 원문.', li: ['외국인학교·제주·송도 유형별 자격', '15곳 학비와 교육과정', '학력 인정 여부'], who: '국내 국제학교를 찾을 때' },
    city('singapore', '싱가포르', 'SAS·UWCSEA 등 4곳', 'world/singapore.html', '학생 패스와 9월 1일 기준부터', [['체류 자격', 'Student\'s Pass 또는 DP 예외'], ['학년 배정', '9월 1일 나이 기준이 많아요'], ['학비 범위', 'SGD, 기금·세금 포함 여부']], ['4개 학교 2026-27 학비 (SGD)', 'EAL 지원 범위 차이', '9월 1일 학년 기준'], '싱가포르 주재·이주'),
    city('vietnam', '베트남', '호찌민·하노이 5곳', 'world/vietnam.html', '한국 학년과 Year부터 맞춰요', [['학년 대응', '한국 초1 = Year 2 (BIS HCMC)'], ['비자 서류', '학교 후원서 확인'], ['학비 범위', 'VND·USD, 연도 확인']], ['5개 학교 학비 (VND·USD)', '한국 학년 대응표', '입학 평가 구성'], '호찌민·하노이 주재'),
    city('malaysia', '말레이시아', 'KL·조호르 4곳', 'world/malaysia.html', '통학과 기숙을 나눠 봐요', [['학생 패스', '만 3세 이상'], ['학년 배정', '8월 31일 기준이 많아요'], ['학비 범위', 'MYR, SST 6%, 기숙 별도']], ['4개 학교 학비 (MYR)', '통학·기숙 구분', '위치·통학권'], '말레이시아 이주·유학'),
    city('shanghai', '상하이', '자격 요건 · 4곳', 'world/shanghai.html', '입학 자격부터 확인해요', [['입학 자격', '외국 여권 + 부모 취업허가'], ['학년 배정', '한국 학사력 전학 규정'], ['학비 범위', 'CNY 2026-27']], ['외국인 자녀 학교 자격', '4개 학교 학비 (CNY)', '한국에서 옮길 때 학년'], '상하이 주재'),
    { k: 'types', t: '유형 먼저', sm: '학교 유형·자격', ic: 'list', href: '/guide/types.html', file: 'guide/types.html', pk: '학교 유형 가이드', pt: '이름보다 유형이 먼저예요', st: [['법적 유형', '외국인학교·제주 국제학교·외국교육기관'], ['지원 자격', '국적·해외 거주 기간'], ['학력 인정', '졸업 후 국내 학력']], pq: '<b>법령 원문 기준</b>으로 정리했어요.', li: ['국내 학교 유형 차이', '지원 자격 원칙', '학력 인정'], who: '처음 알아볼 때' },
  ],
  trust: [['공식 자료만', '학교 안내·정부·법령 원문 링크'], ['확인일 표기', '모든 숫자에 학년도와 확인일'], ['홍보 대가 없음', '돈을 받고 순위를 매기지 않아요'], ['운영 ' + OPERATOR, '상담 ' + PHONE + ' · 실시간 채팅']],
  cards: { span: 'BY COUNTRY', h2: '나라마다 먼저 볼 게 달라요', p: '싱가포르는 체류 자격, 베트남은 학년 대응, 말레이시아는 통학·기숙, 상하이는 입학 자격이 먼저예요. 학교 공식 자료로 정리했어요.' },
  keep: ['id="schools"', '이 사이트의 자료 원칙'],
  flow: { span: 'HOW TO CHOOSE', h2: '학교는 이 순서로 보세요', p: '이름이나 순위보다 이 순서가 실수를 줄여요.', items: [['자격', '국적, 체류 자격, 해외 거주 기간으로 지원할 수 있는지'], ['학년', '생년월일 기준일로 몇 학년이 되는지'], ['비용', '수업료 외 첫해 비용, 세금, 기숙비까지'], ['평가', '입학 평가 구성과 영어 지원 범위']] },
  faq: [
    ['학교 순위는 없나요?', '없어요. 학교로부터 돈을 받지 않고, 순위나 추천 문구를 쓰지 않아요. 공식 자료로 확인한 값만 나란히 적어요.'],
    ['학비를 원화로 바꿔 볼 수 있나요?', '환율과 학년도가 달라서 일부러 바꾸지 않았어요. 학교가 적은 통화와 학년도 그대로 적었어요.'],
    ['다른 나라는 언제 추가되나요?', '같은 기준(공식 자료, 기준일, 출처)으로 확인이 끝난 곳부터 추가해요.'],
    ['입학 준비도 도와주나요?', '네. 학교를 고른 다음 입학 평가와 영어 준비는 상담 신청으로 문의하세요. 합격을 약속하지는 않아요.'],
  ],
  info: { span: 'GUIDE', h2: '먼저 읽어 두면 좋은 글', p: '학교 이름보다 먼저 알아 둘 것들이에요.', items: [['/guide/types.html', '학교 유형 가이드', '외국인학교·제주 국제학교·외국교육기관 차이', '유형 보기'], ['/korea/', '한국 15곳', '학비·교육과정·자격 비교', '한국 보기'], ['/about.html', '자료 기준', '어떤 자료를 어떻게 확인하는지', '기준 보기']] },
  end: ['어느 학교가 우리 아이에게 맞을까요?', '학년, 해외 거주 기간, 원하는 교육과정을 알려 주시면 지원 가능한 학교와 준비할 것을 정리해 드려요.', '입학 상담 신청'],
};
})();
