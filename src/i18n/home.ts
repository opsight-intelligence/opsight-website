// Home page copy, one object per locale. Every sentence here was carried over
// from the 2026 site or written against the internal website copy
// inventory. Numbers are NOT in this file: they come from stats.json
// and procurement-stats.json at runtime, dated, or carry a Synthetic label.
//
// Korean: written by the agent on 2026-09-15 (the vessel, defence and PF cards
// on 2026-12-28); needs a native read before the professional launch (rule 5
// of the UX doc). Mark corrections here, not in the templates.

import type { Locale } from './common';
export type HomeLocale = Extract<Locale, 'en' | 'ko'>;

export interface HomeCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; lifecycle: string; primary: string; primaryHref: string; secondary: string; secondaryHref: string; scroll: string };
  numbers: { heading: string; lead: string; entities: string; clusters: string; notices: string; awards: string };
  lines: { heading: string; lead: string; fraud: LineCard; procurement: LineCard; vessels: LineCard; defence: LineCard; pf: LineCard; manufacturing: LineCard; opsentry: LineCard; platform: LineCard };
  honesty: { badge: string; title: string; body: string };
  contact: { heading: string; lead: string; emailLabel: string; lineLabel: string; linePlaceholder: string; hint: string; button: string; mailto: string };
}

export interface LineCard { badge: string; title: string; body: string; action: string; href: string }

const CONTACT = 'utku@opsightintel.com'; // becomes contact@ once the alias is confirmed (inventory X2)

