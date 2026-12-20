import { ArrowRight, Layers, Smartphone, Sparkles, Terminal } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

const EXPERIENCE_HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: 'OS · 테마 실시간 전환',
    description: '갤럭시와 아이폰 프레임, 라이트/다크 모드를 직접 바꿔봅니다.',
    badgeClass: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Sparkles,
    title: '스마트폰 앱 직접 터치',
    description: '미션 체크, 오늘의 운세 카드, 부스 별점 투표를 체험합니다.',
    badgeClass: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Terminal,
    title: '실시간 이벤트 로그 확인',
    description: '터치할 때마다 앱 내부에서 발생하는 상태 변화를 살펴봅니다.',
    badgeClass: 'bg-emerald-50 text-emerald-600',
  },
];

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50/70 to-violet-100/80 p-6 text-slate-900">
      {/* 배경 장식 블러 */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-3xl rounded-3xl border border-white/80 bg-white/95 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        {/* 상단 배지 */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-extrabold tracking-tight text-white shadow-xs">
            <Smartphone className="h-3.5 w-3.5" />
            코드온 진로 체험관 · PC 4
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            <Layers className="h-3.5 w-3.5" />
            Mobile App Developer
          </span>
        </div>

        {/* 메인 타이틀 */}
        <div className="mt-6 text-center sm:text-left">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            앱 개발자 진로 체험을 시작해 볼까요?
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            스마트폰과 태블릿에서 터치로 동작하는{' '}
            <strong className="text-indigo-700">모바일 애플리케이션</strong>과{' '}
            <strong className="text-indigo-700">사용자 경험(UX)</strong>을 직접 조작하며
            앱 개발자의 역할을 체험해 보세요.
          </p>
        </div>

        {/* 체험 포인트 3가지 */}
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {EXPERIENCE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 transition-colors hover:border-indigo-200 hover:bg-white"
              >
                <div
                  className={`mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl ${item.badgeClass}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h2 className="text-sm font-extrabold text-slate-900">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 시작 버튼 영역 */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row">
          <p className="text-xs font-medium text-slate-500">
            시작하기를 누르면 화살표 안내와 함께 체험 화면으로 이동합니다.
          </p>
          <button
            type="button"
            onClick={onStart}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-base font-extrabold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:from-indigo-700 hover:to-violet-700 active:scale-[0.98] sm:w-auto"
          >
            <span>체험 시작하기</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
