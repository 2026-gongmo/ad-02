import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Avatar,
  Divider,
  Stack,
  Snackbar,
  Alert,
  IconButton,
} from '@mui/material';
import {
  FileText,
  Download,
  Share2,
  Printer,
  AlertCircle,
  TrendingUp,
  Sparkles,
  Building2,
  Calendar,
} from 'lucide-react';

import { getMonthlyHighlights, listAccessibilityReports } from '../services/api';
import type { AccessibilityReport, MonthlyHighlight } from '../types';

export default function AccessibilityMonthlyReportPage() {
  const [highlights, setHighlights] = useState<MonthlyHighlight[]>([]);
  const [highRiskUnresolved, setHighRiskUnresolved] = useState<AccessibilityReport[]>([]);
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    getMonthlyHighlights().then(setHighlights);
    listAccessibilityReports().then((rows) => {
      setHighRiskUnresolved(
        rows.filter((r) => (r.urgency === '높음' || r.urgency === '긴급') && r.status !== '완료'),
      );
    });
  }, []);

  const total = highlights.reduce((s, h) => s + h.reportCount, 0);
  const resolved = highlights.reduce((s, h) => s + h.resolved, 0);
  const unresolved = highlights.reduce((s, h) => s + h.unresolved, 0);
  const resolveRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return (
    <Box sx={{ p: 3, maxWidth: 1080, mx: 'auto' }}>
      {/* 문서 헤더 */}
      <Card sx={{ borderRadius: '16px', mb: 2.5 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <FileText size={18} color="#4338CA" aria-hidden="true" />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#4338CA', letterSpacing: '0.05em' }}>
                  ACCESSIBILITY MONTHLY REPORT
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '1.5rem', fontWeight: 800 }}>2026년 5월 접근성 리포트</Typography>
              <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280', mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Calendar size={14} aria-hidden="true" /> 2026.05.01 — 2026.05.31 · 한빛대학교 장애학생지원센터
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <IconButton onClick={() => setSnack('PDF 다운로드 (Mock)')} aria-label="PDF 다운로드">
                <Download size={18} aria-hidden="true" />
              </IconButton>
              <IconButton onClick={() => setSnack('인쇄 (Mock)')} aria-label="인쇄">
                <Printer size={18} aria-hidden="true" />
              </IconButton>
              <IconButton onClick={() => setSnack('공유 링크 복사 (Mock)')} aria-label="공유">
                <Share2 size={18} aria-hidden="true" />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 2 }}>
            <Metric label="총 제보" value={`${total}건`} sub="전월 대비 +8%" color="#4338CA" />
            <Metric label="완료" value={`${resolved}건`} sub={`${resolveRate}% 해결률`} color="#047857" />
            <Metric label="미해결" value={`${unresolved}건`} sub="고위험 4건 포함" color="#B91C1C" />
            <Metric label="평균 처리" value="4.2일" sub="목표 5일 이내" color="#92400E" />
          </Box>
        </CardContent>
      </Card>

      {/* AI 요약 */}
      <Card sx={{ borderRadius: '14px', mb: 2.5, bgcolor: '#F5F3FF', border: '1px solid #DDD6FE' }}>
        <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: '#DDD6FE', color: '#6D28D9', width: 40, height: 40 }}>
            <Sparkles size={20} aria-hidden="true" />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: '0.875rem', fontWeight: 800, color: '#5B21B6', mb: 0.5 }}>월간 핵심 요약</Typography>
            <Typography sx={{ fontSize: '0.8125rem', color: '#4C1D95', lineHeight: 1.8 }}>
              5월에는 엘리베이터 관련 제보가 전체의 35%를 차지하며 가장 많았고, 학생회관 후문 경사로(IMP-128)는 시공 단계에 들어갔습니다.
              제1공학관 미해결 비율이 32%로 가장 높아 6월 우선 처리 대상으로 분류합니다. 공공데이터와의 불일치 4건은 별도 공공데이터 정정 요청이 필요합니다.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* 고위험 미해결 */}
      <Card sx={{ borderRadius: '14px', mb: 2.5 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <AlertCircle size={18} color="#B91C1C" aria-hidden="true" />
            <Typography sx={{ fontSize: '0.9375rem', fontWeight: 800 }}>고위험 미해결 제보</Typography>
            <Chip label={`${highRiskUnresolved.length}건`} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: '#FEE2E2', color: '#991B1B' }} />
          </Box>
          {highRiskUnresolved.length === 0 ? (
            <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>고위험 미해결 제보가 없습니다</Typography>
          ) : (
            <Stack divider={<Divider />}>
              {highRiskUnresolved.map((r) => (
                <Box key={r.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.25 }}>
                  <Chip label={r.urgency} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: '#FEE2E2', color: '#991B1B' }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{r.title}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                      {r.building} · 접수 {r.createdAt} · 공감 {r.empathy}
                    </Typography>
                  </Box>
                  <Chip label={r.status} size="small" variant="outlined" sx={{ height: 22 }} />
                </Box>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      {/* 건물별 */}
      <Card sx={{ borderRadius: '14px', mb: 2.5 }}>
        <CardContent>
          <Typography sx={{ fontSize: '0.9375rem', fontWeight: 800, mb: 1.5 }}>건물별 리포트</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5 }}>
            {highlights.map((h) => (
              <Box key={h.building} sx={{ p: 2, border: '1px solid #E5E7EB', borderRadius: '12px' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Avatar sx={{ bgcolor: '#EEF2FF', color: '#4338CA', width: 32, height: 32 }}>
                    <Building2 size={16} aria-hidden="true" />
                  </Avatar>
                  <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700 }}>{h.building}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, mb: 1 }}>
                  <Mini label="총" value={h.reportCount} />
                  <Mini label="완료" value={h.resolved} color="#047857" />
                  <Mini label="미해결" value={h.unresolved} color="#B91C1C" />
                </Box>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                  주요 이슈 · <Box component="span" sx={{ color: '#111827', fontWeight: 600 }}>{h.topIssue}</Box>
                </Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* 액션 */}
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
        <Button variant="outlined" startIcon={<TrendingUp size={16} aria-hidden="true" />} onClick={() => setSnack('CSV 내보내기 (Mock)')} sx={{ textTransform: 'none' }}>
          CSV 내보내기
        </Button>
        <Button variant="contained" startIcon={<FileText size={16} aria-hidden="true" />} onClick={() => setSnack('개선 요청서 일괄 생성 (Mock)')} sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}>
          개선 요청서 일괄 생성
        </Button>
      </Box>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}

function Metric({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <Box sx={{ p: 2, border: '1px solid #E5E7EB', borderRadius: '12px' }}>
      <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 700 }}>{label}</Typography>
      <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color, lineHeight: 1.2, mt: 0.25 }}>{value}</Typography>
      <Typography sx={{ fontSize: '0.6875rem', color: '#9CA3AF', mt: 0.25 }}>{sub}</Typography>
    </Box>
  );
}

function Mini({ label, value, color = '#111827' }: { label: string; value: number; color?: string }) {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography sx={{ fontSize: '0.625rem', color: '#9CA3AF', fontWeight: 700 }}>{label}</Typography>
      <Typography sx={{ fontSize: '1.125rem', fontWeight: 800, color, lineHeight: 1.2 }}>{value}</Typography>
    </Box>
  );
}
