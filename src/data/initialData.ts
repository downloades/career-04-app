import type { FortuneItem, PersistedAppState, TodoItem } from '../types';

export const STORAGE_KEY = 'codeon_pc4_app_dev_state_v1';

export const INITIAL_TODOS: TodoItem[] = [
  {
    id: 'todo-1',
    title: '코드온 진로 체험 부스 입장하기',
    tag: '출석',
    completed: true,
  },
  {
    id: 'todo-2',
    title: '다크 모드 & 기기 프레임 전환해보기',
    tag: 'UX 체험',
    completed: false,
  },
  {
    id: 'todo-3',
    title: '오늘의 학교 운세 카드 뽑기',
    tag: '미션',
    completed: false,
  },
  {
    id: 'todo-4',
    title: '부스 별점 투표하고 스탬프 받기',
    tag: '완료',
    completed: false,
  },
];

export const FORTUNE_POOL: FortuneItem[] = [
  {
    id: 1,
    luckLevel: '대박 운세 ✨',
    title: '오늘의 코딩 천재 모드!',
    message: '막히던 문제도 한 번에 술술 풀리는 날이에요. 자신감을 가져보세요!',
    menu: '바삭한 치즈돈까스 & 쿨피스',
    emoji: '🍛',
  },
  {
    id: 2,
    luckLevel: '행운 가득 🍀',
    title: '뜻밖의 기분 좋은 소식',
    message: '친구와 함께하는 동아리 활동에서 최고의 아이디어를 떠올릴 거예요.',
    menu: '매콤달콤 로제 떡볶이 & 김말이',
    emoji: '🥘',
  },
  {
    id: 3,
    luckLevel: '에너지 100% ⚡',
    title: '집중력 최고조의 하루',
    message: '오늘 세운 목표를 100% 달성할 수 있는 강력한 추진력이 찾아옵니다!',
    menu: '소불고기 덮밥 & 미소된장국',
    emoji: '🍚',
  },
  {
    id: 4,
    luckLevel: '반짝 영감 💡',
    title: '크리에이티브 아이디어 폭발',
    message: '새로운 앱 아이디어가 머릿속에 번쩍! 메모장에 꼭 적어두세요.',
    menu: '크림 파스타 & 마늘바게트',
    emoji: '🍝',
  },
  {
    id: 5,
    luckLevel: '행복 지수 UP 💖',
    title: '웃음이 끊이지 않는 날',
    message: '주변 친구들에게 따뜻한 한마디를 건네면 두 배의 행운이 돌아와요.',
    menu: '수제 함박스테이크 & 콘샐러드',
    emoji: '🍽️',
  },
];

export const INITIAL_STATE: PersistedAppState = {
  deviceStyle: 'iphone',
  isDarkMode: false,
  activeTab: 'home',
  todos: INITIAL_TODOS,
  voteSum: 24,
  voteCount: 5,
  reviews: [
    {
      id: 'rev-init-1',
      rating: 5,
      comment: '앱 화면이 진짜 폰처럼 움직여서 신기해요!',
      timestamp: '10:24',
    },
    {
      id: 'rev-init-2',
      rating: 5,
      comment: '다크모드랑 푸시 알림 연출 대박 👍',
      timestamp: '10:15',
    },
  ],
};

export function loadInitialState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(INITIAL_STATE);
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return {
      deviceStyle: parsed.deviceStyle === 'galaxy' ? 'galaxy' : 'iphone',
      isDarkMode: Boolean(parsed.isDarkMode),
      activeTab:
        parsed.activeTab === 'fortune' || parsed.activeTab === 'vote'
          ? parsed.activeTab
          : 'home',
      todos: Array.isArray(parsed.todos) && parsed.todos.length > 0 ? parsed.todos : INITIAL_TODOS,
      voteSum: typeof parsed.voteSum === 'number' ? parsed.voteSum : INITIAL_STATE.voteSum,
      voteCount: typeof parsed.voteCount === 'number' ? parsed.voteCount : INITIAL_STATE.voteCount,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : INITIAL_STATE.reviews,
    };
  } catch {
    return structuredClone(INITIAL_STATE);
  }
}