export const home: Record<HomeLocale, HomeCopy> = {
  en: {
    title: 'Opsight Intelligence',
    description:
      'Opsight Noa, the one Opsight product: a console holding every Opsight module, from fraud ecosystems, Korean public procurement, vessel intelligence, defence tenders, PF distress early warning, manufacturing forensics, and AI governance.',
    hero: {
      eyebrow: 'Opsight Noa',
      title: 'Opsight Noa. Every Opsight product, in one console.',
      lead:
        'Opsight Intelligence sells one product. Fraud teams open Noa to Trace, Signal and Atlas; procurement auditors to tenders and bidders; plants to their OEE, throughput and cycle-time analysis. Take one module or every domain: Noa is set up around your work and the data you have.',
      lifecycle: 'SIGNALS → OBSERVATIONS → FINDINGS → ASSESSMENTS → INTELLIGENCE',
      primary: 'See Opsight Noa',
      primaryHref: '/console',
      secondary: 'Request a sample',
      secondaryHref: '#contact',
      scroll: 'Scroll',
    },
    numbers: {
      heading: 'By the numbers',
      lead: 'Collected on a nightly schedule. Every figure here comes from the live store, dated — not from a brochure.',
      entities: 'Entities tracked',
      clusters: 'Clusters mapped',
      notices: 'Tender notices collected',
      awards: 'Awards with winning price',
    },
    lines: {
      heading: 'Inside Opsight Noa',
      lead: 'Every domain below is a set of modules inside Noa. Choose a whole domain or a single module; a plant that only needs OEE gets OEE. OpSentry, our free AI governance tool, stands on its own.',
      fraud: {
        badge: 'Fraud',
        title: 'Fraud Intelligence',
        body: 'Monitoring of messaging apps, forums, open chats, marketplaces and other open sources for criminal and grey-market ecosystems — financial crime, illegal betting, drug trafficking and laundering — delivered as feeds, alerts, evidence-grade reports and a nightly watchlist of your own identifiers.',
        action: 'Request a sample report →',
        href: '/fraud',
      },
      procurement: {
        badge: 'Procurement',
        title: 'Procurement Intelligence',
        body: 'Every Korean public tender, bidder and winning price — against the published estimate. Collected nightly, nationwide, not sampled — and read for integrity: related bidders, and closed companies still bidding.',
        action: 'See what we collect →',
        href: '/procurement',
      },
      vessels: {
        badge: 'Vessels',
        title: 'Vessel Intelligence',
        body: 'Sanctions evasion at sea from public AIS and port-call data: dark periods in watch zones, identity and flag swaps, ship-to-ship meetings and tracks that touch listed vessels. Korea and Turkey; vessels and companies only.',
        action: 'See what it detects →',
        href: '/vessels',
      },
      defence: {
        badge: 'Defence',
        title: 'Defence Market Intelligence',
        body: 'Public defence tender notices at home and abroad, matched to an exporter’s product lines, with deadline, amendment and cancellation alerts. Public notices only.',
        action: 'See what an alert carries →',
        href: '/defence',
      },
      pf: {
        badge: 'PF distress',
        title: 'PF Distress Early Warning',
        body: 'From a distressed contractor to the projects it guarantees completion for and the lenders exposed: ranked risk signals with the public evidence attached, never a default verdict.',
        action: 'See what it shows →',
        href: '/pf',
      },
      manufacturing: {
        badge: 'Manufacturing',
        title: 'Manufacturing Intelligence',
        body: 'Forensic insights for Tier 1 manufacturers — root cause, dollar impact and the fix — from data you already export. No IT project.',
        action: 'Send one Excel file →',
        href: '/manufacturing',
      },
      opsentry: {
        badge: 'OpSentry',
        title: 'AI Governance',
        body: 'Live today as OpSentry — deterministic security guardrails for AI coding assistants, with compliance mapping for ISO 27001, the EU AI Act and the Korean AI Basic Act.',
        action: 'Install free →',
        href: '/opsentry',
      },
      platform: {
        badge: 'Platform',
        title: 'The platform under Noa',
        body: 'One entity per firm, account or wallet across every line, screened nightly against the sanctions lists, enriched from the corporate registry, and a consortium exchange where institutions corroborate a mule signal by hash and band — never a customer.',
        action: 'See the four layers →',
        href: '/platform',
      },
    },
    honesty: {
      badge: 'What is real',
      title: 'Live where it says live, synthetic where it says synthetic.',
      body: 'Figures marked Live are read from the store each night and carry the date they were written. Demos marked Synthetic run on generated data with known faults written in — the reasoning is what the engine produces, unedited. Nothing on this site is a client result.',
    },
    contact: {
      heading: 'Start with a sample',
      lead: 'The first conversation starts with a sample intelligence report for your market — no commitment required. One email, one line about what you want to see.',
      emailLabel: 'Work email',
      lineLabel: 'What would you like to see?',
      linePlaceholder: 'e.g. a sample Early Warning report for the Korean market',
      hint: 'That is all we ask for. No account, no call unless you want one.',
      button: 'Request the sample',
      mailto: `mailto:${CONTACT}?subject=Sample%20request`,
    },
  },
  ko: {
    title: 'Opsight Intelligence',
    description:
      'Opsight의 단 하나의 제품, 옵사이트 노아: 모든 Opsight 모듈을 담은 콘솔. 사기 생태계, 한국 공공조달, 선박 인텔리전스, 방산 조달, PF 부실 조기경보, 제조 포렌식, AI 거버넌스.',
    hero: {
      eyebrow: '옵사이트 노아',
      title: '옵사이트 노아. 모든 Opsight 제품을 하나의 콘솔에서.',
      lead:
        'Opsight Intelligence의 제품은 하나입니다. 사기 대응팀은 노아에서 Trace, Signal, Atlas를, 조달 감사팀은 입찰과 입찰자를, 공장은 OEE·처리량·사이클타임 분석을 엽니다. 모듈 하나부터 모든 분야까지, 노아는 귀사의 업무와 보유 데이터에 맞춰 구성됩니다.',
      lifecycle: '신호 → 관측 → 발견 → 평가 → 인텔리전스',
      primary: '옵사이트 노아 보기',
      primaryHref: '/ko/console',
      secondary: '샘플 요청하기',
      secondaryHref: '#contact',
      scroll: '스크롤',
    },
    numbers: {
      heading: '주요 수치',
      lead: '매일 밤 수집합니다. 이 페이지의 모든 수치는 실제 저장소에서 가져오며, 작성일이 함께 표시됩니다.',
      entities: '추적 중인 엔티티',
      clusters: '매핑된 클러스터',
      notices: '수집된 입찰공고',
      awards: '낙찰가가 확인된 낙찰',
    },
    lines: {
      heading: '옵사이트 노아 안에서',
      lead: '아래의 각 분야는 노아 안의 모듈 묶음입니다. 분야 전체 또는 모듈 하나만 선택할 수 있습니다. OEE만 필요한 공장은 OEE만 받습니다. 무료 AI 거버넌스 도구인 OpSentry는 별도로 제공됩니다.',
      fraud: {
        badge: '사기',
        title: '사기 인텔리전스',
        body: '메신저, 커뮤니티, 오픈채팅, 중고거래 플랫폼과 공개출처(OSINT)로 범죄·회색시장 생태계를 모니터링합니다 — 금융범죄, 불법도박, 마약, 자금세탁 — 피드, 알림, 증거 수준 보고서, 그리고 고객이 지정한 식별자를 매일 밤 확인하는 워치리스트로 전달합니다.',
        action: '샘플 보고서 요청 →',
        href: '/ko/fraud',
      },
      procurement: {
        badge: '공공조달',
        title: '공공조달 인텔리전스',
        body: '한국 공공입찰의 모든 공고, 입찰자, 낙찰가를 기초금액과 비교합니다. 매일 밤 전국 단위로 수집하며, 표본이 아닙니다. 관계 업체의 반복 동반 투찰, 폐업 후 입찰 같은 청렴성 점검도 함께 실행합니다.',
        action: '수집 항목 보기 →',
        href: '/ko/procurement',
      },
      vessels: {
        badge: '선박',
        title: '선박 인텔리전스',
        body: '공개 AIS와 입출항 데이터로 보는 해상 제재 회피: 감시 해역의 신호 단절, 선명·선적 변경, 선박 간 접선, 제재 선박과 겹치는 항적. 한국과 튀르키예 해역, 선박과 회사만 다룹니다.',
        action: '탐지 항목 보기 →',
        href: '/ko/vessels',
      },
      defence: {
        badge: '방산 조달',
        title: '방산 조달 인텔리전스',
        body: '국내외 공개 국방 입찰공고를 수출기업의 제품군에 맞춰 찾고, 마감·정정·취소를 알려드립니다. 공개 공고만 다룹니다.',
        action: '알림 내용 보기 →',
        href: '/ko/defence',
      },
      pf: {
        badge: 'PF 조기경보',
        title: 'PF 부실 조기경보',
        body: '부실 징후 시공사에서 책임준공 사업장, 노출된 대주까지. 공개 근거가 붙은 위험 신호 순위이며, 부도 판정은 하지 않습니다.',
        action: '보고서 내용 보기 →',
        href: '/ko/pf',
      },
      manufacturing: {
        badge: '제조',
        title: '제조 인텔리전스',
        body: 'Tier 1 제조사를 위한 포렌식 인사이트 — 원인, 금액 영향, 해결책 — 이미 내보내고 있는 데이터로. IT 프로젝트가 필요 없습니다.',
        action: '엑셀 파일 하나 보내기 →',
        href: '/ko/manufacturing',
      },
      opsentry: {
        badge: 'OpSentry',
        title: 'AI 거버넌스',
        body: 'OpSentry로 지금 사용할 수 있습니다 — AI 코딩 어시스턴트를 위한 결정론적 보안 가드레일. ISO 27001, EU AI법, 한국 AI 기본법 대응 매핑 포함.',
        action: '무료 설치 →',
        href: '/ko/opsentry',
      },
      platform: {
        badge: '플랫폼',
        title: '노아 아래의 플랫폼',
        body: '모든 라인에 걸쳐 회사·계정·지갑마다 하나의 엔터티, 매일 밤 제재 명단 대조, 기업 등기 정보 보강, 그리고 기관들이 고객 정보 대신 해시와 구간으로 자금세탁 신호를 교차 확인하는 컨소시엄 교환.',
        action: '네 개의 계층 보기 →',
        href: '/ko/platform',
      },
    },
    honesty: {
      badge: '무엇이 실제인가',
      title: '실시간이라 표시된 곳은 실시간, 합성이라 표시된 곳은 합성입니다.',
      body: '실시간 표시가 있는 수치는 매일 밤 저장소에서 읽어오며 작성일을 함께 표시합니다. 합성 표시가 있는 데모는 결함을 심어 둔 생성 데이터로 실행되며, 그 추론은 엔진이 만든 그대로입니다. 이 사이트의 어떤 것도 고객 결과가 아닙니다.',
    },
    contact: {
      heading: '샘플로 시작하세요',
      lead: '첫 상담은 귀사 시장에 대한 샘플 인텔리전스 보고서로 시작합니다 — 별도 약정 없이. 이메일 하나, 보고 싶은 내용 한 줄이면 됩니다.',
      emailLabel: '업무용 이메일',
      lineLabel: '무엇을 보고 싶으신가요?',
      linePlaceholder: '예: 한국 시장의 조기경보 샘플 보고서',
      hint: '요청하는 정보는 이것뿐입니다. 계정도, 원치 않는 통화도 없습니다.',
      button: '샘플 요청하기',
      mailto: `mailto:${CONTACT}?subject=%EC%83%98%ED%94%8C%20%EC%9A%94%EC%B2%AD`,
    },
  },
};
