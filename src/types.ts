// ============================================================
// admin-web 공통 타입 정의 (단계 A1)
// 백엔드 연결 시 이 타입에 맞춰 API 응답을 매핑한다.
// ============================================================

// ---------- 공통 ----------
export type Urgency = '낮음' | '보통' | '높음' | '긴급';
export type ReportStatus = '접수' | '확인중' | '담당배정' | '처리중' | '완료' | '보류';

// ---------- 접근성 제보 ----------
export interface AccessibilityReport {
  id: string;
  title: string;
  building: string;
  category: '엘리베이터' | '경사로' | '화장실' | '출입문' | '점자블록' | '기타';
  urgency: Urgency;
  status: ReportStatus;
  reporter: string;
  reporterRole: '장애학생' | '비장애학생' | '교직원';
  empathy: number;
  helpCount: number;
  createdAt: string;
  assignee?: string;
  summary: string;
  publicDataMatch?: string;
}

// ---------- 공공데이터 비교 ----------
export interface PublicDataSource {
  id: string;
  name: string;
  category: '시설' | '교통' | '편의' | '안전';
  records: number;
  lastSync: string;
  reliability: number;
}

export interface PublicDataComparison {
  id: string;
  facility: string;
  building: string;
  publicValue: string;
  fieldValue: string;
  verdict: '일치' | '불일치' | '확인필요';
  risk: Urgency;
  reportCount: number;
  lastReportedAt: string;
}

// ---------- 개선 워크플로우 ----------
export type WorkflowStage = '접수' | '분석' | '협의' | '시공' | '검증' | '완료';

export interface ImprovementTask {
  id: string;
  title: string;
  building: string;
  stage: WorkflowStage;
  dueDate: string;
  owner: string;
  department: string;
  linkedReports: number;
  progress: number;
  evidence: string;
}

// ---------- 경험 피드 ----------
export interface Story {
  id: string;
  author: string;
  title: string;
  visibility: '공개' | '센터전용' | '비공개';
  hasSensitive: boolean;
  anonymized: boolean;
  excerpt: string;
  createdAt: string;
  category: '이동' | '수업' | '생활' | '진로';
}

// ---------- 행정지원 신청 ----------
export type SupportRequestType =
  | '시험시간연장'
  | '강의자료사전제공'
  | '학습보조기기대여'
  | '속기지원'
  | '이동지원'
  | '기타';

export type SupportRequestStatus = '접수' | '검토중' | '교수회신대기' | '승인' | '반려' | '완료';

export interface SupportRequest {
  id: string;
  studentName: string;
  studentId: string;
  type: SupportRequestType;
  course?: string;
  professor?: string;
  due?: string;
  status: SupportRequestStatus;
  createdAt: string;
  attachments: number;
  aiSummary: string;
  draftEmail: string;
  note?: string;
}

// ---------- 도움 요청(동행) ----------
export interface HelpRequest {
  id: string;
  requester: string;
  category: '수업이동' | '식사' | '행사' | '문화' | '공모전' | '기타';
  destination: string;
  scheduledAt: string;
  status: '모집중' | '매칭완료' | '진행중' | '종료' | '취소';
  matchedHelper?: string;
  linkedReportId?: string;
}

// ---------- 3D 씬 (Gaussian Splatting) ----------
export interface SplatScene {
  id: string;
  facilityName: string;
  building: string;
  fileSize: string;
  uploadedAt: string;
  uploadedBy: string;
  visible: boolean;
  thumbnail: string;
  status: '처리중' | '게시' | '비공개' | '실패';
}

// ---------- 반복 문제 분석 ----------
export interface CategoryStat {
  category: string;
  count: number;
  trend: number;
}

export interface BuildingStat {
  building: string;
  reportCount: number;
  unresolved: number;
}

// ---------- 월간 리포트 ----------
export interface MonthlyHighlight {
  building: string;
  reportCount: number;
  resolved: number;
  unresolved: number;
  topIssue: string;
}
