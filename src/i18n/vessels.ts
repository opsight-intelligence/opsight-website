// Vessel intelligence page copy — /vessels, /ko/vessels (2026-12-28).
// Written against the opsight-vessels 0.2.0 README and CHANGELOG: public AIS
// and the Korean port-call and coastal traffic data, the Korea and Turkey
// theatres, detectors as released, vessels and companies only. Kept to
// sanctions evasion and suspicious routes; this page carries no tie to any
// other line's intelligence. No figure: the engine publishes none yet.
// Korean written by the agent; needs a native read.

import type { LineCopy, LineLocale } from './lineTypes';

export const vessels: Record<LineLocale, LineCopy> = {
  en: {
    title: 'Vessel Intelligence — Opsight',
    description:
      'Vessel intelligence from public AIS and port-call data: dark periods in watch zones, identity and flag swaps, loitering and ship-to-ship meetings, tracks that touch sanctioned vessels and suspicious routes. Vessels and companies only, every detection with its evidence.',
    hero: {
      eyebrow: 'Opsight Noa · Vessel intelligence',
      title: 'Sanctions evasion at sea, read from public data.',
      lead: 'Public AIS broadcasts and the Korean port-call record, read by detectors that each say exactly why they fired: a vessel that goes dark in a watch zone, an IMO that changes name or flag, two ships meeting where there is no port, a track that touches a listed vessel.',
      primary: 'Ask for a sample detection',
      secondary: 'What it detects',
    },
    flow: {
      heading: 'How a detection is made',
      lead: 'Four steps, each one you can check.',
      steps: [
        { title: 'Collect', body: 'Public AIS broadcasts over the watched seas, the port-call and coastal traffic data the Ministry of Oceans and Fisheries publishes on the public data portal, and its public historical AIS files.' },
        { title: 'Detect', body: 'Detectors with named thresholds and the reasoning written beside each one. The same input always gives the same detection.' },
        { title: 'Grade', body: 'A meeting at an ordinary anchorage starts low. A tanker meeting at sea rises when an oil-terminal visit, a dark period or a sanctions match corroborates it.' },
        { title: 'Publish', body: 'Only the detection leaves, with its evidence: fix times, positions, port calls and list entries. Raw positions are never published or resold.' },
      ],
    },
    signals: {
      heading: 'What it detects',
      lead: 'Each signal is a lead for an analyst, worded neutrally. None is a verdict.',
      blocks: [
        { title: 'Dark periods in watch zones', body: 'Six hours or more of silence after a fix in a watch area or near a hotspot, with the vessel reappearing far away. Silences at berth, at anchor or in thin-coverage water do not count.' },
        { title: 'Identity, flag and name swaps', body: 'A name, callsign or IMO that changes on one transponder, or an IMO number that moves to another transponder: a flag change when the country code differs.' },
        { title: 'Loitering and ship-to-ship meetings', body: 'Two vessels within 500 metres, both nearly stopped, outside any port for an hour or more. In the known transfer areas, a tanker or a recent oil-terminal visit weighs in.' },
        { title: 'Tracks that touch sanctioned vessels', body: 'A broadcast IMO or MMSI equal to one a sanctions list states, or a broadcast name equal to a listed vessel’s name or alias, kept as a lead to confirm.' },
        { title: 'Spoofed positions', body: 'Fixes that would need more than 50 knots between them, one MMSI alternating between places far apart, or a position on land.' },
        { title: 'Suspicious routes', body: 'A declared previous port the AIS track contradicts, a long silence before arrival, an arrival from a flagged origin, or a long transit between regions with no port call on the way.' },
        { title: 'Coastal traffic shifts', body: 'A coastal zone whose daily vessel count leaves its four-week baseline by a wide margin.' },
      ],
    },
    sources: {
      heading: 'Theatres and sources',
      lead: 'Two theatres, each with its own watch areas, hotspots and ports.',
      items: [
        { title: 'Korea', body: 'Korea Bay and the Nampo approaches, the Yellow Sea off Shandong and the East China Sea, with ship-to-ship transfers as the focus and North Korean ports among the flagged origins. Korean port calls are checked against the AIS track.' },
        { title: 'Turkey', body: 'The Sea of Marmara, the Bosphorus and Dardanelles approaches, the northern Black Sea and the eastern Mediterranean coast, with the Russian and Iranian shadow fleet and ship-to-ship oil transfers as the focus.' },
        { title: 'Public sources only', body: 'Public AIS broadcasts and free public government data. No restricted registry, no port-system login, no paid satellite feed.' },
        { title: 'Sanctions lists', body: 'OFAC and OpenSanctions vessel entries, with the IMO and MMSI numbers OFAC states in its remarks. Entries for individuals are dropped when the lists load, so they can never match.' },
      ],
    },
    rules: {
      heading: 'The line it keeps',
      items: [
        'Vessels and companies only. No crew, master, owner-person or passenger data is read or kept.',
        'Detections only. Raw positions stay in the store and are never published or resold.',
        'Leads, not verdicts. AIS can be missing, wrong or spoofed, so every detection carries its evidence.',
        'No demo data in a delivery: a run that names test or synthetic data is refused whole.',
      ],
    },
    today: {
      heading: 'What is true today',
      items: [
        'The detectors, the port-call checks and the sanctions matching are built and tested. Collection is switched on per engagement; it is not on a nightly schedule yet.',
        'Public terrestrial AIS is thin in parts of Korean waters, so the Korea theatre leans on the port-call and coastal traffic data.',
        'Nothing on this page is a customer result.',
      ],
    },
    contact: {
      heading: 'Ask for a sample',
      lead: 'Name a theatre or a list of vessels. The first conversation starts with a sample detection and its evidence.',
      button: 'Vessel intelligence sample',
    },
  },
  ko: {
    title: '선박 인텔리전스 — Opsight',
    description:
      '공개 AIS와 입출항 데이터로 보는 선박 인텔리전스: 감시 해역의 신호 단절, 선명·선적 변경, 해상 배회와 선박 간 접선, 제재 선박과 겹치는 항적, 의심 항로. 선박과 회사만 다루며, 모든 탐지에 근거를 붙입니다.',
    hero: {
      eyebrow: '옵사이트 노아 · 선박 인텔리전스',
      title: '해상 제재 회피, 공개 데이터로 읽습니다.',
      lead: '공개 AIS 신호와 국내 선박 입출항 기록을, 왜 걸렸는지 그대로 설명하는 탐지기로 읽습니다. 감시 해역에서 신호를 끈 선박, 선명이나 선적이 바뀐 IMO, 항구가 없는 바다에서 만난 두 척, 제재 명단 선박과 겹친 항적.',
      primary: '샘플 탐지 요청',
      secondary: '탐지 항목 보기',
    },
    flow: {
      heading: '탐지는 이렇게 만들어집니다',
      lead: '네 단계, 단계마다 직접 확인할 수 있습니다.',
      steps: [
        { title: '수집', body: '감시 해역의 공개 AIS 신호, 해양수산부가 공공데이터포털에 공개하는 선박 입출항 정보와 연안 해역별 통항량, 그리고 공개된 과거 AIS 자료.' },
        { title: '탐지', body: '임계값마다 이름과 근거가 적힌 탐지기. 같은 입력이면 언제나 같은 탐지가 나옵니다.' },
        { title: '등급', body: '일반 묘박지에서의 접선은 낮은 등급에서 시작합니다. 해상의 유조선 접선은 원유 터미널 기항, 신호 단절, 제재 명단 일치가 뒷받침할 때 등급이 오릅니다.' },
        { title: '발행', body: '밖으로 나가는 것은 탐지 결과와 그 근거뿐입니다. 수신 시각, 위치, 입출항 기록, 명단 항목. 원본 위치 데이터는 공개하거나 재판매하지 않습니다.' },
      ],
    },
    signals: {
      heading: '탐지 항목',
      lead: '모든 신호는 분석가를 위한 단서이며 중립적으로 기술합니다. 어떤 것도 판정이 아닙니다.',
      blocks: [
        { title: '감시 해역의 신호 단절', body: '감시 구역이나 요주의 지점 부근에서 수신된 뒤 6시간 이상 신호가 끊기고, 멀리 떨어진 곳에서 다시 나타난 경우. 접안·정박 중이거나 수신이 원래 약한 해역의 공백은 세지 않습니다.' },
        { title: '선명·선적·식별번호 변경', body: '하나의 송수신기에서 선명, 호출부호, IMO가 바뀌거나, 같은 IMO 번호가 다른 송수신기로 옮겨 간 경우. 국가 코드가 다르면 선적 변경으로 봅니다.' },
        { title: '해상 배회와 선박 간 접선', body: '두 선박이 500미터 이내에서 거의 멈춘 채 항구 밖에서 한 시간 이상 머문 경우. 알려진 환적 해역에서는 유조선 여부와 최근 원유 터미널 기항 이력을 함께 봅니다.' },
        { title: '제재 선박과 겹치는 항적', body: '송신된 IMO나 MMSI가 제재 명단에 적힌 번호와 같거나, 송신된 선명이 명단 선박의 이름·별칭과 같은 경우. 이름 일치는 확인이 필요한 단서로 남깁니다.' },
        { title: '위치 조작', body: '두 지점 사이를 50노트 넘게 달려야 하는 수신 기록, 멀리 떨어진 두 곳을 오가는 하나의 MMSI, 육지 위의 위치.' },
        { title: '의심 항로', body: '신고한 직전 기항지와 맞지 않는 AIS 항적, 입항 전의 긴 신호 공백, 요주의 출발지에서의 입항, 기항 없이 해역을 가로지른 장거리 항해.' },
        { title: '연안 통항량 변화', body: '연안 해역의 하루 통항 척수가 최근 4주 기준선을 크게 벗어난 경우.' },
      ],
    },
    sources: {
      heading: '감시 해역과 출처',
      lead: '두 개의 해역, 해역마다 감시 구역과 요주의 지점, 항구를 따로 둡니다.',
      items: [
        { title: '한국', body: '서한만과 남포 접근 수역, 산둥 앞 황해, 동중국해. 선박 간 환적을 중점으로 보며, 북한 항구를 요주의 출발지에 포함합니다. 국내 입출항 기록은 AIS 항적과 대조합니다.' },
        { title: '튀르키예', body: '마르마라해, 보스포루스·다르다넬스 접근 수역, 흑해 북부, 동지중해 연안. 러시아·이란 그림자 선단과 선박 간 원유 환적을 중점으로 봅니다.' },
        { title: '공개 출처만', body: '공개 AIS 신호와 무료 공공 데이터만 씁니다. 비공개 등록부, 항만 시스템 로그인, 유료 위성 AIS는 쓰지 않습니다.' },
        { title: '제재 명단', body: 'OFAC과 OpenSanctions의 선박 항목, 그리고 OFAC이 비고란에 적은 IMO·MMSI 번호. 개인 항목은 명단을 불러올 때 제외하므로 일치할 수 없습니다.' },
      ],
    },
    rules: {
      heading: '지키는 선',
      items: [
        '선박과 회사만 다룹니다. 선원, 선장, 개인 선주, 승객 정보는 읽지도 보관하지도 않습니다.',
        '탐지 결과만 나갑니다. 원본 위치 데이터는 저장소에 남고 공개하거나 재판매하지 않습니다.',
        '판정이 아니라 단서입니다. AIS는 빠지거나 틀리거나 조작될 수 있으므로, 모든 탐지에 근거를 붙입니다.',
        '전달물에 데모 데이터는 없습니다. 테스트나 합성 데이터가 섞인 실행은 통째로 거부합니다.',
      ],
    },
    today: {
      heading: '오늘 기준으로 사실인 것',
      items: [
        '탐지기, 입출항 대조, 제재 명단 대조는 구축과 테스트를 마쳤습니다. 수집은 계약별로 켜며, 아직 매일 밤 정기 실행은 아닙니다.',
        '국내 일부 해역은 공개 지상 AIS 수신이 약해, 한국 해역은 입출항 기록과 연안 통항량에 더 기댑니다.',
        '이 페이지의 어떤 것도 고객 결과가 아닙니다.',
      ],
    },
    contact: {
      heading: '샘플 요청',
      lead: '해역이나 선박 목록을 알려주세요. 첫 상담은 샘플 탐지 한 건과 그 근거로 시작합니다.',
      button: '선박 인텔리전스 샘플',
    },
  },
};
