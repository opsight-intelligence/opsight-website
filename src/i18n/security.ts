// Security page copy — /security, /ko/security (2026-12-22, wave 4). FOR OPERATOR REVIEW.
//
// A compliance mapping of what exists and what is planned to the ISMS-P and
// CSAP control areas; it claims no certification. Each "in place" line rests
// on a repo fact: opsight-fraud docs/data_handling_policy.md (policy, retention,
// incident procedure, client access), opsight-mcp-gateway README (single-use
// sign-in, revocable sessions, scopes, hash-chained audit log), opsight-company
// TECHDEBT rows 77 and 92 and "Blocked on money or plan" (rate limits, backups,
// hosting, branch protection, self-hosting), the org CI (Trivy, dependabot) and
// docs/security-headers.md. Each "planned" line is an open TECHDEBT item.
// Physical and personnel security have no documented control and are named as
// such rather than mapped. Written by the agent; the Korean needs a native read.

import type { Locale } from './common';

export interface ControlArea { isms: string; csap: string; title: string; inPlace: string[]; planned: string[] }
export interface SecurityCopy {
  title: string;
  description: string;
  hero: { eyebrow: string; title: string; lead: string; primary: string };
  labels: { isms: string; csap: string; inPlace: string; planned: string };
  areas: ControlArea[];
  gaps: { heading: string; body: string };
  csapScope: { heading: string; body: string };
  report: { heading: string; lead: string; link: string };
}

