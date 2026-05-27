import { Box, Card, CardContent, Typography, Chip, Button, Divider, IconButton, ButtonBase } from '@mui/material';
import { MapPin, MoveVertical, Accessibility, DoorOpen, Building2, AlertTriangle, CheckCircle2, ExternalLink, Database, RefreshCw, Plus } from 'lucide-react';

const summary = [
  { label: '캠퍼스 등록 시설', value: '142', sub: 'BF 인증 78개', icon: Building2, color: '#4338CA', bg: '#EEF0FF' },
  { label: '엘리베이터', value: '24', sub: '점검 필요 2', icon: MoveVertical, color: '#B45309', bg: '#FEF3C7' },
  { label: '경사로', value: '38', sub: '신규 등록 3', icon: Accessibility, color: '#047857', bg: '#D1FAE5' },
  { label: '전용 화장실', value: '22', sub: '전체 건물 91%', icon: DoorOpen, color: '#BE185D', bg: '#FCE7F3' },
];

const reports = [
  { id: 'R-088', facility: '제1공학관 2층 엘리베이터', issue: '운행 중단 신고', reporter: '익명 이용자', date: '2026.05.19 09:12', severity: '높음' },
  { id: 'R-087', facility: '학생회관 1층 경사로', issue: '미끄럼 위험 보고', reporter: '익명 이용자', date: '2026.05.17 14:05', severity: '중간' },
  { id: 'R-086', facility: '도서관 화장실', issue: '자동문 센서 오작동', reporter: '익명 제공자', date: '2026.05.15 11:48', severity: '중간' },
];

const dataSources = [
  { name: '전국장애인편의시설표준데이터', org: '한국사회보장정보원', synced: '2026-05-18', status: '정상' },
  { name: 'BF 인증 시설 정보', org: '한국장애인고용공단', synced: '2026-05-17', status: '정상' },
  { name: '지하철역 엘리베이터/리프트', org: '서울특별시', synced: '2026-05-16', status: '정상' },
  { name: 'Tmap 보행자 경로안내', org: 'SK Open API', synced: '2026-05-19', status: '쿼터 60%' },
];

export default function FacilitiesPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2, mb: 3 }}>
        {summary.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} sx={{ borderRadius: '14px' }}>
              <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 44, height: 44, borderRadius: '12px',
                    bgcolor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Icon size={22} color={s.color} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{s.label}</Typography>
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>{s.value}</Typography>
                  <Typography sx={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{s.sub}</Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' }, gap: 2.5 }}>
        {/* User reports */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                  사용자 시설 신고 ({reports.length})
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                  검토 후 시설팀에 이관하거나 시설 정보를 갱신합니다
                </Typography>
              </Box>
              <Button variant="outlined" startIcon={<Plus size={16} aria-hidden="true" />} sx={{ textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}>
                시설 등록
              </Button>
            </Box>
            <Divider />
            {reports.map((r, idx) => {
              const sevStyle =
                r.severity === '높음' ? { bg: '#FEE2E2', fg: '#991B1B' }
                : r.severity === '중간' ? { bg: '#FEF3C7', fg: '#92400E' }
                : { bg: '#EEF0FF', fg: '#4338CA' };
              return (
                <Box key={r.id}>
                  <Box sx={{ p: 2.5, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 40, height: 40, borderRadius: '10px',
                        bgcolor: '#FEF3C7',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}
                    >
                      <AlertTriangle size={20} color="#B45309" />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25, flexWrap: 'wrap' }}>
                        <Typography sx={{ fontSize: '0.8125rem', fontWeight: 800, color: '#4338CA' }}>{r.id}</Typography>
                        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{r.facility}</Typography>
                        <Chip
                          label={r.severity}
                          size="small"
                          sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: sevStyle.bg, color: sevStyle.fg }}
                        />
                      </Box>
                      <Typography sx={{ fontSize: '0.8125rem', color: '#374151', mb: 0.5 }}>
                        {r.issue}
                      </Typography>
                      <Typography sx={{ fontSize: '0.7rem', color: '#9CA3AF' }}>
                        {r.reporter} · {r.date}
                      </Typography>
                    </Box>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<CheckCircle2 size={14} aria-hidden="true" />}
                      sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none', flexShrink: 0 }}
                    >
                      검토
                    </Button>
                  </Box>
                  {idx < reports.length - 1 && <Divider />}
                </Box>
              );
            })}
          </CardContent>
        </Card>

        {/* Data source connections */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Database size={18} color="#4338CA" aria-hidden="true" />
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                공공데이터 연동
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {dataSources.map((d) => (
                <Box
                  key={d.name}
                  sx={{
                    p: 1.5, borderRadius: '10px',
                    border: '1px solid #E5E7EB',
                    display: 'flex', alignItems: 'center', gap: 1.5,
                  }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 32, height: 32, borderRadius: '8px',
                      bgcolor: d.status === '정상' ? '#D1FAE5' : '#FEF3C7',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}
                  >
                    <MapPin size={16} color={d.status === '정상' ? '#047857' : '#B45309'} />
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {d.name}
                    </Typography>
                    <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280' }}>
                      {d.org} · 마지막 동기화 {d.synced}
                    </Typography>
                  </Box>
                  <Chip
                    label={d.status}
                    size="small"
                    sx={{
                      height: 20, fontSize: '0.6875rem', fontWeight: 700,
                      bgcolor: d.status === '정상' ? '#D1FAE5' : '#FEF3C7',
                      color: d.status === '정상' ? '#065F46' : '#92400E',
                    }}
                  />
                  <IconButton size="small" aria-label={`${d.name} 동기화`}>
                    <RefreshCw size={14} color="#4338CA" aria-hidden="true" />
                  </IconButton>
                </Box>
              ))}
            </Box>
            <ButtonBase
              aria-label="연동 가능한 추가 데이터셋 보기"
              sx={{
                mt: 1.5, p: 1.5, borderRadius: '10px', width: '100%',
                border: '1px dashed #C7D2FE',
                display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center',
                color: '#4338CA',
              }}
            >
              <ExternalLink size={14} aria-hidden="true" />
              <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                추가 데이터셋 연동
              </Typography>
            </ButtonBase>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
