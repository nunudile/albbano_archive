/**
 * ============================================================================
 * TEAM ARCHIVE — 연도별 송년회 통합 데이터 파일 (data/archive-data.js)
 * ============================================================================
 * [저장 위치]
 *   archive-project/data/archive-data.js
 *   (archive.html 과 같은 폴더인 archive-project/archive-data.js 에 두어도 자동 인식)
 *
 * [섹션 자동 숨김 규칙]
 *   - themeImage: null 로 두면 상단 테마 이미지 없이 텍스트 헤더만 표시됩니다.
 *   - highlights, gameResults, artifacts, photos, links: 빈 배열([])로 두면
 *     해당 섹션 제목과 영역 전체가 화면에서 자동으로 생략됩니다.
 *
 * [다량 카드 세트(cardSet) 복수 운영 안내]
 *   - 한 연도의 artifacts 배열 안에 cardSet 항목을 여러 개(예: 정규 카드 세트 + 스페셜 프로모 세트)
 *     등록할 수 있으며, 각 항목을 클릭할 때마다 해당 세트의 전용 바인더 모달이 개별 실행됩니다.
 *   - 세트별로 폴더(cards/, promos/)와 공통 뒷면(commonBackSrc)을 분리해 관리할 수 있고,
 *     특정 프로모 카드만 뒷면 디자인이 다를 경우 metaByNumber(또는 cards 배열) 안의
 *     개별 backSrc 속성으로 해당 카드의 뒷면만 따로 지정할 수 있습니다.
 * ============================================================================
 */

const DEFAULT_TAB = 'latest';

