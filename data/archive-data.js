// 첫 진입 시 기본 활성화 탭: 'latest'(최신 연도), 'first'(첫 연도), 또는 특정 id('2026' 등)
const DEFAULT_TAB = 'latest';

const ARCHIVE_DATA = [
  {
    id: '2024',
    tabLabel: '1st year-end(2024)',
    accentColor: '#ffffff',
    themeImage: {
      src: './assets/2024/theme.webp',
      alt: '2024 첫 번째 송년회 메인 테마',
      layout: 'banner',
      fit: 'cover',
      position: 'center'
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
        columns: ['순위', '참가자', '합산 점수', '비고'],
        rows: [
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
        ratio: 'landscape',
        src: './assets/2024/artifacts/ticket.webp',
        description: '첫 연말 모임 참석자에게 배부된 기념 티켓 그래픽입니다.',
        specs: ['가로형 티켓', '참석자 전원 배포']
      }
    ],
    photos: [
      { src: './assets/2024/photo-01.webp', caption: '2024 모임 스냅샷 1' },
      { src: './assets/2024/photo-02.webp', caption: '2024 모임 스냅샷 2' }
    ],
    links: []
  },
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
    summary: '두 번째 송년회 모임 요약 및 기록을 작성하는 영역입니다.',
    highlights: [
      { label: '진행 프로그램', value: '팀 대항전 및 경품 추첨 이벤트' },
      { label: '기념 굿즈 / 자료', value: '2025 커스텀 카드 및 기념 제작물 배포' }
    ],
    gameResults: [
      {
        title: '팀 대항 매치 결과표',
        subtitle: '총 3라운드 승점 합산',
        winner: 'TEAM GOLD',
        columns: ['순위', '팀명', '1R', '2R', '3R', '총점'],
        rows: [
          { highlight: true, cells: ['1위', 'TEAM GOLD', '10', '15', '20', '45 pt'] },
          ['2위', 'TEAM BLACK', '15', '10', '12', '37 pt']
        ]
      }
    ],
    artifacts: [
      {
        title: '2025 기념 프로모션 카드',
        category: '카드',
        badge: 'SR',
        code: 'PR-2025',
        ratio: 'card',
        src: './assets/2025/artifacts/promo-front.webp',
        backSrc: './assets/2025/artifacts/promo-back.webp',
        description: '2025 송년회 테마 아트워크가 적용된 기념 카드입니다.',
        specs: ['63 × 88mm', '양면 디자인']
      }
    ],
    photos: [
      { src: './assets/2025/photo-01.webp', caption: '2025 모임 스냅샷 1' },
      { src: './assets/2025/photo-02.webp', caption: '2025 모임 스냅샷 2' }
    ],
    links: []
  },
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
    summary: '세 번째 송년회 모임의 게임 스코어 기록과 현장 배포 제작물을 아카이빙하는 영역입니다.',
    highlights: [
      { label: '메인 이벤트', value: '포인트 스코어 매치 및 카드 교환전' },
      { label: '배포 제작물', value: '스페셜 카드 팩 · 타워 패키지 · 멤버십 ID 카드' }
    ],
    gameResults: [
      {
        title: '메인 포인트 매치 최종 결과',
        subtitle: '일반 카드(3점) · 특별 카드(5점) 교환 내역 및 잔여 포인트 기준',
        winner: 'Player 01',
        // 당일 사용한 오프라인 스코어보드 HTML이 있다면 경로 연결 (불필요 시 null 또는 생략)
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
      {
        title: '2026 스페셜 에디션 카드',
        category: '카드',
        badge: 'SAR',
        code: 'COL-001',
        ratio: 'card', // 'card'(63:88) | 'square'(1:1) | 'landscape'(16:10) | 'portrait'(3:4)
        src: './assets/2026/artifacts/card-01-front.webp',
        backSrc: './assets/2026/artifacts/card-01-back.webp',
        description: '송년회 기념으로 제작된 스페셜 에디션 전면 일러스트 카드와 전용 뒷면 디자인입니다.',
        specs: ['63 × 88mm', '5mm 라운드 커팅', '양면 인쇄']
      },
      {
        title: '부스터 타워 패키지 박스',
        category: '패키지',
        badge: 'PACKAGE',
        code: 'PKG-2026',
        ratio: 'square',
        src: './assets/2026/artifacts/package-box.webp',
        description: '카드 팩 수납 및 현장 개봉 이벤트를 위해 설계한 전용 박스 패키지입니다.',
        specs: ['커스텀 전개도', '상단 지퍼 개봉형'],
        downloadUrl: '' // 도안 PDF 등 다운로드 파일이 있을 경우 경로 입력
      },
      {
        title: '팀 멤버십 ID 카드',
        category: 'ID 카드',
        badge: 'MEMBER',
        code: 'ID-2026',
        ratio: 'landscape',
        src: './assets/2026/artifacts/member-id.webp',
        description: '바코드 및 고유 식별 번호가 인쇄된 팀 멤버십 카드입니다.',
        specs: ['가로형 레이아웃', '개별 코드 부여']
      }
    ],
    photos: [
      { src: './assets/2026/photo-01.webp', caption: '2026 모임 스냅샷 1' },
      { src: './assets/2026/photo-02.webp', caption: '2026 모임 스냅샷 2' }
    ],
    links: []
  }
];
