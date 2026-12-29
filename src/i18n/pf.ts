// PF distress early warning page copy — /pf, /ko/pf (2026-12-28).
// Written against opsight-procurement 0.99.0 (PF / construction-distress early
// warning) and its PF method note: the contagion view from a distressed 시공사
// through the projects it is on for 책임준공 or 시공 to the lenders exposed,
// from public permits, 분양 and 미분양 data, KISCON, DART and 국세청. Ranked risk
// signals with public evidence, delivered to the subscribing lender only;
// never a default verdict, never a person. Korean written by the agent; needs
// a native read.

import type { LineCopy, LineLocale } from './lineTypes';

export const pf: Record<LineLocale, LineCopy> = {
  en: {
    title: 'PF Distress Early Warning — Opsight',
    description:
      'PF and construction-distress early warning for lenders: the contagion view from a distressed contractor to the projects it guarantees completion for and the lenders exposed, from 세움터 permits, 분양 and 미분양 data, KISCON and DART. Ranked risk signals with the public evidence attached; never a default verdict.',
    hero: {
      eyebrow: 'Opsight Noa · PF distress early warning',
      title: 'See how far a contractor’s distress reaches into your book.',
      lead: 'When a 시공사 weakens, every project it guarantees completion for (책임준공) is exposed, and so is every lender behind those projects. Opsight ranks the risk signals along that chain from public records and delivers them into your own workflow, each with its evidence.',
      primary: 'Ask for a sample report',
      secondary: 'What it shows',
    },
    flow: {
      heading: 'How a report is built',
      lead: 'Run for one lender at a time, on that lender’s own book.',
      steps: [
        { title: 'Your exposure', body: 'You provide your own exposure file: the projects, the contractors on them and the positions you hold. It is read for your report and not stored.' },
        { title: 'Public signals', body: 'Building permits from 세움터, 분양 notices and 청약 competition from 청약홈, 미분양 counts from 국토교통부, registrations and 행정처분 from KISCON; where enabled, filings from DART and business status from 국세청.' },
        { title: 'Contagion view', body: 'Each contractor linked to the projects it builds or guarantees, those projects to the lenders and ABCP holders exposed, and one-hop links between related firms.' },
        { title: 'Ranked, with evidence', body: 'Published signal weights, and every score listed with its signals, sources, links and retrieval times, so it can be recomputed by hand.' },
      ],
    },
    signals: {
      heading: 'What it shows',
      lead: 'Risk signals and exposure, ranked. Never a statement that anyone will default.',
      blocks: [
        { title: 'Contractor signals', body: '영업정지, 등록말소 and 과징금 from KISCON; 폐업 and 휴업 status from 국세청; guarantee, short-term debt and rehabilitation filings in DART.' },
        { title: 'Project signals', body: 'A permit with no start long after approval, an overdue start, 청약 below supply.' },
        { title: 'Market signals', body: 'Regional 미분양 rising over several months, and 준공후 미분양 in the project’s region.' },
        { title: 'Who is exposed', body: 'For each contractor, the projects it is on and in which role, and for each project, the lenders and ABCP holders behind it, scored through the chain.' },
        { title: 'Public evidence only', body: 'A signal weighs only when a named public source backs it, with its retrieval time. Your own file sets the exposure; it never raises a score.' },
      ],
    },
    sources: {
      heading: 'Sources and delivery',
      lead: 'Free public sources, and a delivery that stays inside your organisation.',
      items: [
        { title: 'Permits and starts', body: '세움터 building permit records for the regions you name.' },
        { title: 'Sales', body: '청약홈 분양 notices and competition rates, and 국토교통부 미분양 statistics.' },
        { title: 'Contractors', body: 'KISCON 건설업 registrations and 행정처분, DART filings and 국세청 business status, for corporations only.' },
        { title: 'Delivery', body: 'A package of JSON and CSV with a checksummed manifest, or your organisation’s own feed on the platform; never a public page.' },
      ],
    },
    rules: {
      heading: 'The line it keeps',
      items: [
        'Ranked risk with the evidence attached. The report never says anyone will default; verdict words are refused before anything is written.',
        'Companies and projects only. No person is named; links between firms through a shared officer or address are kept as keyed hashes.',
        'Your book stays yours. Each report is scoped to one lender and delivered to that lender only.',
        'Every evidence link points at an official public source, or it is dropped.',
      ],
    },
    today: {
      heading: 'What is true today',
      items: [
        'The early-warning report is built and run per lender on request. Each public source is confirmed against the live service before it is switched on.',
        'Who guarantees completion and who holds the ABCP comes from your exposure file: DART lists the filing, not the counterparties.',
        'Nothing on this page is a customer result.',
      ],
    },
    contact: {
      heading: 'Ask for a sample',
      lead: 'Tell us the regions and the kind of book you hold. The first conversation starts with a sample report built from public records.',
      button: 'PF early warning sample',
    },
  },
  ko: {
    title: 'PF 부실 조기경보 — Opsight',
    description:
      '대주를 위한 PF·건설 부실 조기경보: 부실 징후가 있는 시공사에서 책임준공 사업장, 그 사업장에 노출된 대주까지 이어지는 전이 경로. 세움터 인허가, 분양·미분양, KISCON, DART로 위험 신호를 순위화하고 공개 근거를 붙입니다. 부도 판정은 하지 않습니다.',
    hero: {
      eyebrow: '옵사이트 노아 · PF 부실 조기경보',
      title: '시공사 한 곳의 부실이 귀사 여신 어디까지 닿는지.',
      lead: '시공사가 흔들리면 그 회사가 책임준공을 약정한 모든 사업장이, 그리고 그 사업장 뒤의 모든 대주가 함께 노출됩니다. Opsight는 이 연결고리를 따라 공개 기록에서 위험 신호를 찾아 순위를 매기고, 근거와 함께 귀사 업무 흐름 안으로 전달합니다.',
      primary: '샘플 보고서 요청',
      secondary: '보고서 내용 보기',
    },
    flow: {
      heading: '보고서는 이렇게 만들어집니다',
      lead: '한 번에 한 대주, 그 대주의 여신만으로 실행합니다.',
      steps: [
        { title: '귀사 익스포저', body: '사업장, 참여 시공사, 보유 포지션을 담은 익스포저 파일을 주시면 보고서를 만드는 데만 읽고 저장하지 않습니다.' },
        { title: '공개 신호', body: '세움터 건축 인허가, 청약홈 분양 공고와 청약 경쟁률, 국토교통부 미분양 현황, KISCON 건설업 등록과 행정처분, 그리고 사용 설정 시 DART 공시와 국세청 사업자 상태.' },
        { title: '전이 경로', body: '시공사마다 시공하거나 책임준공을 약정한 사업장을, 사업장마다 노출된 대주와 ABCP 보유자를 잇고, 관계사 간 한 단계 연결도 함께 봅니다.' },
        { title: '근거가 붙은 순위', body: '신호 가중치를 공개하고, 모든 점수에 신호, 출처, 링크, 조회 시각을 붙여 손으로 다시 계산할 수 있게 합니다.' },
      ],
    },
    signals: {
      heading: '보고서 내용',
      lead: '위험 신호와 익스포저를 순위로 보여드립니다. 누가 부도날 것이라고는 말하지 않습니다.',
      blocks: [
        { title: '시공사 신호', body: 'KISCON의 영업정지, 등록말소, 과징금. 국세청의 폐업·휴업 상태. DART의 채무보증, 단기사채, 회생절차 관련 공시.' },
        { title: '사업장 신호', body: '허가 후 오래도록 착공하지 않은 사업장, 착공 지연, 공급 물량에 못 미친 청약.' },
        { title: '시장 신호', body: '몇 달째 늘어나는 지역 미분양, 그리고 사업장이 속한 지역의 준공후 미분양.' },
        { title: '노출된 곳', body: '시공사마다 참여 사업장과 역할을, 사업장마다 그 뒤의 대주와 ABCP 보유자를 연결고리를 따라 점수화합니다.' },
        { title: '공개 근거만', body: '신호는 이름 있는 공개 출처와 조회 시각이 뒷받침할 때만 점수에 반영됩니다. 귀사 파일은 익스포저를 정할 뿐, 점수를 올리지 않습니다.' },
      ],
    },
    sources: {
      heading: '출처와 전달',
      lead: '무료 공개 출처, 그리고 귀사 안에서만 머무는 전달.',
      items: [
        { title: '인허가와 착공', body: '지정한 지역의 세움터 건축 인허가 기록.' },
        { title: '분양', body: '청약홈 분양 공고와 경쟁률, 국토교통부 미분양 통계.' },
        { title: '시공사', body: 'KISCON 건설업 등록과 행정처분, DART 공시, 국세청 사업자 상태. 법인만 다룹니다.' },
        { title: '전달', body: '체크섬 목록이 붙은 JSON·CSV 패키지, 또는 플랫폼의 귀사 전용 피드. 공개 페이지에는 올리지 않습니다.' },
      ],
    },
    rules: {
      heading: '지키는 선',
      items: [
        '근거가 붙은 위험 순위입니다. 누가 부도날 것이라고 말하지 않으며, 판정 표현은 작성 전에 걸러냅니다.',
        '회사와 사업장만 다룹니다. 개인은 거론하지 않으며, 임원이나 주소를 공유한 회사 간 연결은 키가 있는 해시로만 남깁니다.',
        '귀사 여신 정보는 귀사 것입니다. 보고서는 대주 한 곳 범위로 만들어 그 대주에게만 전달합니다.',
        '근거 링크는 공식 공개 출처를 가리켜야 하며, 아니면 뺍니다.',
      ],
    },
    today: {
      heading: '오늘 기준으로 사실인 것',
      items: [
        '조기경보 보고서는 구축되어 있으며, 요청에 따라 대주별로 실행합니다. 각 공개 출처는 켜기 전에 실제 서비스와 대조해 확인합니다.',
        '책임준공 약정자와 ABCP 보유자는 귀사 익스포저 파일에서 옵니다. DART에는 공시 제목이 있을 뿐, 거래 상대방은 나오지 않습니다.',
        '이 페이지의 어떤 것도 고객 결과가 아닙니다.',
      ],
    },
    contact: {
      heading: '샘플 요청',
      lead: '지역과 보유 여신의 성격을 알려주세요. 첫 상담은 공개 기록으로 만든 샘플 보고서로 시작합니다.',
      button: 'PF 조기경보 샘플',
    },
  },
};
