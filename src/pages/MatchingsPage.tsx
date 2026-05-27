import { useState } from 'react';
import { Box, Card, CardContent, Typography, Chip, Button, TextField, InputAdornment, Tabs, Tab, IconButton, Avatar, Tooltip } from '@mui/material';
import { Search, Filter, Download, MoreHorizontal, MessageCircle, Eye, CheckCircle2, Clock, AlertTriangle, XCircle } from 'lucide-react';

type Match = {
  id: string;
  user: string;
  helper: string;
  activity: string;
  date: string;
  duration: string;
  hours: number;
  status: '접수' | '매칭대기' | '일정조율' | '진행중' | '종료' | '취소';
  schoolPartner: boolean;
};

const matches: Match[] = [
  { id: 'M-241', user: '이용자 #1042', helper: '제공자 #2218 (김**)', activity: '도서관 학습 동행', date: '2026.05.22', duration: '14:00-18:00', hours: 4, status: '진행중', schoolPartner: true },
  { id: 'M-240', user: '이용자 #1011', helper: '매칭 대기', activity: '점심 동행', date: '2026.05.21', duration: '12:30-13:30', hours: 1, status: '매칭대기', schoolPartner: false },
  { id: 'M-239', user: '이용자 #1056', helper: '제공자 #2280 (박**)', activity: '학생회관 행사 참여', date: '2026.05.20', duration: '18:00-20:00', hours: 2, status: '일정조율', schoolPartner: true },
  { id: 'M-238', user: '이용자 #1023', helper: '제공자 #2191 (이**)', activity: '캠퍼스 산책', date: '2026.05.18', duration: '10:00-11:30', hours: 1.5, status: '종료', schoolPartner: false },
  { id: 'M-237', user: '이용자 #1077', helper: '제공자 #2275 (최**)', activity: '강의실 이동 보조', date: '2026.05.17', duration: '09:00-15:00', hours: 6, status: '종료', schoolPartner: true },
  { id: 'M-236', user: '이용자 #1009', helper: '제공자 #2240 (윤**)', activity: '체육관 운동 동행', date: '2026.05.16', duration: '16:00-17:30', hours: 1.5, status: '취소', schoolPartner: false },
];

const tabs: { label: string; value: string; count: number }[] = [
  { label: '전체', value: 'all', count: matches.length },
  { label: '접수', value: '접수', count: 8 },
  { label: '매칭 대기', value: '매칭대기', count: 12 },
  { label: '일정 조율', value: '일정조율', count: 5 },
  { label: '진행중', value: '진행중', count: 4 },
  { label: '종료', value: '종료', count: 79 },
];

const statusStyle = (s: Match['status']) => {
  switch (s) {
    case '접수': return { bg: '#E0E7FF', fg: '#3730A3', Icon: Clock };
    case '매칭대기': return { bg: '#FEF3C7', fg: '#92400E', Icon: AlertTriangle };
    case '일정조율': return { bg: '#EDE9FE', fg: '#5B21B6', Icon: Clock };
    case '진행중': return { bg: '#DBEAFE', fg: '#1E40AF', Icon: Clock };
    case '종료': return { bg: '#D1FAE5', fg: '#065F46', Icon: CheckCircle2 };
    case '취소': return { bg: '#FEE2E2', fg: '#991B1B', Icon: XCircle };
  }
};

