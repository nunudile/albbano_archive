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
 * [주요 설정값 요약]
 *   - DEFAULT_TAB       : 'latest'(최신 연도) | 'first'(첫 연도) | 특정 id('2026' 등)
 *   - themeImage.layout : 'banner'(상단 와이드 분리) | 'overlay'(배경 위 텍스트 중첩) | 'poster'(좌측 세로형 분할)
 *   - themeImage.fit    : 'cover'(프레임 채움) | 'contain'(잘림 없이 원본 비율 전체 표시)
 *   - artifacts.ratio   : 'card'(63:88 표준 카드) | 'square'(1:1) | 'landscape'(16:10) | 'portrait'(3:4)
 *   - artifacts.cardSet : 다량 카드 바인더 · 슬라이드 · 300% 확대 모달 활성화
 *       · 방식 A (폴더 번호 자동 매핑): folder + count (+ start, pad, prefix, ext, commonBackSrc, metaByNumber)
 *       · 방식 B (개별 파일 직접 나열): cards 배열 (+ commonBackSrc)
 * ============================================================================
 */

const DEFAULT_TAB = 'latest';

const ARCHIVE_DATA = [
  // ==========================================================================
  // 1st year-end (2024)
  // ==========================================================================
  {
    id: '2024',
    tabLabel: '1st year-end(2024)',
    accentColor: '#ffffff',
    themeImage: {
      src: './assets/2024/theme.webp',
      alt: '2024 첫 번째 송년회 메인 테마',
      layout: 'banner',    // 'banner' | 'overlay' | 'poster'
      fit: 'cover',        // 'cover' | 'contain'
      position: 'center'   // 예: 'center', 'center top'
    },
    title: '1st Year-End Gathering',
    date: '2024. 12.',
    location: '장소 정보 입력',
    summary: '첫 번째 송년회 모임의 전체 분위기나 간단한 한 줄 요약을 적는 영역입니다.',

    highlights: [
      { label: '진행 프로그램', value: '오프닝 토크 및 연말 미니게임' },
      { label: '하이라이트', value: '첫 송년회 기념 시상 및 단체 촬영' }
    ],

    gameResults: [
      {
        title: '연말 종합 미니게임 결과',
        subtitle: '라운드 합산 점수 기준',
        winner: 'Player A',
        actionLink: null, // 관련 웹 도구가 있을 때만 { label: '...', url: '...' } 입력
        columns: ['순위', '참가자', '합산 점수', '비고'],
        rows: [
          // 첫 번째 칸이 '1위' 또는 'WINNER'이면 별도 설정 없이도 자동 강조됩니다.
          ['1위', 'Player A', '28 pt', '초대 우승'],
          ['2위', 'Player B', '24 pt', '-'],
          ['3위', 'Player C', '21 pt', '-']
        ]
      }
    ],

    artifacts: [
      {
        title: '1st 송년회 기념 티켓',
        category: '기념 굿즈',
        badge: '1ST EDITION',
        code: '2024-01',
        ratio: 'landscape', // 'card' | 'square' | 'landscape' | 'portrait'
        fit: 'contain',
        src: './assets/2024/artifacts/ticket-front.webp',
        backSrc: './assets/2024/artifacts/ticket-back.webp', // 단품 뒷면이 없으면 '' 또는 생략
        description: '첫 연말 모임 참석자에게 배부된 양면 기념 티켓 그래픽입니다.',
        specs: ['가로형 티켓', '양면 인쇄', '참석자 전원 배포'],
        downloadUrl: '' // 배포용 원본 PDF/ZIP 등이 있을 때 경로 입력
      }
    ],

    photos: [
      { src: './assets/2024/photo-01.webp', caption: '2024 모임 스냅샷 1' },
      { src: './assets/2024/photo-02.webp', caption: '2024 모임 스냅샷 2' }
    ],

    links: [
      // 필요한 외부 링크나 문서가 있을 때 주석 해제 후 사용 (비워두면 섹션 숨김)
      // { label: '2024 행사 안내문 PDF 보기', url: './assets/2024/guide.pdf' }
    ]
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
    date: '2025. 12.',
    location: '장소 정보 입력',
    summary: '두 번째 송년회 모임 요약 및 이벤트·제작물 기록을 작성하는 영역입니다.',

    highlights: [
      { label: '진행 프로그램', value: '팀 대항전 및 경품 추첨 이벤트' },
      { label: '기념 굿즈 / 자료', value: '2025 커스텀 카드 세트 및 기념 프로모션 카드 배포' }
    ],

    gameResults: [
      {
        title: '팀 대항 매치 결과표',
        subtitle: '총 3라운드 승점 합산',
        winner: 'TEAM GOLD',
        actionLink: null,
        columns: ['순위', '팀명', '1R', '2R', '3R', '총점'],
        rows: [
          // { highlight: true, cells: [...] } 형식으로 원하는 행을 직접 강조할 수도 있습니다.
          { highlight: true, cells: ['1위', 'TEAM GOLD', '10', '15', '20', '45 pt'] },
          ['2위', 'TEAM BLACK', '15', '10', '12', '37 pt']
        ]
      }
    ],

    artifacts: [
      // [다량 카드 예시 - 방식 B] 파일명이 자유로운 카드를 cards 배열에 직접 나열하는 방식
      {
        title: '2025 스페셜 미니 카드 세트',
        category: '카드',
        badge: '4 CARDS',
        code: 'SET-2025',
        ratio: 'card',
        src: './assets/2025/cards/card-gold.webp', // 메인 목록에 보일 대표 표지 이미지
        description: '파일명이 일련번호가 아닌 카드들을 개별 지정해 바인더 뷰어로 묶은 예시입니다.',
        specs: ['63 × 88mm', '총 4종', '바인더 · 슬라이드 · 줌 지원'],
        cardSet: {
          commonBackSrc: './assets/2025/cards/back.webp',
          cards: [
            { src: './assets/2025/cards/card-gold.webp',     code: 'PR-01', name: '골드 엠블럼 카드',    rarity: 'SAR' },
            { src: './assets/2025/cards/card-crimson.webp',  code: 'PR-02', name: '크림슨 크레스트 카드', rarity: 'SR' },
            { src: './assets/2025/cards/card-obsidian.webp', code: 'PR-03', name: '옵시디언 아트워크 카드', rarity: 'AR' },
            { src: './assets/2025/cards/card-silver.webp',   code: 'PR-04', name: '실버 아카이브 카드',  rarity: 'R' }
          ]
        }
      },
      // [단품 양면 카드 예시] 메인 카드 목록에서 바로 앞·뒷면 전환 버튼 사용
      {
        title: '2025 우승팀 기념 프로모션 카드',
        category: '기념 굿즈',
        badge: 'PROMO',
        code: 'WIN-2025',
        ratio: 'card',
        src: './assets/2025/artifacts/promo-front.webp',
        backSrc: './assets/2025/artifacts/promo-back.webp',
        description: '팀 대항전 우승 멤버에게 별도 증정된 단품 양면 기념 카드입니다.',
        specs: ['63 × 88mm', '양면 디자인', '우승팀 한정']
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
    date: '2026. 12.',
    location: '장소 정보 입력',
    summary: '세 번째 송년회 모임의 게임 스코어 기록과 전체 카드 컬렉션, 패키지·ID 카드 제작물을 아카이빙하는 영역입니다.',

    highlights: [
      { label: '메인 이벤트', value: '포인트 스코어 매치 및 카드 교환전' },
      { label: '배포 제작물', value: '스페셜 카드 컬렉션 · 부스터 타워 패키지 · 멤버십 ID 카드' }
    ],

    gameResults: [
      {
        title: '메인 포인트 매치 최종 결과',
        subtitle: '일반 카드(3점) · 특별 카드(5점) 교환 내역 및 최종 획득 점수 기준',
        winner: 'Player 01',
        // 현장에서 사용한 독립 실행형 HTML 도구가 있다면 연결 (없으면 null)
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
      // [다량 카드 예시 - 방식 A] 폴더 내 일련번호(001.webp ~ 024.webp) 자동 매핑 방식
      {
        title: '2026 송년회 스페셜 카드 컬렉션',
        category: '카드',
        badge: '24 CARDS',
        code: 'SET-2026',
        ratio: 'card',
        src: './assets/2026/cards/001.webp', // 메인 화면 대표 표지 (생략 시 1번 카드 자동 사용)
        description: '클릭하면 전체 카드를 한눈에 모아 보거나(바인더), 방향키로 넘겨보고 최대 300%까지 확대해 볼 수 있습니다.',
        specs: ['63 × 88mm', '5mm 라운드 커팅', '총 24종', '바인더 · 슬라이드 · 300% 줌'],
        cardSet: {
          folder: './assets/2026/cards',           // 카드 이미지 폴더 경로
          count: 24,                               // 총 카드 장수 (001 ~ 024 자동 연결)
          start: 1,                                // 시작 번호 (기본값 1)
          pad: 3,                                  // 숫자 자릿수 (3 -> 001, 2 -> 01, 0 -> 1)
          prefix: '',                              // 파일명 접두사 (예: 'card-' 입력 시 card-001.webp)
          ext: 'webp',                             // 확장자 ('webp', 'png', 'jpg')
          commonBackSrc: './assets/2026/cards/back.webp', // 모든 카드 공통 뒷면 (없으면 '')
          // 특정 번호 카드에만 이름·레어도·개별 뒷면 등을 부여하고 싶을 때 선택 입력 (나머지는 NO. 005 형태로 자동 생성)
          metaByNumber: {
            1: { code: 'COL-001', name: '오프닝 키 비주얼 카드', rarity: 'SAR' },
            2: { code: 'COL-002', name: '스페셜 기념 카드 A',   rarity: 'SR' },
            3: { code: 'COL-003', name: '스페셜 기념 카드 B',   rarity: 'SR' },
            4: { code: 'COL-004', name: '이벤트 일러스트 카드', rarity: 'AR' }
          }
        }
      },
      // [단품 양면 카드 예시]
      {
        title: '2026 스페셜 프로모션 카드 (단품)',
        category: '카드',
        badge: 'SAR',
        code: 'PR-2026',
        ratio: 'card',
        src: './assets/2026/artifacts/promo-01-front.webp',
        backSrc: './assets/2026/artifacts/promo-01-back.webp',
        description: '전용 뒷면 아트워크가 별도로 적용된 단품 스페셜 카드입니다.',
        specs: ['63 × 88mm', '5mm 라운드 커팅', '전용 뒷면 인쇄']
      },
      // [패키지 굿즈 예시]
      {
        title: '부스터 타워 패키지 박스',
        category: '패키지',
        badge: 'PACKAGE',
        code: 'PKG-2026',
        ratio: 'square',
        src: './assets/2026/artifacts/package-box.webp',
        description: '카드 팩 수납 및 현장 개봉 이벤트를 위해 설계한 전용 박스 패키지입니다.',
        specs: ['커스텀 전개도', '상단 지퍼 개봉형'],
        downloadUrl: '' // 예: './assets/2026/artifacts/package-dieline.pdf'
      },
      // [가로형 ID 카드 예시]
      {
        title: '팀 멤버십 ID 카드',
        category: 'ID 카드',
        badge: 'MEMBER',
        code: 'ID-2026',
        ratio: 'landscape',
        src: './assets/2026/artifacts/member-id.webp',
        description: '바코드 및 고유 식별 번호가 인쇄된 팀 멤버십 ID 카드입니다.',
        specs: ['가로형 레이아웃', '개별 코드 부여']
      }
    ],

    photos: [
      { src: './assets/2026/photo-01.webp', caption: '2026 모임 스냅샷 1' },
      { src: './assets/2026/photo-02.webp', caption: '2026 모임 스냅샷 2' }
    ],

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
