# admin-fe / admin-web 기능 비교 및 admin-web 보강 계획

## 목적

`admin-fe`를 기능 기준선으로 삼아 `admin-web`에 없는 접근성 개선 운영 기능을 식별하고, 기존 `admin-web`의 매칭/학생/확인서 운영 기능을 유지하면서 어떤 순서로 보강할지 정리한다.

검토 기준 파일:

- `admin-fe/src/App.tsx`
- `admin-fe/src/components/Sidebar.tsx`
- `admin-fe/src/pages/*.tsx`
- `admin-fe/src/services/api.ts`
- `admin-fe/src/types.ts`
- `admin-web/src/App.tsx`
- `admin-web/src/pages/*.tsx`

## 전제

- 두 앱 모두 현재는 실제 백엔드 없이 프론트 목업 데이터 중심이다.
- `admin-fe`는 ONDA 접근성 제보, 공공데이터 비교, 경험 피드, 개선 워크플로우, 월간 리포트까지 이어지는 "접근성 개선 운영" 흐름이 강하다.
- `admin-web`은 MUI 기반 UI로 완성도가 높고, 학생/매칭/봉사시간/활동확인서/SOS/공지/평가지표 리포트 등 "학교 운영 백오피스" 기능이 강하다.
- `admin-web`에 기능을 추가할 때는 기존 MUI 레이아웃과 디자인 톤을 유지하고, `admin-fe`의 기능과 데이터 모델을 옮기는 방향이 가장 현실적이다.

## 전체 구조 차이

| 항목 | admin-fe | admin-web | 차이 |
|---|---|---|---|
| 라우팅 | `react-router-dom` 기반 URL 라우팅 | `currentPage` 상태 기반 화면 전환 | `admin-fe`는 직접 URL 접근/공유가 가능하고, `admin-web`은 새로고침 시 현재 화면 상태가 보존되지 않는다. |
| UI 프레임 | 자체 CSS, `Layout`, `Sidebar`, `Topbar`, `Toast` | MUI `Drawer`, `AppBar`, `Card`, `Typography` | `admin-web`은 시각적 완성도는 높지만 공통 Toast/API 계층이 없다. |
| 데이터 계층 | `types.ts`, `data/mockData.ts`, `services/api.ts`로 분리 | 각 페이지 내부 상수 배열 중심 | `admin-fe`는 백엔드 전환 경계가 명확하고, `admin-web`은 페이지별 목업이 흩어져 있다. |
| 기능 흐름 | 제보 -> 분석 -> 개선 과제 -> 월간 리포트 | 학생/매칭 -> 확인서 -> 공지/평가지표 | 다루는 운영 도메인이 다르다. |

## 메뉴 기준 기능 비교

### admin-fe 보유 기능

| 메뉴 | 핵심 기능 | admin-web 대응 상태 |
|---|---|---|
| 대시보드 | 신규 제보, 공감, 도움 요청, 평균 응답, 미해결 제보, 캠퍼스 제보 밀도, 반복 제보 TOP 5, AI 우선 조치 추천 | `admin-web` 대시보드는 매칭/봉사시간/SOS/만족도 중심이라 접근성 제보 KPI가 부족하다. |
| 접근성 제보 | 제보 목록/상세, 상태 필터, 검색, 담당자 배정, 우선순위 변경, 공공데이터 연결, AI 추천 조치, 개선 요청서 초안, 처리 메모, 담당 부서, 해결 체크리스트, 첨부 Mock, 처리 이력 | `admin-web`의 `FacilitiesPage`에 시설 신고 요약은 있으나 상세 처리 기능은 없다. |
| 공공데이터 비교 | 데이터 출처 분류, 공공데이터와 현장 제보 불일치 비교, 위험도, 관리자 조치 | `admin-web`의 `FacilitiesPage`에 공공데이터 연동 카드만 있고 비교 테이블과 판정 흐름은 없다. |
| 반복 문제 분석 | 문제 유형별/건물별 분포, AI 요약, 반복 제보 TOP 5, 리포트 전송 | `admin-web`에는 독립 분석 화면이 없다. |
| 도움 요청 | 도움 요청 검색/상태 필터, 요청 상세, 센터 판단, 접근성 제보 연결, 상태 변경, 처리 이력 | `admin-web`의 `SosLogPage`는 SOS 호출 이력 중심이며, 동행/이동 도움 요청 운영과 제보 연결 기능은 없다. |
| 경험 피드 | 사용자 경험 검색, 공개 범위 변경, AI 익명화 결과, 민감정보 검수, 원문/공개본 비교, 리포트 반영 | `admin-web`에는 경험 피드 관리 화면이 없다. |
| 개선 워크플로우 | 개선 과제 목록, 단계별 카운트, 과제 상세, 단계 변경 | `admin-web`에는 처리 대기 작업 카드만 있고 개선 과제 전용 화면은 없다. |
| 월간 리포트 | 접근성 월간 리포트 문서형 화면, 고위험 미해결, 건물별 리포트, 개선 요청서 미리보기, PDF/CSV/공유 Mock | `admin-web`의 `ReportsPage`는 평가 지표/외부 제출 리포트 중심이며 접근성 제보 기반 월간 리포트는 없다. |
| 시연 가이드 | 발표 흐름, 평가 항목 매핑, 백엔드 TODO, 시연 체크리스트 | `admin-web`에는 없다. 운영 앱에는 필수는 아니지만 발표/심사용이면 이식 가치가 있다. |
| 설정 | Mock 세션, API 매핑표, 백엔드 체크리스트, 로딩/에러/빈 상태, 역할 정책, 개인정보 보호, 감사 로그 | `admin-web` 설정은 기관 정보, 알림, 관리자 권한, MOU 중심이다. API/권한/감사 정책 정보가 부족하다. |