export const security: Record<Locale, SecurityCopy> = {
  en: {
    title: 'Security — Opsight',
    description: 'A compliance mapping of Opsight controls to the ISMS-P and CSAP control areas: what is in place and what is planned. Opsight holds neither certification.',
    hero: {
      eyebrow: 'Security',
      title: 'What is in place and what is planned, mapped to ISMS-P and CSAP.',
      lead: 'This page is a compliance mapping, not a certificate. Opsight does not hold ISMS-P or CSAP certification. Each control area below says what exists today and what is planned.',
      primary: 'Report a security problem',
    },
    labels: { isms: 'ISMS-P', csap: 'CSAP', inPlace: 'In place', planned: 'Planned' },
    areas: [
      {
        title: 'Policy and data handling', isms: '관리체계 수립 및 운영 · 정책, 조직, 자산 관리', csap: '정보보호 정책 및 조직 · 자산 관리',
        inPlace: [
          'A written data-handling policy for collected intelligence: what is collected, what never is, retention and deletion. It is reviewed with each minor release.',
          'Procurement analysis runs on company (법인) records only. Sole proprietors are withheld, because their records identify a person.',
        ],
        planned: [],
      },
      {
        title: 'Authentication and access control', isms: '인증 및 권한관리 · 접근통제', csap: '접근통제',
        inPlace: [
          'Client console sign-in by a single-use email link, with server-side sessions that expire and can be revoked.',
          'Every read is filtered by the caller\'s role scope; an object outside it is refused as unknown.',
          'Rate limits on sign-in and on the API.',
          'Clients receive reports and files. They get no access to the raw store or to any environment that runs code.',
        ],
        planned: ['Single sign-on, role management and multi-tenant isolation, when a client needs them.'],
      },
      {
        title: 'Logging and audit trail', isms: '시스템 및 서비스 운영관리 (로그 및 접속기록)', csap: '침해사고 관리 (로그)',
        inPlace: [
          'A hash-chained audit log of console reads and actions, readable only by the operator account.',
          'A journal for every collection run, and on every stored record its source, its source address, its retrieval time and the pipeline version.',
        ],
        planned: ['An external uptime check.'],
      },
      {
        title: 'Encryption', isms: '암호화 적용', csap: '데이터 보호 및 암호화',
        inPlace: [
          'The website is served over HTTPS only, with Strict-Transport-Security.',
          'Backups are written to an encrypted drive.',
        ],
        planned: ['Off-site encrypted backups of the intelligence store, the audit log and the role definitions.'],
      },
      {
        title: 'Secure development', isms: '정보시스템 도입 및 개발 보안', csap: '시스템 개발 및 도입 보안',
        inPlace: [
          'Every change goes through a pull request with automated tests and lint.',
          'Dependencies are scanned on every pull request, which fails on fixable critical and high vulnerabilities, and dependency updates arrive on a schedule.',
          'Secrets stay out of the repositories. AI coding agents run under deterministic guardrails (OpSentry) that block reading secret files.',
        ],
        planned: ['Server-side branch protection. Client-side guards on every working copy apply today.'],
      },
      {
        title: 'Operations and continuity', isms: '시스템 및 서비스 운영관리 · 재해복구', csap: '서비스 연속성',
        inPlace: [
          'A scheduled backup to an encrypted drive.',
          'Every collector reports a night that stored nothing, and a nightly audit checks every feed.',
        ],
        planned: ['Hosting with a process manager and an external uptime check. Today the platform runs on one machine the operator controls.'],
      },
      {
        title: 'Incident response', isms: '사고 예방 및 대응', csap: '침해사고 관리',
        inPlace: [
          'A written procedure: rotate an exposed credential at once, invalidate affected sessions, record the incident, and notify an affected client within the period the contract sets.',
          'A published security contact for reporting a problem (security.txt).',
        ],
        planned: [],
      },
      {
        title: 'Personal information', isms: '개인정보 처리 단계별 요구사항', csap: '—',
        inPlace: [
          'Intelligence reports describe infrastructure and behaviour, in probabilistic language; no individual is named as a perpetrator.',
          'Retention periods are written down per kind of data, with a dry run that lists what is due for removal.',
          'The website collects only what its forms ask for. The privacy policy lists it.',
        ],
        planned: [],
      },
    ],
    gaps: {
      heading: 'Not mapped yet',
      body: 'Physical security and personnel security have no documented control to map yet, so they are not listed above rather than listed as in place.',
    },
    csapScope: {
      heading: 'CSAP scope',
      body: 'CSAP certifies cloud services offered to public bodies. Opsight does not offer a cloud service to public bodies today: deliverables are reports and files. A packaged deployment that runs on a client\'s own infrastructure is planned.',
    },
    report: { heading: 'Report a security problem', lead: 'Write to the address in our security.txt. We read every report.', link: 'security.txt' },
  },
  ko: {
    title: '보안 — Opsight',
    description: 'Opsight의 통제를 ISMS-P와 CSAP 통제 영역에 대응시킨 컴플라이언스 매핑입니다. 시행 중인 것과 계획된 것을 구분하며, Opsight는 두 인증 모두 보유하고 있지 않습니다.',
    hero: {
      eyebrow: '보안',
      title: '시행 중인 것과 계획된 것을 ISMS-P와 CSAP에 대응시켰습니다.',
      lead: '이 페이지는 인증서가 아니라 컴플라이언스 매핑입니다. Opsight는 ISMS-P와 CSAP 인증을 보유하고 있지 않습니다. 아래 각 통제 영역에 현재 있는 것과 계획된 것을 적었습니다.',
      primary: '보안 문제 신고',
    },
    labels: { isms: 'ISMS-P', csap: 'CSAP', inPlace: '시행 중', planned: '계획' },
    areas: [
      {
        title: '정책과 데이터 처리', isms: '관리체계 수립 및 운영 · 정책, 조직, 자산 관리', csap: '정보보호 정책 및 조직 · 자산 관리',
        inPlace: [
          '수집한 인텔리전스에 대한 서면 데이터 처리 정책: 무엇을 수집하고 무엇을 절대 수집하지 않는지, 보유와 삭제. 마이너 릴리스마다 검토합니다.',
          '공공조달 분석은 법인 기록만 대상으로 합니다. 개인사업자 기록은 개인을 식별하므로 제외합니다.',
        ],
        planned: [],
      },
      {
        title: '인증과 접근통제', isms: '인증 및 권한관리 · 접근통제', csap: '접근통제',
        inPlace: [
          '고객 콘솔은 한 번만 쓸 수 있는 이메일 링크로 로그인하며, 세션은 서버에서 관리되어 만료되고 취소할 수 있습니다.',
          '모든 조회는 호출자의 역할 범위로 걸러지며, 범위 밖의 대상은 알 수 없는 대상으로 거부됩니다.',
          '로그인과 API에 요청 횟수 제한이 있습니다.',
          '고객은 보고서와 파일을 받습니다. 원천 저장소나 코드를 실행하는 환경에는 접근하지 않습니다.',
        ],
        planned: ['고객이 필요로 할 때 통합 인증(SSO), 역할 관리, 멀티테넌트 분리.'],
      },
      {
        title: '로그와 감사 추적', isms: '시스템 및 서비스 운영관리 (로그 및 접속기록)', csap: '침해사고 관리 (로그)',
        inPlace: [
          '콘솔의 조회와 작업을 해시로 연결해 기록하는 감사 로그이며, 운영자 계정만 읽을 수 있습니다.',
          '모든 수집 실행의 실행 기록, 그리고 저장된 모든 레코드에 출처, 출처 주소, 수집 시각, 파이프라인 버전이 붙습니다.',
        ],
        planned: ['외부 가용성 점검.'],
      },
      {
        title: '암호화', isms: '암호화 적용', csap: '데이터 보호 및 암호화',
        inPlace: [
          '웹사이트는 HTTPS로만 제공되며 Strict-Transport-Security를 적용합니다.',
          '백업은 암호화된 드라이브에 저장합니다.',
        ],
        planned: ['인텔리전스 저장소, 감사 로그, 역할 정의의 외부 소산 암호화 백업.'],
      },
      {
        title: '개발 보안', isms: '정보시스템 도입 및 개발 보안', csap: '시스템 개발 및 도입 보안',
        inPlace: [
          '모든 변경은 자동 테스트와 린트를 거치는 풀 리퀘스트로 반영합니다.',
          '풀 리퀘스트마다 의존성을 검사해 수정 가능한 치명·고위험 취약점이 있으면 실패시키고, 의존성 업데이트는 정해진 주기로 받습니다.',
          '비밀 정보는 저장소에 두지 않습니다. AI 코딩 에이전트는 비밀 파일 읽기를 차단하는 결정론적 가드레일(OpSentry) 아래에서 동작합니다.',
        ],
        planned: ['서버 측 브랜치 보호. 현재는 모든 작업 사본에 클라이언트 측 보호 장치를 적용합니다.'],
      },
      {
        title: '운영과 연속성', isms: '시스템 및 서비스 운영관리 · 재해복구', csap: '서비스 연속성',
        inPlace: [
          '암호화된 드라이브로의 정기 백업.',
          '모든 수집기는 아무것도 저장하지 못한 밤을 보고하며, 매일 밤 감사가 모든 피드를 점검합니다.',
        ],
        planned: ['프로세스 관리와 외부 가용성 점검을 갖춘 호스팅. 현재 플랫폼은 운영자가 관리하는 한 대의 장비에서 동작합니다.'],
      },
      {
        title: '사고 대응', isms: '사고 예방 및 대응', csap: '침해사고 관리',
        inPlace: [
          '서면 절차: 노출된 자격 증명은 즉시 교체하고, 영향받은 세션을 무효화하고, 사고를 기록하며, 영향받은 고객에게 계약이 정한 기간 안에 알립니다.',
          '문제를 신고할 수 있는 공개 보안 연락처(security.txt).',
        ],
        planned: [],
      },
      {
        title: '개인정보', isms: '개인정보 처리 단계별 요구사항', csap: '—',
        inPlace: [
          '인텔리전스 보고서는 인프라와 행위를 확률적 표현으로 기술하며, 어떤 개인도 가해자로 지목하지 않습니다.',
          '데이터 종류별 보유 기간을 문서로 정해 두었고, 삭제 대상을 나열하는 사전 점검 도구가 있습니다.',
          '웹사이트는 양식이 묻는 정보만 수집합니다. 개인정보 처리방침에 그 목록이 있습니다.',
        ],
        planned: [],
      },
    ],
    gaps: {
      heading: '아직 매핑하지 않은 영역',
      body: '물리 보안과 인적 보안은 아직 매핑할 문서화된 통제가 없어서, 시행 중으로 적는 대신 위 목록에서 뺐습니다.',
    },
    csapScope: {
      heading: 'CSAP 적용 범위',
      body: 'CSAP는 공공기관에 제공하는 클라우드 서비스를 인증합니다. Opsight는 현재 공공기관에 클라우드 서비스를 제공하지 않으며, 결과물은 보고서와 파일입니다. 고객의 자체 인프라에서 운영하는 패키지 배포를 계획하고 있습니다.',
    },
    report: { heading: '보안 문제 신고', lead: 'security.txt에 있는 주소로 보내주세요. 모든 신고를 읽습니다.', link: 'security.txt' },
  },
};
