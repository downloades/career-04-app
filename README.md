# CodeOn Career Experience Center — PC 4. Mobile App Developer (`career-04-app`)

> 🌐 **Language / 언어**: [English Documentation](#english-documentation) | [한국어 문서 (Korean)](#korean-documentation)

An interactive **Mobile App Developer Career Experience** web application built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**.  
Visitors can switch between iPhone (iOS) and Galaxy (Android) device frames, toggle Light/Dark themes, trigger simulated push notifications, interact with a 3-tab campus mobile app (`Home`, `Cafeteria/Fortune`, `Booth Vote`), and watch real-time internal event logs update as they tap.

---

<a id="english-documentation"></a>

## 📖 English Documentation

### 1. Overview

This project is designed for **PC 4 (Mobile App Developer)** at the **CodeOn Career Experience Center (코드온 진로 체험관)**.  
All user-facing UI, menus, mission checklists, fortune cards, push notifications, and guided overlays in the system are built in **Korean (`lang="ko"`)** (with standard English developer tags such as `TOUCH EVENT`, `STATE`, `PUSH`, `STORAGE`, and `SYSTEM` in the live event console).  
Instead of passively reading about what mobile app developers do, students and visitors directly operate a simulated smartphone on screen while observing how UI state, device frames, theme settings, local storage, and touch events work under the hood.

### 2. Key Features

1. **Welcome Start Screen (`StartScreen`)**
   - Introduces the Mobile App Developer role and highlights the 3 core hands-on activities.
   - Clicking **체험 시작하기 (Start Experience)** launches the 3-column workspace along with a guided onboarding overlay.
2. **8-Step Interactive Screen Guide Overlay (`ScreenGuideOverlay`)**
   - Highlights each region of the interface with directional arrows and step-by-step explanations.
   - Can be navigated step-by-step, skipped at any time, or reopened via the **화면 설명 (Screen Guide)** button in the header.
3. **3-Column Interactive Workspace (`App.tsx`)**
   - **Left Panel — 25% (`DeviceController`)**:
     - **Device Frame Switcher**: Toggle live between **iPhone (`iphone` / iOS style)** and **Galaxy (`galaxy` / Android One UI style)** hardware frames.
     - **Theme Switcher**: Toggle **Light Mode** and **Dark Mode** (`isDarkMode`) in real time.
     - **Push Notification Trigger**: Sends a simulated push banner (`[코드온] 부스 체험 완료 스탬프가 도착했습니다!`) to the top of the phone screen for 3 seconds.
   - **Center Panel — 40% (`SmartphoneMockup`)**:
     - **Home (`홈`) Tab**: Interactive mission checklist (`INITIAL_TODOS`) with completion progress tracking.
     - **Cafeteria / Fortune (`급식/운세`) Tab**: Flip-card fortune drawer (`FORTUNE_POOL`, 5 fortunes) that reveals a luck level, message, and recommended school meal menu.
     - **Booth Vote (`부스 투표`) Tab**: 1–5 star rating selector, one-line review input, live average rating calculation, and recent review feed.
   - **Right Panel — 35% (`TechInfoPanel`)**:
     - **Web vs. App Comparison**: Explains push notifications, hardware sensors (camera/GPS/vibration/biometrics), and offline/storage capabilities.
     - **Real-Time Event Log Console**: Color-coded live stream (last 30 entries) showing `TOUCH EVENT`, `STATE`, `PUSH`, `STORAGE`, and `SYSTEM` events with timestamps.
4. **Automatic `localStorage` Persistence & Reset**
   - All app state (`deviceStyle`, `isDarkMode`, `activeTab`, `todos`, `voteSum`, `voteCount`, `reviews`) is automatically saved under the `localStorage` key `codeon_pc4_app_dev_state_v1`.
   - Clicking **처음으로 (Reset)** clears stored state and returns cleanly to the Start Screen.

---

### 3. Local Execution Screenshots

All screenshots below were captured from the live application running locally at `http://localhost:5174/` (1440×900 desktop viewport).

#### 3.1 Start Screen
![Start Screen](docs/images/01-start-screen.png)
*Welcome screen introducing the PC 4 Mobile App Developer experience and its 3 interactive highlights.*

#### 3.2 Main Workspace with Screen Guide Overlay
![Screen Guide Overlay](docs/images/02-guide-overlay.png)
*Step-by-step arrow guide (`화면 구성 안내`) pointing out each interactive panel on first entry.*

#### 3.3 Main Workspace — Home Tab (iPhone Frame, Light Mode)
![Home Tab - iPhone Light Mode](docs/images/03-home-iphone-light.png)
*3-column layout showing the Device Controller (left), interactive iPhone mockup with mission checklist toggled (center), and live `[TOUCH EVENT]` console logs (right).*

#### 3.4 Cafeteria / Fortune Tab (Galaxy Frame, Dark Mode)
![Fortune Tab - Galaxy Dark Mode](docs/images/04-fortune-galaxy-dark.png)
*Switched live to the Galaxy frame and Dark Mode, displaying a flipped fortune card with recommended menu and corresponding `[STATE]` / `[TOUCH EVENT]` logs.*

#### 3.5 Booth Vote Tab & Active Push Notification Banner
![Vote Tab and Push Notification](docs/images/05-vote-push-notification.png)
*Submitted a 5-star review in the Booth Vote tab while triggering a live push notification banner at the top of the smartphone screen, logged under `[STORAGE]` and `[PUSH]`.*

---

### 4. Verified Local Environment & Package Versions

The application was built, verified, and captured on the following local environment:

| Category | Item | Verified Version / Details |
| --- | --- | --- |
| **Operating System** | Windows | `Microsoft Windows 11 Pro` (`Microsoft Windows NT 10.0.26200.0`, 64-bit) |
| **Runtime** | Node.js | `v24.15.0` |
| **Package Manager** | npm | `11.12.1` |
| **Version Control** | Git | `git version 2.56.1.windows.2` |
| **UI Framework** | `react` / `react-dom` | `19.3.1` |
| **Build Tool** | `vite` | `8.4.3` (Dev Server Port: `5174`) |
| **Vite React Plugin** | `@vitejs/plugin-react` | `6.3.1` |
| **Language** | `typescript` | `7.0.2` (`~7.0.2`) |
| **Styling** | `tailwindcss` / `@tailwindcss/vite` | `4.3.5` |
| **Icons** | `lucide-react` | `1.91.0` |
| **Linter** | `oxlint` | `1.98.0` (`^1.97.0`) |

---

### 5. Project Structure

```text
career-04-app/
├── docs/
│   └── images/                        # Local execution screenshots embedded in README
│       ├── 01-start-screen.png
│       ├── 02-guide-overlay.png
│       ├── 03-home-iphone-light.png
│       ├── 04-fortune-galaxy-dark.png
│       └── 05-vote-push-notification.png
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── DeviceController.tsx       # Left 25%: Device frame, Dark Mode, Push trigger
│   │   ├── ScreenGuideOverlay.tsx     # Interactive 8-step arrow onboarding overlay
│   │   ├── SmartphoneMockup.tsx       # Center 40%: iPhone/Galaxy mockup & 3 app tabs
│   │   ├── StartScreen.tsx            # Initial welcome screen
│   │   └── TechInfoPanel.tsx          # Right 35%: Web vs App info & live event log console
│   ├── data/
│   │   └── initialData.ts             # Initial todos, 5-item fortune pool, default state
│   ├── App.tsx                        # Main state management, localStorage sync, 3-column layout
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── types.ts                       # TypeScript interfaces & union types
├── .oxlintrc.json                     # Oxlint configuration
├── index.html                         # HTML entry (title: 코드온 진로 체험관 | PC 4. 앱 개발자)
├── package.json
├── start.bat                          # Windows one-click install & launch script
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts                     # Vite config (port 5174, React + Tailwind CSS v4)
```

---

### 6. Getting Started (Local Execution)

#### Option A: Windows One-Click Launch
Double-click `start.bat` in the project root. It automatically installs `node_modules` (if missing) and runs `npm run dev -- --open`.

#### Option B: Manual CLI Setup
```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs at http://localhost:5174)
npm run dev

# 3. Type-check and build for production
npm run build

# 4. Preview the production build locally
npm run preview

# 5. Run the Oxlint linter
npm run lint
```

> **Note**: This system was designed, built, and documented with the assistance of **Google Antigravity** (AI agentic coding assistant).

---

<a id="korean-documentation"></a>

## 📖 한국어 문서 (Korean Documentation)

### 1. 프로젝트 개요

이 프로젝트는 **코드온 진로 체험관 — PC 4. 앱 개발자 (Mobile App Developer)** 부스를 위해 제작된 인터랙티브 진로 체험 웹 애플리케이션입니다.  
이 시스템의 모든 사용자 화면(UI), 메뉴, 미션 체크리스트, 운세 카드, 푸시 알림 및 안내 오버레이는 **한국어(`lang="ko"`)로 제작**되었습니다(단, 개발자용 실시간 이벤트 로그 콘솔의 `TOUCH EVENT`, `STATE`, `PUSH`, `STORAGE`, `SYSTEM` 태그 등은 표준 영문 기술 표기를 사용합니다).  
체험자는 단순히 설명을 읽는 대신, 화면 중앙의 스마트폰 목업을 직접 터치(클릭)하고 좌측 컨트롤러로 기기 프레임(아이폰/갤럭시), 다크 모드, 푸시 알림을 조작하며 우측 콘솔에서 앱 내부 상태 변화와 이벤트 로그를 실시간으로 확인할 수 있습니다.

### 2. 주요 기능

1. **체험 시작 화면 (`StartScreen`)**
   - 모바일 앱 개발자 직무 소개 및 3가지 핵심 체험 포인트를 안내합니다.
   - **체험 시작하기** 버튼을 누르면 화살표 가이드와 함께 3단 체험 화면으로 진입합니다.
2. **8단계 화면 구성 안내 오버레이 (`ScreenGuideOverlay`)**
   - 처음 진입 시 각 영역의 역할을 화살표와 함께 단계별로 안내합니다.
   - 언제든 건너뛰기/닫기가 가능하며, 상단 헤더의 **화면 설명** 버튼으로 다시 열 수 있습니다.
3. **3단 인터랙티브 작업 화면 (`App.tsx`)**
   - **좌측 패널 — 25% (`DeviceController`)**:
     - **기기 프레임 전환**: **아이폰(`iphone`, iOS 스타일)** 과 **갤럭시(`galaxy`, Android One UI 스타일)** 프레임을 실시간으로 전환합니다.
     - **테마 전환**: **라이트 모드 / 다크 모드(`isDarkMode`)** 를 즉시 전환합니다.
     - **푸시 알림 테스트**: 스마트폰 상단에 3초간 유지되는 가상 푸시 알림 배너(`[코드온] 부스 체험 완료 스탬프가 도착했습니다!`)를 전송합니다.
   - **중앙 패널 — 40% (`SmartphoneMockup`)**:
     - **홈(`홈`) 탭**: 체험 미션 체크리스트(`INITIAL_TODOS`) 완료 토글 및 진행률 표시.
     - **급식/운세(`급식/운세`) 탭**: 카드 뒤집기 애니메이션과 함께 5종의 오늘의 운세(`FORTUNE_POOL`) 및 추천 급식 메뉴 확인.
     - **부스 투표(`부스 투표`) 탭**: 1~5점 별점 선택, 한 줄 평 작성, 평균 평점 계산 및 최근 리뷰 목록 반영.
   - **우측 패널 — 35% (`TechInfoPanel`)**:
     - **웹(Web)과 앱(App)의 차이**: 푸시 알림, 하드웨어 센서(카메라·GPS·진동·생체인증), 오프라인/로컬 저장소 특징 설명.
     - **실시간 이벤트 로그 콘솔**: `TOUCH EVENT`, `STATE`, `PUSH`, `STORAGE`, `SYSTEM` 유형별로 색상 구분된 최근 30개의 실시간 로그를 타임스탬프와 함께 출력합니다.
4. **`localStorage` 자동 저장 및 초기화**
   - 기기 프레임, 다크 모드, 활성 탭, 체크리스트, 투표 점수/리뷰 등 모든 상태는 브라우저 `localStorage`(`codeon_pc4_app_dev_state_v1`)에 자동 저장됩니다.
   - 상단 **처음으로 (Reset)** 버튼 클릭 시 저장된 상태를 초기화하고 시작 화면으로 복귀합니다.

---

### 3. 로컬 실행 스크린샷

아래 모든 스크린샷은 로컬 개발 서버(`http://localhost:5174/`, 1440×900 해상도)에서 직접 실행 및 조작하여 촬영한 실제 화면입니다.

#### 3.1 시작 화면
![시작 화면](docs/images/01-start-screen.png)
*PC 4 앱 개발자 진로 체험 소개와 3가지 체험 포인트를 보여주는 시작 화면입니다.*

#### 3.2 화면 구성 안내 오버레이
![화면 구성 안내 오버레이](docs/images/02-guide-overlay.png)
*체험 시작 시 각 컨트롤러와 패널의 역할을 단계별 화살표로 안내하는 오버레이 화면입니다.*

#### 3.3 메인 체험 화면 — 홈 탭 (아이폰 프레임 · 라이트 모드)
![홈 탭 - 아이폰 라이트 모드](docs/images/03-home-iphone-light.png)
*좌측 기기 컨트롤러(25%), 중앙 아이폰 홈 탭 미션 체크리스트(40%), 우측 실시간 `[TOUCH EVENT]` 로그 콘솔(35%)이 동작하는 모습입니다.*

#### 3.4 급식/운세 탭 (갤럭시 프레임 · 다크 모드)
![급식/운세 탭 - 갤럭시 다크 모드](docs/images/04-fortune-galaxy-dark.png)
*갤럭시 프레임과 다크 모드로 전환한 뒤 운세 카드를 뽑아 추천 급식 메뉴와 `[STATE]` / `[TOUCH EVENT]` 로그가 기록된 화면입니다.*

#### 3.5 부스 투표 탭 및 푸시 알림 배너 실행 화면
![부스 투표 및 푸시 알림](docs/images/05-vote-push-notification.png)
*부스 투표 탭에서 별점 5점과 한 줄 평을 등록하고 푸시 알림을 전송하여 상단 알림 배너와 `[STORAGE]` / `[PUSH]` 로그가 동시에 표시된 화면입니다.*

---

### 4. 확인된 로컬 컴퓨터 환경 및 패키지 버전

이 프로젝트는 아래의 실제 로컬 PC 환경에서 검증 및 실행되었습니다.

| 구분 | 항목 | 확인된 버전 / 상세 정보 |
| --- | --- | --- |
| **운영체제 (OS)** | Windows | `Microsoft Windows 11 Pro` (`Microsoft Windows NT 10.0.26200.0`, 64비트) |
| **런타임** | Node.js | `v24.15.0` |
| **패키지 매니저** | npm | `11.12.1` |
| **형상 관리** | Git | `git version 2.56.1.windows.2` |
| **UI 프레임워크** | `react` / `react-dom` | `19.3.1` |
| **빌드 도구** | `vite` | `8.4.3` (개발 서버 포트: `5174`) |
| **Vite React 플러그인** | `@vitejs/plugin-react` | `6.3.1` |
| **언어** | `typescript` | `7.0.2` (`~7.0.2`) |
| **스타일링** | `tailwindcss` / `@tailwindcss/vite` | `4.3.5` |
| **아이콘** | `lucide-react` | `1.91.0` |
| **린터** | `oxlint` | `1.98.0` (`^1.97.0`) |

---

### 5. 프로젝트 디렉터리 구조

```text
career-04-app/
├── docs/
│   └── images/                        # README에 첨부된 로컬 실행 스크린샷
│       ├── 01-start-screen.png
│       ├── 02-guide-overlay.png
│       ├── 03-home-iphone-light.png
│       ├── 04-fortune-galaxy-dark.png
│       └── 05-vote-push-notification.png
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── DeviceController.tsx       # 좌측 25%: 기기 프레임, 다크 모드, 푸시 알림 버튼
│   │   ├── ScreenGuideOverlay.tsx     # 8단계 화살표 화면 안내 오버레이
│   │   ├── SmartphoneMockup.tsx       # 중앙 40%: 아이폰/갤럭시 목업 및 3개 앱 탭
│   │   ├── StartScreen.tsx            # 체험 시작 안내 화면
│   │   └── TechInfoPanel.tsx          # 우측 35%: 웹 vs 앱 비교 및 실시간 이벤트 로그 콘솔
│   ├── data/
│   │   └── initialData.ts             # 초기 미션 목록, 운세 5종 데이터, 기본 상태값
│   ├── App.tsx                        # 전체 상태 관리, localStorage 동기화, 3단 레이아웃
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   └── types.ts                       # TypeScript 타입 및 인터페이스 정의
├── .oxlintrc.json                     # Oxlint 린트 설정
├── index.html                         # 엔트리 HTML (제목: 코드온 진로 체험관 | PC 4. 앱 개발자)
├── package.json
├── start.bat                          # Windows 원클릭 의존성 설치 및 실행 스크립트
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── vite.config.ts                     # Vite 설정 (포트 5174, React + Tailwind CSS v4)
```

---

### 6. 로컬 실행 방법

#### 방법 A: Windows 원클릭 실행 (`start.bat`)
프로젝트 루트 폴더의 `start.bat` 파일을 더블 클릭하면 `node_modules` 자동 설치 후 `npm run dev -- --open`으로 브라우저가 자동으로 열립니다.

#### 방법 B: 터미널(CLI) 직접 실행
```bash
# 1. 의존성 패키지 설치
npm install

# 2. 로컬 개발 서버 실행 (http://localhost:5174)
npm run dev

# 3. TypeScript 타입 검사 및 프로덕션 빌드
npm run build

# 4. 빌드된 결과물 로컬 미리보기
npm run preview

# 5. Oxlint 코드 린트 검사
npm run lint
```

> **참고**: 이 시스템은 AI 에이전트 **Google Antigravity**의 도움을 받아 설계·구현 및 문서화되었습니다.
