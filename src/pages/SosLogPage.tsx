import { Box, Card, CardContent, Typography, Chip, Button, Divider, Avatar, IconButton } from '@mui/material';
import { ShieldAlert, MapPin, Clock, CheckCircle2, AlertTriangle, Phone, MessageSquare, ChevronRight, Activity } from 'lucide-react';

const summary = [
  { label: '오늘 발생', value: '1', color: '#B91C1C', bg: '#FEE2E2' },
  { label: '이번 달 누적', value: '6', color: '#B45309', bg: '#FEF3C7' },
  { label: '평균 응답 시간', value: '2.4분', color: '#4338CA', bg: '#EEF0FF' },
  { label: '대응 완료율', value: '100%', color: '#047857', bg: '#D1FAE5' },
];

type SosCase = {
  id: string;
  student: string;
  location: string;
  time: string;
  message: string;
  target: '보호자' | '지원센터' | '보안실' | '119';
  responder: string;
  responseTime: string;
  status: '대응중' | '완료' | '후속조치';
};

const cases: SosCase[] = [
  {
    id: 'SOS-026',
    student: '이용자 #1042 (장애학생)',
    location: '중앙도서관 3층',
    time: '2026.05.19 13:42',
    message: '몸이 안 좋아요',
    target: '지원센터',
    responder: '김담당',
    responseTime: '1분 12초',
    status: '대응중',
  },
  {
    id: 'SOS-025',
    student: '이용자 #1023 (장애학생)',
    location: '학생회관 1층',
    time: '2026.05.17 18:05',
    message: '이동이 어려워요',
    target: '보안실',
    responder: '보안실 야간조',
    responseTime: '2분 48초',
    status: '완료',
  },
  {
    id: 'SOS-024',
    student: '이용자 #1056 (장애학생)',
    location: '정문 셔틀 정류장',
    time: '2026.05.14 09:22',
    message: '길을 잃었어요',
    target: '지원센터',
    responder: '박담당',
    responseTime: '1분 50초',
    status: '완료',
  },
  {
    id: 'SOS-023',
    student: '이용자 #1011 (장애학생)',
    location: '공학관 2층 엘리베이터',
    time: '2026.05.10 14:30',
    message: '엘리베이터 고장',
    target: '보안실',
    responder: '보안실',
    responseTime: '3분 05초',
    status: '후속조치',
  },
];

const statusStyle = (s: SosCase['status']) => {
  switch (s) {
    case '대응중': return { bg: '#FEE2E2', fg: '#991B1B', Icon: Activity };
    case '완료': return { bg: '#D1FAE5', fg: '#065F46', Icon: CheckCircle2 };
    case '후속조치': return { bg: '#FEF3C7', fg: '#92400E', Icon: AlertTriangle };
  }
};

export default function SosLogPage() {
  return (
    <Box sx={{ p: 3 }}>
      {/* Alert banner */}
      <Card
        sx={{
          borderRadius: '14px',
          mb: 3,
          background: 'linear-gradient(135deg, #B91C1C 0%, #DC2626 100%)',
          color: '#fff',
        }}
      >
        <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            aria-hidden="true"
            sx={{
              width: 48, height: 48, borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            <ShieldAlert size={26} color="#fff" />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: '1rem', fontWeight: 800, mb: 0.5 }}>
              현재 대응 중인 호출 1건
            </Typography>
            <Typography sx={{ fontSize: '0.8125rem', color: '#FECACA' }}>
              SOS-026 · 중앙도서관 3층 · 1분 전 발생 · 응답자 배정 필요
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={{
              bgcolor: '#fff', color: '#B91C1C', fontWeight: 700,
              textTransform: 'none', boxShadow: 'none', minWidth: 120,
              '&:hover': { bgcolor: '#F3F4F6' },
            }}
          >
            지금 응답
          </Button>
        </CardContent>
      </Card>

      {/* Summary */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 2, mb: 3 }}>
        {summary.map((s) => (
          <Card key={s.label} sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                aria-hidden="true"
                sx={{
                  width: 40, height: 40, borderRadius: '10px',
                  bgcolor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}
              >
                <ShieldAlert size={20} color={s.color} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{s.label}</Typography>
                <Typography sx={{ fontSize: '1.375rem', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
                  {s.value}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Case list */}
      <Card sx={{ borderRadius: '14px' }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
              호출 이력
            </Typography>
            <Button
              size="small"
              endIcon={<ChevronRight size={14} aria-hidden="true" />}
              sx={{ textTransform: 'none', color: '#4338CA' }}
            >
              내보내기
            </Button>
          </Box>
          <Divider />
          {cases.map((c, idx) => {
            const s = statusStyle(c.status);
            const SIcon = s.Icon;
            return (
              <Box key={c.id}>
                <Box sx={{ p: 2.5, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Avatar
                    sx={{
                      width: 42, height: 42,
                      bgcolor: '#FEE2E2', color: '#B91C1C',
                      fontWeight: 800, fontSize: '0.875rem',
                    }}
                  >
                    SOS
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 800, color: '#4338CA' }}>
                        {c.id}
                      </Typography>
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        {c.student}
                      </Typography>
                      <Chip
                        icon={<SIcon size={12} aria-hidden="true" />}
                        label={c.status}
                        size="small"
                        sx={{
                          height: 22, fontSize: '0.7rem', fontWeight: 700,
                          bgcolor: s.bg, color: s.fg,
                          '& .MuiChip-icon': { color: s.fg, ml: 0.5 },
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.875rem', color: '#111827', mb: 0.75 }}>
                      "{c.message}"
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', fontSize: '0.75rem', color: '#6B7280' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <MapPin size={12} aria-hidden="true" /> {c.location}
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Clock size={12} aria-hidden="true" /> {c.time}
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        호출 대상: <b>{c.target}</b>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        응답자: <b>{c.responder}</b>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        응답까지 <b style={{ color: '#047857' }}>{c.responseTime}</b>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" aria-label="학생에게 전화"><Phone size={16} color="#4338CA" aria-hidden="true" /></IconButton>
                    <IconButton size="small" aria-label="메시지"><MessageSquare size={16} color="#4338CA" aria-hidden="true" /></IconButton>
                  </Box>
                </Box>
                {idx < cases.length - 1 && <Divider />}
              </Box>
            );
          })}
        </CardContent>
      </Card>
    </Box>
  );
}
