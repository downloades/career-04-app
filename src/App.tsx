import { useCallback, useEffect, useRef, useState } from 'react';
import { HelpCircle, RotateCcw, Smartphone } from 'lucide-react';
import { DeviceController } from './components/DeviceController';
import { ScreenGuideOverlay } from './components/ScreenGuideOverlay';
import { SmartphoneMockup } from './components/SmartphoneMockup';
import { StartScreen } from './components/StartScreen';
import { TechInfoPanel } from './components/TechInfoPanel';
import { FORTUNE_POOL, INITIAL_STATE, loadInitialState, STORAGE_KEY } from './data/initialData';
import type { DeviceStyle, FortuneItem, LogEntry, PersistedAppState, TabId } from './types';

function formatTimeNow(): string {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

function createLog(type: LogEntry['type'], message: string): LogEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    time: formatTimeNow(),
    type,
    message,
  };
}

const TAB_LABELS: Record<TabId, string> = {
  home: '홈',
  fortune: '급식/운세',
  vote: '부스 투표',
};

export function App() {
  const [appState, setAppState] = useState<PersistedAppState>(() => loadInitialState());
  const [resetCount, setResetCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(true);
  const [isPushActive, setIsPushActive] = useState(false);
  const [currentFortune, setCurrentFortune] = useState<FortuneItem | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>(() => [
    createLog('SYSTEM', 'codeon_campus_app initialized (ready)'),
    createLog('STATE', `device_frame = '${loadInitialState().deviceStyle}'`),
  ]);

  const pushTimerRef = useRef<number | null>(null);

  // localStorage 자동 동기화
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [appState]);

  // 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (pushTimerRef.current !== null) {
        window.clearTimeout(pushTimerRef.current);
      }
    };
  }, []);

  const appendLog = useCallback((type: LogEntry['type'], message: string) => {
    setLogs((prev) => [...prev.slice(-29), createLog(type, message)]);
  }, []);

  const handleChangeDeviceStyle = (style: DeviceStyle) => {
    setAppState((prev) => ({ ...prev, deviceStyle: style }));
    appendLog('STATE', `device_frame = '${style}'`);
  };

  const handleToggleDarkMode = (dark: boolean) => {
    setAppState((prev) => ({ ...prev, isDarkMode: dark }));
    appendLog('STATE', `dark_mode = ${dark}`);
  };

  const handleTriggerPush = () => {
    if (pushTimerRef.current !== null) {
      window.clearTimeout(pushTimerRef.current);
    }
    setIsPushActive(true);
    appendLog('PUSH', "notification_sent -> '[코드온] 부스 체험 완료 스탬프'");
    pushTimerRef.current = window.setTimeout(() => {
      setIsPushActive(false);
      pushTimerRef.current = null;
    }, 3000);
  };

  const handleChangeTab = (tab: TabId) => {
    setAppState((prev) => ({ ...prev, activeTab: tab }));
    appendLog('TOUCH EVENT', `tab_change -> '${TAB_LABELS[tab]}'`);
  };

  const handleToggleTodo = (id: string) => {
    const target = appState.todos.find((item) => item.id === id);
    const nextCompleted = target ? !target.completed : true;
    setAppState((prev) => ({
      ...prev,
      todos: prev.todos.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    }));
    if (target) {
      appendLog(
        'TOUCH EVENT',
        `todo_toggle -> ${id} (${nextCompleted ? 'completed' : 'pending'})`
      );
    }
  };

  const handleDrawFortune = () => {
    const candidates = currentFortune
      ? FORTUNE_POOL.filter((item) => item.id !== currentFortune.id)
      : FORTUNE_POOL;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];

    if (isCardFlipped) {
      // 이미 뒤집힌 상태면 잠시 닫았다가 새 운세로 다시 뒤집기
      setIsCardFlipped(false);
      window.setTimeout(() => {
        setCurrentFortune(picked);
        setIsCardFlipped(true);
      }, 180);
    } else {
      setCurrentFortune(picked);
      setIsCardFlipped(true);
    }

    appendLog('TOUCH EVENT', `fortune_draw -> '${picked.luckLevel}'`);
  };

  const handleSubmitVote = (rating: number, comment: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    setAppState((prev) => ({
      ...prev,
      voteSum: prev.voteSum + rating,
      voteCount: prev.voteCount + 1,
      reviews: [
        {
          id: `rev-${Date.now()}`,
          rating,
          comment,
          timestamp: hhmm,
        },
        ...prev.reviews,
      ],
    }));

    appendLog('STORAGE', `vote_saved -> ★${rating}.0 ('${comment}')`);
  };

  const handleReset = () => {
    if (pushTimerRef.current !== null) {
      window.clearTimeout(pushTimerRef.current);
      pushTimerRef.current = null;
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setAppState(structuredClone(INITIAL_STATE));
    setResetCount((c) => c + 1);
    setIsPushActive(false);
    setCurrentFortune(null);
    setIsCardFlipped(false);
    setHasStarted(false);
    setIsGuideOpen(true);
    setLogs([
      createLog('SYSTEM', 'reset_all -> 초기 상태로 복구되었습니다.'),
      createLog('STATE', "device_frame = 'iphone', dark_mode = false"),
    ]);
  };

  if (!hasStarted) {
    return (
      <StartScreen
        onStart={() => {
          setHasStarted(true);
          setIsGuideOpen(true);
        }}
      />
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-100 text-slate-900">
      {/* 상단 헤더 */}
      <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold tracking-tight text-white shadow-xs">
            <Smartphone className="h-3.5 w-3.5" />
            코드온 진로 체험관
          </span>
          <h1 className="text-xl font-black tracking-tight text-slate-900">
            PC 4. 앱 개발자{' '}
            <span className="text-base font-bold text-slate-500">
              (Mobile App Developer)
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsGuideOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-extrabold text-indigo-700 transition-all duration-200 hover:bg-indigo-100 active:scale-95"
          >
            <HelpCircle className="h-4 w-4" />
            <span>화면 설명</span>
          </button>

          <button
            type="button"
            data-guide-id="reset-btn"
            onClick={handleReset}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-4 py-2 text-sm font-extrabold text-white shadow-md transition-all duration-200 hover:from-red-600 hover:to-orange-600 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            <span>처음으로 (Reset)</span>
          </button>
        </div>
      </header>

      {/* 상단 배너 (2줄 핵심 가이드) */}
      <div className="mx-6 mt-3 shrink-0 rounded-2xl border border-indigo-100 bg-white px-5 py-2.5 shadow-xs">
        <div className="flex flex-col gap-1 text-xs sm:text-[13px]">
          <p className="flex items-center gap-2 text-slate-700">
            <span className="shrink-0 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-extrabold text-indigo-700">
              이 직업은?
            </span>
            <span className="font-medium">
              스마트폰과 태블릿에서 터치와 제스처로 동작하는 모바일 애플리케이션과 사용자 경험(UX)을 만듭니다.
            </span>
          </p>
          <p className="flex items-center gap-2 text-slate-700">
            <span className="shrink-0 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-700">
              직접 해보기
            </span>
            <span className="font-medium">
              중앙의 스마트폰 화면을 직접 터치(클릭)해 앱을 사용해 보고, 오른쪽에서 기기 환경과 앱 구조를 확인해 보세요!
            </span>
          </p>
        </div>
      </div>

      {/* 메인 콘텐츠 영역 (3단 레이아웃: 좌측 25% / 중앙 40% / 우측 35%) */}
      <main className="grid min-h-0 flex-1 grid-cols-[minmax(0,25fr)_minmax(0,40fr)_minmax(0,35fr)] gap-4 px-6 py-3.5">
        {/* 왼쪽 영역 - 25% */}
        <div className="min-h-0">
          <DeviceController
            deviceStyle={appState.deviceStyle}
            isDarkMode={appState.isDarkMode}
            isPushActive={isPushActive}
            onChangeDeviceStyle={handleChangeDeviceStyle}
            onToggleDarkMode={handleToggleDarkMode}
            onTriggerPush={handleTriggerPush}
          />
        </div>

        {/* 중앙 영역 - 40% */}
        <div className="min-h-0">
          <SmartphoneMockup
            key={resetCount}
            deviceStyle={appState.deviceStyle}
            isDarkMode={appState.isDarkMode}
            isPushActive={isPushActive}
            activeTab={appState.activeTab}
            todos={appState.todos}
            currentFortune={currentFortune}
            isCardFlipped={isCardFlipped}
            voteSum={appState.voteSum}
            voteCount={appState.voteCount}
            reviews={appState.reviews}
            onChangeTab={handleChangeTab}
            onToggleTodo={handleToggleTodo}
            onDrawFortune={handleDrawFortune}
            onSubmitVote={handleSubmitVote}
          />
        </div>

        {/* 오른쪽 영역 - 35% */}
        <div className="min-h-0">
          <TechInfoPanel logs={logs} />
        </div>
      </main>

      {isGuideOpen && <ScreenGuideOverlay onClose={() => setIsGuideOpen(false)} />}
    </div>
  );
}

export default App;
