// Copy for the gated monthly brief form on the fraud and procurement pages.
// The consent text names what is collected, why, for how long, who processes it
// and where (Formspree, overseas), and that a visitor may refuse; any change to
// it must bump CONSENT_TEXT_VERSION in src/config.ts. Written by the agent on
// 2026-12-22; the Korean needs a native read and both need the operator's review.

import type { Locale } from './common';
import { common } from './common';
import { CONTACT_RETENTION_YEARS, type BriefProduct } from '../config';

export interface BriefCopy {
  heading: string;
  lead: string;
  emailLabel: string;
  consent: string;       // the consent sentence before the privacy link
  privacyLink: string;   // the link text to the privacy page
  button: string;
  sending: string;
  sent: string;
  failed: string;
  download: string;
  subject: string;
  products: Record<BriefProduct, string>;
}

export const brief: Record<Locale, BriefCopy> = {
  en: {
    heading: 'The monthly brief',
    lead: 'One dated page a month: the market in aggregate, with no firm, agency or person named. Leave a work email and the current edition opens here.',
    emailLabel: 'Your work email',
    consent: `I agree that Opsight Intelligence collects my email address to send me this brief and its monthly editions. It is kept for ${CONTACT_RETENTION_YEARS} years after our last contact, or until I withdraw consent by writing to ${common.en.contact.address}. The form is processed by Formspree, Inc. in the United States, so the address is transferred abroad when I submit it. I may refuse; without consent the brief is not sent.`,
    privacyLink: 'Privacy policy',
    button: 'Get the brief',
    sending: 'Sending…',
    sent: 'Thank you. The current edition is ready:',
    failed: 'That did not go through. Please try again, or write to the address at the bottom of the page.',
    download: 'Open the brief',
    subject: 'Monthly brief request',
    products: { fraud: 'Fraud intelligence', procurement: 'Procurement intelligence' },
  },
  ko: {
    heading: '월간 브리프',
    lead: '매달 날짜가 적힌 한 장: 시장 전체의 집계이며, 업체·기관·개인은 어디에도 나오지 않습니다. 업무용 이메일을 남기시면 이번 호가 바로 열립니다.',
    emailLabel: '업무용 이메일',
    consent: `[필수] 개인정보 수집·이용 및 국외 이전에 동의합니다. 수집 항목: 이메일 주소. 목적: 이 브리프와 이후 월간 호 발송. 보유 기간: 마지막 연락 후 ${CONTACT_RETENTION_YEARS}년 또는 동의를 철회하실 때까지(철회: ${common.ko.contact.address}). 국외 이전: 제출 시 양식 처리업체 Formspree, Inc.(미국)로 전송됩니다. 동의를 거부할 수 있으며, 거부하시면 브리프를 받으실 수 없습니다.`,
    privacyLink: '개인정보 처리방침',
    button: '브리프 받기',
    sending: '보내는 중…',
    sent: '감사합니다. 이번 호를 여실 수 있습니다:',
    failed: '전송되지 않았습니다. 다시 시도하시거나 페이지 아래 주소로 보내주세요.',
    download: '브리프 열기',
    subject: '월간 브리프 요청',
    products: { fraud: '사기 인텔리전스', procurement: '공공조달 인텔리전스' },
  },
};
