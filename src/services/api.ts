// ============================================================
// admin-web services/api.ts (단계 A1)
// 현재는 Mock 데이터를 그대로 반환한다. 백엔드 연결 시 시그니처를 유지하고 내부만 fetch로 교체한다.
// ============================================================

import {
  accessibilityReports,
  buildingStats,
  categoryStats,
  helpRequests,
  improvementTasks,
  monthlyHighlights,
  splatScenes,
  stories,
  supportRequests,
} from '../data/mockData';

import type {
  AccessibilityReport,
  HelpRequest,
  ImprovementTask,
  SplatScene,
  Story,
  SupportRequest,
} from '../types';

const wait = (ms = 80) => new Promise<void>((r) => setTimeout(r, ms));

// ---------- 접근성 제보 ----------
export async function listAccessibilityReports(): Promise<AccessibilityReport[]> {
  await wait();
  return accessibilityReports;
}

// ---------- 개선 워크플로우 ----------
export async function listImprovementTasks(): Promise<ImprovementTask[]> {
  await wait();
  return improvementTasks;
}

// ---------- 경험 피드 ----------
export async function listStories(): Promise<Story[]> {
  await wait();
  return stories;
}

// ---------- 행정지원 ----------
export async function listSupportRequests(): Promise<SupportRequest[]> {
  await wait();
  return supportRequests;
}

export async function generateProfessorEmail(req: SupportRequest): Promise<string> {
  await wait(160);
  if (req.draftEmail) return req.draftEmail;
  return `안녕하세요 ${req.professor ?? '교수님'},\n\n장애학생지원센터입니다. ${req.studentName} 학생(${req.studentId})의 ${req.type} 관련 안내드립니다.\n\n감사합니다.\n장애학생지원센터`;
}

// ---------- 도움 요청 ----------
export async function listHelpRequests(): Promise<HelpRequest[]> {
  await wait();
  return helpRequests;
}

// ---------- 3D 씬 ----------
export async function listSplatScenes(): Promise<SplatScene[]> {
  await wait();
  return splatScenes;
}

// ---------- 분석/리포트 ----------
export async function getCategoryStats() {
  await wait();
  return categoryStats;
}

export async function getBuildingStats() {
  await wait();
  return buildingStats;
}

export async function getMonthlyHighlights() {
  await wait();
  return monthlyHighlights;
}
