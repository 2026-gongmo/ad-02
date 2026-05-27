import { useState } from 'react';
import { Box, Card, CardContent, Typography, Chip, Button, TextField, InputAdornment, Tabs, Tab, Avatar, IconButton, Tooltip, LinearProgress } from '@mui/material';
import { Search, UserPlus, Download, Eye, MessageCircle, BadgeCheck, Accessibility, HandHeart, Ban } from 'lucide-react';

type Student = {
  id: string;
  name: string;
  type: '장애학생' | '비장애학생';
  major: string;
  verified: boolean;
  matchings: number;
  hours: number;
  manner: number;
  status: '활동중' | '휴면' | '정지';
};

const students: Student[] = [
  { id: 'S-1042', name: '익명 #1042', type: '장애학생', major: '컴퓨터공학과 3', verified: true, matchings: 8, hours: 0, manner: 4.9, status: '활동중' },
  { id: 'S-1011', name: '익명 #1011', type: '장애학생', major: '국어국문학과 2', verified: true, matchings: 4, hours: 0, manner: 5.0, status: '활동중' },
  { id: 'S-1056', name: '익명 #1056', type: '장애학생', major: '경영학과 4', verified: true, matchings: 12, hours: 0, manner: 4.8, status: '활동중' },
  { id: 'S-2218', name: '김** (#2218)', type: '비장애학생', major: '사회복지학과 3', verified: true, matchings: 11, hours: 42, manner: 4.9, status: '활동중' },
  { id: 'S-2240', name: '윤** (#2240)', type: '비장애학생', major: '간호학과 2', verified: true, matchings: 7, hours: 26, manner: 4.7, status: '활동중' },
  { id: 'S-2275', name: '최** (#2275)', type: '비장애학생', major: '심리학과 4', verified: true, matchings: 14, hours: 58, manner: 4.95, status: '활동중' },
  { id: 'S-2191', name: '이** (#2191)', type: '비장애학생', major: '체육학과 1', verified: false, matchings: 1, hours: 2, manner: 4.5, status: '휴면' },
];

const summary = [
  { label: '전체 학생', value: '412', sub: '학교 이메일 인증 392명' },
  { label: '장애 학생', value: '78', sub: '활동 중 56명' },
  { label: '비장애 학생', value: '334', sub: '활동 중 287명' },
  { label: '주간 신규 가입', value: '18', sub: '전 주 대비 +4' },
];

