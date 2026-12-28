// 학교 데이터 가공 (intl-schools.json 확정본 기준)
globalThis.V = (x) => x && typeof x === 'object' && 'value' in x ? x.value : x;
globalThis.SLUGS = {
  'North London Collegiate School Jeju':'nlcs-jeju', 'Branksome Hall Asia':'branksome-hall-asia', 'Korea International School Jeju':'kis-jeju',
  'St. Johnsbury Academy Jeju':'sja-jeju', 'Chadwick International School Songdo':'chadwick-songdo', 'Daegu International School (DIS)':'daegu-dis',
  'Seoul Foreign School':'seoul-foreign-school', 'Yongsan International School of Seoul':'yongsan-yiss', 'Korea International School - Pangyo':'kis-pangyo',
  'Dwight School Seoul':'dwight-seoul', 'Dulwich College Seoul British School':'dulwich-seoul', 'Seoul International School':'sis-seongnam',
  'Gyeonggi Suwon International School':'gsis-suwon', 'Taejon Christian International School':'tcis-daejeon', 'Cheongna Dalton School':'cheongna-dalton'
};
globalThis.won = (n) => n == null ? '-' : Math.round(n).toLocaleString('ko-KR') + '원';
globalThis.manwon = (n) => n == null ? '-' : (Math.round(n / 10000)).toLocaleString('ko-KR') + '만원';
globalThis.TYPE_INFO = {
  '제주특별법 국제학교': { short:'제주 국제학교', law:'jeju', key:'jeju' },
  '경제자유구역 외국교육기관': { short:'외국교육기관', law:'fez', key:'fez' },
  '외국인학교': { short:'외국인학교', law:'foreign', key:'foreign' }
};
globalThis.loadSchools = (sj) => sj.schools.map(s => {
  const en = V(s.name_en);
  const tb = V(s.tuition_by_grade) || [];
  const type = V(s.type);
  const isJeju = type.startsWith('제주');
  const o = {
    raw: s, slug: SLUGS[en], ko: V(s.name_ko), en, region: V(s.region), type, typeShort: TYPE_INFO[type].short, typeKey: TYPE_INFO[type].key,
    grades: V(s.grades), curriculum: V(s.curriculum), admission: V(s.korean_admission), year: V(s.tuition_year), tuition: tb,
    boarding: V(s.boarding), recognition: V(s.domestic_recognition), website: V(s.website), isJeju,
    tuitionSrc: (s.tuition_by_grade && s.tuition_by_grade.sources) || [],
    curriculumConf: s.curriculum && s.curriculum.confidence, gradesConf: s.grades && s.grades.confidence,
    boardingFee: s.boarding_fee_weekly ? V(s.boarding_fee_weekly) : null, extraTuition: s.tuition_school_2026_27 ? V(s.tuition_school_2026_27) : null,
  };
  const vals = tb.map(t => isJeju ? t.estimate_krw : t.krw).filter(Boolean);
  o.min = Math.min(...vals); o.max = Math.max(...vals);
  o.city = o.region.split(' ')[0];
  return o;
});
// 정식 소스가 2차 자료(ACROS)뿐인 항목은 보조 자료 표시
globalThis.secondaryOnly = (field) => field && field.sources && field.sources.every(u => /acros|momnomad/.test(u));
