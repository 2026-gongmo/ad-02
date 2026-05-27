import { Box, Card, CardContent, Typography, Chip, Button, Avatar, Divider, LinearProgress, IconButton } from '@mui/material';
import { Award, FileText, Download, CheckCircle2, Clock, GraduationCap, Stamp, Printer, ChevronRight } from 'lucide-react';

const summary = [
  { label: '이번 학기 총 봉사시간', value: '847h', sub: '전 학기 +18%', color: '#047857', bg: '#D1FAE5' },
  { label: '활동확인서 발급 (완료)', value: '23건', sub: '학교 공동 인증 17 · 자체 6', color: '#4338CA', bg: '#EEF0FF' },
  { label: '발급 대기', value: '7건', sub: '평균 처리 0.6일', color: '#B45309', bg: '#FEF3C7' },
  { label: '학점 신청 연계', value: '14건', sub: '사회봉사 학점 인정', color: '#BE185D', bg: '#FCE7F3' },
];

const pending = [
  { id: 'C-118', student: '비장애 #2218 (김**)', hours: 24, period: '2026.03 - 2026.05', type: '학교 공동 인증' },
  { id: 'C-117', student: '비장애 #2240 (윤**)', hours: 18, period: '2026.04 - 2026.05', type: '자체 인증' },
  { id: 'C-116', student: '비장애 #2275 (최**)', hours: 32, period: '2026.03 - 2026.05', type: '학교 공동 인증' },
  { id: 'C-115', student: '비장애 #2191 (이**)', hours: 12, period: '2026.04 - 2026.05', type: '자체 인증' },
];

const issued = [
  { id: 'C-099', student: '김**', issued: '2026.05.10', type: '학교 공동 인증', file: '활동확인서_김00_20260510.pdf' },
  { id: 'C-098', student: '박**', issued: '2026.05.08', type: '학교 공동 인증', file: '활동확인서_박00_20260508.pdf' },
  { id: 'C-097', student: '이**', issued: '2026.05.05', type: '자체 인증', file: '활동확인서_이00_20260505.pdf' },
];

