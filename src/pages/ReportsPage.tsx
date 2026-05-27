import { Box, Card, CardContent, Typography, Chip, Button, Divider, ButtonBase, LinearProgress } from '@mui/material';
import { FileBarChart2, Download, ExternalLink, GraduationCap, Building2, Scale, TrendingUp, Calendar, FileText } from 'lucide-react';

const kpis = [
  { label: '학기 매칭 성사율', value: '92%', target: '85%', color: '#047857' },
  { label: '평균 응답 시간(SOS)', value: '2.4분', target: '5분 이내', color: '#4338CA' },
  { label: '학생 만족도', value: '4.7', target: '4.5', color: '#BE185D' },
  { label: '재참여 의향', value: '89%', target: '70%', color: '#B45309' },
];

const reports = [
  {
    id: 1,
    icon: GraduationCap,
    title: '교육부 대학기본역량진단 보고서',
    sub: '장애학생 지원 영역 정량 지표 포함',
    period: '2026-1학기',
    pages: 14,
    color: '#4338CA',
    bg: '#EEF0FF',
  },
  {
    id: 2,
    icon: Building2,
    title: '국가장애인평생교육진흥원 실태조사 자료',
    sub: '연간 운영 실적 + 통계',
    period: '2025년도 연간',
    pages: 22,
    color: '#047857',
    bg: '#D1FAE5',
  },
  {
    id: 3,
    icon: Scale,
    title: '법령 의무 이행 점검 리포트',
    sub: '특수교육법 32조 / 장애인차별금지법 14조',
    period: '2026-1학기',
    pages: 8,
    color: '#B91C1C',
    bg: '#FEE2E2',
  },
  {
    id: 4,
    icon: TrendingUp,
    title: '입학처 홍보 자료용 DEI 통계',
    sub: '학교 포용성 지표 시각화',
    period: '최근 1년',
    pages: 6,
    color: '#BE185D',
    bg: '#FCE7F3',
  },
];

const schedule = [
  { label: '월간 운영 리포트', next: '2026.06.01', auto: true },
  { label: '학기말 종합 보고서', next: '2026.06.25', auto: true },
  { label: '교육부 제출 자료', next: '2026.08.30', auto: false },
];

export default function ReportsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ borderRadius: '14px', mb: 3, background: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)', color: '#fff' }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <FileBarChart2 size={20} color="#fff" aria-hidden="true" />
            <Typography sx={{ fontSize: '0.875rem', color: '#E0E7FF', fontWeight: 600 }}>
              2026-1학기 운영 성과
            </Typography>
          </Box>
          <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, mb: 0.5 }}>
            클릭 한 번으로 평가 지표 리포트 출력
          </Typography>
          <Typography sx={{ fontSize: '0.875rem', color: '#E0E7FF', mb: 2 }}>
            매칭 현황 · 학생 만족도 · 봉사시간 누적 · SOS 응답 시간이 자동 집계됩니다
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 1.5 }}>
            {kpis.map((k) => (
              <Box
                key={k.label}
                sx={{
                  p: 1.5, borderRadius: '10px',
                  bgcolor: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                <Typography sx={{ fontSize: '0.7rem', color: '#E0E7FF', mb: 0.25 }}>{k.label}</Typography>
                <Typography sx={{ fontSize: '1.375rem', fontWeight: 800, lineHeight: 1.1 }}>{k.value}</Typography>
                <Typography sx={{ fontSize: '0.65rem', color: '#C7D2FE', mt: 0.25 }}>목표 {k.target}</Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' }, gap: 2.5 }}>
        {/* Reports */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700, mb: 0.5 }}>
              자동 생성 리포트
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', mb: 2 }}>
              학교 행정 보고·외부 제출용으로 즉시 다운로드 가능
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {reports.map((r) => {
                const Icon = r.icon;
                return (
                  <Box
                    key={r.id}
                    sx={{
                      p: 2, borderRadius: '12px',
                      border: '1px solid #E5E7EB',
                      display: 'flex', alignItems: 'center', gap: 2,
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 44, height: 44, borderRadius: '10px',
                        bgcolor: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}
                    >
                      <Icon size={22} color={r.color} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700 }}>{r.title}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{r.sub}</Typography>
                      <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
                        <Chip
                          label={r.period}
                          size="small"
                          sx={{ height: 20, fontSize: '0.6875rem', bgcolor: '#F3F4F6', color: '#4B5563' }}
                        />
                        <Typography sx={{ fontSize: '0.7rem', color: '#9CA3AF' }}>
                          {r.pages} 페이지 · PDF/XLSX
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ExternalLink size={14} aria-hidden="true" />}
                        sx={{ textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}
                      >
                        미리보기
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<Download size={14} aria-hidden="true" />}
                        sx={{ textTransform: 'none', bgcolor: r.color, boxShadow: 'none' }}
                      >
                        PDF
                      </Button>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Schedule */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <Calendar size={18} color="#4338CA" aria-hidden="true" />
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  발행 일정
                </Typography>
              </Box>
              {schedule.map((s, idx) => (
                <Box key={s.label}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.25 }}>
                    <Box>
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{s.label}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>다음 발행 {s.next}</Typography>
                    </Box>
                    <Chip
                      label={s.auto ? '자동' : '수동'}
                      size="small"
                      sx={{
                        height: 22, fontSize: '0.6875rem', fontWeight: 700,
                        bgcolor: s.auto ? '#D1FAE5' : '#FEF3C7',
                        color: s.auto ? '#065F46' : '#92400E',
                      }}
                    />
                  </Box>
                  {idx < schedule.length - 1 && <Divider />}
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* Compliance */}
          <Card sx={{ borderRadius: '14px', bgcolor: '#F9FAFB' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <Scale size={18} color="#B91C1C" aria-hidden="true" />
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  법령 의무 이행 현황
                </Typography>
              </Box>
              <Box sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: '0.8125rem' }}>특수교육법 제32조</Typography>
                  <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, color: '#047857' }}>이행 92%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={92} sx={{ height: 6, borderRadius: 3, '& .MuiLinearProgress-bar': { bgcolor: '#047857' } }} />
              </Box>
              <Box sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: '0.8125rem' }}>장애인차별금지법 제14조</Typography>
                  <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, color: '#047857' }}>이행 88%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={88} sx={{ height: 6, borderRadius: 3, '& .MuiLinearProgress-bar': { bgcolor: '#047857' } }} />
              </Box>
              <Button
                fullWidth
                startIcon={<FileText size={14} aria-hidden="true" />}
                sx={{ mt: 1, textTransform: 'none', color: '#4338CA' }}
              >
                점검 체크리스트 보기
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
