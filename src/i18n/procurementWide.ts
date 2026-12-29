// Procurement page additions — /procurement, /ko/procurement (2026-12-28).
// What the procurement line gained from 2026-12-22 on, written against the
// opsight-procurement CHANGELOG (0.94.0 to 0.100.0): foreign tender feeds with
// an OCDS export, and the rest of Korean procurement (contracts, change
// orders, negotiated contracts, pre-specifications, order plans, delivery
// requests, other portals) with the agency scorecards. Agencies stay unnamed on
// the site. Korean by the agent; needs a native read.

import type { CardSectionCopy } from './cardSection';
import type { ProcLocale } from './procurement';

export interface ProcurementWideCopy { foreign: CardSectionCopy; korea: CardSectionCopy }

export const procurementWide: Record<ProcLocale, ProcurementWideCopy> = {
  en: {
    foreign: {
      id: 'foreign',
      heading: 'Tenders abroad',
      lead: 'Public tenders from foreign buyers, in the same shape as the Korean record.',
      blocks: [
        { title: 'Foreign tender feeds', body: 'EU TED, SAM.gov, the UK’s Find a Tender, the World Bank and ADB, UNGM, Japan’s government procurement portal, Taiwan’s government e-procurement system and Turkey’s EKAP.' },
        { title: 'Matched to what you sell', body: 'Notices matched to product lines by CPV, UNSPSC and NAICS codes and keywords, with titles translated into English and Korean.' },
        { title: 'OCDS export', body: 'Korean and foreign notices as Open Contracting Data Standard releases for your own systems. A row missing a required field is left out, never shipped broken.' },
      ],
      note: 'Each foreign feed is confirmed against the live portal and switched on per customer.',
    },
    korea: {
      id: 'contracts',
      heading: 'The rest of Korean procurement',
      lead: 'After the notice and the award: the contract, its changes, and the buying around it.',
      blocks: [
        { title: 'Contracts and change orders', body: '계약 in every category, 공사 included, and every 변경계약 with its amount against the original and the previous one. A stored change is never overwritten.' },
        { title: 'Negotiated contracts', body: '수의계약, and a screen for an agency giving one vendor several negotiated contracts just under the ceiling within a short window: a question for the agency, not a finding.' },
        { title: 'Before the notice', body: '사전규격 and 발주계획, linked to the bid notices they turn into.' },
        { title: 'Delivery requests', body: '종합쇼핑몰 납품요구, with vendors identified by business number only.' },
        { title: 'Other portals', body: 'Notices from 국방전자조달, LH, 한전, KORAIL and K-water, and KISCON 건설업 registrations and 행정처분 for corporations.' },
        { title: 'Agency scorecards', body: 'Per agency: the share awarded without competition, the median winning rate and how concentrated its awards are, beside its integrity checks. Delivered to the agency or its auditor; on this site only as an anonymous distribution.' },
      ],
      note: 'These feeds are built and switched on source by source. The live figures on this page come from the nightly collection of notices, awards and bids.',
    },
  },
  ko: {
    foreign: {
      id: 'foreign',
      heading: '해외 입찰',
      lead: '해외 발주처의 공개 입찰을 국내 기록과 같은 형태로 모읍니다.',
      blocks: [
        { title: '해외 입찰 피드', body: 'EU TED, SAM.gov, 영국 Find a Tender, 세계은행과 아시아개발은행, UNGM, 일본 정부조달 포털, 대만 정부 전자조달, 튀르키예 EKAP.' },
        { title: '취급 품목에 맞춰', body: 'CPV, UNSPSC, NAICS 코드와 키워드로 제품군에 맞는 공고를 찾고, 제목은 한국어와 영어로 옮깁니다.' },
        { title: 'OCDS 내보내기', body: '국내외 공고를 개방형 계약 데이터 표준(OCDS) 형식으로 귀사 시스템에 넘깁니다. 필수 항목이 빠진 행은 깨진 채로 보내지 않고 뺍니다.' },
      ],
      note: '해외 피드는 실제 포털과 대조해 확인한 뒤 고객별로 켭니다.',
    },
    korea: {
      id: 'contracts',
      heading: '나머지 국내 조달',
      lead: '공고와 낙찰 이후의 계약, 그 변경, 그리고 그 주변의 구매까지.',
      blocks: [
        { title: '계약과 변경계약', body: '공사를 포함한 모든 분야의 계약, 그리고 변경계약마다 원계약과 직전 계약 대비 금액. 한 번 저장한 변경 이력은 덮어쓰지 않습니다.' },
        { title: '수의계약', body: '수의계약과 함께, 한 기관이 짧은 기간 안에 한 업체와 한도 바로 아래 금액의 수의계약을 여러 번 맺은 경우를 점검합니다. 기관에 던지는 질문이지 결론이 아닙니다.' },
        { title: '공고 이전', body: '사전규격과 발주계획을, 이후 나오는 입찰공고와 연결합니다.' },
        { title: '납품요구', body: '종합쇼핑몰 납품요구. 업체는 사업자등록번호로만 식별합니다.' },
        { title: '다른 포털', body: '국방전자조달, LH, 한전, 코레일, 수자원공사의 공고, 그리고 법인의 KISCON 건설업 등록과 행정처분.' },
        { title: '수요기관 성적표', body: '기관마다 경쟁 없이 낙찰된 비율, 낙찰률 중앙값, 낙찰 집중도를 청렴성 점검 결과와 나란히 보여줍니다. 해당 기관이나 감사 부서에 전달하며, 이 사이트에는 기관명 없는 분포로만 싣습니다.' },
      ],
      note: '이 피드들은 구축되어 있으며 출처별로 켭니다. 이 페이지의 실시간 수치는 매일 밤 수집하는 공고·낙찰·투찰 기록에서 나옵니다.',
    },
  },
};