const ARCHIVE_DATA = [
  // ==========================================================================
  // 1st year-end (2023)
  // ==========================================================================
  {
    id: '2023',
    tabLabel: '1st year-end(2023)',
    accentColor: '#ffffff',
    themeImage: {
      src: './assets/2023/theme.webp',
      alt: '2023 첫 번째 송년회 메인 테마',
      layout: 'banner',    // 'banner' | 'overlay' | 'poster'
      fit: 'cover',        // 'cover' | 'contain'
      position: 'center'   // 예: 'center', 'center top'
    },
    title: '1st Year-End Gathering',
    date: '2023. 12. 30 ~ 31',
    location: '더쿠다온',
    summary: 'M. 김시우, 김예지, 류동환, 박종문, 안예진, 이현종, 최민용, 최윤서 + α',

    highlights: [
      { label: '진행 프로그램', value: '오프닝 토크 및 연말 미니게임' },
      { label: '하이라이트', value: '첫 송년회 기념 시상 및 단체 촬영' }
    ],

    gameResults: [
      {
        title: '연말 종합 미니게임 결과',
        subtitle: '라운드 합산 점수 기준',
        winner: 'Player A',
        actionLink: null,
        columns: ['순위', '참가자', '합산 점수', '비고'],
        rows: [
          ['1위', 'Player A', '28 pt', '초대 우승'],
          ['2위', 'Player B', '24 pt', '-'],
          ['3위', 'Player C', '21 pt', '-']
        ]
      }
    ],

    artifacts: [
      // [단품 양면 제작물 예시]
      {
        title: '1st 송년회 기념 티켓',
        category: '기념 굿즈',
        badge: '1ST EDITION',
        code: '2023-01',
        ratio: 'landscape', // 'card' | 'square' | 'landscape' | 'portrait'
        fit: 'contain',
        src: './assets/2023/artifacts/ticket-front.webp',
        backSrc: './assets/2023/artifacts/ticket-back.webp',
        description: '첫 연말 모임 참석자에게 배부된 양면 기념 티켓 그래픽입니다.',
        specs: ['가로형 티켓', '양면 인쇄', '참석자 전원 배포'],
        downloadUrl: ''
      }
    ],

    photos: [
      { src: './assets/2024/photo-01.webp', caption: '2024 모임 스냅샷 1' },
      { src: './assets/2024/photo-02.webp', caption: '2024 모임 스냅샷 2' }
    ],

    links: []
  },

  // ==========================================================================
  // 2nd year-end (2025)
  // ==========================================================================
  {
    id: '2025',
    tabLabel: '2nd year-end(2025)',
    accentColor: '#d4af37',
    themeImage: {
      src: './assets/2025/theme.webp',
      alt: '2025 두 번째 송년회 메인 테마',
      layout: 'overlay',
      fit: 'cover',
      position: 'center'
    },
    title: '2nd Year-End Gathering',
    date: '2025. 12. 27 ~ 28',
    location: '루프탑 바베큐 홍대파티룸 언디파인 2호점',
    summary: 'M. 김예지, 박종문, 안예진, 양민영, 양종호, 이설균, 이현종, 주한찬, 진동범, 최민용, 최윤서',

    highlights: [
      { label: '진행 프로그램', value: '팀 대항전 및 경품 추첨 이벤트' },
      { label: '기념 굿즈 / 자료', value: '2025 커스텀 카드 세트 및 스페셜 프로모 카드 배포' }
    ],

    gameResults: [
      {
        title: '팀 대항 매치 결과표',
        subtitle: '총 3라운드 승점 합산',
        winner: 'TEAM GOLD',
        actionLink: null,
        columns: ['순위', '팀명', '1R', '2R', '3R', '총점'],
        rows: [
          { highlight: true, cells: ['1위', 'TEAM GOLD', '10', '15', '20', '45 pt'] },
          ['2위', 'TEAM BLACK', '15', '10', '12', '37 pt']
        ]
      }
    ],

    artifacts: [
      // [다량 카드 방식 B 예시] 파일명이 번호순이 아닐 때 cards 배열로 직접 나열하는 프로모 세트
      {
        title: '2025 스페셜 프로모 카드 세트',
        category: '프로모 카드',
        badge: '4 CARDS',
        code: 'PROMO-2025',
        ratio: 'card',
        src: './assets/2025/promos/promo-gold.webp',
        description: '파일명이 일련번호가 아닌 여러 장의 프로모 카드를 개별 지정해 바인더로 묶은 예시입니다.',
        specs: ['63 × 88mm', '총 4종', '바인더 · 슬라이드 · 줌 지원'],
        cardSet: {
          commonBackSrc: './assets/2025/promos/back.webp',
          cards: [
            { src: './assets/2025/promos/promo-gold.webp',     code: 'PR-01', name: '골드 엠블럼 프로모',      rarity: 'PROMO' },
            { src: './assets/2025/promos/promo-crimson.webp',  code: 'PR-02', name: '크림슨 크레스트 프로모',   rarity: 'SAR' },
            { src: './assets/2025/promos/promo-obsidian.webp', code: 'PR-03', name: '옵시디언 아트워크 프로모', rarity: 'SR' },
            { src: './assets/2025/promos/promo-silver.webp',   code: 'PR-04', name: '실버 아카이브 프로모',    rarity: 'AR' }
          ]
        }
      }
    ],

    photos: [
      { src: './assets/2025/photo-01.webp', caption: '2025 모임 스냅샷 1' },
      { src: './assets/2025/photo-02.webp', caption: '2025 모임 스냅샷 2' }
    ],

    links: []
  },

  // ==========================================================================
  // 3rd year-end (2026)
  // ==========================================================================
  {
    id: '2026',
    tabLabel: '3rd year-end(2026)',
    accentColor: '#e11d48',
    themeImage: {
      src: './assets/2026/theme.webp',
      alt: '2026 세 번째 송년회 메인 포스터',
      layout: 'poster',
      fit: 'cover',
      position: 'center'
    },
    title: '3rd Year-End Gathering',
    date: '2026. 12. 26 ~ 27',
    location: '게임파티룸 저스트컴 그랜드사당점',
    summary: 'M. 김시우, 김예지, 류동환, 서혜성, 안예진, 양민영, 양종호, 이설균, 이현종, 주한찬, 최민용, 최윤서',

    highlights: [
      { label: '메인 이벤트', value: '포인트 스코어 매치 및 카드 교환전' },
      { label: '배포 제작물', value: '정규 카드 컬렉션 · 스페셜 프로모 세트' }
    ],

    // data/archive-data.js 내 해당 연도(예: id: '2026')의 miniGames 배열
    miniGames: [
      {
        title: '미니게임 1 — 롤링페이퍼 퀴즈',
        buttonLabel: '롤링페이퍼 퀴즈 시작', // 송년회 페이지 버튼에 표시될 이름
        badge: 'GAME 1',              // 버튼 배지 및 게임 화면 상단 탭 이름
        timerSec: 0,                  // 제한시간 (게임마다 다르게 설정 가능, 0이면 OFF)
        inputMode: true,   // 기본 시작 모드 (true: 정답 입력 모드 / false: 바로 공개 모드)
        maxAttempts: 0,    // 오답 허용 횟수 (0 이면 무제한 재시도, 3 이면 3번 틀릴 시 자동 정답 공개)
        slideSet: {
          folder: './assets/2026/minigames/game1',
          totalSlides: 83,            // game1 폴더의 전체 이미지 장수
          introSlides: 2,             // 맨 앞 표지·룰 설명 장수 (없으면 0)
          outroSlides: 1,             // 맨 뒤 엔딩 슬라이드 장수 (없으면 0)
          singleSlides: [],           // 중간 1장짜리 구분 슬라이드 페이지 번호
          mode: 'qa-pair',            // [문제 -> 정답] 2장 1세트
          start: 1,
          prefix: '슬라이드',          // '001.webp' 형태면 prefix: '', pad: 3
          pad: 0,
          ext: 'webp',                 // 원본 PNG 그대로 넣었다면 'PNG'
          // 1번 문제부터 순서대로 정답 입력 ('|' 로 복수 인정 답안 구분)
          answers: [
            '예지 | 에지',
            '시우',
            '종문',
            '한찬',
            '민영',
            '예진',
            '동환 | 류동환',
            '종호',
            '민영',
            '율 | 율이',
            '한찬',
            '민용',
            '시우',
            '종문',
            '윤서',
            '윤서',
            '예지',
            '종호',
            '종호',
            '민영',
            '한찬',
            '설균',
            '윤서',
            '한찬',
            '종호',
            '율 | 율이',
            '설균',
            '조지 엘리엇 | 조지엘리엇',
            '현종',
            '율 | 율이',
            '시우',
            '한찬',
            '윤서',
            '설균',
            '설균',
            '종호',
            '현종',
            '시우 설균 | 시우설균',
            '윤서',
            '헤르만 헤세 | 헤르만헤세',
          ],
          // 선택 사항: 특정 문항에만 힌트나 코멘트를 추가하고 싶을 때 사용
//          metaByQuestion: {
//            1: { hint: '2D 횡스크롤 RPG', note: '현장에서 1초 만에 나온 문제' }
//          }
        }
      },
      {
        title: '니가 뭘 알아 퀴즈',
        buttonLabel: '니가 뭘 알아 퀴즈 시작',
        badge: 'GAME 2',
        timerSec: 0,
        inputMode: true,
        maxAttempts: 0,    // 오답 허용 횟수 (0 이면 무제한 재시도, 3 이면 3번 틀릴 시 자동 정답 공개)
        slideSet: {
          folder: './assets/2026/minigames/game2',
          totalSlides: 47,
          introSlides: 2,
          outroSlides: 1,
          singleSlides: [],
          mode: 'qa-pair',
          start: 1,
          prefix: '슬라이드',
          pad: 0,
          ext: 'webp',
          answers: [
            '1 | 1. | 1번 | 치라미',
            '4 | 4. | 4번 | 섀도볼',
            '1 | 1. | 1번 | 75196',
            '1 | 1. | 1번 | 마루엽',
            '4 | 4. | 4번 | 1월 4일',
            '2 | 2. | 2번 | 앞장벨',
            '2 | 2. | 2번 | 77.5 | 77.5%',
            '1 | 1. | 1번 | 최윤서',
            '1 | 1. | 1번 | 아이치',
            '2 | 2. | 2번',
            '3 | 3. | 3번',
            '3 | 3. | 3번 | 마작 | 작혼 | 작혼 리치 마작',
            '1 | 1. | 1번 | 백작 | 백작스타일 | 백작스타일 리피아',
            '3 | 3. | 3번 | 눈설왕',
            '2 | 2. | 2번 | 트릭컬',
            '3 | 3. | 3번',
            '1 | 1. | 1번',
            '4 | 4. | 4번 | 싸리용',
            '2 | 2. | 2번 | 김예지',
            '2 | 2. | 2번 | 편평 | 중층편평상피',
            '1 | 1. | 1번 | 99개월',
            '2 | 2. | 2번 | 신예은',
          ]
        }
      },
      {
        title: '포켓몬을 맞춰라 퀴즈',
        buttonLabel: '포켓몬을 맞춰라 퀴즈 시작',
        badge: 'GAME 3',
        timerSec: 0,                  // 예: 3번째 게임은 타이머 없이 진행할 경우 0
        inputMode: true,
        maxAttempts: 0,    // 오답 허용 횟수 (0 이면 무제한 재시도, 3 이면 3번 틀릴 시 자동 정답 공개)
        slideSet: {
          folder: './assets/2026/minigames/game3',
          totalSlides: 57,
          introSlides: 2,
          outroSlides: 1,
          singleSlides: [],
          mode: 'qa-pair',
          start: 1,
          prefix: '슬라이드',
          pad: 0,
          ext: 'webp',
          // answers 배열을 채우면 입력 모드로 열리고, 비워두면([]) 기존 클릭/Space 공개 모드로 열립니다.
          answers: [
            '나메일',
            '애프룡',
            '투구',
            '총어',
            '오케이징',
            '사나운버섯',
            '링곰',
            '볼케니온',
            '가디안',
            '디안시',
            '뜨아거',
            '다투곰',
            '비버통',
            '삼삼드래',
            '떨구새',
            '뽀뽀라',
            '무한다이노',
            '무쇠머리',
            '왕큰부리',
            '버드렉스',
            '미끄네일',
            '헌테일',
            '도나리',
            '씨카이저',
            '짜랑고우거',
            '조타구',
            '폴리곤',
          ]
        }
      }
    ],

    
    gameResults: [
      {
        title: '메인 포인트 매치 최종 결과',
        subtitle: '일반 카드(3점) · 특별 카드(5점) 교환 내역 및 최종 획득 점수 기준',
        winner: 'Player 01',
        actionLink: {
          label: '스코어보드 웹 툴 열기',
          url: './assets/2026/scoreboard.html'
        },
        columns: ['순위', '참가자', '총 획득 점수', '일반 카드 (3pt)', '특별 카드 (5pt)', '비고'],
        rows: [
          { highlight: true, cells: ['1위', 'Player 01', '43 pt', '4장', '6장', '최고 득점 우승'] },
          ['2위', 'Player 02', '38 pt', '6장', '4장', '-'],
          ['3위', 'Player 03', '34 pt', '3장', '5장', '-'],
          ['4위', 'Player 04', '29 pt', '3장', '4장', '-']
        ]
      }
    ],

    artifacts: [
      // [바인더 1] 정규 카드 컬렉션 (./assets/2026/cards/001.webp ~ 065.webp)
      {
        title: '2026 송년회 정규 카드 컬렉션',
        category: '카드',
        badge: '65 CARDS',
        code: 'ABN1',
        ratio: 'card',
        src: './assets/2026/cards/001.webp',
        description: '송년회 메인 카드 팩에 수록된 전체 정규 카드 컬렉션입니다. 클릭하면 정규 세트 바인더가 열립니다.',
        specs: ['63 × 88mm', '5mm 라운드 커팅', '총 65종', '바인더 · 슬라이드 · 300% 줌'],
        cardSet: {
          folder: './assets/2026/cards',
          count: 65,                               // 실제 정규 카드 총 장수로 변경
          start: 1,
          pad: 3,                                  // 001.webp ~ 065.webp
          prefix: '',
          ext: 'webp',
          commonBackSrc: './assets/2026/cards/back.webp',
          metaByNumber: {
            1: { name: '김예지', rarity: 'U' },
            2: { name: '인천장원영김예지', rarity: 'R' },
            3: { name: '대한민국인천장원영백지헌원하늘윈터수지최예나함은정조유리최유정김세정윤하설윤배이고윤정원이혜리신예은보아민주이로하우기미연유아뷰티풀김예지 ex', rarity: 'RR' },
            4: { name: '자체발광 김시우', rarity: 'C' },
            5: { name: '동환동환 프라임', rarity: 'C' },
            6: { name: '박종문', rarity: 'C' },
            7: { name: '타차둔나', rarity: 'C' },
            8: { name: '안예진', rarity: 'C' },
            9: { name: '양민영', rarity: 'C' },
            10: { name: '캡처닌자 양종호', rarity: 'C' },
            11: { name: '뇌절닌자 양종호', rarity: 'R' },
            12: { name: '루미르', rarity: 'C' },
            13: { name: '쭈잉', rarity: 'C' },
            14: { name: '프로리셀러 주한찬', rarity: 'C' },
            15: { name: '전도사 진동범', rarity: 'C' },
            16: { name: '최민용', rarity: 'C' },
            17: { name: '최보리 ex', rarity: 'RR' },
            18: { name: '최보리옹피쉬', rarity: 'C' },
            19: { name: '율', rarity: 'R' },
            20: { name: '풀마의 마스카나', rarity: 'R' },
            21: { name: '산소바의 로즈레이드 ex', rarity: 'RR' },
            22: { name: '종호의 더시마사리', rarity: 'U' },
            23: { name: '예지의 치라미', rarity: 'U' },
            24: { name: '예지의 치라치노 ex', rarity: 'RR' },
            25: { name: '예지의 괴력몬✨', rarity: 'S' },
            26: { name: '종문의 스이쿤', rarity: 'U' },
            27: { name: '종문의 앤테이', rarity: 'R' },
            28: { name: '민영의 뜨아거', rarity: 'U' },
            29: { name: '한찬의 대포무노', rarity: 'R' },
            30: { name: '예진의 팬텀 ex', rarity: 'RR' },
            31: { name: '설균의 이브이', rarity: 'R' },
            32: { name: '누군가의 컬렉션북', rarity: 'U' },
            33: { name: '콜라보 음료', rarity: 'U' },
            34: { name: '알빠몬 카드팩', rarity: 'U' },
            35: { name: '두쫀쿠', rarity: 'U' },
            36: { name: '그 남자의 XX인형', rarity: 'U' },
            37: { name: '홍성 딸기', rarity: 'U' },
            38: { name: '알빠노의 더미데이터', rarity: 'U' },
            39: { name: '삐쨜', rarity: 'U' },
            40: { name: '풀마', rarity: 'U' },
            41: { name: '산소바', rarity: 'U' },
            42: { name: '최보리', rarity: 'U' },
            43: { name: '쵸', rarity: 'U' },
            44: { name: '누누', rarity: 'U' },
            45: { name: '예지의 연습실', rarity: 'U' },
            46: { name: '종호의 학원', rarity: 'U' },
            47: { name: '한찬의 별장', rarity: 'U' },
            48: { name: '본가스시(천호점)', rarity: 'U' },
            49: { name: '율이의 김예지', rarity: 'AR' },
            50: { name: '설균의 포니', rarity: 'AR' },
            51: { name: '현종의 들이', rarity: 'AR' },
            52: { name: '민영의 슘슘', rarity: 'AR' },
            53: { name: '유료재화', rarity: 'SR' },
            54: { name: '시우&설균 태그팀', rarity: 'SR' },
            55: { name: '낸시', rarity: 'SR' },
            56: { name: '풀마의 리피아 ex', rarity: 'SAR' },
            57: { name: '보리의 비버통 ex', rarity: 'SAR' },
            58: { name: '민영의 라우드본 ex', rarity: 'SAR' },
            59: { name: 'Mr. 싸 ex', rarity: 'SAR' },
            60: { name: '이단심문관 진동범 ex', rarity: 'SAR' },
            61: { name: '김예지 ex', rarity: 'UR' },
            62: { name: '팀 알빠노', rarity: 'UR' },
            63: { name: '기본 🔥에너지', rarity: 'C' },
            64: { name: '기본 🌀에너지', rarity: 'C' },
            65: { name: '기본 🍀에너지', rarity: 'C' },
          }
        }
      },

      // [바인더 2] 스페셜 프로모 카드 세트 (./assets/2026/promos/001.webp ~ 009.webp)
      // ※ 정규 카드와 같은 필터 탭에 묶고 싶다면 category 를 '카드'로 맞추세요.
      {
        title: '2026 스페셜 프로모션 카드 세트',
        category: '프로모 카드',
        badge: '9 CARDS',
        code: 'PROMO',
        ratio: 'card',
        src: './assets/2026/promos/001.webp',
        description: '별도 프로모 팩 및 스페셜 에디션으로 제작된 프로모션 카드 모음입니다. 클릭하면 프로모 전용 바인더가 열립니다.',
        specs: ['63 × 88mm', '5mm 라운드 커팅', '전용 뒷면 적용', '바인더 · 슬라이드 · 300% 줌'],
        cardSet: {
          folder: './assets/2026/promos',          // 프로모 카드 전용 폴더 분리
          count: 9,                                // 실제 스페셜 프로모 카드 총 장수로 변경
          start: 1,
          pad: 3,                                  // 001.webp ~ 009.webp
          prefix: '',
          ext: 'webp',
          commonBackSrc: './assets/2026/promos/back.webp', // 프로모 세트 공통 뒷면
          metaByNumber: {
            1: { name: '풀마의 리피아 ex'},
            2: { name: '풀마의 리피아 ex'},
            3: { name: '과거의 최민용 ex'},
            4: { name: '눈물그렁그렁 스이쿤'},
            5: { name: '비광 김예지'},
            6: { name: '이게진짜일리가없어!'},
            7: { name: '팀 알빠노'},
            8: { name: '김예지 ex'},
            9: { name: '김예지 ex'},
          }
        }
      },

      // [패키지 굿즈]
//      {
//        title: '부스터 타워 패키지 박스',
//        category: '패키지',
//        badge: 'PACKAGE',
//        code: 'PKG-2026',
//        ratio: 'square',
//        src: './assets/2026/artifacts/package-box.webp',
//        description: '카드 팩 수납 및 현장 개봉 이벤트를 위해 설계한 전용 박스 패키지입니다.',
//        specs: ['커스텀 전개도', '상단 지퍼 개봉형'],
//        downloadUrl: ''
//      },

      // [가로형 ID 카드]
//      {
//        title: '팀 멤버십 ID 카드',
//        category: 'ID 카드',
//        badge: 'MEMBER',
//        code: 'ID-2026',
//        ratio: 'landscape',
//        src: './assets/2026/artifacts/member-id.webp',
//        description: '바코드 및 고유 식별 번호가 인쇄된 팀 멤버십 ID 카드입니다.',
//        specs: ['가로형 레이아웃', '개별 코드 부여']
//      }
    ],

    photos: [
//      { src: './assets/2026/photos/photo-01.webp', caption: '캡션' },
//      { src: './assets/2026/photos/photo-02.webp', caption: '캡션' },      
      // 구글 드라이브 동영상 (복사한 공유 링크 그대로 입력)
//        {
//          src: 'https://drive.google.com/file/d/여기에_드라이브_공유링크_붙여넣기/view?usp=sharing',
//          caption: '2026 송년회 현장 스케치 영상',
//          thumb: '',      // 선택 사항: './assets/2026/videos/video-thumb.webp' 등 직접 만든 썸네일이 있을 때만 입력
//          ratio: '16:9'   // 가로 영상은 '16:9'(기본값), 스마트폰 세로 영상은 '9:16'
//        }
    ],

    // data/archive-data.js 내 원하는 연도 객체 안에 선택적으로 추가
  photoSet: {
    folder: './assets/2026/photos/', // 스냅샷 전용 폴더 경로
    prefix: 'photo-',               // 파일명 접두사 (파일명이 01.webp 형태면 '' 입력)
    count: 12,                      // 총 사진 장수 (photo-01.webp ~ photo-12.webp 자동 연결)
    start: 1,                       // 시작 번호
    pad: 2,                         // 숫자 자릿수 (2 -> 01, 3 -> 001)
    ext: 'webp',                    // 파일 확장자 ('webp', 'jpg', 'png')
    defaultCaption: '2026 송년회 현장 스냅샷', // 기본 캡션 (생략 시 캡션 비움)
  // 특정 번호 사진에만 개별 설명을 달고 싶을 때 선택 입력
  captionsByNumber: {
    1: '레크리에이션 시작',
    2: '퀴즈 타임',
    3: '포스터 증정',
    4: '점수 집계중',
    5: '저녁시간',
    6: '저녁메뉴',
    7: '카드박스',
    8: '포켓몬 퀴즈 1',
    9: '포켓몬 퀴즈 2',
    10: '포켓몬 퀴즈 3',
    11: '김예지 콜렉션',
    12: '예지의 괴력몬',
  }
},
    
    links: [
      // { label: '2026 송년회 전체 작업물 안내 PDF', url: './assets/2026/readme.pdf' }
    ]
  }

  /* ==========================================================================
   * [추후 연도 추가용 템플릿] 내년에 아래 주석(/* ~ * /)을 풀고 맨 앞 쉼표(,)를 유지한 채 채워 넣으세요.
   * ==========================================================================
  ,{
    id: '2027',
    tabLabel: '4th year-end(2027)',
    accentColor: '#ffffff',
    themeImage: {
      src: './assets/2027/theme.webp',
      alt: '2027 네 번째 송년회 메인 테마',
      layout: 'banner',
      fit: 'cover',
      position: 'center'
    },
    title: '4th Year-End Gathering',
    date: '2027. 12.',
    location: '장소 정보 입력',
    summary: '네 번째 송년회 요약을 입력하세요.',
    highlights: [],
    gameResults: [],
    artifacts: [],
    photos: [],
    links: []
  }
  */
];
