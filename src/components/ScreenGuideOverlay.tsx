import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Sparkles, X } from 'lucide-react';

export interface GuideStep {
  id: string;
  sectionLabel: string;
  title: string;
  description: string;
  preferredPlacement: 'right' | 'left' | 'top' | 'bottom';
}

const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'device-frame',
    sectionLabel: '왼쪽 컨트롤러 · 1',
    title: '기기 프레임 전환 (갤럭시 / 아이폰)',
    description:
      '버튼을 누르면 중앙 스마트폰이 안드로이드(갤럭시) 또는 iOS(아이폰) 디자인으로 바뀝니다. 상단 카메라(펀치홀 vs 다이내믹 아일랜드)와 하단 버튼 변화를 확인해 보세요!',
    preferredPlacement: 'right',
  },
  {
    id: 'device-theme',
    sectionLabel: '왼쪽 컨트롤러 · 2',
    title: '스마트폰 화면 테마 (라이트 / 다크)',
    description:
      '앱 화면을 밝은 라이트 모드와 눈이 편안한 다크 모드로 실시간 전환할 수 있습니다. 최신 모바일 앱의 필수 UX 기능이에요.',
    preferredPlacement: 'right',
  },
  {
    id: 'device-push',
    sectionLabel: '왼쪽 컨트롤러 · 3',
    title: '푸시 알림(Push) 테스트',
    description:
      '버튼을 누르면 스마트폰 상단에서 실제 앱 알림 배너가 3초간 내려옵니다. 일반 웹사이트와 다른 모바일 앱만의 핵심 기능입니다.',
    preferredPlacement: 'right',
  },
  {
    id: 'phone-screen',
    sectionLabel: '중앙 스마트폰 · 4',
    title: '스마트폰 앱 화면 (직접 터치!)',
    description:
      '실제 동작하는 모바일 앱 화면입니다. 미션 체크리스트를 눌러 완료율을 올리거나, 운세 카드를 뒤집고, 부스 체험 별점과 후기를 직접 남길 수 있어요.',
    preferredPlacement: 'right',
  },
  {
    id: 'phone-tabs',
    sectionLabel: '중앙 스마트폰 · 5',
    title: '하단 탭 네비게이션 (화면 이동)',
    description:
      '홈 · 급식/운세 · 부스 투표 3가지 화면을 손가락 터치 한 번으로 오가는 모바일 앱 전용 하단 메뉴 바입니다.',
    preferredPlacement: 'right',
  },
  {
    id: 'tech-info',
    sectionLabel: '오른쪽 정보 패널 · 6',
    title: '웹 vs 앱 차이 & 크로스 플랫폼 기술',
    description:
      '앱이 웹과 다른 이유(푸시 알림, 센서, 오프라인 실행)와 하나의 코드로 안드로이드·iOS를 동시에 만드는 Flutter, React Native 기술을 소개합니다.',
    preferredPlacement: 'left',
  },
  {
    id: 'tech-logs',
    sectionLabel: '오른쪽 정보 패널 · 7',
    title: '실시간 터치 & 상태 이벤트 로그',
    description:
      '스마트폰이나 컨트롤러를 터치할 때마다 앱 내부에서 어떤 이벤트(TOUCH EVENT, STATE, PUSH, STORAGE)가 실행되는지 실시간 콘솔로 보여줍니다.',
    preferredPlacement: 'left',
  },
  {
    id: 'reset-btn',
    sectionLabel: '상단 메뉴 · 8',
    title: '처음으로 (전체 초기화)',
    description:
      '체험을 마친 뒤 누르면 기기 설정, 미션 체크, 투표 기록을 모두 초기 상태로 되돌립니다. 다음 친구를 위해 초기화할 때 사용해 주세요!',
    preferredPlacement: 'bottom',
  },
];

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

interface ScreenGuideOverlayProps {
  onClose: () => void;
}

const CARD_WIDTH = 330;
const CARD_HEIGHT = 210;
const VIEWPORT_PADDING = 16;
const ARROW_GAP = 48;