### admin-web 보유 기능

| 메뉴 | 핵심 기능 | admin-fe 대응 상태 |
|---|---|---|
| 학생 관리 | 장애학생/비장애학생 탭, 검색, 인증 상태, 매칭 수, 봉사시간, 매너, 상태, CSV/초대 버튼 | `admin-fe`에는 없다. |
| 매칭 관리 | 매칭 상태 탭, 검색, 이용자/제공자, 일정, 인정 시간, 학교 공동 인증, 페이지네이션 | `admin-fe`에는 없다. |
| 봉사·활동확인서 | 봉사시간 집계, 발급 대기/발급 이력, 협약/템플릿, 목표 달성률 | `admin-fe`에는 없다. |
| 시설(무장애 지도) | 시설 수, 엘리베이터/경사로/전용 화장실 통계, 사용자 시설 신고, 공공데이터 연동 카드 | `admin-fe`의 접근성 제보/공공데이터 기능과 부분 중복된다. |
| SOS 모니터링 | 긴급 호출 배너, 월간 SOS 통계, 호출 이력, 전화/메시지 액션 | `admin-fe`의 도움 요청과 부분 중복되지만 긴급 SOS에 더 특화되어 있다. |
| 공지 | 대상별 공지, 고정/예약/임시저장, 조회수, 미리보기/편집/삭제 액션 | `admin-fe`에는 없다. |
| 리포트·평가지표 | 교육부/실태조사/법령/DEI 리포트, 발행 일정, 법령 이행률 | `admin-fe`의 월간 접근성 리포트와 목적이 다르다. |
| 설정 | 기관 정보, 알림, 관리자 권한, 협약 기관 | `admin-fe` 설정과 합치면 운영 설정 + 기술/권한 정책 화면이 된다. |

## 핵심 차이 요약

1. `admin-fe`는 접근성 문제를 학교 개선 과제로 전환하는 업무 흐름이 완성되어 있다.
2. `admin-web`은 학생/매칭/확인서/공지 등 실제 학교 운영자가 매일 보는 관리 기능이 더 많다.
3. `admin-fe`는 도메인 타입과 API 경계가 좋아 백엔드 전환 계획을 세우기 쉽다.
4. `admin-web`은 UI 프레임이 더 정돈되어 있으므로, 새 기능은 `admin-fe` 화면을 그대로 복사하기보다 MUI 화면으로 재구현하는 편이 낫다.
5. 이름이 충돌하는 `ReportsPage`는 주의해야 한다. `admin-web`의 `ReportsPage`는 평가지표 리포트이고, `admin-fe`의 `ReportsPage`는 접근성 제보 관리다.

## admin-web에 우선 추가할 기능

우선순위는 `admin-fe`의 접근성 개선 흐름을 끊기지 않게 만드는 순서로 잡는다.

