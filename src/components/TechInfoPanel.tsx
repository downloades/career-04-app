import { useEffect, useRef } from 'react';
import { Bell, Camera, Cpu, Layers, Terminal, WifiOff } from 'lucide-react';
import type { LogEntry } from '../types';

interface TechInfoPanelProps {
  logs: LogEntry[];
}

const LOG_BADGE_STYLES: Record<LogEntry['type'], string> = {
  'TOUCH EVENT': 'text-cyan-400',
  STATE: 'text-amber-400',
  PUSH: 'text-fuchsia-400',
  STORAGE: 'text-emerald-400',
  SYSTEM: 'text-slate-400',
};

export function TechInfoPanel({ logs }: TechInfoPanelProps) {
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <section className="flex h-full flex-col gap-3">
      {/* 1 & 2. 앱 기술 소개 영역 */}
      <div data-guide-id="tech-info" className="flex flex-col gap-3">
      {/* 1. 웹(Web)과 앱(App)의 차이 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2.5 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
            <Cpu className="h-4 w-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">
            1. 웹(Web)과 앱(App)의 차이
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <div className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-800">
              <Bell className="h-3.5 w-3.5 text-violet-600" />
              <span>푸시 알림</span>
            </div>
            <p className="text-[11px] leading-snug text-slate-500">
              앱이 꺼져 있어도 실시간으로 알림 전송
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <div className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-800">
              <Camera className="h-3.5 w-3.5 text-sky-600" />
              <span>센서 활용</span>
            </div>
            <p className="text-[11px] leading-snug text-slate-500">
              카메라 · GPS · 진동 · 생체인증 직접 제어
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <div className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-800">
              <WifiOff className="h-3.5 w-3.5 text-emerald-600" />
              <span>오프라인 실행</span>
            </div>
            <p className="text-[11px] leading-snug text-slate-500">
              인터넷 없이도 기기 내부 저장소로 빠른 작동
            </p>
          </div>
        </div>
      </div>

      {/* 2. 크로스 플랫폼 기술 소개 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Layers className="h-4 w-4" />
          </div>
          <h2 className="text-sm font-bold text-slate-900">
            2. 크로스 플랫폼 앱 개발 기술
          </h2>
        </div>

        <p className="mb-2.5 text-xs leading-relaxed text-slate-600">
          하나의 소스 코드로 <strong className="text-slate-900">안드로이드(갤럭시)</strong>와{' '}
          <strong className="text-slate-900">iOS(아이폰)</strong> 앱을 동시에 개발하는 최신 기술입니다.
        </p>

        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2">
            <span className="rounded-lg bg-sky-500 px-2 py-1 text-[11px] font-black text-white">
              Flutter
            </span>
            <span className="text-[11px] font-medium text-slate-700">
              구글의 고성능 UI 프레임워크
            </span>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2">
            <span className="rounded-lg bg-indigo-600 px-2 py-1 text-[11px] font-black text-white">
              React Native
            </span>
            <span className="text-[11px] font-medium text-slate-700">
              JS/TS 기반 네이티브 앱 제작
            </span>
          </div>
        </div>
      </div>
      </div>

      {/* 3. 실시간 터치 이벤트 로그 박스 */}
      <div
        data-guide-id="tech-logs"
        className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <h2 className="text-xs font-bold text-slate-100">
              3. 실시간 터치 & 상태 이벤트 로그
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LIVE CONSOLE
          </span>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto p-3 font-mono text-[11px] leading-relaxed">
          {logs.map((entry) => (
            <div key={entry.id} className="mb-1.5 flex items-start gap-2">
              <span className="shrink-0 text-slate-500">{entry.time}</span>
              <span className={`shrink-0 font-bold ${LOG_BADGE_STYLES[entry.type]}`}>
                [{entry.type}]
              </span>
              <span className="break-all text-slate-200">{entry.message}</span>
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>
      </div>
    </section>
  );
}
