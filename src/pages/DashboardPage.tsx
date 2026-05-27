import { Box, Card, CardContent, Typography, Chip, LinearProgress, Button, Divider, Avatar, ButtonBase } from '@mui/material';
import {
  HeartHandshake,
  Award,
  Users,
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  FileBarChart2,
} from 'lucide-react';

const kpis = [
  {
    label: '이번 학기 매칭',
    value: '184',
    sub: '전 학기 대비',
    delta: '+22%',
    deltaUp: true,
    icon: HeartHandshake,
    color: '#4338CA',
    bg: '#EEF0FF',
  },
  {
    label: '누적 봉사시간',
    value: '1,247h',
    sub: '활동확인서 23건',
    delta: '+18%',
    deltaUp: true,
    icon: Award,
    color: '#047857',
    bg: '#D1FAE5',
  },
  {
    label: '등록 학생',
    value: '412',
    sub: '장애 78 · 비장애 334',
    delta: '+31',
    deltaUp: true,
    icon: Users,
    color: '#BE185D',
    bg: '#FCE7F3',
  },
  {
    label: 'SOS 호출 (월)',
    value: '6',
    sub: '평균 응답 2.4분',
    delta: '-2',
    deltaUp: false,
    icon: ShieldAlert,
    color: '#B91C1C',
    bg: '#FEE2E2',
  },
];

const matchingFunnel = [
  { stage: '접수', count: 42, color: '#A5B4FC' },
  { stage: '매칭 대기', count: 28, color: '#6366F1' },
  { stage: '일정 조율', count: 21, color: '#4338CA' },
  { stage: '동행 진행', count: 14, color: '#312E81' },
  { stage: '종료/설문', count: 79, color: '#047857' },
];
const funnelTotal = matchingFunnel.reduce((s, x) => s + x.count, 0);

const recentMatchings = [
  { id: 1, user: '익명 이용자', helper: '김** 제공자', activity: '도서관 학습 동행', date: '05.18 14:00', status: '확정' },
  { id: 2, user: '익명 이용자', helper: '이** 제공자', activity: '캠퍼스 산책', date: '05.19 10:00', status: '진행중' },
  { id: 3, user: '익명 이용자', helper: '박** 제공자', activity: '학생회관 행사 참여', date: '05.20 18:00', status: '확정' },
  { id: 4, user: '익명 이용자', helper: '매칭 대기', activity: '점심 동행', date: '05.21 12:30', status: '대기' },
];

const pendingTasks = [
  { id: 1, icon: Award, label: '활동확인서 발급 대기', count: 7, color: '#047857' },
  { id: 2, icon: HeartHandshake, label: '매칭 수동 승인 필요', count: 4, color: '#4338CA' },
  { id: 3, icon: AlertTriangle, label: '시설 신고 검토', count: 3, color: '#B45309' },
  { id: 4, icon: ShieldAlert, label: 'SOS 후속 조치 필요', count: 1, color: '#B91C1C' },
];

const reportShortcuts = [
  { id: 1, label: '학기 운영 성과 보고서', sub: '교육부 대학기본역량진단용' },
  { id: 2, label: '장애학생 지원 실태조사 자료', sub: '국가장애인평생교육진흥원' },
  { id: 3, label: '입학처 홍보 자료', sub: 'DEI 지표 통계' },
];