| 우선순위 | 추가 기능 | 이유 | 권장 admin-web 메뉴명 |
|---:|---|---|---|
| 1 | 접근성 제보 관리 | 공공데이터, 분석, 워크플로우, 리포트의 원천 데이터다. | `접근성 제보` |
| 2 | 공공데이터 비교 | `FacilitiesPage`의 공공데이터 연동 카드를 실제 판단 화면으로 확장한다. | `공공데이터 비교` 또는 시설 하위 탭 |
| 3 | 반복 문제 분석 | 제보를 단순 목록이 아닌 우선순위 의사결정으로 바꾼다. | `반복 문제 분석` |
| 4 | 개선 워크플로우 | 제보 처리와 시설/교무 부서 전달 과정을 추적한다. | `개선 워크플로우` |
| 5 | 월간 접근성 리포트 | 학교 제출/시설 개선 요청 근거를 만든다. | `접근성 리포트` |
| 6 | 경험 피드 관리 | 사용자 경험을 리포트 근거로 쓰기 위해 익명화/공개 검수가 필요하다. | `경험 피드` |
| 7 | 도움 요청 관리 | 기존 SOS와 연결하되 일반 도움 요청과 긴급 SOS를 구분한다. | `도움 요청` |
| 8 | API/권한/감사 설정 | 실제 운영 전 필수지만 화면 기능 이식 후 붙이는 편이 범위 관리가 쉽다. | `운영 설정` |
| 9 | 시연 가이드 | 발표용 앱이면 유용하지만 운영 백오피스에는 선택 사항이다. | `시연 가이드` |

## 권장 작업 방식

### 1단계: 데이터/API 경계부터 이식

먼저 `admin-fe`의 아래 파일을 `admin-web` 스타일에 맞게 가져온다.

- `admin-fe/src/types.ts` -> `admin-web/src/types.ts`
- `admin-fe/src/data/mockData.ts` -> `admin-web/src/data/mockData.ts`
- `admin-fe/src/services/api.ts` -> `admin-web/src/services/api.ts`

이 단계의 목표는 `admin-web` 페이지에서 더 이상 페이지 내부 상수만 보지 않고, 접근성 도메인 데이터는 공통 API 함수로 가져오게 하는 것이다. 기존 `admin-web`의 학생/매칭/확인서 목업은 당장 옮기지 않아도 된다.

주의점:

- 실제 `fetch`를 붙이지 않는다.
- `admin-fe`의 함수 시그니처를 최대한 유지한다.
- `admin-web` 기존 페이지와 이름이 겹치지 않게 접근성 제보 페이지는 `AccessibilityReportsPage.tsx`처럼 새 이름을 쓴다.

### 2단계: admin-web 네비게이션 구조 확장

현재 `admin-web/src/App.tsx`는 `currentPage` 상태로 화면을 전환한다. 단기적으로는 이 방식을 유지하고 메뉴만 늘리는 것이 가장 작은 변경이다.

권장 메뉴 그룹:

| 그룹 | 메뉴 |
|---|---|
| 운영 | 대시보드, 매칭 관리, 봉사·활동확인서, SOS 모니터링 |
| 학생 | 학생 관리, 공지 |
| 접근성 개선 | 접근성 제보, 공공데이터 비교, 반복 문제 분석, 도움 요청, 경험 피드, 개선 워크플로우 |
| 리포트 | 리포트·평가지표, 접근성 월간 리포트 |
| 설정 | 설정 |

장기적으로 URL 공유와 새로고침 복원을 원하면 `react-router-dom`을 `admin-web`에도 도입한다. 다만 첫 이식 단계에서는 라우터 전환까지 같이 하면 변경 범위가 커진다.

### 3단계: 화면은 복사보다 MUI로 재구성

`admin-fe`의 자체 CSS 화면을 그대로 붙이면 `admin-web`의 MUI 톤과 달라진다. 기능 로직은 참고하되 화면은 아래 방식으로 재구성한다.

- 목록/상세 분할: MUI `Card`, `Box`, `table` 또는 `DataGrid` 후보 사용
- 상태/긴급도: `Chip`으로 통일
- 담당자/우선순위/단계 변경: `Button`, `Tabs`, `ToggleButton` 계열 사용
- 검색/필터: `TextField`, `Tabs`, `Chip` 조합 사용
- 완료/저장 피드백: `Snackbar` 또는 공통 Toast 도입

