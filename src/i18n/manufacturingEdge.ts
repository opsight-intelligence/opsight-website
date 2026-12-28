// Manufacturing page additions — /manufacturing, /ko/manufacturing (2026-12-28).
// Written against the opsight-manufacturing CHANGELOG (0.41.0 to 0.43.0): the
// read-only factory edge agent and its connectors, die casting and stamping
// beside injection molding, the Korean UI and the offline on-prem package.
// The connectors are tested on simulated machines and confirmed per plant,
// and the copy says so. Korean by the agent; needs a native read.

import type { CardSectionCopy } from './cardSection';
import type { MfgLocale } from './manufacturing';

export const manufacturingEdge: Record<MfgLocale, CardSectionCopy> = {
  en: {
    id: 'floor',
    heading: 'On the factory floor',
    lead: 'When a spreadsheet is not enough: a read-only agent beside the machines, and the whole stack on your own host.',
    blocks: [
      { title: 'Read-only edge agent', body: 'Reads the machines and sends cycle records outbound. It never writes to a machine and never listens on a port; write calls are refused by construction and a test checks for them.' },
      { title: 'Machine connectors', body: 'OPC-UA with the Euromap 77 tag map, Euromap 63 data files, MQTT Sparkplug B, MTConnect, Modbus TCP, Siemens S7 and Mitsubishi MC, each with its own register map.' },
      { title: 'Die casting and stamping', body: 'Die casting and stamping beside injection molding, each read in its own terms (shot, stroke, die) and with its own process parameters.' },
      { title: 'Korean UI', body: 'Every screen in Korean and English, Korean by default.' },
      { title: 'On-premises', body: 'An offline package for a factory host: a signed image bundle, a TLS proxy, install, upgrade, backup and restore, with the runbook in Korean and English.' },
    ],
    note: 'The connectors are tested against simulated machines and confirmed on each plant’s own equipment at installation.',
  },
  ko: {
    id: 'floor',
    heading: '공장 현장에서',
    lead: '엑셀로 부족할 때: 설비 옆의 읽기 전용 에이전트, 그리고 귀사 서버 위의 전체 시스템.',
    blocks: [
      { title: '읽기 전용 엣지 에이전트', body: '설비 데이터를 읽어 사이클 기록을 밖으로만 보냅니다. 설비에 쓰지 않고, 포트를 열고 기다리지도 않습니다. 쓰기 호출은 구조적으로 막혀 있고, 테스트가 이를 확인합니다.' },
      { title: '설비 커넥터', body: 'Euromap 77 태그 맵을 쓰는 OPC-UA, Euromap 63 데이터 파일, MQTT Sparkplug B, MTConnect, Modbus TCP, 지멘스 S7, 미쓰비시 MC. 설비마다 레지스터 맵을 따로 둡니다.' },
      { title: '다이캐스팅과 프레스', body: '사출 성형과 함께 다이캐스팅과 프레스 공정도 다루며, 공정마다 고유한 용어(샷, 스트로크, 금형)와 공정 변수로 읽습니다.' },
      { title: '한국어 화면', body: '모든 화면을 한국어와 영어로 제공하며, 기본은 한국어입니다.' },
      { title: '온프레미스', body: '인터넷이 끊긴 공장 서버용 설치 패키지: 서명된 이미지 묶음, TLS 프록시, 설치·업그레이드·백업·복구, 한국어·영어 운영 지침서.' },
    ],
    note: '커넥터는 모의 설비로 테스트했으며, 설치할 때 각 공장의 실제 설비에서 확인합니다.',
  },
};