function computeCardAndArrow(
  target: RectBox,
  placement: GuideStep['preferredPlacement'],
  vw: number,
  vh: number
) {
  let cardLeft = 0;
  let cardTop = 0;

  if (placement === 'right') {
    cardLeft = target.right + ARROW_GAP;
    cardTop = target.top + target.height / 2 - CARD_HEIGHT / 2;
    if (cardLeft + CARD_WIDTH > vw - VIEWPORT_PADDING) {
      cardLeft = target.left - CARD_WIDTH - ARROW_GAP;
    }
  } else if (placement === 'left') {
    cardLeft = target.left - CARD_WIDTH - ARROW_GAP;
    cardTop = target.top + target.height / 2 - CARD_HEIGHT / 2;
    if (cardLeft < VIEWPORT_PADDING) {
      cardLeft = target.right + ARROW_GAP;
    }
  } else if (placement === 'bottom') {
    cardLeft = target.right - CARD_WIDTH;
    cardTop = target.bottom + ARROW_GAP;
  } else {
    cardLeft = target.left + target.width / 2 - CARD_WIDTH / 2;
    cardTop = target.top - CARD_HEIGHT - ARROW_GAP;
  }

  // 뷰포트 밖으로 나가지 않도록 클램프
  cardLeft = Math.max(VIEWPORT_PADDING, Math.min(cardLeft, vw - CARD_WIDTH - VIEWPORT_PADDING));
  cardTop = Math.max(VIEWPORT_PADDING, Math.min(cardTop, vh - CARD_HEIGHT - VIEWPORT_PADDING));

  const cardCenterX = cardLeft + CARD_WIDTH / 2;
  const cardCenterY = cardTop + CARD_HEIGHT / 2;
  const targetCenterX = target.left + target.width / 2;
  const targetCenterY = target.top + target.height / 2;

  const dx = targetCenterX - cardCenterX;
  const dy = targetCenterY - cardCenterY;

  // 화살표 시작점(카드 테두리)과 끝점(타겟 테두리) 계산
  let startX = cardCenterX;
  let startY = cardCenterY;
  let endX = targetCenterX;
  let endY = targetCenterY;

  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0) {
      startX = cardLeft + CARD_WIDTH;
      endX = target.left - 8;
    } else {
      startX = cardLeft;
      endX = target.right + 8;
    }
    startY = Math.max(cardTop + 28, Math.min(cardTop + CARD_HEIGHT - 28, targetCenterY));
    endY = targetCenterY;
  } else {
    if (dy > 0) {
      startY = cardTop + CARD_HEIGHT;
      endY = target.top - 8;
    } else {
      startY = cardTop;
      endY = target.bottom + 8;
    }
    startX = Math.max(cardLeft + 32, Math.min(cardLeft + CARD_WIDTH - 32, targetCenterX));
    endX = targetCenterX;
  }

  // 부드러운 곡선 제어점
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2;
  const curveOffset = Math.abs(dx) > Math.abs(dy) ? (dy >= 0 ? -24 : 24) : dx >= 0 ? -24 : 24;
  const ctrlX = Math.abs(dx) > Math.abs(dy) ? midX : midX + curveOffset;
  const ctrlY = Math.abs(dx) > Math.abs(dy) ? midY + curveOffset : midY;

  return {
    cardLeft,
    cardTop,
    startX,
    startY,
    ctrlX,
    ctrlY,
    endX,
    endY,
  };
}

