// Console page copy — /console, /ko/console. Opsight Noa, the product: the analyst console
// over every line, sold per client; what a customer sees is set by their role, so each sees what they
// signed up for and nothing else. Written so a new domain (defence and others)
// is one more role, not a new product. No client, no vendor, no internal
// package name; every capability is stated as it is today (the defence role
// moved from planned to built on 2026-12-28). Korean by the agent, needs a read.

export type ConsoleLocale = 'en' | 'ko';
export interface Block { title: string; body: string }
export interface ConsoleCopy {
  title: string; description: string;
  hero: { eyebrow: string; title: string; lead: string; seePlatform: string };
  roles: { heading: string; lead: string; items: (Block & { state: string })[] };
  inside: { heading: string; lead: string; items: Block[] };
  access: { heading: string; lead: string; steps: Block[]; never: string[] };
  honesty: { heading: string; items: string[] };
  ask: { heading: string; body: string };
}

export const consoleCopy: Record<ConsoleLocale, ConsoleCopy> = {
  en: {
    title: 'Opsight Noa — Opsight Intelligence',
    description: 'Opsight Noa is the one product Opsight Intelligence sells: a single console holding every Opsight module, from the fraud reports Trace, Signal and Atlas to manufacturing analysis. Take one module or all of them.',
    hero: {
      eyebrow: 'Opsight Noa',
      seePlatform: 'How the data behind it is built: the platform',
      title: 'Opsight Noa. Every Opsight product, in one console.',
      lead: 'Noa is what you buy from Opsight. Fraud teams work in Trace, Signal and Atlas. Procurement auditors check tenders and bidders. Plants read their throughput, OEE and cycle-time analysis. Your Noa holds the modules you choose, and nothing you did not.',
    },
    roles: {
      heading: 'What is inside Noa',
      lead: 'Each domain is a set of modules. Take a whole domain, several of them, or a single module: a plant that wants OEE but keeps no maintenance records starts with OEE alone, and adds the rest when the data is there.',
      items: [
        { title: 'Fraud and narcotics intelligence', body: 'Trace, the daily report. Signal, the weekly. Atlas, the monthly view of the whole market. Around them: the market network, entity pages where every link cites its source record, a watchlist, and a case assistant that answers only from what the records say.', state: 'live; every edition reviewed by an analyst before it goes out' },
        { title: 'Financial crime and compliance', body: 'Mule accounts and wallets named in criminal channels, sanctions screening of every entity against the OFAC, UN, EU and UK lists, a nightly check of your own identifiers, and a consortium exchange that corroborates a counterparty across members by hash, never by account number.', state: 'built; screening and exchange switched on per member' },
        { title: 'Public procurement', body: 'Every tender, bidder and winning price against its published estimate, related-bidder and closed-company screens, and agency integrity reports, refreshed nightly from the national procurement data.', state: 'live; collected nightly' },
        { title: 'Manufacturing', body: 'Throughput with stops, MTTR and MTBF; OEE and utilisation with the six big losses; cycle-time efficiency; ROI; and supplier views. Each finding comes with its root cause, its cost and ranked actions, from the spreadsheets a plant already keeps.', state: 'live on synthetic data; customer data on request' },
        { title: 'Vessel intelligence', body: 'Dark periods in watch zones, identity and flag changes, ship-to-ship meetings and tracks that touch listed vessels, on a map that places each finding where its evidence says. Vessels and companies only, from public AIS and port-call data.', state: 'built; switched on per client' },
        { title: 'Defence market intelligence', body: 'Public defence tender notices at home and abroad, matched to your product lines, markets and buyers, with deadline, amendment and cancellation alerts.', state: 'built on public notices; switched on per exporter' },
        { title: 'PF distress early warning', body: 'Distressed contractors, the projects they guarantee completion for and the lenders exposed, ranked, with the public evidence attached. A risk signal, never a default verdict.', state: 'built on public data; switched on per lender' },
      ],
    },
    inside: {
      heading: 'Tools in every module',
      lead: 'The same tools work across every module you hold.',
      items: [
        { title: 'Reports', body: 'Editions in Korean and English, every statement tagged observed, corroborated or assessed, released only after an analyst marks them reviewed.' },
        { title: 'Network', body: 'A market’s strongest actors and what links them, and for any entity its neighbourhood, each link carrying the record that justified it.' },
        { title: 'Entity pages', body: 'One page per firm, channel, account or wallet, joined across domains by its identifiers, never by a similarity score.' },
        { title: 'Watchlist', body: 'Your own list of names and identifiers, re-checked every night, with a digest when something on it moves.' },
        { title: 'Case assistant', body: 'Questions in plain language, answered only from the records you may see, with the citation beside every claim and a refusal when the records are silent.' },
        { title: 'Quality control', body: 'Channels and entities that do not belong to a market are checked and hidden before reports go out; a hidden item is never deleted and can be restored.' },
      ],
    },
    access: {
      heading: 'How access works',
      lead: 'The rule is on the server, not in the screen.',
      steps: [
        { title: 'Sign in by link', body: 'Enter your work address; a one-time link arrives by mail. No password is kept.' },
        { title: 'Your role is read', body: 'Your address maps to one role: its domains, its markets, and whether it shares in the consortium.' },
        { title: 'Every answer is filtered', body: 'Each request is filtered by the role before it is answered, the same way whether it comes from the console, the API or an assistant.' },
        { title: 'Every request is logged', body: 'Who asked what, and what was refused, goes to an audit log.' },
      ],
      never: [
        'A role sees only what it names. A domain or market left out is not shown.',
        'A person is never a node in the network.',
        'No report reaches a customer without an analyst’s review.',
      ],
    },
    honesty: {
      heading: 'What is true today',
      items: [
        'The console, its roles and every tool above run today over the live platform.',
        'Customers receive reviewed reports by mail today; console access is set up per engagement.',
        'Manufacturing runs on synthetic data until a customer’s own data is connected.',
        'Defence alerts run on public notices only and are switched on per exporter.',
      ],
    },
    ask: { heading: 'Ask for a walk-through', body: 'Thirty minutes in the console with the role you would have: your markets, your questions.' },
  },
  ko: {
    title: '옵사이트 노아 — Opsight Intelligence',
    description: '옵사이트 노아(Opsight Noa)는 Opsight Intelligence가 판매하는 단 하나의 제품입니다. 사기 보고서 Trace·Signal·Atlas부터 제조 분석까지, 모든 Opsight 모듈이 하나의 콘솔에 있습니다. 모듈 하나만, 또는 전부를 선택하세요.',
    hero: {
      eyebrow: '옵사이트 노아',
      seePlatform: '그 뒤의 데이터가 만들어지는 방식: 플랫폼',
      title: '옵사이트 노아. 모든 Opsight 제품을 하나의 콘솔에서.',
      lead: 'Opsight에서 구매하는 것은 노아입니다. 사기 대응팀은 Trace, Signal, Atlas로 일합니다. 조달 감사팀은 입찰과 입찰자를 점검합니다. 공장은 처리량, OEE, 사이클타임 분석을 봅니다. 귀사의 노아에는 선택한 모듈만 들어갑니다.',
    },
    roles: {
      heading: '노아 안에 있는 것',
      lead: '각 분야는 여러 모듈로 이루어집니다. 분야 전체, 여러 분야, 또는 모듈 하나만 선택할 수 있습니다. OEE는 필요하지만 설비보전 기록이 없는 공장은 OEE 하나로 시작하고, 데이터가 생기면 나머지를 더합니다.',
      items: [
        { title: '사기·마약 인텔리전스', body: '일간 보고서 Trace, 주간 보고서 Signal, 시장 전체를 보는 월간 보고서 Atlas. 여기에 시장 네트워크, 모든 연결이 근거 기록을 가진 엔터티 페이지, 감시 목록, 기록에 있는 내용만으로 답하는 사건 도우미가 함께합니다.', state: '운영 중. 모든 보고서는 분석가 검토 후 발송' },
        { title: '금융범죄·컴플라이언스', body: '범죄 채널에 언급된 대포통장과 지갑, 모든 엔터티의 OFAC·UN·EU·영국 제재 명단 대조, 귀사 식별자의 야간 확인, 그리고 계좌번호가 아닌 해시로 회원사 간 거래상대방을 교차 확인하는 컨소시엄 교환.', state: '구축 완료. 스크리닝과 교환은 회원사별로 활성화' },
        { title: '공공조달', body: '모든 입찰·입찰자·낙찰가를 기초금액과 대조하고, 관련 입찰자·폐업 기업 점검과 수요기관 청렴성 보고서를 제공합니다. 국가 조달 데이터로 매일 밤 갱신됩니다.', state: '운영 중. 매일 밤 수집' },
        { title: '제조', body: '정지·MTTR·MTBF를 포함한 처리량, 6대 손실을 포함한 OEE·가동률, 사이클타임 효율, ROI, 공급사별 보기. 각 결과에 근본 원인, 비용, 우선순위 조치가 붙으며, 공장이 이미 쓰는 스프레드시트로 시작합니다.', state: '합성 데이터로 운영 중. 고객 데이터는 요청 시' },
        { title: '선박 인텔리전스', body: '감시 구역 내 신호 중단, 선명·선적 변경, 선박 간 접선, 제재 대상 선박과 겹치는 항적을 근거가 가리키는 위치에 표시하는 지도. 공개 AIS와 입항 데이터로, 선박과 회사만 다룹니다.', state: '구축 완료. 고객별로 활성화' },
        { title: '방산 조달 인텔리전스', body: '국내외 공개 국방 입찰공고를 귀사의 제품군, 시장, 발주처에 맞춰 찾고 마감·정정·취소를 알립니다.', state: '공개 공고 기반으로 구축 완료. 기업별로 활성화' },
        { title: 'PF 부실 조기경보', body: '부실 징후 시공사, 그 시공사가 책임준공을 약정한 사업장, 그리고 노출된 대주단을 공개 근거와 함께 순위로 보여줍니다. 위험 신호일 뿐, 부도 판정이 아닙니다.', state: '공개 데이터 기반으로 구축 완료. 대주별로 활성화' },
      ],
    },
    inside: {
      heading: '모든 모듈에 있는 도구',
      lead: '선택한 모든 모듈에서 같은 도구를 씁니다.',
      items: [
        { title: '보고서', body: '한국어·영어 보고서. 모든 문장에 관측·교차 확인·분석 평가 등급이 붙고, 분석가가 검토 완료로 표시한 뒤에만 공개됩니다.' },
        { title: '네트워크', body: '한 시장의 핵심 행위자와 그 연결, 그리고 모든 엔터티의 주변 관계. 각 연결은 근거가 된 기록을 가집니다.' },
        { title: '엔터티 페이지', body: '회사·채널·계정·지갑마다 하나의 페이지. 유사도 점수가 아니라 식별자로 분야를 넘어 연결됩니다.' },
        { title: '감시 목록', body: '직접 등록한 이름과 식별자를 매일 밤 다시 확인하고, 변화가 있으면 요약을 보냅니다.' },
        { title: '사건 도우미', body: '일상 언어로 질문하면, 볼 수 있는 기록만으로 답합니다. 모든 주장 옆에 출처가 있고, 기록에 없으면 답하지 않습니다.' },
        { title: '품질 관리', body: '시장에 속하지 않는 채널과 엔터티는 보고서가 나가기 전에 점검해 숨깁니다. 숨긴 항목은 삭제되지 않으며 되돌릴 수 있습니다.' },
      ],
    },
    access: {
      heading: '접근 방식',
      lead: '규칙은 화면이 아니라 서버에 있습니다.',
      steps: [
        { title: '링크로 로그인', body: '업무용 이메일을 입력하면 일회용 링크가 메일로 옵니다. 비밀번호는 보관하지 않습니다.' },
        { title: '역할 확인', body: '이메일 주소는 하나의 역할에 연결됩니다. 역할에는 분야, 시장, 컨소시엄 참여 여부가 정해져 있습니다.' },
        { title: '모든 답이 걸러짐', body: '콘솔, API, 도우미 어디서 온 요청이든 같은 방식으로, 답하기 전에 역할로 걸러집니다.' },
        { title: '모든 요청이 기록됨', body: '누가 무엇을 물었는지, 무엇이 거부되었는지 감사 기록에 남습니다.' },
      ],
      never: [
        '역할은 명시한 것만 봅니다. 빠진 분야나 시장은 보이지 않습니다.',
        '개인은 네트워크의 노드가 되지 않습니다.',
        '분석가 검토 없이 고객에게 전달되는 보고서는 없습니다.',
      ],
    },
    honesty: {
      heading: '오늘 기준으로 사실인 것',
      items: [
        '콘솔, 역할 체계, 위의 모든 도구는 현재 실제 플랫폼 위에서 운영 중입니다.',
        '현재 고객은 검토된 보고서를 메일로 받으며, 콘솔 접근은 계약별로 설정합니다.',
        '제조는 고객 데이터가 연결되기 전까지 합성 데이터로 운영됩니다.',
        '방산 알림은 공개 공고만으로 운영하며 기업별로 켭니다.',
      ],
    },
    ask: { heading: '시연을 요청하세요', body: '귀사가 갖게 될 역할로 30분간 콘솔을 보여드립니다. 귀사의 시장, 귀사의 질문으로.' },
  },
};
