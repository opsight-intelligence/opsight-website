// Fraud page additions — /fraud, /ko/fraud (2026-12-28).
// What the fraud line gained from 2026-12-23 on, written against the
// opsight-fraud CHANGELOG (1.101.0 to 1.105.1) and the gateway's investigation
// layer (0.55.0): sources across every channel (messaging, forums, open chats, marketplaces), court-grade evidence custody,
// cross-domain investigations, and coordinated-inauthentic-behaviour detection
// sold as disinformation-for-hire and astroturfing detection. Account clusters
// only, never anyone's views; no political product. Korean by the agent; needs
// a native read.

import type { CardSectionCopy } from './cardSection';
import type { Locale } from './common';

export interface FraudReachCopy { sources: CardSectionCopy; custody: CardSectionCopy; investigations: CardSectionCopy; cib: CardSectionCopy }

export const fraudReach: Record<Locale, FraudReachCopy> = {
  en: {
    sources: {
      id: 'sources',
      heading: 'Every channel where fraud is advertised',
      lead: 'Messaging channels are one source among many: the same collection runs on the open web, and new sources join it as they are approved.',
      blocks: [
        { title: 'Messaging channels', body: 'Public channels and groups on messaging apps such as Telegram, read nightly, including the accounts, wallets and numbers written into images.' },
        { title: 'Public forum pages', body: 'Community boards read page by page, under each site’s own rules for crawlers. Authors are kept as hashed ids only.' },
        { title: 'Naver blogs and cafés', body: 'Found through Naver’s official search API, then the matched public posts.' },
        { title: 'Open-chat previews', body: 'The public preview of Kakao and Line open-chat and Discord invites found in collected text. The platform never joins.' },
        { title: 'Threads', body: 'Keyword search over public Threads posts.' },
        { title: 'Second-hand market scams', body: 'Scam listings on marketplace search pages and the listings they match.' },
      ],
      note: 'Each source is switched on per market. A source whose key is missing is held and reported, never forced.',
    },
    custody: {
      id: 'custody',
      heading: 'Court-grade evidence custody',
      lead: 'Evidence that someone who does not trust us can check.',
      blocks: [
        { title: 'Signed records', body: 'Every new evidence record is signed and chained to the one before it; a removed or altered record breaks the chain.' },
        { title: 'Two independent timestamp authorities', body: 'Batches of records are timestamped by two independent authorities and verified on receipt.' },
        { title: 'A daily public anchor', body: 'Each day’s log is reduced to one root and anchored in public timestamp calendars.' },
        { title: 'Original captures', body: 'Messages kept byte for byte as read, and public web pages captured exactly as received. Downloads and attachments are refused.' },
        { title: 'An offline verifier', body: 'Every export carries a verifier that runs offline, trusts nothing inside the bundle and prints each check in Korean and English.' },
      ],
    },
    investigations: {
      id: 'investigations',
      heading: 'Cross-domain investigations',
      lead: 'One case file that can draw on every line an analyst is allowed to see.',
      blocks: [
        { title: 'Open from anything', body: 'An alert, an entity, a finding, a search hit or a node in the network starts an investigation.' },
        { title: 'Everything in one place', body: 'Items, notes, pivots that can be replayed, evidence and a referral, on one merged timeline.' },
        { title: 'Your scope, always', body: 'Every item is read through the analyst’s own scope; what they can no longer see drops out of the file and the export.' },
        { title: 'An export that verifies', body: 'The investigation exports in the same custody bundle format, checked by the same offline verifier.' },
      ],
    },
    cib: {
      id: 'coordination',
      heading: 'Disinformation-for-hire and astroturfing detection',
      lead: 'Coordinated inauthentic behaviour, found as clusters of accounts: for brands, PR and legal teams, newsrooms and platforms.',
      blocks: [
        { title: 'Six coordination signals', body: 'Synchronised posting, near-duplicate narratives, shared links and media, account creation bursts, amplification chains across channels and shift-like timing.' },
        { title: 'Scored clusters, with evidence', body: 'Accounts grouped through a coordination graph, each cluster scored and shown with the posts, times and matching text behind it.' },
        { title: 'Accounts, never views', body: 'Handles and channels only, as keyed aliases. No real identity, and no stance or opinion is ever recorded.' },
        { title: 'Redacted excerpts', body: 'Quoted posts are redacted before anyone reads them: contact details, web addresses and long numbers are masked.' },
      ],
      note: 'It looks at how accounts behave together, never at what anyone believes.',
    },
  },
  ko: {
    sources: {
      id: 'sources',
      heading: '사기가 광고되는 모든 채널',
      lead: '메신저 채널은 여러 소스 중 하나입니다. 공개 웹에서도 같은 방식으로 수집하며, 새 소스는 승인되는 대로 추가됩니다.',
      blocks: [
        { title: '메신저 채널', body: '텔레그램 등 메신저 앱의 공개 채널과 그룹을 매일 밤 읽으며, 이미지 속 계좌·지갑·전화번호까지 추출합니다.' },
        { title: '공개 커뮤니티 게시판', body: '사이트마다 정한 수집 규칙을 지키며 게시판을 한 쪽씩 읽습니다. 작성자는 해시 ID로만 남깁니다.' },
        { title: '네이버 블로그·카페', body: '네이버 공식 검색 API로 찾은 뒤, 검색된 공개 게시물만 읽습니다.' },
        { title: '오픈채팅 미리보기', body: '수집한 글에서 발견한 카카오·라인 오픈채팅과 디스코드 초대 링크의 공개 미리보기. 플랫폼은 방에 들어가지 않습니다.' },
        { title: '스레드', body: '공개 스레드 게시물의 키워드 검색.' },
        { title: '중고거래 사기', body: '중고거래 검색 결과에 올라온 사기 매물과 그에 해당하는 게시글.' },
      ],
      note: '출처는 시장별로 켭니다. 키가 없는 출처는 억지로 돌리지 않고 보류 상태로 알립니다.',
    },
    custody: {
      id: 'custody',
      heading: '법정 제출 수준의 증거 보관',
      lead: '우리를 믿지 않는 사람도 직접 검증할 수 있는 증거.',
      blocks: [
        { title: '서명된 기록', body: '새 증거 기록마다 전자서명을 하고 앞 기록과 사슬로 잇습니다. 기록 하나가 빠지거나 바뀌면 사슬이 끊어집니다.' },
        { title: '서로 독립된 두 시점확인 기관', body: '기록 묶음마다 서로 독립된 두 기관에서 시점확인을 받고, 받는 즉시 검증합니다.' },
        { title: '매일의 공개 앵커', body: '하루치 기록을 하나의 루트 값으로 줄여 공개 타임스탬프 캘린더에 고정합니다.' },
        { title: '원본 그대로', body: '메시지는 읽은 그대로 바이트 단위로, 공개 웹 페이지는 받은 그대로 보관합니다. 파일 다운로드와 첨부파일은 받지 않습니다.' },
        { title: '오프라인 검증기', body: '모든 내보내기에는 인터넷 없이 돌아가는 검증기가 들어 있습니다. 묶음 안의 어떤 것도 믿지 않고, 모든 검사 결과를 한국어와 영어로 보여줍니다.' },
      ],
    },
    investigations: {
      id: 'investigations',
      heading: '분야를 넘나드는 조사',
      lead: '분석가가 볼 수 있는 모든 라인에서 자료를 모으는 하나의 사건 파일.',
      blocks: [
        { title: '어디서든 시작', body: '알림, 엔터티, 파인딩, 검색 결과, 네트워크의 노드에서 바로 조사를 엽니다.' },
        { title: '한곳에 모두', body: '항목, 메모, 다시 실행할 수 있는 피벗, 증거, 수사 의뢰를 하나의 시간순 기록으로 봅니다.' },
        { title: '언제나 본인 권한 안에서', body: '모든 항목은 분석가 본인의 권한으로 읽습니다. 더는 볼 수 없게 된 항목은 사건 파일과 내보내기에서 빠집니다.' },
        { title: '검증되는 내보내기', body: '조사는 같은 증거 보관 형식으로 내보내며, 같은 오프라인 검증기로 확인합니다.' },
      ],
    },
    cib: {
      id: 'coordination',
      heading: '여론 조작 대행·아스트로터핑 탐지',
      lead: '조직적으로 꾸며진 계정 활동을 계정 군집으로 찾아냅니다. 브랜드, 홍보·법무팀, 언론사, 플랫폼을 위해.',
      blocks: [
        { title: '여섯 가지 조직화 신호', body: '동시 게시, 거의 같은 서사, 링크·미디어 공유, 계정 생성 급증, 채널을 넘나드는 증폭 사슬, 교대 근무 같은 게시 시간대.' },
        { title: '근거가 붙은 군집 점수', body: '조직화 그래프로 계정을 묶고, 군집마다 점수와 함께 그 뒤의 게시물, 시각, 일치한 문구를 보여줍니다.' },
        { title: '계정만, 생각은 보지 않음', body: '핸들과 채널만 키가 있는 별칭으로 다룹니다. 실제 신원도, 입장이나 의견도 기록하지 않습니다.' },
        { title: '가려진 인용문', body: '인용한 게시물은 사람이 읽기 전에 연락처, 웹 주소, 긴 숫자를 가립니다.' },
      ],
      note: '계정들이 함께 어떻게 움직이는지를 볼 뿐, 누가 무엇을 믿는지는 보지 않습니다.',
    },
  },
};