### 4단계: 기능별 이식 상세

#### 접근성 제보 관리

새 파일 후보:

- `admin-web/src/pages/AccessibilityReportsPage.tsx`

이식 기능:

- 제보 검색
- 상태 필터
- 제보 목록 테이블
- 상세 패널
- 담당자 배정
- 우선순위 변경
- 상태 변경
- 공공데이터 연결 정보
- AI 추천 조치
- 개선 요청서 초안
- 처리 메모/부서/체크리스트/첨부 Mock
- 처리 이력

기존 `admin-web/src/pages/FacilitiesPage.tsx`의 사용자 시설 신고 목록은 접근성 제보 관리로 링크하거나 요약 카드로만 남긴다.

#### 공공데이터 비교

새 파일 후보:

- `admin-web/src/pages/PublicDataComparisonPage.tsx`

이식 기능:

- 공공데이터 출처 목록
- 카테고리 필터
- 데이터 품질 요약
- 공공데이터 기록 vs 현장 제보 비교 테이블
- 판정과 위험도 표시

`FacilitiesPage`의 공공데이터 연동 카드는 이 화면으로 이동하는 요약 위젯으로 바꾸는 것이 좋다.

#### 반복 문제 분석

새 파일 후보:

- `admin-web/src/pages/RepeatedIssuesPage.tsx`

이식 기능:

- 문제 유형별 분포
- 건물별 제보 수
- AI 요약
- 반복 제보 TOP 5
- 리포트 반영 버튼

대시보드에도 접근성 KPI 카드를 일부 노출해 이 화면으로 이어지게 한다.

#### 개선 워크플로우

새 파일 후보:

- `admin-web/src/pages/ImprovementWorkflowPage.tsx`

이식 기능:

- 단계별 카운트
- 개선 과제 목록
- 개선 과제 상세
- 단계 변경
- 다음 조치/근거 데이터 표시

접근성 제보 상세에서 "개선 과제로 보기" 버튼을 통해 연결한다.

#### 월간 접근성 리포트

새 파일 후보:

- `admin-web/src/pages/AccessibilityMonthlyReportPage.tsx`

이식 기능:

- 월간 주요 지표
- 고위험 미해결 제보
- 많이 제보된 건물
- 많이 공감받은 문제
- 건물별 리포트 카드
- 개선 요청서 미리보기
- PDF/CSV/공유 Mock 액션

기존 `ReportsPage`는 `PerformanceReportsPage` 성격으로 유지하고, 접근성 월간 리포트는 별도 메뉴로 둔다.

#### 경험 피드 관리

새 파일 후보:

- `admin-web/src/pages/StoriesModerationPage.tsx`

이식 기능:

- 경험 피드 검색
- 공개/비공개/센터 전용 전환
- AI 익명화 결과
- 민감정보 검수
- 원문/공개본 비교
- 리포트 반영

민감정보 화면이므로 실제 백엔드 전환 시 역할 기반 접근 제어를 먼저 붙여야 한다.

#### 도움 요청 관리

새 파일 후보:

- `admin-web/src/pages/HelpRequestsPage.tsx`

이식 기능:

- 일반 도움 요청 목록
- 상태 필터/검색
- 센터 판단
- 접근성 제보 연결
- 상태 변경
- 처리 이력

기존 `SosLogPage`는 긴급 호출 전용으로 유지한다. 두 화면의 차이는 다음처럼 정의한다.

- `SOS 모니터링`: 즉시 대응, 전화/메시지, 긴급 호출 이력
- `도움 요청`: 동행/이동/지원 요청 운영, 미응답 추적, 접근성 제보 연결

#### 설정 보강

기존 `SettingsPage`에 아래 섹션을 추가하거나 별도 탭으로 분리한다.

- API 연결 상태
- 화면별 API 매핑표
- 백엔드 구현 체크리스트
- 로딩/에러/빈 상태 정책
- 역할별 접근 정책
- 개인정보/위치정보 보호 정책
- 관리자 활동 로그

## 파일명 충돌 및 리네이밍 제안