export default function StudentsPage() {
  const [tab, setTab] = useState<'all' | '장애학생' | '비장애학생'>('all');
  const [q, setQ] = useState('');

  const filtered = students.filter((s) => {
    if (tab !== 'all' && s.type !== tab) return false;
    if (q && !`${s.id} ${s.name} ${s.major}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, mb: 3 }}>
        {summary.map((s) => (
          <Card key={s.label} sx={{ borderRadius: '14px' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{s.label}</Typography>
              <Typography sx={{ fontSize: '1.625rem', fontWeight: 800, color: '#111827' }}>{s.value}</Typography>
              <Typography sx={{ fontSize: '0.75rem', color: '#9CA3AF', mt: 0.5 }}>{s.sub}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card sx={{ borderRadius: '14px' }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, minHeight: 40 } }}
            >
              <Tab value="all" label="전체" />
              <Tab value="장애학생" label="장애학생" />
              <Tab value="비장애학생" label="비장애학생" />
            </Tabs>
            <Box sx={{ flex: 1 }} />
            <TextField
              size="small"
              placeholder="이름·학과·ID 검색"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={16} aria-hidden="true" />
                  </InputAdornment>
                ),
              }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px', width: 240 } }}
            />
            <Button variant="outlined" startIcon={<Download size={16} aria-hidden="true" />} sx={{ textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}>
              CSV
            </Button>
            <Button variant="contained" startIcon={<UserPlus size={16} aria-hidden="true" />} sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}>
              초대
            </Button>
          </Box>

          <Box sx={{ overflowX: 'auto', borderTop: '1px solid #F3F4F6' }}>
            <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
              <Box component="thead" sx={{ bgcolor: '#F9FAFB' }}>
                <Box component="tr">
                  {['ID', '학생', '학과', '인증', '매칭 수', '봉사시간', '매너', '상태', ''].map((h) => (
                    <Box
                      key={h}
                      component="th"
                      sx={{
                        textAlign: 'left', px: 2, py: 1.5,
                        fontSize: '0.75rem', fontWeight: 700, color: '#4B5563',
                        borderBottom: '1px solid #E5E7EB', whiteSpace: 'nowrap',
                      }}
                    >
                      {h}
                    </Box>
                  ))}
                </Box>
              </Box>
              <Box component="tbody">
                {filtered.map((s) => (
                  <Box
                    key={s.id}
                    component="tr"
                    sx={{ '&:hover': { bgcolor: '#F9FAFB' }, '& td': { borderBottom: '1px solid #F3F4F6' } }}
                  >
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', fontWeight: 700, color: '#4338CA' }}>
                      {s.id}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{
                          width: 30, height: 30, fontSize: '0.75rem',
                          bgcolor: s.type === '장애학생' ? '#EEF0FF' : '#FCE7F3',
                          color: s.type === '장애학생' ? '#4338CA' : '#BE185D',
                        }}>
                          {s.type === '장애학생' ? <Accessibility size={14} /> : <HandHeart size={14} />}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{s.name}</Typography>
                          <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280' }}>{s.type}</Typography>
                        </Box>
                      </Box>
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.8125rem', color: '#4B5563' }}>
                      {s.major}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5 }}>
                      {s.verified ? (
                        <Chip
                          icon={<BadgeCheck size={12} aria-hidden="true" />}
                          label="인증"
                          size="small"
                          sx={{
                            height: 22, fontSize: '0.6875rem', fontWeight: 700,
                            bgcolor: '#D1FAE5', color: '#065F46',
                            '& .MuiChip-icon': { color: '#065F46', ml: 0.5 },
                          }}
                        />
                      ) : (
                        <Chip
                          label="미인증"
                          size="small"
                          sx={{ height: 22, fontSize: '0.6875rem', bgcolor: '#FEF3C7', color: '#92400E' }}
                        />
                      )}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.875rem', fontWeight: 700 }}>
                      {s.matchings}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.875rem', fontWeight: 700, color: '#047857', minWidth: 100 }}>
                      {s.type === '비장애학생' ? (
                        <>
                          <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{s.hours}h</Typography>
                          <LinearProgress
                            variant="determinate"
                            value={Math.min(100, (s.hours / 60) * 100)}
                            sx={{
                              height: 4, borderRadius: 2, mt: 0.5,
                              bgcolor: '#F3F4F6',
                              '& .MuiLinearProgress-bar': { bgcolor: '#047857' },
                            }}
                          />
                        </>
                      ) : (
                        <Typography sx={{ fontSize: '0.8125rem', color: '#9CA3AF' }}>-</Typography>
                      )}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, fontSize: '0.875rem', fontWeight: 700, color: '#B45309' }}>
                      {s.manner.toFixed(2)}
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5 }}>
                      <Chip
                        label={s.status}
                        size="small"
                        sx={{
                          height: 22, fontSize: '0.6875rem', fontWeight: 700,
                          bgcolor: s.status === '활동중' ? '#D1FAE5' : s.status === '휴면' ? '#F3F4F6' : '#FEE2E2',
                          color: s.status === '활동중' ? '#065F46' : s.status === '휴면' ? '#4B5563' : '#991B1B',
                        }}
                      />
                    </Box>
                    <Box component="td" sx={{ px: 2, py: 1.5, whiteSpace: 'nowrap' }}>
                      <Tooltip title="상세"><IconButton size="small" aria-label="상세"><Eye size={16} aria-hidden="true" /></IconButton></Tooltip>
                      <Tooltip title="메시지"><IconButton size="small" aria-label="메시지"><MessageCircle size={16} aria-hidden="true" /></IconButton></Tooltip>
                      <Tooltip title="정지"><IconButton size="small" aria-label="정지"><Ban size={16} aria-hidden="true" /></IconButton></Tooltip>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