export default function MatchingsPage() {
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');

  const filtered = matches.filter((m) => {
    if (tab !== 'all' && m.status !== tab) return false;
    if (q && !`${m.id} ${m.activity} ${m.user} ${m.helper}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
            장애학생 도우미 활동 신청서 검토·배정·기록을 한 곳에서 처리합니다
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<Download size={16} aria-hidden="true" />}
            sx={{ textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}
          >
            CSV 내보내기
          </Button>
          <Button
            variant="contained"
            startIcon={<Filter size={16} aria-hidden="true" />}
            sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
          >
            필터
          </Button>
        </Box>
      </Box>

      <Card sx={{ borderRadius: '14px', mb: 2 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 2, pt: 1 }}>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, minHeight: 48 } }}
            >
              {tabs.map((t) => (
                <Tab
                  key={t.value}
                  value={t.value}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      {t.label}
                      <Chip
                        label={t.count}
                        size="small"
                        sx={{ height: 20, fontSize: '0.6875rem', bgcolor: '#F3F4F6', color: '#6B7280' }}
                      />
                    </Box>
                  }
                />
              ))}
            </Tabs>
          </Box>
          <Box sx={{ p: 2, borderTop: '1px solid #F3F4F6', display: 'flex', gap: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="매칭 ID, 활동명, 이용자/제공자 검색"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={16} aria-hidden="true" />
                  </InputAdornment>
                ),
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
            />
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: '14px', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
            <Box component="thead" sx={{ bgcolor: '#F9FAFB' }}>
              <Box component="tr">
                {['ID', '활동', '이용자', '제공자', '일시', '인정시간', '인증', '상태', ''].map((h) => (
                  <Box
                    key={h}
                    component="th"
                    sx={{
                      textAlign: 'left',
                      px: 2,
                      py: 1.5,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#4B5563',
                      borderBottom: '1px solid #E5E7EB',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {h}
                  </Box>
                ))}
              </Box>
            </Box>
            <Box component="tbody">
              {filtered.map((m) => {
                const s = statusStyle(m.status);
                const SIcon = s.Icon;
                return (
                  <Box
                    key={m.id}
                    component="tr"
                    sx={{ '&:hover': { bgcolor: '#F9FAFB' }, '& td': { borderBottom: '1px solid #F3F4F6' } }}
                  >
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', fontWeight: 700, color: '#4338CA' }}>
                      {m.id}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.875rem', color: '#111827' }}>
                      {m.activity}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', color: '#4B5563' }}>
                      {m.user}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', color: '#4B5563' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Avatar sx={{ width: 22, height: 22, fontSize: '0.625rem', bgcolor: '#FCE7F3', color: '#BE185D' }}>
                          {m.helper.includes('대기') ? '?' : m.helper.charAt(0)}
                        </Avatar>
                        {m.helper}
                      </Box>
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', color: '#4B5563', whiteSpace: 'nowrap' }}>
                      {m.date}<br />
                      <Box component="span" sx={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{m.duration}</Box>
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.875rem', fontWeight: 700, color: '#047857' }}>
                      {m.hours}h
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5 }}>
                      {m.schoolPartner && (
                        <Chip
                          label="학교 공동 인증"
                          size="small"
                          sx={{ height: 22, fontSize: '0.6875rem', bgcolor: '#EEF0FF', color: '#4338CA', fontWeight: 700 }}
                        />
                      )}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5 }}>
                      <Chip
                        icon={<SIcon size={12} aria-hidden="true" />}
                        label={m.status}
                        size="small"
                        sx={{
                          height: 24,
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          bgcolor: s.bg,
                          color: s.fg,
                          '& .MuiChip-icon': { color: s.fg, ml: 0.5 },
                        }}
                      />
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, whiteSpace: 'nowrap' }}>
                      <Tooltip title="상세">
                        <IconButton size="small" aria-label={`${m.id} 상세보기`}>
                          <Eye size={16} aria-hidden="true" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="메시지">
                        <IconButton size="small" aria-label={`${m.id} 메시지`}>
                          <MessageCircle size={16} aria-hidden="true" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="더보기">
                        <IconButton size="small" aria-label={`${m.id} 더보기`}>
                          <MoreHorizontal size={16} aria-hidden="true" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
        <Box sx={{ p: 1.5, borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
            {filtered.length}건 표시
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" disabled sx={{ textTransform: 'none' }}>이전</Button>
            <Button size="small" variant="contained" sx={{ textTransform: 'none', bgcolor: '#4338CA', minWidth: 32, boxShadow: 'none' }}>1</Button>
            <Button size="small" sx={{ textTransform: 'none', color: '#1F2937', minWidth: 32 }}>2</Button>
            <Button size="small" sx={{ textTransform: 'none' }}>다음</Button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}
