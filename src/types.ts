export type DeviceStyle = 'iphone' | 'galaxy';
export type TabId = 'home' | 'fortune' | 'vote';

export interface TodoItem {
  id: string;
  title: string;
  tag: string;
  completed: boolean;
}

export interface FortuneItem {
  id: number;
  luckLevel: string;
  title: string;
  message: string;
  menu: string;
  emoji: string;
}

export interface ReviewItem {
  id: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface LogEntry {
  id: string;
  time: string;
  type: 'TOUCH EVENT' | 'STATE' | 'PUSH' | 'STORAGE' | 'SYSTEM';
  message: string;
}

export interface PersistedAppState {
  deviceStyle: DeviceStyle;
  isDarkMode: boolean;
  activeTab: TabId;
  todos: TodoItem[];
  voteSum: number;
  voteCount: number;
  reviews: ReviewItem[];
}