| 현재/추가 대상 | 권장 이름 | 이유 |
|---|---|---|
| `admin-web/src/pages/ReportsPage.tsx` | 유지 또는 `PerformanceReportsPage.tsx` | 현재 기능은 평가지표 리포트다. |
| `admin-fe/src/pages/ReportsPage.tsx` 이식본 | `AccessibilityReportsPage.tsx` | 접근성 제보 관리와 평가지표 리포트를 구분한다. |
| `admin-fe/src/pages/MonthlyReportPage.tsx` 이식본 | `AccessibilityMonthlyReportPage.tsx` | 기존 `ReportsPage`와 목적이 다르다. |
| `admin-fe/src/pages/AnalysisPage.tsx` 이식본 | `RepeatedIssuesPage.tsx` | 화면 목적이 더 명확하다. |
| `admin-fe/src/pages/StoriesPage.tsx` 이식본 | `StoriesModerationPage.tsx` | 일반 피드가 아니라 관리자 검수 화면임을 드러낸다. |
| `admin-fe/src/pages/WorkflowPage.tsx` 이식본 | `ImprovementWorkflowPage.tsx` | 어떤 워크플로우인지 명확히 한다. |

## 백엔드 전환을 고려한 데이터 모델

`admin-fe/src/types.ts`의 아래 타입은 `admin-web`에서도 재사용 가치가 높다.

- `AccessibilityReport`
- `HelpRequest`
- `Story`
- `PublicDataSource`
- `PublicDataComparison`
- `ImprovementTask`
- `WorkflowStage`
- `AdminStats`
- `Urgency`
- `ReportStatus`

추가로 `admin-web` 고유 기능에는 별도 타입이 필요하다.

- `Student`
- `Matching`
- `Certificate`
- `SosCase`
- `Announcement`
- `PerformanceReport`
- `PartnerInstitution`

초기에는 한 파일에 몰아넣기보다 도메인별 타입 파일로 나누는 편이 좋다.

예시:

- `src/types/accessibility.ts`
- `src/types/operations.ts`
- `src/types/settings.ts`

단, 현재 규모에서는 먼저 `src/types.ts` 하나로 시작해도 무방하다. 타입이 길어지면 그때 분리한다.

## 구현 순서 제안

1. `admin-web`에 접근성 도메인 타입/Mock/API 파일 추가
2. 공통 Toast 또는 Snackbar 추가
3. `AccessibilityReportsPage` 추가
4. `App.tsx` 네비게이션에 `접근성 개선` 그룹 추가
5. `PublicDataComparisonPage` 추가
6. `RepeatedIssuesPage` 추가
7. `ImprovementWorkflowPage` 추가
8. `AccessibilityMonthlyReportPage` 추가
9. `StoriesModerationPage` 추가
10. `HelpRequestsPage` 추가
11. `SettingsPage`에 API/권한/감사/개인정보 섹션 추가
12. 대시보드에 접근성 제보 KPI와 바로가기 추가
13. 빌드 확인

## 검증 기준

각 단계는 최소한 아래 기준을 만족해야 완료로 본다.

- `npm run build`가 성공한다.
- 새 메뉴 클릭 시 화면이 정상 표시된다.
- 검색/필터/상태 변경 등 화면 내 상호작용이 깨지지 않는다.
- Mock 기능은 실제 저장처럼 보이지 않게 표시한다.
- 기존 학생/매칭/확인서/SOS/공지/리포트 기능은 사라지지 않는다.
- 이름이 비슷한 리포트/제보 메뉴는 사용자가 혼동하지 않게 라벨을 구분한다.

## 결론

`admin-web`을 최종 관리자 앱으로 본다면, `admin-fe`를 그대로 대체하는 방식보다 `admin-web`의 MUI 운영 백오피스 위에 `admin-fe`의 접근성 개선 도메인을 흡수하는 방식이 좋다.

가장 먼저 해야 할 일은 `admin-fe`의 데이터/API 경계를 `admin-web`에 옮기고, 그 다음 `접근성 제보 관리 -> 공공데이터 비교 -> 반복 문제 분석 -> 개선 워크플로우 -> 월간 접근성 리포트` 순서로 화면을 추가하는 것이다. 이 순서가 제보 데이터가 실제 개선 요청과 리포트로 이어지는 핵심 흐름을 가장 빨리 완성한다.
