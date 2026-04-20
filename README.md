# 서다희 포트폴리오 웹사이트

> QA 엔지니어 서다희의 개인 포트폴리오 사이트

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 목적 | QA 엔지니어 개인 포트폴리오 |
| 작성자 | 서다희 |
| 현재 소속 | 우아한형제들 재직 중 |
| 경력 | 2년 5개월 |
| 참여 프로젝트 | 40개 이상 |

---

## 파일 구조

```
dhseo/
├── index.html       # 메인 HTML 구조
├── styles.css       # 전체 스타일 (957줄)
├── script.js        # 인터랙션 로직 (154줄)
├── README.md        # 프로젝트 문서 (현재 파일)
└── 서다희/
    ├── 서다희.png                       # 프로필 사진
    ├── 우아한형제들_한글로고_가로형.png   # 우아한형제들 로고
    ├── IGS.png                          # IGS 로고
    ├── 나우바.png                        # Nowbar 프로젝트 썸네일
    └── 스타일 2.0.png                   # 배민스타일 2.0 썸네일
```

---

## 기술 스택

- **HTML5** — 시맨틱 마크업, `<template>` 태그 활용
- **CSS3** — CSS Custom Properties(변수), Grid, Flexbox, sticky 포지셔닝, 미디어 쿼리
- **Vanilla JavaScript** — 외부 라이브러리 없음 (IIFE 패턴)
- **Pretendard** — CDN을 통한 한국어 웹폰트
- **Devicons** — CDN을 통한 기술 스택 아이콘

---

## 페이지 구성

### 1. 히어로 섹션 (`sec01`)
- 프로필 이미지 (원형 마스크 + 랜덤 글로우 애니메이션)
- 이름 및 직함 표시
- 프로필 통계 (경력 / 프로젝트 수 / 재직 상태)
- 다크·라이트 모드 전환 버튼
- CONTACT ME 셔터 (hover 시 SNS 링크 노출)
  - 카카오톡, GitHub, LinkedIn, 블로그

### 2. 탭 네비게이션 (`sub-nav`)
- **Projects** / **My Skills** 두 탭
- sticky 포지셔닝으로 스크롤 시 상단 고정
- 스크롤 위치에 따라 활성 탭 자동 동기화
- 파란색 밑줄 인디케이터 슬라이드 애니메이션

### 3. 프로젝트 섹션 (`section-projects`)
좌측 사이드바(Wing) + 우측 콘텐츠 2컬럼 레이아웃

#### 사이드바 (Wing)
클라이언트별 네비게이션으로 클릭 시 해당 섹션으로 스크롤 이동

| 클라이언트 | 서브 카테고리 |
|-----------|-------------|
| 우아한형제들 | App / 배민클럽 / 쿠폰&인센티브 |
| IGS | — |
| 국비지원 풀스텍 과정 | — |

#### 프로젝트 카드 그리드
- 3열 그리드 (반응형: 태블릿 2열, 모바일 1열)
- 카드 hover 시 테두리 파란색 전환 + 썸네일 확대
- 디바이스 타입 칩 (APP / PC\|MO) — hover/focus 시 툴팁 표시

#### 주요 프로젝트 (우아한형제들)

| 프로젝트 | 분류 | 주요 내용 |
|---------|------|---------|
| 삼성전자 협업 'Nowbar' 런칭 및 연동 검증 | App | E2E 검증, One UI 7 환경 테스트, 엣지케이스 설계, Joint Test 리드 |
| 배민스타일 2.0 개편 | App | 전체 UI 개편 해상도/OS별 정합성 검증, 기능 영향도 분석 및 테스트 리드 |

### 4. 스킬 섹션 (`section-skills`)
카드 2개 (SKILLS / TOOLS) 가로 배치, hover 시 아이콘 위로 이동 애니메이션

#### SKILLS
HTML · CSS · JavaScript · jQuery · React · Vue

#### TOOLS
Figma · Photoshop · Slack · GitHub

### 5. 클로징 섹션 (`closing`)
- 방문 감사 메시지
- 카카오톡 연락 CTA 버튼

### 6. 푸터 (`footer`)
- 맨 위로 링크
- 저작권 표시 (연도 자동 갱신)

---

## 주요 기능 구현

### 다크모드 / 라이트모드 토글
- CSS Custom Properties(`--bg`, `--text` 등)를 `.dark-mod` 클래스로 일괄 오버라이드
- `localStorage`에 사용자 선택값 저장 → 재방문 시 유지
- 전환 시 `transition: 0.35s` 부드러운 색상 변화

### 프로필 글로우 애니메이션
- 2초마다 랜덤 hex 컬러 생성 → `box-shadow` blur 원의 색상 변경
- CSS `transition: background-color 2s linear`으로 부드럽게 전환
- `prefers-reduced-motion` 미디어 쿼리 대응 (접근성)

### 탭·스크롤 동기화
- `scroll` 이벤트에서 `getBoundingClientRect()`로 스킬 섹션 위치 감지
- 네비게이션 밑줄 인디케이터 CSS 클래스 토글로 슬라이드

### 툴팁 시스템
- `<template id="tooltip-tpl-*">` 태그에 툴팁 콘텐츠 정의
- JS에서 `data-tooltip-template` 값으로 매칭, `cloneNode(true)`로 DOM에 주입
- CSS hover/focus-within으로 표시 제어 (pointer-events, opacity)

### Wing 사이드바 네비게이션
- 클릭 이벤트 위임(delegation) 패턴으로 처리
- 서브 앵커 버튼, 브랜치 라벨, 최상위 항목 각각 별도 처리
- 키보드(`Enter`, `Space`) 접근성 대응

---

## 반응형 브레이크포인트

| 구간 | 변경 사항 |
|------|---------|
| `> 900px` | 프로젝트: 사이드바 + 콘텐츠 가로 배치, 3열 그리드 |
| `≤ 900px` | 사이드바 static 전환, Wing 가로 배열, 2열 그리드 |
| `≤ 600px` | 다크모드 버튼 우상단 이동, Skills 카드 전체 너비 |
| `≤ 520px` | 1열 그리드 |

---

## 접근성 고려사항

- ARIA 속성: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-expanded`, `aria-controls`, `role="tooltip"`, `aria-label`
- 이미지 대체 텍스트 (`alt` 속성)
- 키보드 포커스 스타일 (`.device-chip:focus-visible`)
- `prefers-reduced-motion` 미디어 쿼리 — 모션 감소 시 애니메이션 0.01ms로 단축
- 스크롤바 숨김 (`::-webkit-scrollbar`)

---

## 디자인 시스템

### 색상 변수

| 변수 | 라이트 | 다크 |
|-----|--------|------|
| `--bg` | `#fff` | `rgb(53, 53, 53)` |
| `--text` | `#303030` | `#fff` |
| `--muted` | `#888` | `#e0e0e0` |
| `--blue` (포인트) | `#3584f9` | `#3584f9` (동일) |
| `--line` | `#dfdfdf` | `rgba(255,255,255,0.35)` |

### 폰트
- **Pretendard** (CDN, v1.3.9)
- 폴백: `-apple-system`, `BlinkMacSystemFont`, `system-ui`, `sans-serif`
- `word-break: keep-all` — 한국어 줄바꿈 최적화

---

*Last updated: 2026-03-30*