export default function CertificatesPage() {
  return (
    <Box sx={{ p: 3 }}>
      {/* Summary */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2, mb: 3 }}>
        {summary.map((s) => (
          <Card key={s.label} sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                aria-hidden="true"
                sx={{
                  width: 36, height: 36, borderRadius: '10px',
                  bgcolor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5,
                }}
              >
                <Award size={18} color={s.color} />
              </Box>
              <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', mb: 0.25 }}>{s.label}</Typography>
              <Typography sx={{ fontSize: '1.625rem', fontWeight: 800, color: '#111827' }}>{s.value}</Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#9CA3AF', mt: 0.5 }}>{s.sub}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' }, gap: 2.5 }}>
        {/* Pending issuance */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  발급 대기 ({pending.length})
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', mt: 0.25 }}>
                  확인 후 학교·플랫폼 공동 명의로 자동 생성됩니다
                </Typography>
              </Box>
              <Button
                variant="contained"
                startIcon={<Stamp size={16} aria-hidden="true" />}
                sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
              >
                일괄 발급
              </Button>
            </Box>
            <Divider />
            {pending.map((p, idx) => (
              <Box key={p.id}>
                <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ width: 40, height: 40, bgcolor: '#FCE7F3', color: '#BE185D', fontSize: '0.875rem', fontWeight: 700 }}>
                    {p.student.charAt(p.student.length - 2)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{p.student}</Typography>
                      <Chip
                        label={p.type}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          bgcolor: p.type === '학교 공동 인증' ? '#EEF0FF' : '#F3F4F6',
                          color: p.type === '학교 공동 인증' ? '#4338CA' : '#4B5563',
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                      {p.period} · {p.id}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right', mr: 1 }}>
                    <Typography sx={{ fontSize: '1.125rem', fontWeight: 800, color: '#047857' }}>
                      {p.hours}h
                    </Typography>
                    <Typography sx={{ fontSize: '0.6875rem', color: '#9CA3AF' }}>인정 시간</Typography>
                  </Box>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<CheckCircle2 size={14} aria-hidden="true" />}
                    sx={{ textTransform: 'none', borderColor: '#4338CA', color: '#4338CA' }}
                  >
                    발급
                  </Button>
                </Box>
                {idx < pending.length - 1 && <Divider />}
              </Box>
            ))}
          </CardContent>
        </Card>

        {/* Right column */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Recent issued */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  최근 발급 이력
                </Typography>
                <Button
                  size="small"
                  endIcon={<ChevronRight size={14} aria-hidden="true" />}
                  sx={{ textTransform: 'none', color: '#4338CA' }}
                >
                  전체
                </Button>
              </Box>
              <Divider />
              {issued.map((i, idx) => (
                <Box key={i.id}>
                  <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 36, height: 36, borderRadius: '8px', bgcolor: '#EEF0FF',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}
                    >
                      <FileText size={18} color="#4338CA" />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                        {i.student} · {i.type}
                      </Typography>
                      <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {i.file}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.75rem', color: '#9CA3AF', whiteSpace: 'nowrap' }}>
                      {i.issued}
                    </Typography>
                    <IconButton size="small" aria-label={`${i.file} 다운로드`}>
                      <Download size={14} color="#4338CA" aria-hidden="true" />
                    </IconButton>
                  </Box>
                  {idx < issued.length - 1 && <Divider />}
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* MOU / templates */}
          <Card sx={{ borderRadius: '14px', bgcolor: '#0F172A', color: '#fff' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <GraduationCap size={18} color="#A5B4FC" aria-hidden="true" />
                <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>
                  협약·템플릿
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box
                  sx={{
                    p: 1.5, borderRadius: '10px',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', gap: 1,
                  }}
                >
                  <CheckCircle2 size={16} color="#34D399" aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.8125rem', flex: 1 }}>
                    장애학생지원센터 MOU
                  </Typography>
                  <Chip
                    label="체결 완료"
                    size="small"
                    sx={{ height: 20, fontSize: '0.6875rem', bgcolor: '#065F46', color: '#fff', fontWeight: 700 }}
                  />
                </Box>
                <Box
                  sx={{
                    p: 1.5, borderRadius: '10px',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', gap: 1,
                  }}
                >
                  <CheckCircle2 size={16} color="#34D399" aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.8125rem', flex: 1 }}>
                    사회봉사 학점 인정 협약
                  </Typography>
                  <Chip
                    label="체결 완료"
                    size="small"
                    sx={{ height: 20, fontSize: '0.6875rem', bgcolor: '#065F46', color: '#fff', fontWeight: 700 }}
                  />
                </Box>
                <Box
                  sx={{
                    p: 1.5, borderRadius: '10px',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', gap: 1,
                  }}
                >
                  <Clock size={16} color="#FBBF24" aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.8125rem', flex: 1 }}>
                    국가근로장학 연계
                  </Typography>
                  <Chip
                    label="협의중"
                    size="small"
                    sx={{ height: 20, fontSize: '0.6875rem', bgcolor: '#92400E', color: '#fff', fontWeight: 700 }}
                  />
                </Box>
              </Box>
              <Button
                fullWidth
                startIcon={<Printer size={14} aria-hidden="true" />}
                sx={{
                  mt: 2,
                  textTransform: 'none',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.14)' },
                }}
              >
                확인서 템플릿 미리보기
              </Button>
            </CardContent>
          </Card>

          {/* Goal */}
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, mb: 1 }}>
                학기 목표 발급 (40건)
              </Typography>
              <LinearProgress
                variant="determinate"
                value={(30 / 40) * 100}
                aria-label="학기 목표 달성률 75%"
                sx={{ height: 10, borderRadius: 5, bgcolor: '#F3F4F6', '& .MuiLinearProgress-bar': { bgcolor: '#4338CA' } }}
              />
              <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', mt: 0.75 }}>
                30 / 40건 발급 완료 (75%)
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