export function ScreenGuideOverlay({ onClose }: ScreenGuideOverlayProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rects, setRects] = useState<Record<string, RectBox>>({});
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  const measureAll = useCallback(() => {
    const nextRects: Record<string, RectBox> = {};
    for (const step of GUIDE_STEPS) {
      const el = document.querySelector(`[data-guide-id="${step.id}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        nextRects[step.id] = {
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          right: r.right,
          bottom: r.bottom,
        };
      }
    }
    setRects(nextRects);
    setViewport({ w: window.innerWidth, h: window.innerHeight });
  }, []);

  useLayoutEffect(() => {
    const rafId = window.requestAnimationFrame(measureAll);
    const timer = window.setTimeout(measureAll, 120);
    window.addEventListener('resize', measureAll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('resize', measureAll);
    };
  }, [measureAll]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        setStepIndex((prev) => {
          if (prev >= GUIDE_STEPS.length - 1) {
            onClose();
            return prev;
          }
          return prev + 1;
        });
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeStep = GUIDE_STEPS[stepIndex];
  const activeRect = rects[activeStep.id];

  const layout = activeRect
    ? computeCardAndArrow(activeRect, activeStep.preferredPlacement, viewport.w, viewport.h)
    : null;

  const isLast = stepIndex === GUIDE_STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 select-none"
      role="dialog"
      aria-modal="true"
      aria-label="화면 구성 안내"
    >
      {/* 어두운 배경 + 활성 영역 스포트라이트 컷아웃 + 화살표 SVG */}
      <svg className="pointer-events-none fixed inset-0 h-full w-full">
        <defs>
          <mask id="guide-spotlight-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {activeRect && (
              <rect
                x={activeRect.left - 6}
                y={activeRect.top - 6}
                width={activeRect.width + 12}
                height={activeRect.height + 12}
                rx="16"
                fill="black"
              />
            )}
          </mask>
          <marker
            id="guide-arrowhead"
            markerWidth="12"
            markerHeight="12"
            refX="9"
            refY="6"
            orient="auto"
          >
            <path d="M 1 1 L 11 6 L 1 11 z" fill="#fbbf24" />
          </marker>
        </defs>

        {/* 반투명 배경 */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(15, 23, 42, 0.62)"
          mask="url(#guide-spotlight-mask)"
        />

        {/* 활성 영역 강조 테두리 */}
        {activeRect && (
          <rect
            x={activeRect.left - 6}
            y={activeRect.top - 6}
            width={activeRect.width + 12}
            height={activeRect.height + 12}
            rx="16"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
            className="transition-all duration-300"
          />
        )}

        {/* 설명 카드에서 해당 영역을 가리키는 곡선 화살표 */}
        {layout && (
          <g>
            <path
              d={`M ${layout.startX} ${layout.startY} Q ${layout.ctrlX} ${layout.ctrlY} ${layout.endX} ${layout.endY}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="7 5"
              markerEnd="url(#guide-arrowhead)"
            />
            <circle cx={layout.startX} cy={layout.startY} r="5" fill="#fbbf24" />
          </g>
        )}
      </svg>

      {/* 각 UI 구역별 번호 핀 (클릭 시 해당 설명으로 바로 이동) */}
      {GUIDE_STEPS.map((step, idx) => {
        const r = rects[step.id];
        if (!r) return null;
        const isCurrent = idx === stepIndex;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => setStepIndex(idx)}
            title={`${idx + 1}. ${step.title}`}
            style={{
              left: Math.max(8, r.left - 10),
              top: Math.max(8, r.top - 10),
            }}
            className={`fixed z-50 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-xs font-black shadow-lg transition-all duration-200 ${
              isCurrent
                ? 'scale-115 bg-amber-400 text-slate-950 ring-4 ring-amber-300/50'
                : 'bg-slate-800/90 text-white ring-2 ring-white/70 hover:scale-110 hover:bg-indigo-600'
            }`}
          >
            {idx + 1}
          </button>
        );
      })}

      {/* 화살표와 연결된 상세 설명 카드 */}
      {layout && (
        <div
          style={{
            left: layout.cardLeft,
            top: layout.cardTop,
            width: CARD_WIDTH,
          }}
          className="fixed z-50 flex flex-col justify-between rounded-2xl border-2 border-amber-400 bg-white p-4 shadow-2xl transition-all duration-200"
        >
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700">
                <Compass className="h-3.5 w-3.5" />
                {activeStep.sectionLabel}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400">
                  {stepIndex + 1} / {GUIDE_STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="가이드 닫기"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="text-sm font-black text-slate-900">{activeStep.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {activeStep.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              건너뛰기
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStepIndex((p) => Math.max(0, p - 1))}
                disabled={stepIndex === 0}
                className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                이전
              </button>
              {isLast ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="flex cursor-pointer items-center gap-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition-all hover:from-indigo-700 hover:to-violet-700"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  체험 시작!
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStepIndex((p) => Math.min(GUIDE_STEPS.length - 1, p + 1))}
                  className="flex cursor-pointer items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-indigo-700"
                >
                  다음
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
