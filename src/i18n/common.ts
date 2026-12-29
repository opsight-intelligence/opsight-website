// Copy shared by every page: nav labels, footer, the language switch.
// One object per locale. Korean written by the agent on
// 2026-09-15 (footer columns 2026-12-15; pricing, security, privacy and the
// booking label 2026-12-22; vessels, defence and PF 2026-12-28; the grouped menu and the console's
// name, Opsight Noa, 2026-12-29); both need a native read before the professional launch.

export type Locale = 'en' | 'ko';

export interface CommonCopy {
  htmlLang: string;
  ogLocale: string;
  nav: { brand: string; fraud: string; procurement: string; vessels: string; defence: string; pf: string; manufacturing: string; opsentry: string; platform: string; console: string; method: string; about: string; pricing: string; security: string; privacy: string; menu: string; products: string; platformMenu: string; overview: string };
  langNames: Record<Locale, string>;
  footer: { rights: string; method: string; tagline: string; products: string; company: string; language: string };
  live: { badge: string; lastWritten: string };
  contact: { address: string; emailLabel: string; lineLabel: string; orEmail: string; copied: string; send: string; sending: string; sent: string; failed: string; subjectDefault: string; booking: string };
}

export const common: Record<Locale, CommonCopy> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    nav: { brand: 'OPSIGHT INTELLIGENCE', fraud: 'Fraud', procurement: 'Procurement', vessels: 'Vessels', defence: 'Defence', pf: 'PF distress', manufacturing: 'Manufacturing', opsentry: 'OpSentry', platform: 'Platform', console: 'Opsight Noa', method: 'Method', about: 'About', pricing: 'Pricing', security: 'Security', privacy: 'Privacy', menu: 'Menu', products: 'Inside Noa', platformMenu: 'Platform', overview: 'Overview' },
    langNames: { en: 'English', ko: '한국어' },
    footer: { rights: '© 2026 Opsight Intelligence. All rights reserved.', method: 'Built on data collected by Opsight.', tagline: 'Opsight Noa: every Opsight product, in one console.', products: 'Inside Opsight Noa', company: 'Company', language: 'Language' },
    live: { badge: 'Live', lastWritten: 'last written' },
    contact: { address: 'utku@opsightintel.com', emailLabel: 'Your work email', lineLabel: 'One line about what you want to see', orEmail: 'Or write to', copied: 'Copied', send: 'Send the request', sending: 'Sending…', sent: 'Sent — we reply to the address you gave, usually within a day.', failed: 'That did not go through — please write to the address below.', subjectDefault: 'Sample request', booking: 'Book 15 minutes' },
  },
  ko: {
    htmlLang: 'ko',
    ogLocale: 'ko_KR',
    nav: { brand: 'OPSIGHT INTELLIGENCE', fraud: '사기 인텔리전스', procurement: '공공조달', vessels: '선박', defence: '방산 조달', pf: 'PF 조기경보', manufacturing: '제조', opsentry: 'OpSentry', platform: '플랫폼', console: '옵사이트 노아', method: '방법론', about: '소개', pricing: '요금', security: '보안', privacy: '개인정보 처리방침', menu: '메뉴', products: '노아 모듈', platformMenu: '플랫폼', overview: '개요' },
    langNames: { en: 'English', ko: '한국어' },
    footer: { rights: '© 2026 Opsight Intelligence. All rights reserved.', method: 'Opsight가 수집한 데이터로 구축했습니다.', tagline: '옵사이트 노아: 모든 Opsight 제품을 하나의 콘솔에서.', products: '옵사이트 노아 모듈', company: '회사', language: '언어' },
    live: { badge: '라이브', lastWritten: '작성일' },
    contact: { address: 'utku@opsightintel.com', emailLabel: '업무용 이메일', lineLabel: '보고 싶은 내용 한 줄', orEmail: '또는 이메일로', copied: '복사됨', send: '요청 보내기', sending: '보내는 중…', sent: '보냈습니다 — 남겨주신 주소로 보통 하루 안에 답장드립니다.', failed: '전송되지 않았습니다 — 아래 주소로 보내주세요.', subjectDefault: '샘플 요청', booking: '15분 상담 예약' },
  },
};

// Path of a page in a locale. English is unprefixed; others carry /<locale>/.
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === 'en' ? clean : `/${locale}${clean}`;
}
