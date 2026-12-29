// Defence market intelligence page copy — /defence, /ko/defence (2026-12-28).
// Written against the opsight-defense 0.2.0 README and CHANGELOG and the
// procurement 0.100.0 foreign and defence feeds: public defence tender notices
// at home and abroad, matched to an exporter's product lines, with deadline,
// amendment and cancellation alerts. Public notices only: no offsets, nothing
// restricted or classified. No exporter, prime or buyer is named as a client.
// Korean written by the agent; needs a native read.

import type { LineCopy, LineLocale } from './lineTypes';

export const defence: Record<LineLocale, LineCopy> = {
  en: {
    title: 'Defence Market Intelligence — Opsight',
    description:
      'Defence market intelligence for exporters: public defence tender notices at home (국방전자조달) and abroad (SAM.gov, EU TED defence, national portals), matched to your product lines, with deadline, amendment and cancellation alerts. Public notices only.',
    hero: {
      eyebrow: 'Opsight Noa · Defence market intelligence',
      title: 'Every public defence tender that fits your product lines, before the deadline.',
      lead: 'Public defence tender notices from 국방전자조달 and from buyers abroad, matched to the product lines, markets and buyers you name, and turned into alerts that link to the buyer’s own notice.',
      primary: 'Ask for a sample alert',
      secondary: 'What an alert carries',
    },
    flow: {
      heading: 'How it runs',
      lead: 'From a public notice to an alert in four steps.',
      steps: [
        { title: 'Collect', body: 'Public defence notices: 국방전자조달 at home; abroad, SAM.gov defence notices, EU TED under the defence procurement directive, the defence agency’s notices on Turkey’s EKAP and the national portals of other buyers.' },
        { title: 'Guard', body: 'Before anything is matched, a guard refuses any notice that names offset terms or carries a classification marking, and keeps only notice pages on the official portals.' },
        { title: 'Match', body: 'Each notice is matched to your product lines by its procurement codes (CPV, UNSPSC, NAICS) and keywords, with the title translated into English and Korean.' },
        { title: 'Alert', body: 'A new matching tender, a deadline coming close, an amendment, a cancellation; and a daily summary per buyer and market.' },
      ],
    },
    signals: {
      heading: 'What an alert carries',
      lead: 'An alert restates the buyer’s notice and links to it. The buyer’s page is authoritative.',
      blocks: [
        { title: 'The notice, restated', body: 'Title, buyer, market, deadline and value as the notice states them, with the link to the official notice page.' },
        { title: 'Deadline reminders', body: 'By default 30, 14, 7 and 2 days before the deadline, set per profile. When several are crossed at once, only the nearest one fires.' },
        { title: 'What changed', body: 'Amendments are followed along the notice’s versions, so an alert names the fields that moved. A cancelled tender is reported as cancelled.' },
        { title: 'Buyer and market summaries', body: 'A daily view per buyer and per market of what is open, what changed and what closes next.' },
        { title: 'No repeats', body: 'An alert is tied to the tender and the subscriber, so a re-run never sends the same alert twice.' },
      ],
    },
    sources: {
      heading: 'Markets',
      lead: 'Home and the export markets, all from public notices.',
      items: [
        { title: 'Korea', body: '국방전자조달 public notices.' },
        { title: 'United States', body: 'SAM.gov defence notices.' },
        { title: 'European Union', body: 'TED notices under the directive on defence and security procurement.' },
        { title: 'Turkey', body: 'Notices of the defence industry agency on EKAP.' },
        { title: 'Other buyers', body: 'National public procurement portals in the markets where Korean defence exporters sell, added as each market needs them.' },
      ],
    },
    rules: {
      heading: 'The line it keeps',
      items: [
        'Public notices only. Nothing restricted or classified is read, kept or sent.',
        'No offsets. Notices, profiles and product lines that name offset terms are refused.',
        'Product lines, not people. Matching works on public catalogue lines and procurement codes; no individual is named.',
        'Leads, not advice. An alert restates the buyer’s notice and links to it.',
      ],
    },
    today: {
      heading: 'What is true today',
      items: [
        'The alert engine is built on the platform’s public defence notice feed and is off by default. Each exporter’s profile of product lines, markets and buyers is set up with them.',
        'Foreign portals change their formats. Each feed is confirmed against the live portal before it is switched on.',
        'Nothing on this page is a customer result.',
      ],
    },
    contact: {
      heading: 'Ask for a sample',
      lead: 'Tell us your product lines and target markets. The first conversation starts with a sample alert built from public notices.',
      button: 'Defence market intelligence sample',
    },
  },
  ko: {
    title: '방산 조달 인텔리전스 — Opsight',
    description:
      '방산 수출기업을 위한 시장 인텔리전스: 국방전자조달과 해외(SAM.gov, EU TED 국방, 각국 조달 포털)의 공개 국방 입찰공고를 귀사 제품군에 맞춰 찾고, 마감·정정·취소를 알려드립니다. 공개 공고만 다룹니다.',
    hero: {
      eyebrow: '옵사이트 노아 · 방산 조달 인텔리전스',
      title: '귀사 제품군에 맞는 공개 국방 입찰, 마감 전에.',
      lead: '국방전자조달과 해외 발주처의 공개 국방 입찰공고를 귀사가 정한 제품군, 시장, 발주처에 맞춰 찾고, 발주처 원문 공고로 연결되는 알림으로 보내드립니다.',
      primary: '샘플 알림 요청',
      secondary: '알림에 담기는 것',
    },
    flow: {
      heading: '운영 방식',
      lead: '공개 공고에서 알림까지 네 단계.',
      steps: [
        { title: '수집', body: '공개 국방 공고. 국내는 국방전자조달, 해외는 SAM.gov 국방 공고, EU 국방조달 지침에 따른 TED 공고, 튀르키예 EKAP의 방산청 공고, 그 밖의 발주국 조달 포털.' },
        { title: '차단', body: '대조에 앞서, 절충교역 조건이 적혀 있거나 비밀 등급 표시가 붙은 공고는 걸러내고, 공식 포털의 공고 페이지만 남깁니다.' },
        { title: '대조', body: '공고마다 조달 분류 코드(CPV, UNSPSC, NAICS)와 키워드로 귀사 제품군에 맞춰 보고, 제목은 한국어와 영어로 옮깁니다.' },
        { title: '알림', body: '조건에 맞는 새 입찰, 다가오는 마감, 정정 공고, 취소. 그리고 발주처별·시장별 일일 요약.' },
      ],
    },
    signals: {
      heading: '알림에 담기는 것',
      lead: '알림은 발주처 공고를 그대로 옮기고 원문으로 연결합니다. 기준은 언제나 발주처 페이지입니다.',
      blocks: [
        { title: '공고 요지', body: '공고에 적힌 그대로의 제목, 발주처, 시장, 마감일, 금액, 그리고 공식 공고 페이지 링크.' },
        { title: '마감 알림', body: '기본값은 마감 30일, 14일, 7일, 2일 전이며 프로필마다 바꿀 수 있습니다. 여러 시점을 한꺼번에 지나면 가장 가까운 것 하나만 보냅니다.' },
        { title: '바뀐 내용', body: '정정 공고를 공고 이력에 따라 추적해, 어떤 항목이 바뀌었는지 알림에 적습니다. 취소된 입찰은 취소로 알립니다.' },
        { title: '발주처·시장별 요약', body: '발주처별, 시장별로 진행 중인 입찰, 바뀐 내용, 곧 마감되는 입찰을 하루 한 번 정리합니다.' },
        { title: '중복 없음', body: '알림은 입찰과 구독자에 묶여 있어, 다시 실행해도 같은 알림을 두 번 보내지 않습니다.' },
      ],
    },
    sources: {
      heading: '시장',
      lead: '국내와 수출 시장, 모두 공개 공고입니다.',
      items: [
        { title: '한국', body: '국방전자조달 공개 공고.' },
        { title: '미국', body: 'SAM.gov 국방 공고.' },
        { title: '유럽연합', body: '국방·안보 조달 지침에 따른 TED 공고.' },
        { title: '튀르키예', body: 'EKAP에 올라오는 방위산업청 공고.' },
        { title: '그 밖의 발주국', body: '국내 방산 기업이 수출하는 시장의 국가 공공조달 포털을 시장별로 필요할 때 추가합니다.' },
      ],
    },
    rules: {
      heading: '지키는 선',
      items: [
        '공개 공고만 다룹니다. 비공개·비밀 자료는 읽지도, 보관하지도, 보내지도 않습니다.',
        '절충교역은 다루지 않습니다. 절충교역 조건이 적힌 공고, 프로필, 제품군은 거부합니다.',
        '사람이 아니라 제품군입니다. 공개 카탈로그의 제품군과 조달 분류 코드로 대조하며, 개인은 거론하지 않습니다.',
        '자문이 아니라 단서입니다. 알림은 발주처 공고를 옮기고 원문으로 연결합니다.',
      ],
    },
    today: {
      heading: '오늘 기준으로 사실인 것',
      items: [
        '알림 엔진은 플랫폼의 공개 국방 공고 피드 위에 구축되어 있으며 기본값은 꺼짐입니다. 기업마다 제품군, 시장, 발주처 프로필을 함께 설정합니다.',
        '해외 포털은 형식이 바뀝니다. 각 피드는 켜기 전에 실제 포털과 대조해 확인합니다.',
        '이 페이지의 어떤 것도 고객 결과가 아닙니다.',
      ],
    },
    contact: {
      heading: '샘플 요청',
      lead: '제품군과 목표 시장을 알려주세요. 첫 상담은 공개 공고로 만든 샘플 알림으로 시작합니다.',
      button: '방산 조달 인텔리전스 샘플',
    },
  },
};
