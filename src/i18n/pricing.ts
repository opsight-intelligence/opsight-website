// Pricing page copy — /pricing, /ko/pricing (2026-12-22, wave 4).
//
// What each tier of the three intelligence lines includes, drawn from what the
// product pages already say; no price, no figure and no digit anywhere in it,
// because prices are quoted on request (copy inventory X3 and the 2026-12-22
// decisions). OpSentry keeps its own prices on its own page and is not listed
// here. scripts/check-pages.mjs fails the build if a digit or the OpSentry name
// reaches this page's main content. Written by the agent; the Korean needs a native read.

import type { Locale } from './common';

export interface Tier { title: string; body: string }
export interface PricingLine { id: 'fraud' | 'procurement' | 'manufacturing'; name: string; lead: string; tiers: Tier[]; link: string }
export interface PricingCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string };
  lines: PricingLine[];
  how: { heading: string; items: Tier[] };
  contact: { heading: string; lead: string; subject: string; booking: string }; // booking: the button label here, without the call length (no digits on this page)
}

export const pricing: Record<Locale, PricingCopy> = {
  en: {
    title: 'Pricing — Opsight',
    description: 'What each Opsight intelligence line includes, tier by tier. Prices are quoted on request, with a written scope.',
    hero: {
      eyebrow: 'Pricing',
      title: 'What each tier includes. Prices are quoted on request.',
      lead: 'What you buy is Opsight Noa, with the modules you choose: one, a whole domain, or all of them. Each is priced by its tier below. Every engagement starts with a sample on your own question, and the price comes with a written scope, agreed before any paid delivery.',
      primary: 'Ask for a quote',
    },
    lines: [
      {
        id: 'fraud',
        name: 'Fraud intelligence',
        lead: 'For financial institutions, regulators and compliance teams.',
        link: 'See the fraud line',
        tiers: [
          { title: 'Sample report', body: 'A sample intelligence report on the networks you care about, before any commitment.' },
          { title: 'Watchlist feeds', body: 'Machine-readable watchlists (CSV, MISP IOC) and STIX bundles of the bank accounts, wallets and phone numbers the networks use, on a set cadence.' },
          { title: 'Alerts and API', body: 'Bank-specific alert feeds on what changed between collection cycles, an authenticated REST API and webhooks for SIEM and SOAR.' },
          { title: 'Evidence-grade reports', body: 'Reports with confidence scoring, audit trails and legal reference mappings for every finding.' },
        ],
      },
      {
        id: 'procurement',
        name: 'Procurement intelligence',
        lead: 'For bidders, their advisers and the bodies that audit public spending.',
        link: 'See the procurement line',
        tiers: [
          { title: 'Aggregate sample', body: 'The figures for the segment you name (category, agency and size band), with no firm identified.' },
          { title: 'Should-price cell set', body: 'Every cell for your categories, including the low-confidence cells the public calculator withholds, as a dated file with its method note.' },
          { title: 'Bid-history analysis', body: 'Price benchmarks and bid history against the published estimate, kept per lot and per company through renames.' },
          { title: 'Integrity checks', body: 'Related bidders who meet in tenders and closed companies still bidding, each result with the public records it rests on.' },
        ],
      },
      {
        id: 'manufacturing',
        name: 'Manufacturing intelligence',
        lead: 'For manufacturers, built from the data they already export.',
        link: 'See the manufacturing line',
        tiers: [
          { title: 'Pilot analysis', body: 'Send one Excel file. We run the analysis and send you the insights.' },
          { title: 'Insight reports', body: 'The cause, the cost, ranked actions and what "fixed" looks like for each finding, across throughput, cycle-time efficiency, utilisation and ROI.' },
          { title: 'Nightly agent run', body: 'An agent that senses every machine each night, reasons across drift, stability and stops, and records every decision with its work orders.' },
        ],
      },
    ],
    how: {
      heading: 'How a quote is made',
      items: [
        { title: 'Scope first', body: 'A first conversation and a sample on your question. Nothing is priced before both sides know what is being delivered.' },
        { title: 'Tiers combine', body: 'Each line is priced on its own, and tiers stack. The quote lists exactly what is included and how it is delivered.' },
        { title: 'In writing', body: 'Every paid delivery goes out under a written licence that states what may be done with the data.' },
      ],
    },
    contact: { heading: 'Ask for a quote', lead: 'Name the line and the question. We reply with a sample and a written scope.', subject: 'Quote request', booking: 'Book a short call' },
  },
  ko: {
    title: '요금 — Opsight',
    description: 'Opsight 인텔리전스 라인별로 각 단계에 포함되는 내용입니다. 요금은 요청 시 서면 범위와 함께 견적으로 안내합니다.',
    hero: {
      eyebrow: '요금',
      title: '단계별로 무엇이 포함되는지 안내합니다. 요금은 요청 시 견적으로 드립니다.',
      lead: '구매하시는 것은 옵사이트 노아이며, 모듈 하나, 분야 전체, 또는 전부를 선택할 수 있습니다. 각각은 아래 단계별로 책정됩니다. 모든 협업은 고객의 질문에 맞춘 샘플로 시작하며, 요금은 유료 제공 전에 합의하는 서면 범위와 함께 안내합니다.',
      primary: '견적 요청',
    },
    lines: [
      {
        id: 'fraud',
        name: '사기 인텔리전스',
        lead: '금융기관, 규제기관, 준법감시팀을 위한 라인입니다.',
        link: '사기 인텔리전스 보기',
        tiers: [
          { title: '샘플 보고서', body: '관심 있는 네트워크에 대한 샘플 인텔리전스 보고서를 약정 전에 드립니다.' },
          { title: '워치리스트 피드', body: '네트워크가 쓰는 계좌, 지갑, 전화번호를 기계가 읽을 수 있는 워치리스트(CSV, MISP IOC)와 STIX 번들로 정해진 주기에 맞춰 제공합니다.' },
          { title: '알림과 API', body: '수집 주기 사이의 변화를 은행별 알림 피드로 받고, 인증된 REST API와 SIEM·SOAR용 웹훅으로 연동합니다.' },
          { title: '증거 수준 보고서', body: '모든 발견에 신뢰도 점수, 감사 추적, 법적 근거 매핑이 붙은 보고서입니다.' },
        ],
      },
      {
        id: 'procurement',
        name: '공공조달 인텔리전스',
        lead: '입찰 기업, 자문사, 공공 지출을 감사하는 기관을 위한 라인입니다.',
        link: '공공조달 인텔리전스 보기',
        tiers: [
          { title: '집계 샘플', body: '지정하신 구간(분류, 수요기관, 금액대)의 수치를 업체를 식별하지 않는 집계로 드립니다.' },
          { title: '적정가 셀 전체', body: '공개 계산기가 보류하는 저신뢰 셀까지 포함한 해당 분류의 모든 셀을, 날짜와 방법론 설명이 붙은 파일로 드립니다.' },
          { title: '입찰 이력 분석', body: '공개된 기초금액을 기준으로 한 가격 벤치마크와 입찰 이력을, 건별·업체별로 상호 변경까지 이어서 분석합니다.' },
          { title: '무결성 점검', body: '같은 입찰에서 반복해 만나는 관계 업체, 폐업 후에도 입찰하는 업체를 점검하며, 모든 결과에 근거가 된 공개 기록을 함께 제시합니다.' },
        ],
      },
      {
        id: 'manufacturing',
        name: '제조 인텔리전스',
        lead: '이미 내보내고 있는 데이터로 분석하는 제조사를 위한 라인입니다.',
        link: '제조 인텔리전스 보기',
        tiers: [
          { title: '파일럿 분석', body: '엑셀 파일 하나를 보내주시면 분석해서 인사이트를 보내드립니다.' },
          { title: '인사이트 보고서', body: '처리량, 사이클 타임 효율, 설비 활용도, ROI 관점에서 발견마다 원인, 비용, 우선순위가 매겨진 조치, 해결 기준을 담습니다.' },
          { title: '야간 에이전트 실행', body: '매일 밤 모든 설비를 감지하고, 드리프트·안정성·정지를 종합해 추론하며, 작업지시와 함께 모든 판단을 기록하는 에이전트입니다.' },
        ],
      },
    ],
    how: {
      heading: '견적은 이렇게 정합니다',
      items: [
        { title: '범위가 먼저', body: '첫 대화와 고객 질문에 맞춘 샘플로 시작합니다. 무엇을 제공하는지 양쪽이 알기 전에는 요금을 정하지 않습니다.' },
        { title: '단계는 조합됩니다', body: '라인별로 따로 견적하며 단계는 함께 묶을 수 있습니다. 견적서에는 포함 내용과 제공 방식이 정확히 적힙니다.' },
        { title: '서면으로', body: '모든 유료 제공은 데이터의 사용 범위를 정한 서면 라이선스에 따라 이루어집니다.' },
      ],
    },
    contact: { heading: '견적 요청', lead: '라인과 질문을 알려주세요. 샘플과 서면 범위로 답장드립니다.', subject: '견적 요청', booking: '짧은 상담 예약' },
  },
};
