// 첫 진입 시 기본 활성화 탭: 'latest'(가장 마지막 탭), 'first'(첫 번째 탭), 또는 특정 id('2026' 등)
const DEFAULT_TAB = 'latest';

const ARCHIVE_DATA = [
  {
    id: '2024',
    tabLabel: '1st year-end(2024)',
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
    links: [
      // 필요한 경우만 작성 (비워두면 화면에 영역 자체가 표시되지 않음)
      // { label: '행사 안내문 PDF 보기', url: './assets/2024/guide.pdf' }
    ]
  },
  {
    id: '2025',
    tabLabel: '2nd year-end(2025)',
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

  // 추후 탭 추가 예시:
  // ,{
  //   id: '2027',
  //   tabLabel: '4th year-end(2027)',
  //   title: '4th Year-End Gathering', ...
  // }
];
