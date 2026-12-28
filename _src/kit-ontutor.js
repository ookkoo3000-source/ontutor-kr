/* kit-ontutor.js — ontutor.kr 과정별 랜딩 4개 (IB DP / AP / IGCSE·A Level / Digital SAT), 2026-12-26
   근거: artifacts/research/ontutor-gpt.md (IBO·College Board·Cambridge·Pearson 공식 자료, 확인일 2026-12-26)
   IA·EE 대필·대리 수정 금지, 비공개 시험 문항 복원·공유 금지, 점수 보장 금지 */
(() => {
const { SRC } = KIT;
const C = KIT.sites.ontutor;
const IBP = 'https://www.ibo.org/about-the-ib/what-it-means-to-be-an-ib-student/recognizing-student-achievement/about-assessment/dp-passing-criteria/';
const IBC = 'https://www.ibo.org/programmes/diploma-programme/curriculum/';
const IBAI = 'https://www.ibo.org/globalassets/new-structure/become-an-ib-school/pdfs/ib-academic-integrity-policy.pdf';
const AA = 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/subject-brief-dp-math-analysis-and-approaches-en.pdf';
const AI = 'https://www.ibo.org/contentassets/5895a05412144fe890312bad52b17044/subject-brief-dp-math-applications-and-interpretations-en.pdf';
const APM = 'https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/digital-ap-exams/exam-modes';
const APD = 'https://apcentral.collegeboard.org/exam-administration-ordering-scores/exam-dates';
const APS = 'https://apstudents.collegeboard.org/about-ap-scores';
const CIG = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/qualification';
const CGR = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/grading-choice';
const CAL = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-advanced/cambridge-international-as-and-a-levels/qualification';
const PIAL = 'https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/about.html';
const PIG = 'https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses/about-international-gcses.html';
const SATS = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure';
const SATD = 'https://satsuite.collegeboard.org/sat/dates-deadlines';
const SATR = 'https://satsuite.collegeboard.org/scores/score-release-dates';
const SATC = 'https://satsuite.collegeboard.org/sat/what-to-bring-do/calculator-policy';
const SATSEC = 'https://satsuite.collegeboard.org/sat/test-security-fairness';
const sec = (span, h2, p, inner, src, white) => `<section class="x-blk${white ? ' x-white' : ''}"><div class="wrap"><div class="x-sh"><span>${span}</span><h2>${h2}</h2>${p ? `<p>${p}</p>` : ''}</div>${inner}${src ? `<p class="x-src">출처: ${src}</p>` : ''}</div></section>`;
const tbl = (head, rows) => `<div class="x-tw"><table class="x-tbl x-cmp"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const kv = (items) => `<div class="x-kv">${items.map(([s, b, p]) => `<div><small>${s}</small><b>${b}</b><p>${p}</p></div>`).join('')}</div>`;

C.pages = [
/* ───── IB DP ───── */
{ file: 'ib.html', topic: 'IB DP', short: 'IB DP',
  title: 'IB DP 과외 | HL·SL 과목 선택, 수학 AA·AI, 디플로마 24점 조건 1:1 | ontutor',
  desc: 'IB 디플로마 45점 구조와 24점 취득 조건, HL·SL 선택, 수학 AA·AI 차이와 IA 비중을 IB 공식 자료로 정리했어요. IA·EE는 대필 없이 학생이 직접 쓰도록 1:1로 도와요.',
  eye: 'IB Diploma Programme', h1: 'IB DP 과외,<br><em>45점 구조</em>부터 알고 준비해요',
  lead: 'IB는 6과목 점수에 TOK·EE 점수를 더하고, 24점을 넘어도 따로 지켜야 할 조건이 있어요. 구조를 먼저 알고 약한 과목과 IA 일정부터 잡아요.',
  chips: ['HL·SL', '수학 AA·AI', 'IA·EE·TOK', '5월·11월 평가'],
  who: ['DP 과목 선택을 앞두고 있어요', '수학 AA와 AI 중 고민이에요', 'IA·EE 일정이 겹쳐서 막막해요'],
  facts: [
    ['6과목 + 코어 3가지', '디플로마를 받으려면 6과목과 함께 지식이론(TOK), 소논문(EE), 창의·활동·봉사(CAS)로 된 코어를 마쳐야 해요.', SRC(IBP, 'IB 디플로마 취득 조건')],
    ['HL은 3~4과목', '6과목 중 3~4과목은 심화(HL), 나머지는 표준(SL)으로 들어요. HL은 과목당 240시간, SL은 150시간이에요.', SRC(IBC, 'IB DP 교육과정')],
    ['만점은 45점', '과목당 1~7점이라 6과목 최대 42점, 여기에 TOK와 EE 조합으로 최대 3점이 더해져요.', SRC(IBP, 'IB 디플로마 취득 조건')],
    ['24점만으로는 부족해요', '총점 24점 이상에 더해 CAS 이수, 과목별 최저 점수, HL·SL 합계 조건을 모두 채워야 디플로마를 받아요. TOK나 EE에 E가 있으면 안 돼요.', SRC(IBP, 'IB 디플로마 취득 조건')],
    ['수학 AA와 AI는 성격이 달라요', 'AA는 수학적 논증을 세우고 설명하는 힘을, AI는 실제 상황을 수학으로 모델링하고 해석하는 힘을 강조해요. 두 과정 모두 SL·HL이 있어요.', SRC(AA, 'AA 과목 안내') + ' · ' + SRC(AI, 'AI 과목 안내')],
    ['수학 IA는 최종 성적의 20%', '지금 과정(2028년 11월 평가까지)에서 수학 AA·AI의 탐구 과제(IA)는 SL·HL 모두 최종 성적의 20%예요.', SRC(AA, 'AA 과목 안내') + ' · ' + SRC('https://www.ibo.org/programmes/diploma-programme/curriculum/mathematics/', 'IB 수학 교육과정')],
  ],
  extra: sec('DIPLOMA CHECK', '24점 말고 이것도 채워야 해요', 'IB 공식 취득 조건을 그대로 옮겼어요. 하나라도 빠지면 총점이 높아도 디플로마가 나오지 않아요.',
    tbl(['조건', '내용'], [['총점', '24점 이상 (45점 만점)'], ['코어', 'CAS 이수, TOK·EE 모두 등급을 받고 E가 없을 것'], ['과목 최저', '모든 과목 2점 이상. 2점은 최대 2과목, 3점 이하는 2점 과목 포함 최대 3과목'], ['HL 합계', '12점 이상 (HL 4과목이면 상위 3과목)'], ['SL 합계', '9점 이상 (SL 2과목이면 5점 이상)']]),
    SRC(IBP, 'IB 디플로마 취득 조건'), true),
  steps: [['1주차', '과목 구조와 일정 정리', '듣는 HL·SL 과목, IA·EE·TOK 마감을 한 장에 정리하고 무료 테스트로 약한 단원을 찾아요.'], ['2~6주차', '약한 과목 개념 채우기', '학교 진도에 맞춰 빠진 개념을 채우고, 서술형 답을 IB 채점 기준 표현으로 쓰는 연습을 해요.'], ['IA 기간', '탐구 방법 연습', '별도 예제로 주제 좁히기, 자료 다루기, 출처 표시를 연습해요. 제출물은 학생이 직접 써요.'], ['시험 전', '기출 형식 실전', 'IB가 공개한 형식에 맞춰 시간 안에 풀고, 틀린 이유를 정리해요.']],
  test: ['듣는 과목·레벨과 다음 마감 확인', '학교에서 막힌 문제 하나를 같이 풀며 설명 방식 보기', '남은 기간에 맞는 주당 횟수 제안'],
  lesson: [['10분', '지난 숙제와 학교 진도 확인'], ['25분', '약한 단원 개념과 문제'], ['15분', '서술형 답 쓰고 바로 고치기'], ['10분', '다음 주 IA·시험 일정 점검']],
  nots: ['IA·EE를 대신 쓰거나 고쳐 써 주지 않아요', '비공개 시험 문항을 구해서 쓰지 않아요', '점수나 디플로마를 약속하지 않아요'],
  faq: [
    ['총점 24점이면 디플로마를 받나요?', '아니요. CAS 이수, TOK·EE에 E가 없을 것, 과목별 최저 점수, HL 합계 12점·SL 합계 9점 같은 조건도 모두 채워야 해요.'],
    ['HL을 4개 들으면 만점이 높아지나요?', '아니요. HL과 SL 모두 과목당 만점은 7점이에요. HL은 범위가 넓고 수업 시간이 더 길어요.'],
    ['수학 AA와 AI 중 어느 쪽이 맞을까요?', '풀이가 왜 맞는지 논증하는 쪽과 실제 자료를 모델로 만들어 해석하는 쪽 중 어디에 강한지 보세요. 지원할 전공이 요구하는 과정과 레벨도 따로 확인해야 해요.'],
    ['IA나 EE 초안을 고쳐 주나요?', '아니요. IB 학업 윤리 정책은 과외 선생님을 포함한 제3자가 고치거나 써 준 작업을 내는 것을 부정행위로 봐요. 별도 예제로 방법을 익히도록 도와요.'],
    ['언제 시작하면 좋을까요?', 'DP 1년 차 초반에 과목 구조와 IA 일정을 먼저 잡아 두면 2년 차에 마감이 몰리는 걸 줄일 수 있어요. 지금 학년에서 무료 테스트로 시작해도 돼요.'],
  ] },

/* ───── AP ───── */
{ file: 'ap.html', topic: 'AP', short: 'AP',
  title: 'AP 과외 | 2027 시험 일정·과목별 디지털 시험 방식, 1:1 화상수업 | ontutor',
  desc: '2027 AP 시험은 5월 3~7일, 10~14일. 과목마다 완전 디지털, 혼합형, 포트폴리오로 방식이 달라요. College Board 공식 자료로 정리하고 과목별 답안 작성법을 1:1로 준비해요.',
  eye: 'Advanced Placement', h1: 'AP 과외,<br><em>과목마다 다른 시험 방식</em>에 맞춰요',
  lead: '같은 AP라도 Calculus는 풀이를 종이에 쓰고, Statistics는 2027년부터 모두 화면에 써요. 과목별 시험 방식과 일정부터 확인하고 준비해요.',
  chips: ['5점 척도', '2027년 5월 시험', '디지털·혼합형', 'Calculus·Statistics'],
  who: ['올해 AP 시험을 앞두고 있어요', 'Calculus·Physics 같은 과목이 버거워요', '대학 학점 인정이 궁금해요'],
  facts: [
    ['점수는 1~5점', 'AP 시험 점수는 과목마다 1~5점으로 나와요.', SRC(APS, 'AP 점수 안내')],
    ['2027년 정규 시험은 5월', '2027년 AP 정규 시험은 5월 3~7일과 10~14일 두 주에 걸쳐 열려요.', SRC(APD, 'AP 시험 일정')],
    ['Statistics는 2027년부터 완전 디지털', '2027년부터 AP Statistics와 세계 언어 시험은 서술형까지 Bluebook 화면에서 쓰는 완전 디지털 방식이에요.', SRC(APM, 'AP 과목별 시험 방식')],
    ['Calculus·Biology·Chemistry는 혼합형', '혼합형 과목은 Bluebook으로 문제를 보고 서술형 답은 종이 책자에 손으로 써요. 2027년에는 Music Theory도 혼합형으로 바뀌어요.', SRC(APM, 'AP 과목별 시험 방식')],
    ['Research·미술은 포트폴리오', 'AP Research와 2-D·3-D Art and Design, Drawing은 기말 시험 없이 포트폴리오로만 평가해요.', SRC(APM, 'AP 과목별 시험 방식')],
    ['학점 인정은 대학이 정해요', '어떤 점수에 학점을 주거나 입문 과목을 건너뛰게 할지는 대학마다 정해요. 점수는 대부분 7월에 나와요.', SRC(APS, 'AP 점수 안내') + ' · ' + SRC('https://apstudents.collegeboard.org/view-scores', 'AP 점수 조회')],
  ],
  extra: sec('EXAM MODE 2027', '과목별 시험 방식 (2027)', '방식에 따라 연습하는 방법이 달라요. College Board 2027 안내 기준이에요.',
    tbl(['방식', '어떻게 보나요', '과목 예시'], [['완전 디지털', '객관식과 서술형 모두 Bluebook 화면에서', 'Statistics, 세계 언어, Cybersecurity, Business with Personal Finance 등'], ['혼합형', '문제는 Bluebook, 서술형 답은 종이에 손으로', 'Calculus AB·BC, Biology, Chemistry, Music Theory 등'], ['포트폴리오', '기말 시험 없이 작품·연구 제출', 'Research, 2-D·3-D Art and Design, Drawing']]),
    SRC(APM, 'AP 과목별 시험 방식'), true),
  steps: [['1주차', '과목·방식 확인', '응시 과목과 시험 방식, 학교 진도를 확인하고 무료 테스트로 약한 단원을 찾아요.'], ['2~8주차', '단원별 개념과 서술형', '학교 진도보다 반 걸음 앞서 개념을 잡고, 서술형 답을 채점 기준에 맞게 쓰는 연습을 해요.'], ['3~4월', '시험 방식 연습', '혼합형은 종이 풀이, 완전 디지털은 화면 입력으로 실제와 같은 방식으로 풀어요.'], ['시험 2주 전', '실전 모의', '공개된 기출 형식으로 시간을 재고 풀어 보고 마지막 빈 곳을 채워요.']],
  test: ['응시 과목과 시험 방식 확인', '학교 숙제나 기출 형식 문제 하나 같이 풀기', '시험까지 남은 기간에 맞는 주당 횟수 제안'],
  lesson: [['10분', '학교 진도와 숙제 확인'], ['25분', '단원 개념과 객관식'], ['15분', '서술형 답 쓰고 채점 기준으로 고치기'], ['10분', '오답 정리와 다음 계획']],
  nots: ['실제 시험에서 본 비공개 문항을 복원하거나 공유하지 않아요', '5점이나 학점 인정을 약속하지 않아요', '학교 과제를 대신 해 주지 않아요'],
  faq: [
    ['AP 43과목 모두 우리 학교에서 볼 수 있나요?', '43은 College Board 과목 목록 수이지 학교 개설 수가 아니에요. 예를 들어 2027년 Networking은 시범학교만 볼 수 있어서, 응시 가능 과목은 학교 AP 담당자에게 확인하세요.'],
    ['Calculus BC와 Statistics는 같은 방식으로 연습하면 되나요?', '아니요. 2027년 기준 Calculus BC는 서술형을 종이에 쓰는 혼합형이고, Statistics는 서술형까지 화면에 쓰는 완전 디지털이에요.'],
    ['3점 이상이면 대학 학점을 받나요?', '대학마다 달라요. 3점 이상에 학점이나 상위 과목 배치를 주는 대학이 많지만, 지원 대학의 과목별 기준을 따로 확인해야 해요.'],
    ['점수는 언제 나오나요?', '대부분 7월에 나오지만 과목에 따라 늦어질 수 있어요. 2027년 정확한 발표일은 College Board 공지를 확인하세요.'],
    ['시험 몇 달 전부터 하면 좋을까요?', '학교 진도와 과목에 따라 달라요. 무료 테스트로 지금 위치를 보고, 5월까지 남은 기간에 맞춰 주당 횟수를 정해요.'],
  ] },

/* ───── IGCSE·A Level ───── */
{ file: 'igcse.html', topic: 'IGCSE·A Level', short: 'IGCSE·A Level',
  title: 'IGCSE·A Level 과외 | Cambridge·Edexcel 구분, 9-1·A*-G 등급, 시험 일정 1:1 | ontutor',
  desc: 'IGCSE는 시험기관(Cambridge·Edexcel)과 과목 코드, 등급 체계부터 확인해야 해요. 시험 회차, AS·A Level 구조를 공식 자료로 정리하고 1:1 화상수업으로 준비해요.',
  eye: 'IGCSE · AS & A Level', h1: 'IGCSE·A Level 과외,<br><em>시험기관과 과목 코드</em>부터 확인해요',
  lead: '같은 IGCSE 수학이라도 Cambridge와 Edexcel은 일정과 등급이 달라요. 학교가 등록한 시험기관, 과목 코드, Core·Extended 범위를 먼저 맞추고 준비해요.',
  chips: ['Cambridge', 'Pearson Edexcel', '9-1 / A*-G', 'AS·A Level'],
  who: ['영국식 학교 Year 9~11이에요', 'IGCSE 시험이 1년 안에 있어요', 'AS·A Level 과목 선택 중이에요'],
  facts: [
    ['IGCSE는 보통 14~16세 과정', 'Cambridge IGCSE는 주로 만 14~16세 학생이 공부하는 국제 자격 과정이에요.', SRC('https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse', 'Cambridge IGCSE')],
    ['등급은 A*~G 또는 9~1', 'Cambridge IGCSE 기본 등급은 A*~G이고, 일부 지역(행정구역 3) 학교는 9~1 등급 과정을 고를 수 있어요. 등록 마감 뒤에는 바꿀 수 없어요.', SRC(CIG, 'IGCSE 평가') + ' · ' + SRC(CGR, 'IGCSE 등급 선택')],
    ['Cambridge 시험은 6월·11월', 'Cambridge IGCSE 일반 회차는 6월과 11월이고, 결과는 각각 8월과 1월에 나와요.', SRC(CIG, 'IGCSE 평가')],
    ['AS는 A Level의 절반', 'Cambridge AS Level은 보통 1년, A Level은 보통 2년 과정이고 AS 범위는 A Level의 절반이에요.', SRC(CAL, 'Cambridge AS·A Level')],
    ['AS에는 A*가 없어요', 'Cambridge AS Level은 A~E, A Level은 A*~E로 표시해요.', SRC(CAL, 'Cambridge AS·A Level')],
    ['Edexcel은 일정이 달라요', 'Pearson Edexcel International GCSE는 9~1 등급을 쓰고, International AS/A Level(IAL)은 대부분 과목을 1월·6월·10월에 봐요.', SRC(PIG, 'Pearson 국제 GCSE') + ' · ' + SRC(PIAL, 'Pearson IAL')],
  ],
  extra: sec('COMPARE', 'Cambridge와 Edexcel, 이렇게 달라요', '학교가 어느 기관에 등록했는지에 따라 교재와 일정이 달라져요.',
    tbl(['', 'Cambridge', 'Pearson Edexcel'], [['IGCSE 등급', 'A*~G (일부 지역 9~1 선택)', '9~1'], ['IGCSE 회차', '6월·11월 (결과 8월·1월)', '기관 안내 확인'], ['AS·A Level', 'AS 1년 + A2, 또는 한 회차에 전부', '단원별 평가 (법학 제외)'], ['AS·A Level 회차', '6월·11월', '대부분 과목 1월·6월·10월']]),
    SRC(CIG, 'Cambridge IGCSE') + ' · ' + SRC(CAL, 'Cambridge AS·A Level') + ' · ' + SRC(PIAL, 'Pearson IAL'), true),
  steps: [['1주차', '시험기관·과목 코드 확인', '학교에 시험기관, 과목 코드, 응시 연도, Core·Extended 범위를 확인하고 무료 테스트를 해요.'], ['2~8주차', '실러버스 순서로 채우기', '과목 실러버스 항목을 기준으로 빠진 단원을 채워요.'], ['시험 3개월 전', '기출 형식 연습', '공개된 시험지 형식으로 시간 안에 풀고, 채점 기준 표현으로 답을 고쳐요.'], ['마지막 4주', '실전과 오답', '시험 시간에 맞춰 풀고 자주 틀리는 유형만 다시 봐요.']],
  test: ['시험기관·과목 코드·응시 회차 확인', '실러버스 범위 문제 몇 개로 빈 곳 찾기', '시험까지 남은 기간에 맞는 주당 횟수 제안'],
  lesson: [['10분', '학교 진도와 숙제 확인'], ['25분', '실러버스 단원 개념과 문제'], ['15분', '서술형 답을 채점 기준으로 고치기'], ['10분', '오답 정리와 다음 계획']],
  nots: ['비공개 시험 문항을 구해서 쓰지 않아요', 'A*나 9등급을 약속하지 않아요', '학교 과제를 대신 해 주지 않아요'],
  faq: [
    ['교재를 사기 전에 뭘 확인해야 하나요?', '시험기관(Cambridge인지 Edexcel인지), 과목 코드, 응시 연도, 등급 체계를 학교에 먼저 물어보세요. Cambridge는 과목에 따라 Core와 Extended 범위도 달라요.'],
    ['A*~G로 등록했는데 9~1로 바꿀 수 있나요?', 'Cambridge는 등록 마감 뒤에는 다른 등급 체계로 바꿀 수 없다고 안내해요. 마감 전에 학교가 등록한 과목 코드를 확인하세요.'],
    ['한국에서 3월 IGCSE를 볼 수 있나요?', 'Cambridge의 3월 회차는 인도 시험센터만 해당하는 과목이 있어요(예: 2027년 Biology 0610). 한국에서는 6월·11월 중 학교가 등록하는 회차를 확인하세요.'],
    ['AS를 먼저 봐야 A Level을 받나요?', '아니요. Cambridge는 A Level 시험 전체를 한 회차에 보는 방식도 있어요. 단계별로 보면 AS 점수를 13개월 안에 최대 두 번 이어 쓸 수 있어요(언어 과목 제외, 일부 과목은 단계별 응시 불가).'],
    ['Edexcel IAL과 Cambridge는 일정이 같나요?', '아니요. Cambridge는 보통 6월·11월, Edexcel IAL은 대부분 과목이 1월·6월·10월이에요. 시험기관별로 일정을 따로 잡아야 해요.'],
  ] },

/* ───── SAT ───── */
{ file: 'sat.html', topic: 'SAT', short: 'Digital SAT',
  title: 'SAT 과외 | 디지털 SAT 모듈 구조·2027 시험일·성적 발표일 1:1 | ontutor',
  desc: '디지털 SAT는 읽기·쓰기 64분, 수학 70분, 각 2모듈 적응형이에요. 2027년 3·5·6월 국제 시험일과 성적 발표일, Desmos 계산기 규정을 College Board 자료로 정리했어요.',
  eye: 'Digital SAT', h1: '디지털 SAT 과외,<br><em>모듈 구조</em>에 맞춰 준비해요',
  lead: '디지털 SAT는 영역마다 첫 모듈 결과에 따라 두 번째 모듈 난이도가 바뀌어요. 시간 배분과 Desmos 사용까지 실제 시험 방식으로 연습해요.',
  chips: ['Reading & Writing', 'Math', '400~1600', 'Desmos'],
  who: ['목표 점수까지 100~200점이 남았어요', '수학은 되는데 읽기·쓰기가 약해요', '2027년 봄 시험을 볼 계획이에요'],
  facts: [
    ['두 영역, 각각 두 모듈', '읽기·쓰기를 먼저 보고 수학을 봐요. 영역마다 두 모듈이고, 첫 모듈 결과에 따라 두 번째 모듈이 더 어렵거나 쉬워져요.', SRC(SATS, 'SAT 구성')],
    ['풀이 시간 2시간 14분', '읽기·쓰기 64분(54문항), 수학 70분(44문항)이에요. 영역 사이 10분 휴식은 따로예요.', SRC(SATS, 'SAT 구성')],
    ['총점 400~1600', '두 영역이 각각 200~800점이고, 합쳐서 400~1600점이에요.', SRC('https://satsuite.collegeboard.org/scores/what-scores-mean', 'SAT 점수 범위')],
    ['Desmos 계산기 내장', '수학 영역에서는 Bluebook 안의 Desmos 계산기를 쓰거나, 규정에 맞는 개인 계산기를 쓸 수 있어요.', SRC(SATC, 'SAT 계산기 규정')],
    ['2027년 봄 국제 시험일', '2027년 상반기 SAT Weekend 시험일은 3월 6일, 5월 1일, 6월 5일이에요.', SRC(SATD, 'SAT 시험 일정')],
    ['성적 발표 예정일', '위 세 회차의 학생 성적 발표 예정일은 3월 19일, 5월 14일, 6월 21일이에요.', SRC(SATR, 'SAT 성적 발표일')],
  ],
  extra: sec('2027 SPRING', '2027년 봄 SAT 일정 한눈에', 'College Board 국제 일정 기준이에요. 일반 등록 마감은 미국 동부시간이고, 한국 시험장 좌석은 따로 확인해야 해요.',
    tbl(['시험일', '일반 등록 마감', '성적 발표 예정'], [['2027년 3월 6일', '2월 19일', '3월 19일'], ['2027년 5월 1일', '4월 16일', '5월 14일'], ['2027년 6월 5일', '5월 21일', '6월 21일']]) + kv([['읽기·쓰기', '64분', '32분 × 2모듈, 54문항'], ['수학', '70분', '35분 × 2모듈, 44문항'], ['휴식', '10분', '두 영역 사이'], ['점수', '400~1600', '영역별 200~800']]),
    SRC(SATD, 'SAT 시험 일정') + ' · ' + SRC(SATR, 'SAT 성적 발표일') + ' · ' + SRC(SATS, 'SAT 구성'), true),
  steps: [['1주차', '진단과 목표', '무료 테스트와 공식 연습 문제로 영역별 위치를 보고 목표 점수와 시험일을 정해요.'], ['2~6주차', '약한 유형 채우기', '읽기·쓰기는 문제 유형별, 수학은 단원별로 자주 틀리는 것부터 채워요.'], ['7~10주차', '모듈 실전', 'Bluebook 방식으로 모듈 시간을 재고 풀어요. Desmos를 쓰면 빨라지는 문제도 연습해요.'], ['시험 2주 전', '마무리', '공식 연습 시험으로 마지막 점검을 하고 시간 배분을 고정해요.']],
  test: ['공식 연습 문제로 영역별 위치 보기', '틀린 문제 하나를 같이 풀며 원인 찾기', '목표 점수와 시험일에 맞는 주당 횟수 제안'],
  lesson: [['10분', '지난 숙제 오답 확인'], ['20분', '읽기·쓰기 유형 연습'], ['20분', '수학 단원과 Desmos 활용'], ['10분', '시간 배분 점검과 다음 계획']],
  nots: ['실제 시험 문항을 복원하거나 공유하지 않아요', '목표 점수를 약속하지 않아요', '공식 연습 자료와 자체 예제로만 공부해요'],
  faq: [
    ['첫 모듈에서 틀리면 두 번째 모듈은 점수에 안 들어가나요?', '아니요. 두 모듈 답이 모두 영역 점수에 들어가요. 맞힌 개수가 같아도 문항 난이도에 따라 점수가 달라질 수 있어요.'],
    ['그래프 계산기를 새로 사야 하나요?', '꼭 사지 않아도 돼요. Bluebook에 Desmos가 들어 있어요. 개인 계산기를 쓰려면 허용 기종인지 확인하세요.'],
    ['2027년 봄 시험은 언제까지 접수하나요?', '일반 등록 마감은 3월 6일 시험이 2월 19일, 5월 1일 시험이 4월 16일, 6월 5일 시험이 5월 21일이에요(미국 동부시간). 한국 시험장 좌석은 따로 확인하세요.'],
    ['시험 끝나고 언제 점수가 나오나요?', '주말 시험 점수는 대부분 2~4주 안에 학생에게 공개돼요. 2027년 봄 세 회차는 3월 19일, 5월 14일, 6월 21일 예정이에요.'],
    ['몇 점 올릴 수 있나요?', '아이마다 달라서 약속하지 않아요. 무료 테스트로 영역별 위치를 보고, 시험일까지 현실적인 계획을 글로 드려요.'],
  ] },
];

const O = { ib: ['IB DP', '6과목·코어·IA 일정', 'cap', 'IB DP 준비 순서', 'HL·SL 과목과 IA 일정부터 정리해요', [['과목·레벨과 마감 정리', 'HL·SL 과목, IA·EE·TOK 마감을 한 장에'], ['약한 과목 개념 채우기', '학교 진도에 맞춰 서술형까지'], ['IA는 방법만 연습', '별도 예제로 탐구 방법, 제출물은 학생이 직접']], ['IB 45점 구조와 24점 조건 이해', 'HL·SL 약한 과목 개념 채우기', 'IA·EE는 대필 없이 방법만'], 'DP 1~2년 차'],
  ap: ['AP', '5월 시험·과목별 방식', 'chart', 'AP 준비 순서', '과목별 시험 방식부터 맞춰요', [['응시 과목과 방식 확인', '완전 디지털·혼합형·포트폴리오'], ['단원 개념과 서술형', '채점 기준에 맞춰 답 쓰기'], ['실제 방식으로 실전', '종이 풀이 또는 화면 입력']], ['2027 과목별 시험 방식 맞추기', 'Calculus·Physics·Statistics 등', '서술형 답을 채점 기준으로'], '5월 시험 전 2~6개월'],
  igcse: ['IGCSE·A Level', 'Cambridge·Edexcel', 'book', 'IGCSE·A Level 준비 순서', '시험기관과 과목 코드부터 확인해요', [['시험기관·과목 코드 확인', 'Cambridge인지 Edexcel인지, Core·Extended'], ['실러버스 순서로 채우기', '빠진 단원부터'], ['기출 형식 실전', '시간 안에 풀고 채점 기준으로 고치기']], ['Cambridge·Edexcel 구분', '실러버스 기준 빈 단원 채우기', 'AS·A Level 과목 준비'], 'Year 9~13'],
  sat: ['Digital SAT', '모듈 적응형·400~1600', 'pen', '디지털 SAT 준비 순서', '모듈 구조에 맞춰 연습해요', [['진단과 목표 정하기', '공식 연습 문제로 영역별 위치'], ['약한 유형 채우기', '읽기·쓰기 유형, 수학 단원'], ['모듈 실전', 'Bluebook 방식으로 시간 재고 풀기']], ['영역별 약한 유형 채우기', '모듈 시간 배분 연습', 'Desmos 활용'], '시험 2~4개월 전'] };
C.home.opts = C.pages.map(p => { const k = p.file.replace('.html', ''); const o = O[k]; return { k, file: p.file, topic: p.topic, t: o[0], sm: o[1], ic: o[2], pk: o[3], pt: o[4], st: o[5], pq: '<b>무료 테스트 20분</b>에서 실제 문제 하나를 같이 풀며 막힌 곳을 확인하고, 남은 기간에 맞는 주당 횟수를 알려드려요.', li: o[6], who: o[7] }; });
})();