export default function DashboardPage() {
  return (
    <Box sx={{ p: 3 }}>
      {/* KPI Row */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2, mb: 3 }}>
        {kpis.map((k) => {
          const Icon = k.icon;
          const TrendIcon = k.deltaUp ? TrendingUp : TrendingDown;
          return (
            <Card key={k.label} sx={{ borderRadius: '14px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 40, height: 40, borderRadius: '10px',
                      bgcolor: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={20} color={k.color} />
                  </Box>
                  <Chip
                    icon={<TrendIcon size={12} aria-hidden="true" />}
                    label={k.delta}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      bgcolor: k.deltaUp ? '#D1FAE5' : '#FEE2E2',
                      color: k.deltaUp ? '#065F46' : '#991B1B',
                      '& .MuiChip-icon': { color: k.deltaUp ? '#065F46' : '#991B1B', ml: 0.5 },
                    }}
                  />
                </Box>
                <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280', mb: 0.25 }}>{k.label}</Typography>
                <Typography sx={{ fontSize: '1.75rem', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
                  {k.value}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#9CA3AF', mt: 0.5 }}>{k.sub}</Typography>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* Main grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5 }}>
        {/* Left column */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Funnel */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                    매칭 단계별 현황
                  </Typography>
                  <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
                    총 {funnelTotal}건 · 2026-1학기 누적
                  </Typography>
                </Box>
                <Button
                  size="small"
                  endIcon={<ChevronRight size={14} aria-hidden="true" />}
                  sx={{ textTransform: 'none', color: '#4338CA' }}
                >
                  상세
                </Button>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {matchingFunnel.map((f) => {
                  const pct = Math.round((f.count / funnelTotal) * 100);
                  return (
                    <Box key={f.stage}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#374151' }}>
                          {f.stage}
                        </Typography>
                        <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
                          {f.count}건 ({pct}%)
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={pct}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#F3F4F6',
                          '& .MuiLinearProgress-bar': { bgcolor: f.color },
                        }}
                      />
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>

          {/* Recent matchings */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ p: 2.5, pb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  최근 매칭
                </Typography>
                <Button
                  size="small"
                  endIcon={<ChevronRight size={14} aria-hidden="true" />}
                  sx={{ textTransform: 'none', color: '#4338CA' }}
                >
                  전체보기
                </Button>
              </Box>
              <Divider />
              {recentMatchings.map((m, idx) => {
                const statusColor =
                  m.status === '확정' ? { bg: '#D1FAE5', fg: '#065F46' }
                  : m.status === '진행중' ? { bg: '#EEF0FF', fg: '#4338CA' }
                  : { bg: '#FEF3C7', fg: '#92400E' };
                return (
                  <Box key={m.id}>
                    <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#111827' }}>
                          {m.activity}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                          {m.user} ↔ {m.helper}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: '0.8125rem', color: '#4B5563', minWidth: 100, textAlign: 'right' }}>
                        {m.date}
                      </Typography>
                      <Chip
                        label={m.status}
                        size="small"
                        sx={{ bgcolor: statusColor.bg, color: statusColor.fg, fontWeight: 700, fontSize: '0.7rem' }}
                      />
                    </Box>
                    {idx < recentMatchings.length - 1 && <Divider />}
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Box>

        {/* Right column */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Pending tasks */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700, mb: 1.5 }}>
                처리 대기 작업
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {pendingTasks.map((t) => {
                  const Icon = t.icon;
                  return (
                    <ButtonBase
                      key={t.id}
                      aria-label={`${t.label} ${t.count}건`}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: '10px',
                        border: '1px solid #E5E7EB',
                        width: '100%',
                        justifyContent: 'flex-start',
                        '&:hover': { bgcolor: '#F9FAFB' },
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 36, height: 36, borderRadius: '8px',
                          bgcolor: `${t.color}15`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}
                      >
                        <Icon size={18} color={t.color} />
                      </Box>
                      <Typography sx={{ flex: 1, fontSize: '0.875rem', fontWeight: 600, textAlign: 'left' }}>
                        {t.label}
                      </Typography>
                      <Chip
                        label={t.count}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          bgcolor: t.color,
                          color: '#fff',
                          minWidth: 28,
                        }}
                      />
                    </ButtonBase>
                  );
                })}
              </Box>
            </CardContent>
          </Card>

          {/* Satisfaction */}
          <Card sx={{ borderRadius: '14px', bgcolor: '#0F172A', color: '#fff' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <CheckCircle2 size={18} color="#34D399" aria-hidden="true" />
                <Typography sx={{ fontSize: '0.875rem', color: '#94A3B8' }}>
                  학생 만족도 (최근 30일)
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.1 }}>
                4.7<Box component="span" sx={{ fontSize: '1rem', color: '#94A3B8', fontWeight: 500 }}>/5.0</Box>
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#94A3B8', mt: 0.5, mb: 2 }}>
                응답 132건 · 전 학기 대비 +0.3
              </Typography>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 1.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography sx={{ fontSize: '0.75rem', color: '#94A3B8' }}>NPS</Typography>
                <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: '#34D399' }}>+42</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ fontSize: '0.75rem', color: '#94A3B8' }}>재참여 의향</Typography>
                <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: '#34D399' }}>89%</Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Report shortcuts */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <FileBarChart2 size={18} color="#4338CA" aria-hidden="true" />
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  바로 출력
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {reportShortcuts.map((r) => (
                  <ButtonBase
                    key={r.id}
                    aria-label={`${r.label}, ${r.sub} 다운로드`}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      p: 1.5,
                      borderRadius: '10px',
                      bgcolor: '#F9FAFB',
                      border: '1px solid #E5E7EB',
                      width: '100%',
                      justifyContent: 'flex-start',
                      '&:hover': { bgcolor: '#F3F4F6' },
                    }}
                  >
                    <Box sx={{ flex: 1, textAlign: 'left' }}>
                      <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                        {r.label}
                      </Typography>
                      <Typography sx={{ fontSize: '0.7rem', color: '#6B7280' }}>
                        {r.sub}
                      </Typography>
                    </Box>
                    <Download size={16} color="#4338CA" aria-hidden="true" />
                  </ButtonBase>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
