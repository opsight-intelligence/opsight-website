// Privacy policy copy (개인정보 처리방침) — /privacy, /ko/privacy (2026-12-22). FOR OPERATOR REVIEW.
//
// States what the site actually collects: the contact panel (email, one line,
// the page), the should-price calculator's request (email and the query), the
// monthly brief form when it is offered (email, product, consent and its text
// version, the page), and the technical data any request carries, processed by
// the host and network providers. The site sets no cookies; the analytics
// paragraph is shown only when the Cloudflare Web Analytics token is set. The
// retention period comes from CONTACT_RETENTION_YEARS in src/config.ts. Written
// by the agent; the Korean needs a native read. Confirmed by the operator on
// 2026-12-22: 3-year retention, Zoho Mail in the United States, the operator named
// as privacy officer, the contact address unchanged until contact@ is confirmed.

import type { Locale } from './common';
import { common } from './common';
import { CONTACT_RETENTION_YEARS } from '../config';

/** The date this version of the policy takes effect; change it with any change to the text. */
export const PRIVACY_EFFECTIVE_DATE = '2026-12-22';

export interface Section { heading: string; body: string[] }
export interface Processor { name: string; country: string; role: string }
export interface PrivacyCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string };
  collect: { heading: string; items: { title: string; body: string }[] };
  analytics: { title: string; body: string };   // shown only when analytics is on
  purpose: Section;
  retention: Section;
  processors: { heading: string; lead: string; cols: { name: string; country: string; role: string }; items: Processor[]; transfer: string };
  rights: Section;
  contact: Section;
  effective: string;
}

const EN_ADDR = common.en.contact.address;
const KO_ADDR = common.ko.contact.address;

