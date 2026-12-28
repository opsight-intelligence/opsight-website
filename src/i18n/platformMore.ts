// Platform and console page additions — /platform, /console and their Korean
// twins (2026-12-28). Written against the opsight-mcp-gateway CHANGELOG
// (0.45.0, 0.52.0, 0.53.0, 0.57.0) and opsight-console 0.39.0: counterparty
// screening with an explained path, the mule-account consortium, the newsroom
// licence, the tenant-isolated client portal with partner white-label, and
// enterprise sign-in (OIDC SSO with SAML still to come, passkeys and step-up,
// session control, IP allow-lists). Korean by the agent; needs a native read.

import type { CardSectionCopy } from './cardSection';
import type { Locale } from './common';

export interface PlatformMoreCopy { services: CardSectionCopy; portal: CardSectionCopy; signIn: CardSectionCopy }

export const platformMore: Record<Locale, PlatformMoreCopy> = {
  en: {
    services: {
      id: 'services',
      heading: 'Screening, the exchange and the newsroom',
      lead: 'Three ways institutions use the platform directly.',
      blocks: [
        { title: 'Counterparty screening', body: 'One name or a batch: an exact answer of hit, no hit or not known, with the list entry and its programmes and the path that explains it, each hop citing its record. Similar names are offered for review only when asked for.' },
        { title: 'Mule-account consortium', body: 'Banks match the hashes of counterparties they flagged against what other members flagged, every answer in their own token space. A member is never named, and a disputed corroboration can be suppressed with its reason.' },
        { title: 'Newsroom licence', body: 'Metered keys for journalists: entity search, sanctions matches and the published feeds, answered as sourced leads at company level with the public evidence attached. Person data and verdict labels are removed; leads, not verdicts.' },
      ],
    },
    portal: {
      id: 'portal',
      heading: 'The client portal',
      lead: 'Each customer organisation gets its own walled area in the console.',
      blocks: [
        { title: 'Your organisation only', body: 'Your own alerts and cases, watchlists, reports, feeds and, for analyst seats, investigations. Customers are held apart in the application and again in the database, and a test probes every client route across organisations.' },
        { title: 'Keys and webhooks, self-service', body: 'Admins issue read-only API keys, shown once and stored hashed, and set webhooks to approved hosts with signed payloads, behind a fresh passkey check.' },
        { title: 'Usage and audit', body: 'Usage against the monthly quota, delivery settings, recent webhook deliveries and your organisation’s own audit log.' },
        { title: 'Partner white-label', body: 'A partner’s own subdomain, name, colours and logo on the sign-in page and in the console.' },
      ],
    },
    signIn: {
      id: 'sign-in',
      heading: 'Sign-in and access controls',
      lead: 'What a security review asks for, set per organisation.',
      blocks: [
        { title: 'Enterprise SSO', body: 'Sign in through your own identity provider over OIDC; SAML is coming. An organisation can require SSO for all its people.' },
        { title: 'Passkeys and step-up', body: 'Passkeys as the second factor, and a fresh passkey check before any change, export or download.' },
        { title: 'Session control', body: 'Your sessions listed with device and address, ended one at a time or all at once. Sessions also end after idle time and at a fixed limit.' },
        { title: 'IP allow-list', body: 'Per organisation, checked at sign-in, on every request and for every API key.' },
      ],
      note: 'SSO, passkeys and step-up are switched on per organisation. SAML sign-in is not available yet.',
    },
  },
  ko: {
    services: {
      id: 'services',
      heading: '스크리닝, 교환, 뉴스룸',
      lead: '기관이 플랫폼을 직접 쓰는 세 가지 방식.',
      blocks: [
        { title: '거래상대방 스크리닝', body: '이름 하나든 묶음이든, 적중·미적중·미확인 가운데 하나로 정확히 답하고, 명단 항목과 제재 프로그램, 그리고 그 답을 설명하는 경로를 단계마다 근거 기록과 함께 보여줍니다. 비슷한 이름은 요청할 때만 검토용으로 보여줍니다.' },
        { title: '대포통장 컨소시엄', body: '은행은 자체 통제로 포착한 거래상대방의 해시를 다른 회원사가 포착한 것과 대조하며, 모든 답은 자기 토큰 공간 안에서 받습니다. 회원사 이름은 절대 드러나지 않고, 이의가 제기된 교차 확인은 사유와 함께 보류할 수 있습니다.' },
        { title: '뉴스룸 라이선스', body: '기자용 사용량 기반 키: 엔터티 검색, 제재 명단 일치, 발행된 피드를 회사 단위의 출처 있는 단서로 답하고 공개 근거를 붙입니다. 개인정보와 판정 표현은 빼며, 판정이 아니라 단서입니다.' },
      ],
    },
    portal: {
      id: 'portal',
      heading: '고객 포털',
      lead: '고객사마다 콘솔 안에 독립된 공간을 둡니다.',
      blocks: [
        { title: '자사 정보만', body: '자사의 알림과 사건, 감시 목록, 보고서, 피드, 그리고 분석가 계정이라면 조사까지. 고객사는 애플리케이션에서 한 번, 데이터베이스에서 다시 한 번 분리되며, 모든 고객 경로를 다른 고객사로 넘나들 수 있는지 테스트가 확인합니다.' },
        { title: '키와 웹훅을 직접', body: '관리자는 한 번만 보여주고 해시로 저장하는 읽기 전용 API 키를 발급하고, 승인된 호스트로 서명된 웹훅을 설정합니다. 모두 패스키 재확인 후에 가능합니다.' },
        { title: '사용량과 감사 기록', body: '월 할당량 대비 사용량, 전달 설정, 최근 웹훅 전송 내역, 그리고 자사만의 감사 기록.' },
        { title: '파트너 화이트라벨', body: '파트너사의 서브도메인, 이름, 색상, 로고를 로그인 화면과 콘솔에 적용합니다.' },
      ],
    },
    signIn: {
      id: 'sign-in',
      heading: '로그인과 접근 통제',
      lead: '보안 심사에서 묻는 항목을 고객사별로 설정합니다.',
      blocks: [
        { title: '기업 SSO', body: 'OIDC로 귀사 ID 공급자를 통해 로그인합니다. SAML은 준비 중입니다. 고객사는 소속 직원 전원에게 SSO를 의무화할 수 있습니다.' },
        { title: '패스키와 단계별 재인증', body: '패스키를 두 번째 인증 수단으로 쓰고, 변경·내보내기·다운로드 전에는 패스키를 다시 확인합니다.' },
        { title: '세션 관리', body: '기기와 접속 주소가 표시된 세션 목록에서 하나씩 또는 한꺼번에 종료합니다. 세션은 일정 시간 활동이 없거나 정해진 한도에 이르면 자동으로 끝납니다.' },
        { title: 'IP 허용 목록', body: '고객사별로 설정하며, 로그인할 때, 모든 요청마다, 모든 API 키에 적용합니다.' },
      ],
      note: 'SSO, 패스키, 단계별 재인증은 고객사별로 켭니다. SAML 로그인은 아직 제공하지 않습니다.',
    },
  },
};
