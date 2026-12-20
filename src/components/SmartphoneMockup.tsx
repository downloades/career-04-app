import { useState } from 'react';
import {
  BatteryFull,
  CheckCircle2,
  Circle,
  Home,
  Send,
  Signal,
  Sparkles,
  Star,
  Utensils,
  Wifi,
} from 'lucide-react';
import type { DeviceStyle, FortuneItem, ReviewItem, TabId, TodoItem } from '../types';

interface SmartphoneMockupProps {
  deviceStyle: DeviceStyle;
  isDarkMode: boolean;
  isPushActive: boolean;
  activeTab: TabId;
  todos: TodoItem[];
  currentFortune: FortuneItem | null;
  isCardFlipped: boolean;
  voteSum: number;
  voteCount: number;
  reviews: ReviewItem[];
  onChangeTab: (tab: TabId) => void;
  onToggleTodo: (id: string) => void;
  onDrawFortune: () => void;
  onSubmitVote: (rating: number, comment: string) => void;
}

const QUICK_COMMENTS = ['체험이 정말 재밌어요!', '앱 개발이 신기해요 👍', 'UI가 깔끔하고 예뻐요'];

export function SmartphoneMockup({
  deviceStyle,
  isDarkMode,
  isPushActive,
  activeTab,
  todos,
  currentFortune,
  isCardFlipped,
  voteSum,
  voteCount,
  reviews,
  onChangeTab,
  onToggleTodo,
  onDrawFortune,
  onSubmitVote,
}: SmartphoneMockupProps) {
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [commentInput, setCommentInput] = useState<string>('');
  const [voteSuccessMsg, setVoteSuccessMsg] = useState<boolean>(false);

  const completedCount = todos.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / todos.length) * 100);
  const avgRating = voteCount > 0 ? (voteSum / voteCount).toFixed(1) : '0.0';

  const handleVoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalComment = commentInput.trim() || '코드온 앱 개발 부스 최고예요!';
    onSubmitVote(selectedRating, finalComment);
    setCommentInput('');
    setVoteSuccessMsg(true);
    setTimeout(() => setVoteSuccessMsg(false), 2000);
  };

  const isIphone = deviceStyle === 'iphone';

  return (
    <div className="flex h-full items-center justify-center py-1">
      {/* 스마트폰 외곽 베젤 */}
      <div
        className={`relative flex h-full max-h-[760px] w-full max-w-[365px] flex-col overflow-hidden border-[8px] border-slate-900 bg-slate-900 shadow-2xl transition-all duration-300 ${
          isIphone ? 'rounded-[2.75rem]' : 'rounded-[1.85rem]'
        }`}
      >
        {/* 측면 버튼 장식 */}
        <div
          className={`relative flex h-full w-full flex-col overflow-hidden transition-colors duration-300 ${
            isIphone ? 'rounded-[2.2rem]' : 'rounded-[1.35rem]'
          } ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}
        >
          {/* 푸시 알림 배너 (오버레이) */}
          <div
            className={`pointer-events-none absolute inset-x-3 top-10 z-30 transition-all duration-300 ease-out ${
              isPushActive
                ? 'translate-y-0 opacity-100'
                : '-translate-y-6 opacity-0'
            }`}
          >
            <div
              className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-lg backdrop-blur-md ${
                isDarkMode
                  ? 'border-slate-700 bg-slate-800/95 text-white'
                  : 'border-indigo-100 bg-white/95 text-slate-900'
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-sm text-white shadow-sm">
                🔔
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-indigo-500">코드온 캠퍼스</span>
                  <span className="text-[10px] text-slate-400">방금 전</span>
                </div>
                <p className="mt-0.5 text-xs font-semibold leading-snug">
                  [코드온] 부스 체험 완료 스탬프가 도착했습니다!
                </p>
              </div>
            </div>
          </div>

          {/* 상단 상태바 (Status Bar) */}
          <div
            className={`relative flex h-9 shrink-0 items-center justify-between px-5 text-[11px] font-bold ${
              isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-white text-slate-800'
            }`}
          >
            <span>{isIphone ? '9:41' : '10:30'}</span>

            {/* 노치 / 다이내믹 아일랜드 vs 펀치홀 */}
            {isIphone ? (
              <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900 ring-1 ring-slate-800" />
            ) : (
              <div className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-slate-900 ring-1 ring-slate-700" />
            )}

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold">5G</span>
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <BatteryFull className="h-4 w-4" />
            </div>
          </div>

          {/* 앱 헤더 */}
          <header
            className={`flex shrink-0 items-center justify-between border-b px-4 py-2.5 transition-colors duration-300 ${
              isDarkMode
                ? 'border-slate-800 bg-slate-900/90'
                : 'border-slate-200/80 bg-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-black text-white shadow-sm">
                C
              </div>
              <div>
                <h3 className="text-sm font-extrabold tracking-tight">코드온 캠퍼스</h3>
                <p
                  className={`text-[10px] ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  우리 학교 스마트 생활 앱
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                isDarkMode
                  ? 'bg-indigo-500/20 text-indigo-300'
                  : 'bg-indigo-50 text-indigo-600'
              }`}
            >
              v2.4
            </span>
          </header>

          {/* 앱 메인 콘텐츠 영역 */}
          <div
            data-guide-id="phone-screen"
            className="thin-scrollbar flex-1 overflow-y-auto p-3.5"
          >
            {/* TAB 1: 홈 (오늘의 동아리 미션 체크리스트) */}
            {activeTab === 'home' && (
              <div className="flex flex-col gap-3">
                {/* 진행률 카드 */}
                <div
                  className={`rounded-2xl p-3.5 shadow-sm transition-colors ${
                    isDarkMode
                      ? 'bg-gradient-to-br from-indigo-900/80 to-violet-900/70 border border-indigo-700/50'
                      : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-100">
                      오늘의 동아리 미션
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-extrabold text-white">
                      {completedCount} / {todos.length} 완료
                    </span>
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-2xl font-black text-white">{progressPercent}%</span>
                    <span className="text-[11px] text-indigo-100">
                      {progressPercent === 100
                        ? '🎉 모든 미션 클리어!'
                        : '미션을 터치해 완료해보세요'}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-black/25">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-300 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* 체크리스트 목록 */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between px-0.5">
                    <span
                      className={`text-xs font-bold ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      체험 체크리스트
                    </span>
                    <span className="text-[11px] text-slate-400">터치하여 체크</span>
                  </div>

                  {todos.map((todo) => (
                    <button
                      key={todo.id}
                      type="button"
                      onClick={() => onToggleTodo(todo.id)}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.98] ${
                        todo.completed
                          ? isDarkMode
                            ? 'border-emerald-800/60 bg-emerald-950/40'
                            : 'border-emerald-200 bg-emerald-50/70'
                          : isDarkMode
                          ? 'border-slate-800 bg-slate-900 hover:border-slate-700'
                          : 'border-slate-200 bg-white hover:border-indigo-200'
                      }`}
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle
                          className={`h-5 w-5 shrink-0 ${
                            isDarkMode ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-semibold leading-snug ${
                            todo.completed
                              ? 'text-slate-400 line-through'
                              : isDarkMode
                              ? 'text-slate-100'
                              : 'text-slate-800'
                          }`}
                        >
                          {todo.title}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                          todo.completed
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : isDarkMode
                            ? 'bg-slate-800 text-slate-400'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {todo.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: 급식/운세 (오늘의 학교 운세 뽑기) */}
            {activeTab === 'fortune' && (
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      isDarkMode
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    랜덤 카드 뽑기
                  </span>
                  <h4 className="mt-1.5 text-sm font-extrabold">
                    오늘의 학교 운세 & 추천 급식
                  </h4>
                </div>

                {/* 3D Flip Card */}
                <div className="perspective-1000 my-auto h-56 w-full">
                  <div
                    className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
                      isCardFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* 카드 앞면 */}
                    <div
                      className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center ${
                        isDarkMode
                          ? 'border-indigo-500/40 bg-slate-900'
                          : 'border-indigo-300 bg-gradient-to-b from-indigo-50 to-white'
                      }`}
                    >
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl shadow-md">
                        🔮
                      </div>
                      <p className="text-sm font-extrabold">오늘 나의 학교생활 운세는?</p>
                      <p
                        className={`mt-1 text-xs ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        아래 버튼을 눌러 카드를 뒤집어보세요!
                      </p>
                    </div>

                    {/* 카드 뒷면 (결과) */}
                    <div
                      className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 shadow-md ${
                        isDarkMode
                          ? 'border-amber-500/40 bg-gradient-to-br from-slate-900 to-indigo-950'
                          : 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-indigo-50'
                      }`}
                    >
                      {currentFortune && (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                              {currentFortune.luckLevel}
                            </span>
                            <span className="text-2xl">{currentFortune.emoji}</span>
                          </div>
                          <div>
                            <h5 className="text-sm font-black">{currentFortune.title}</h5>
                            <p
                              className={`mt-1 text-xs leading-relaxed ${
                                isDarkMode ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {currentFortune.message}
                            </p>
                          </div>
                          <div
                            className={`rounded-xl px-3 py-2 text-xs ${
                              isDarkMode
                                ? 'bg-slate-800/90 text-slate-200'
                                : 'bg-white/90 text-slate-800 border border-amber-100'
                            }`}
                          >
                            <span className="font-bold text-indigo-500">🍴 추천 메뉴: </span>
                            <span className="font-semibold">{currentFortune.menu}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onDrawFortune}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-sm font-extrabold text-white shadow-md transition-all duration-200 hover:from-amber-600 hover:to-orange-600 active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{isCardFlipped ? '운세 다시 뽑기' : '오늘의 행운 뽑기'}</span>
                </button>
              </div>
            )}

            {/* TAB 3: 부스 투표 (별점 & 한 줄 평가) */}
            {activeTab === 'vote' && (
              <div className="flex flex-col gap-3">
                {/* 실시간 평균 별점 요약 */}
                <div
                  className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                    isDarkMode
                      ? 'border-slate-800 bg-slate-900'
                      : 'border-slate-200 bg-white shadow-xs'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[11px] font-bold ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      코드온 앱 개발 부스 평점
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="text-2xl font-black text-amber-500">★ {avgRating}</span>
                      <span className="text-xs text-slate-400">/ 5.0</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        isDarkMode
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-indigo-50 text-indigo-600'
                      }`}
                    >
                      {voteCount}명 참여
                    </span>
                  </div>
                </div>

                {/* 별점 & 한 줄 평가 폼 */}
                <form
                  onSubmit={handleVoteSubmit}
                  className={`flex flex-col gap-2.5 rounded-2xl border p-3 ${
                    isDarkMode
                      ? 'border-slate-800 bg-slate-900'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">별점 선택</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setSelectedRating(star)}
                          className="cursor-pointer p-0.5 transition-transform active:scale-110"
                          aria-label={`${star}점`}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= selectedRating
                                ? 'fill-amber-400 text-amber-400'
                                : isDarkMode
                                ? 'text-slate-700'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 빠른 입력 칩 */}
                  <div className="flex flex-wrap gap-1">
                    {QUICK_COMMENTS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setCommentInput(chip)}
                        className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          isDarkMode
                            ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            : 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                        }`}
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="한 줄 소감을 남겨주세요!"
                      maxLength={40}
                      className={`min-w-0 flex-1 rounded-xl border px-2.5 py-2 text-xs outline-none transition-colors ${
                        isDarkMode
                          ? 'border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus:border-indigo-500'
                          : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500'
                      }`}
                    />
                    <button
                      type="submit"
                      className="flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white transition-all hover:bg-indigo-700 active:scale-95"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>투표하기</span>
                    </button>
                  </div>

                  {voteSuccessMsg && (
                    <p className="text-center text-[11px] font-bold text-emerald-500">
                      ✅ 소중한 투표가 반영되었습니다!
                    </p>
                  )}
                </form>

                {/* 최근 평가 목록 */}
                <div className="flex flex-col gap-1.5">
                  <span
                    className={`px-0.5 text-[11px] font-bold ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    최근 체험 한 줄 평
                  </span>
                  {reviews.slice(0, 3).map((rev) => (
                    <div
                      key={rev.id}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                        isDarkMode
                          ? 'border-slate-800 bg-slate-900/70'
                          : 'border-slate-100 bg-white'
                      }`}
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <p className="truncate font-medium">{rev.comment}</p>
                      </div>
                      <span className="shrink-0 font-bold text-amber-500">★ {rev.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 하단 네비게이션 바 (Bottom Navigation) */}
          <nav
            data-guide-id="phone-tabs"
            className={`grid shrink-0 grid-cols-3 border-t px-2 py-1.5 transition-colors duration-300 ${
              isDarkMode
                ? 'border-slate-800 bg-slate-900'
                : 'border-slate-200 bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => onChangeTab('home')}
              className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition-colors ${
                activeTab === 'home'
                  ? 'text-indigo-500'
                  : isDarkMode
                  ? 'text-slate-500 hover:text-slate-300'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="h-4.5 w-4.5" />
              <span>홈</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('fortune')}
              className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition-colors ${
                activeTab === 'fortune'
                  ? 'text-indigo-500'
                  : isDarkMode
                  ? 'text-slate-500 hover:text-slate-300'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Utensils className="h-4.5 w-4.5" />
              <span>급식/운세</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('vote')}
              className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition-colors ${
                activeTab === 'vote'
                  ? 'text-indigo-500'
                  : isDarkMode
                  ? 'text-slate-500 hover:text-slate-300'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Star className="h-4.5 w-4.5" />
              <span>부스 투표</span>
            </button>
          </nav>

          {/* OS별 하단 홈 인디케이터 */}
          <div
            className={`flex h-5 shrink-0 items-center justify-center ${
              isDarkMode ? 'bg-slate-900' : 'bg-white'
            }`}
          >
            {isIphone ? (
              <div
                className={`h-1 w-28 rounded-full ${
                  isDarkMode ? 'bg-slate-700' : 'bg-slate-300'
                }`}
              />
            ) : (
              <div className="flex items-center gap-10 text-slate-400">
                <span className="h-2.5 w-2.5 rounded-xs border border-current" />
                <span className="h-2.5 w-2.5 rounded-full border border-current" />
                <span className="text-[10px] font-bold leading-none">◁</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
