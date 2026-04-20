/**
 * 포트폴리오 정적 데이터 — UI는 script.js에서 마운트
 * @global PORTFOLIO, SKILL_UI
 */
(function (w) {
  const P = "./서다희/";
  const PIC = "https://picsum.photos";

  w.PORTFOLIO = {
    clients: [
      {
        id: "client-woowabros",
        logo: { kind: "img", src: `${P}우아한형제들_한글로고_가로형.png`, alt: "우아한형제들", width: 200, height: 40 },
        subsections: [
          {
            id: "woowabros-app",
            title: "주문 담당 QA",
            projects: [
              {
                title: "삼성전자 협업 'Nowbar' 런칭 및 연동 검증",
                period: "2024.12 - 2025.03",
                chip: "APP",
                tooltip: "app",
                img: { src: `${P}나우바.png`, contain: true },
                bullets: [
                  "주문 접수부터 배달 완료까지, Nowbar의 데이터가 지연 없이 갱신되는지 E2E 검증",
                  "One UI 7 환경 내에서 앱 상태 변화 시 Nowbar의 노출/소멸 로직 검증",
                  "네트워크 단절 및 기기 종료 등 엣지케이스의 설계로 안정성 향상",
                  "삼성전자와 협업하여 Joint Test 시나리오 설계 및 테스트 리드",
                ],
              },
            ],
          },
          {
            id: "woowabros-baeminclub",
            title: "공통 담당 QA(App Native, 배민클럽 멤버십)",
            projects: [
              {
                title: "배민클럽 X 티빙 제휴",
                period: "2025.04 - 2025.05",
                chip: "WebApp",
                tooltip: "app",
                img: { src: `${P}티빙.jpg` },
                bullets: [
                  "외부 제휴사 API 연동 프로세스 가입/해지 시나리오를 E2E로 검증",
                  "정기 결제 케이스, 딥링크 검증",
                  "에러케이스 및 엣지케이스 검증",
                ],
              },
              {
                title: "프리퀀시 신규 프로그램",
                period: "2025.07 - 2025.08",
                chip: "WebApp",
                tooltip: "app",
                img: { src: `${P}프리퀀시.png` },
                bullets: [
                  "유저 타겟팅 이벤트 페이지 생성",
                  "어드민부터 신규 프론트단 까지 전체 프로세스 검증",
                  "예외케이스, KST Timezone, 딥링크, 알림센터 등 다양한 케이스 검증",
                ],
              },
              {
                title: "배민클럽 X 유튜브 제휴",
                period: "2025.08 - 2025.09",
                chip: "WebApp",
                tooltip: "app",
                img: { src: `${P}유튜브.jpg` },
                bullets: [
                  "외부 제휴사 API 연동 프로세스 가입/해지 시나리오를 E2E로 검증",
                  "물리적 시차로 인한 구독 케이스 검증",
                  "정기 결제 케이스, 딥링크 검증",
                  "에러케이스 및 엣지케이스 검증",
                ],
              },
              {
                title: "배민클럽 원터치 가입",
                period: "2025.08 - 2025.08",
                chip: "WebApp",
                tooltip: "app",
                img: { src: `${P}원터치.png`, contain: true },
                bullets: [
                  "신규 회원 구독 유치를 위한 A/B 실험 진행 및 검증",
                  "에러케이스 및 엣지케이스 검증",
                  "구독부터 결제까지의 프로세스 검증",
                  "디바이스 별 해상도 검증",
                ],
              },
              {
                title: "배민스타일 2.0 개편",
                period: "2025.06 - 2025.07",
                chip: "APP",
                tooltip: "app",
                img: { src: `${P}스타일 2.0.png`, contain: true },
                bullets: ["전체 UI 개편에 따른 해상도/OS별 UI 정합성 검증", "대규모 디자인 변경에 따른 기능 영향도 분석 및 테스트 리드"],
              },
              {
                title: "정기 앱배포 리딩",
                period: "2025.05 - 2026.04",
                chip: "APP",
                tooltip: "app",
                img: { src: `${P}2.0 메인.png`, style: "object-position: center 10%;" },
                bullets: [
                  "1주 단위의 정기 앱 배포 QA 리드",
                  "Native 영역 변경 시 통합테스트, 리그레션, 스모크 테스트, 결제 테스트 리드",
                  "앱 심사 전 전반적인 기능이 정상적으로 동작하는지 확인",
                  "핫픽스 발생 시 핫픽스 대응",
                ],
              },
            ],
          },
          {
            id: "woowabros-coupon",
            title: "코어 & 통합서비스플랫폼 QA(쿠폰, 인센티브, 즉시할인 등 혜택 관리)",
            projects: [
              {
                title: "푸드 쿠폰 자동적용",
                period: "2025.09 - 2025.10",
                chip: "Server",
                tooltip: "app",
                img: {
                  src: `${P}쿠폰 자동적용3.jpeg`,
                  style: "object-position: center;",
                },
                bullets: [
                  "푸드 쿠폰 자동적용 API 로직 검증",
                  "지면별 프론트 노출 확인",
                  "쿠폰 종류별, 할인 종류별 페어와이즈 검증",
                  "예외케이스, 엣지케이스 검증",
                ],
              },
              {
                title: "타임세일",
                period: "2026.01 - 2026.03",
                chip: "Server",
                tooltip: "app",
                img: { src: `${P}타임세일.png`, contain: true },
                bullets: [
                  "타 도메인간의 연동 테스트",
                  "형상 관리 주도(동일 도메인 내 타 과제 배포형상 관리)",
                  "쿠폰 타입 신규 생성으로 인한 쿠폰 전체 API 검증",
                  "타임세일 쿠폰과 할인 금액 계산 로직 검증",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "client-igs",
        logo: { kind: "img", src: `${P}IGS.png`, alt: "IGS", width: 200, height: 40 },
        projects: [
          {
            title: "테스트",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/180/400/250` },
            bullets: ["퍼블리싱 · 반응형"],
          },
          {
            title: "프로젝트 제목",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/48/400/250` },
            bullets: ["프론트 · Vue"],
          },
          {
            title: "프로젝트 제목",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/119/400/250` },
            bullets: ["유지보수"],
          },
        ],
      },
      {
        id: "client-bootcamp",
        logo: { kind: "text", text: "국비" },
        projects: [
          {
            title: "테스트",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/180/400/250` },
            bullets: ["퍼블리싱 · 반응형"],
          },
          {
            title: "프로젝트 제목",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/48/400/250` },
            bullets: ["프론트 · Vue"],
          },
          {
            title: "프로젝트 제목",
            period: "—",
            chip: "PC | MO",
            tooltip: "pc-mo",
            img: { src: `${PIC}/id/119/400/250` },
            bullets: ["유지보수"],
          },
        ],
      },
    ],
  };

  const D = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
  w.SKILL_UI = {
    marquee: [
      `${D}/python/python-original.svg`,
      `${D}/java/java-original.svg`,
      `${D}/javascript/javascript-original.svg`,
      `${D}/html5/html5-original.svg`,
      `${D}/css3/css3-original.svg`,
      `${D}/git/git-original.svg`,
      `${D}/postman/postman-original.svg`,
      "https://cdn.simpleicons.org/cursor",
      "https://cdn.simpleicons.org/swagger/85EA2D",
      `${D}/firebase/firebase-plain.svg`,
      `${D}/jira/jira-original.svg`,
      `${D}/confluence/confluence-original.svg`,
      `${D}/slack/slack-original.svg`,
      `${D}/oracle/oracle-original.svg`,
    ],
    skills: [
      { src: `${D}/python/python-original.svg`, label: "Python" },
      { src: `${D}/java/java-original.svg`, label: "Java" },
      { src: `${D}/javascript/javascript-original.svg`, label: "JavaScript" },
      { src: `${D}/html5/html5-original.svg`, label: "HTML" },
      { src: `${D}/css3/css3-original.svg`, label: "CSS" },
      { src: `${D}/oracle/oracle-original.svg`, label: "SQL (Oracle 쿼리)" },
      { src: `${D}/git/git-original.svg`, label: "Git" },
    ],
    tools: [
      { src: `${D}/postman/postman-original.svg`, label: "Postman" },
      { src: "https://cdn.simpleicons.org/cursor", label: "Cursor · AI 바이브 코딩" },
      { src: `${P}charles.png`, label: "Charles", imgClass: "skill-img--charles" },
      { src: "https://cdn.simpleicons.org/swagger/85EA2D", label: "Swagger" },
      { src: `${D}/firebase/firebase-plain.svg`, label: "Crashlytics" },
      { src: `${D}/jira/jira-original.svg`, label: "Jira" },
      { src: `${D}/confluence/confluence-original.svg`, label: "Confluence" },
      { src: `${D}/slack/slack-original.svg`, label: "Slack" },
      { src: `${D}/oracle/oracle-original.svg`, label: "Oracle" },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);
