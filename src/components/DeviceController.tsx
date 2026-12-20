import { BellRing, Moon, Smartphone, Sun } from 'lucide-react';
import type { DeviceStyle } from '../types';

interface DeviceControllerProps {
  deviceStyle: DeviceStyle;
  isDarkMode: boolean;
  isPushActive: boolean;
  onChangeDeviceStyle: (style: DeviceStyle) => void;
  onToggleDarkMode: (dark: boolean) => void;
  onTriggerPush: () => void;
}

export function DeviceController({
  deviceStyle,
  isDarkMode,
  isPushActive,
  onChangeDeviceStyle,
  onToggleDarkMode,
  onTriggerPush,
}: DeviceControllerProps) {
  return (
    <section className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3.5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Smartphone className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">모바일 기기 환경 컨트롤러</h2>
            <p className="text-xs text-slate-500">OS 프레임 · 테마 · 푸시 알림 테스트</p>
          </div>
        </div>

        {/* 1. 기기 프레임 전환 토글 */}
        <div
          data-guide-id="device-frame"
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">1. 기기 프레임 전환</span>
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
              {deviceStyle === 'iphone' ? 'iOS 스타일' : 'Android 스타일'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeDeviceStyle('galaxy')}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                deviceStyle === 'galaxy'
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>갤럭시 스타일</span>
              <span
                className={`text-[10px] font-medium ${
                  deviceStyle === 'galaxy' ? 'text-indigo-100' : 'text-slate-400'
                }`}
              >
                펀치홀 · 각진 베젤
              </span>
            </button>
            <button
              type="button"
              onClick={() => onChangeDeviceStyle('iphone')}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                deviceStyle === 'iphone'
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>아이폰 스타일</span>
              <span
                className={`text-[10px] font-medium ${
                  deviceStyle === 'iphone' ? 'text-indigo-100' : 'text-slate-400'
                }`}
              >
                다이내믹 아일랜드
              </span>
            </button>
          </div>
        </div>

        {/* 2. 화면 테마 모드 */}
        <div
          data-guide-id="device-theme"
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">2. 스마트폰 화면 테마</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                isDarkMode
                  ? 'bg-slate-800 text-amber-300'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {isDarkMode ? '다크 모드 ON' : '라이트 모드 ON'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onToggleDarkMode(false)}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                !isDarkMode
                  ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Sun className="h-4 w-4" />
              <span>라이트 모드</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleDarkMode(true)}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                isDarkMode
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Moon className="h-4 w-4" />
              <span>다크 모드</span>
            </button>
          </div>
        </div>

        {/* 3. 알림(Push Notification) 테스트 버튼 */}
        <div
          data-guide-id="device-push"
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">3. 푸시 알림(Push) 테스트</span>
            <span className="text-[11px] font-medium text-slate-500">3초 후 자동 닫힘</span>
          </div>
          <button
            type="button"
            onClick={onTriggerPush}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:from-violet-700 hover:to-indigo-700 active:scale-[0.98]"
          >
            <BellRing className={`h-4 w-4 ${isPushActive ? 'animate-bounce' : ''}`} />
            <span>푸시 알림 보내기</span>
          </button>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            클릭하면 스마트폰 상단에서 알림 배너가 내려옵니다.
          </p>
        </div>
      </div>

      {/* 하단 실시간 기기 상태 요약 */}
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-600">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-700">현재 시뮬레이터 상태</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            실시간 반영 중
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[11px] text-slate-500">
          <div className="rounded-md bg-white px-2 py-1 border border-slate-100">
            OS: <strong className="text-slate-800">{deviceStyle === 'iphone' ? 'iOS 18' : 'One UI'}</strong>
          </div>
          <div className="rounded-md bg-white px-2 py-1 border border-slate-100">
            Theme: <strong className="text-slate-800">{isDarkMode ? 'Dark' : 'Light'}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
