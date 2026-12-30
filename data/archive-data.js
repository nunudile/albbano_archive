// 첫 진입 시 기본 활성화 탭: 'latest'(최신 연도), 'first'(첫 연도), 또는 특정 id('2026' 등)
const DEFAULT_TAB = 'latest';

const ARCHIVE_DATA = [
  {
    id: '2024',
    tabLabel: '1st year-end(2024)',
    accentColor: '#ffffff', // 선택 사항: 해당 연도 포인트 컬러
    themeImage: {
      src: './assets/2024/theme.webp',
      alt: '2024 첫 번째 송년회 메인 테마',
      layout: 'banner',    // 'banner' | 'overlay' | 'poster'
      fit: 'cover',        // 'cover'(영역 채움) | 'contain'(원본 비율 전체 표시)
      position: 'center'   // 이미지 정렬 기준점 (예: 'center top')
    },
    title: '1st Year-End Gathering',
    date: '2024. 12.',
    location: '장소 정보 입력',
    summary: '첫 번째 송년회 모임의 전체 분위기나 간단한 한 줄 요약을 적는 영역입니다.',
    highlights: [
      { label: '진행 프로그램', value: '주요 이벤트 및 게임 기록' },
      { label: '하이라이트', value: '시상 또는 특별 제작물 소개' }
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
      layout: 'overlay',   // 이미지 하단 그라데이션 위에 타이틀 중첩
      fit: 'cover',
      position: 'center'
    },
    title: '2nd Year-End Gathering',
    date: '2025. 12.',
    location: '장소 정보 입력',
    summary: '두 번째 송년회 모임 요약 및 기록을 작성하는 영역입니다.',
    highlights: [
      { label: '진행 프로그램', value: '주요 이벤트 및 결과 요약' },
      { label: '기념 굿즈 / 자료', value: '배포 카드 또는 기념품 기록' }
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
      layout: 'poster',    // 좌측 세로형 포스터 + 우측 텍스트 분할 배치
      fit: 'cover',
      position: 'center'
    },
    title: '3rd Year-End Gathering',
    date: '2026. 12.',
    location: '장소 정보 입력',
    summary: '세 번째 송년회 모임 자료와 현장 기록을 아카이빙하는 영역입니다.',
    highlights: [
      { label: '진행 프로그램', value: '미니게임 스코어 및 우승 기록' },
      { label: '기념 굿즈 / 자료', value: '스페셜 패키지 및 제작물' }
    ],
    photos: [
      { src: './assets/2026/photo-01.webp', caption: '2026 모임 스냅샷 1' },
      { src: './assets/2026/photo-02.webp', caption: '2026 모임 스냅샷 2' }
    ],
    links: []
  }
];