export const privacy: Record<Locale, PrivacyCopy> = {
  en: {
    title: 'Privacy policy — Opsight',
    description: 'What opsightintel.com collects, why, for how long, who processes it, and how to exercise your rights.',
    hero: { eyebrow: 'Privacy policy', title: 'What this site collects, and what happens to it.', lead: 'Only what you type into a form, and the technical data every web request carries. The site sets no cookies.' },
    collect: {
      heading: 'What we collect',
      items: [
        { title: 'Contact form', body: 'Your work email, the one line you write, and the page you sent it from.' },
        { title: 'Should-price calculator request', body: 'Your email and the query you ran (category, size band, agency and estimate), when you ask for the full cell set.' },
        { title: 'Monthly brief form', body: 'Where it is offered: your work email, the product, your consent and the version of the consent text you agreed to, and the page.' },
        { title: 'Every visit', body: 'The technical data any web request carries (IP address, browser and the page requested) is processed by the providers that host and protect the site, to serve it and keep it available. We do not combine it with what you send through a form.' },
        { title: 'No cookies', body: 'The site sets no cookies and keeps no tracking identifiers in your browser.' },
      ],
    },
    analytics: { title: 'Visit statistics', body: 'Cloudflare Web Analytics counts page views without cookies and without identifying visitors.' },
    purpose: {
      heading: 'Why',
      body: [
        'To reply to your request, and, if you asked for it, to send the monthly brief and its later editions.',
        'Nothing else: no advertising, no profiling, and no sale or sharing beyond the processors listed below.',
      ],
    },
    retention: {
      heading: 'How long',
      body: [
        `A request and the email address it came from are kept for ${CONTACT_RETENTION_YEARS} years after our last contact with you, then deleted.`,
        `A brief consent ends when you withdraw it or ${CONTACT_RETENTION_YEARS} years after our last contact, whichever comes first; after that no brief is sent.`,
      ],
    },
    processors: {
      heading: 'Who processes it',
      lead: 'These providers process data on our behalf. Data a provider outside Korea receives is transferred abroad.',
      cols: { name: 'Provider', country: 'Country', role: 'What it does' },
      items: [
        { name: 'Formspree, Inc.', country: 'United States', role: 'Receives form submissions and forwards them to our mailbox.' },
        { name: 'GitHub, Inc. (GitHub Pages)', country: 'United States', role: 'Hosts the website.' },
        { name: 'Cloudflare, Inc.', country: 'United States', role: 'Delivers and protects the website (network, cache, TLS).' },
        { name: 'Zoho Mail', country: 'United States', role: 'Holds our mailbox, where submissions and replies are kept.' },
      ],
      transfer: 'Form data is transferred when you submit a form; request data on every visit. Each provider keeps it only as long as its service to us requires.',
    },
    rights: {
      heading: 'Your rights',
      body: [
        'You may ask to see, correct or delete what we hold about you, ask us to stop processing it, and withdraw a consent at any time. Withdrawing does not affect what was done before.',
        `Write to ${EN_ADDR} from the address concerned, and we act on it without undue delay.`,
        'You may also complain to the Personal Information Infringement Report Center (privacy.kisa.or.kr) or apply to the Personal Information Dispute Mediation Committee (kopico.go.kr).',
      ],
    },
    contact: { heading: 'Privacy officer', body: [`Privacy officer (개인정보 보호책임자): Utku Gulbardak, Representative, Opsight Intelligence, ${EN_ADDR}.`] },
    effective: `This policy takes effect on ${PRIVACY_EFFECTIVE_DATE}. A change is published on this page with a new date.`,
  },
  ko: {
    title: '개인정보 처리방침 — Opsight',
    description: 'opsightintel.com이 무엇을 왜, 얼마 동안 수집하는지, 누가 처리하는지, 권리를 어떻게 행사하는지 안내합니다.',
    hero: { eyebrow: '개인정보 처리방침', title: '이 사이트가 수집하는 정보와 그 처리.', lead: '양식에 직접 입력하신 내용과 모든 웹 요청에 따라오는 기술 정보뿐입니다. 이 사이트는 쿠키를 설정하지 않습니다.' },
    collect: {
      heading: '수집하는 개인정보 항목',
      items: [
        { title: '문의 양식', body: '업무용 이메일, 작성하신 한 줄, 보내신 페이지.' },
        { title: '적정가 계산기 요청', body: '전체 셀을 요청하실 때 이메일과 조회하신 조건(분류, 금액대, 수요기관, 기초금액).' },
        { title: '월간 브리프 양식', body: '제공되는 페이지에서: 업무용 이메일, 제품, 동의 여부와 동의하신 문구의 버전, 페이지.' },
        { title: '모든 방문', body: '모든 웹 요청에 따라오는 기술 정보(IP 주소, 브라우저, 요청한 페이지)는 사이트를 제공하고 보호하는 업체가 사이트 제공과 안정적 운영을 위해 처리합니다. 양식으로 보내신 정보와 결합하지 않습니다.' },
        { title: '쿠키 없음', body: '이 사이트는 쿠키를 설정하지 않으며, 브라우저에 추적 식별자를 저장하지 않습니다.' },
      ],
    },
    analytics: { title: '방문 통계', body: 'Cloudflare Web Analytics가 쿠키 없이, 방문자를 식별하지 않고 페이지 조회 수를 셉니다.' },
    purpose: {
      heading: '처리 목적',
      body: [
        '요청에 답장하고, 요청하신 경우 월간 브리프와 이후 호를 보내기 위해서입니다.',
        '그 밖의 목적은 없습니다: 광고, 프로파일링, 아래 처리업체 외의 판매나 제공을 하지 않습니다.',
      ],
    },
    retention: {
      heading: '보유 기간',
      body: [
        `요청과 그 이메일 주소는 마지막 연락 후 ${CONTACT_RETENTION_YEARS}년간 보관한 뒤 삭제합니다.`,
        `브리프 수신 동의는 철회하시거나 마지막 연락 후 ${CONTACT_RETENTION_YEARS}년이 지나면 먼저 도래한 때에 끝나며, 그 뒤로는 브리프를 보내지 않습니다.`,
      ],
    },
    processors: {
      heading: '처리 위탁과 국외 이전',
      lead: '아래 업체가 저희를 대신해 개인정보를 처리합니다. 국외에 있는 업체가 받는 정보는 국외로 이전됩니다.',
      cols: { name: '업체', country: '국가', role: '위탁 업무' },
      items: [
        { name: 'Formspree, Inc.', country: '미국', role: '양식 제출을 받아 저희 메일함으로 전달합니다.' },
        { name: 'GitHub, Inc. (GitHub Pages)', country: '미국', role: '웹사이트를 호스팅합니다.' },
        { name: 'Cloudflare, Inc.', country: '미국', role: '웹사이트를 전송하고 보호합니다(네트워크, 캐시, TLS).' },
        { name: 'Zoho Mail', country: '미국', role: '제출 내용과 답장이 보관되는 저희 메일함을 운영합니다.' },
      ],
      transfer: '양식 정보는 양식을 제출하실 때, 요청 정보는 방문하실 때마다 네트워크를 통해 이전됩니다. 각 업체는 저희에게 제공하는 서비스에 필요한 기간 동안만 보관합니다.',
    },
    rights: {
      heading: '정보주체의 권리',
      body: [
        '보유한 개인정보의 열람, 정정, 삭제, 처리정지를 요구하실 수 있고, 동의는 언제든 철회하실 수 있습니다. 철회 전에 이루어진 처리에는 영향을 주지 않습니다.',
        `해당 이메일 주소에서 다음 주소로 보내주시면 지체 없이 조치합니다: ${KO_ADDR}.`,
        '개인정보침해 신고센터(privacy.kisa.or.kr)에 신고하시거나 개인정보 분쟁조정위원회(kopico.go.kr)에 조정을 신청하실 수도 있습니다.',
      ],
    },
    contact: { heading: '개인정보 보호책임자', body: [`개인정보 보호책임자: Utku Gulbardak (대표), Opsight Intelligence, ${KO_ADDR}.`] },
    effective: `이 방침은 ${PRIVACY_EFFECTIVE_DATE}부터 시행합니다. 변경 시 새 날짜와 함께 이 페이지에 게시합니다.`,
  },
};
