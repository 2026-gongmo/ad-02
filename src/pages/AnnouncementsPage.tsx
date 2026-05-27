import { Box, Card, CardContent, Typography, Chip, Button, Divider, IconButton, Avatar } from '@mui/material';
import { Megaphone, Plus, Edit2, Eye, Trash2, Pin } from 'lucide-react';

type Announcement = {
  id: string;
  title: string;
  summary: string;
  audience: '전체' | '장애학생' | '비장애학생' | '제공자';
  views: number;
  date: string;
  pinned?: boolean;
  status: '게시중' | '예약' | '임시저장';
};

const items: Announcement[] = [
  {
    id: 'N-042',
    title: '2026-1학기 동행 매칭 마감 안내',
    summary: '5월 31일 23:59까지 신청 접수, 6월 첫 주 일정 조율 진행',
    audience: '전체',
    views: 1247,
    date: '2026.05.18',
    pinned: true,
    status: '게시중',
  },
  {
    id: 'N-041',
    title: '제1공학관 2층 엘리베이터 점검 (5.22)',
    summary: '오전 9시-12시 운행 중단. 우회 동선 안내',
    audience: '장애학생',
    views: 392,
    date: '2026.05.17',
    pinned: true,
    status: '게시중',
  },
  {
    id: 'N-040',
    title: '비장애학생 봉사시간 인정 학기 마감 D-30',
    summary: '학점 신청 희망자는 활동확인서를 6.20까지 발급 받으세요',
    audience: '비장애학생',
    views: 581,
    date: '2026.05.15',
    status: '게시중',
  },
  {
    id: 'N-039',
    title: '안전한 동행을 위한 가이드라인 개정 (예약)',
    summary: '5월 22일 09:00 공지 예약',
    audience: '제공자',
    views: 0,
    date: '2026.05.22 (예약)',
    status: '예약',
  },
];

const audienceColor = (a: Announcement['audience']) => {
  switch (a) {
    case '전체': return { bg: '#F3F4F6', fg: '#1F2937' };
    case '장애학생': return { bg: '#EEF0FF', fg: '#4338CA' };
    case '비장애학생': return { bg: '#FCE7F3', fg: '#BE185D' };
    case '제공자': return { bg: '#D1FAE5', fg: '#065F46' };
  }
};

const statusColor = (s: Announcement['status']) => {
  switch (s) {
    case '게시중': return { bg: '#D1FAE5', fg: '#065F46' };
    case '예약': return { bg: '#FEF3C7', fg: '#92400E' };
    case '임시저장': return { bg: '#F3F4F6', fg: '#4B5563' };
  }
};

export default function AnnouncementsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
          전체 사용자 앱에 노출되는 공지·안내를 작성합니다
        </Typography>
        <Button
          variant="contained"
          startIcon={<Plus size={16} aria-hidden="true" />}
          sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
        >
          새 공지
        </Button>
      </Box>

      <Card sx={{ borderRadius: '14px' }}>
        <CardContent sx={{ p: 0 }}>
          {items.map((a, idx) => {
            const audStyle = audienceColor(a.audience);
            const stStyle = statusColor(a.status);
            return (
              <Box key={a.id}>
                <Box sx={{ p: 2.5, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Avatar
                    sx={{
                      width: 42, height: 42, bgcolor: '#EEF0FF', color: '#4338CA',
                    }}
                  >
                    <Megaphone size={20} aria-hidden="true" />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
                      {a.pinned && (
                        <Pin size={14} color="#B91C1C" aria-label="고정됨" />
                      )}
                      <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700 }}>{a.title}</Typography>
                      <Chip
                        label={a.audience}
                        size="small"
                        sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: audStyle.bg, color: audStyle.fg }}
                      />
                      <Chip
                        label={a.status}
                        size="small"
                        sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: stStyle.bg, color: stStyle.fg }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.8125rem', color: '#4B5563', mb: 0.75 }}>
                      {a.summary}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, fontSize: '0.75rem', color: '#9CA3AF' }}>
                      <Box>{a.date}</Box>
                      <Box>조회 {a.views.toLocaleString()}</Box>
                      <Box>{a.id}</Box>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
                    <IconButton size="small" aria-label={`${a.title} 미리보기`}>
                      <Eye size={16} aria-hidden="true" />
                    </IconButton>
                    <IconButton size="small" aria-label={`${a.title} 편집`}>
                      <Edit2 size={16} aria-hidden="true" />
                    </IconButton>
                    <IconButton size="small" aria-label={`${a.title} 삭제`}>
                      <Trash2 size={16} aria-hidden="true" />
                    </IconButton>
                  </Box>
                </Box>
                {idx < items.length - 1 && <Divider />}
              </Box>
            );
          })}
        </CardContent>
      </Card>
    </Box>
  );
}
