import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Avatar,
  IconButton,
  Snackbar,
  Alert,
  Tooltip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Search, HandHeart, MapPin, CalendarClock, UserPlus, Link2 } from 'lucide-react';

import { listHelpRequests } from '../services/api';
import type { HelpRequest } from '../types';

const STATUS_COLOR: Record<HelpRequest['status'], { bg: string; fg: string }> = {
  모집중: { bg: '#FEF3C7', fg: '#92400E' },
  매칭완료: { bg: '#DBEAFE', fg: '#1E40AF' },
  진행중: { bg: '#E0E7FF', fg: '#3730A3' },
  종료: { bg: '#D1FAE5', fg: '#065F46' },
  취소: { bg: '#FEE2E2', fg: '#991B1B' },
};

const CATEGORY_COLOR: Record<HelpRequest['category'], string> = {
  수업이동: '#4338CA',
  식사: '#047857',
  행사: '#BE185D',
  문화: '#0369A1',
  공모전: '#B45309',
  기타: '#4B5563',
};

export default function HelpRequestsPage() {
  const [items, setItems] = useState<HelpRequest[]>([]);
  const [tab, setTab] = useState<HelpRequest['status'] | '전체'>('전체');
  const [query, setQuery] = useState('');
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listHelpRequests().then(setItems);
  }, []);

  const filtered = useMemo(() => {
    return items.filter((h) => {
      if (tab !== '전체' && h.status !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        h.requester.toLowerCase().includes(q) ||
        h.destination.toLowerCase().includes(q) ||
        h.category.toLowerCase().includes(q) ||
        (h.matchedHelper ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, tab, query]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const h of items) m.set(h.status, (m.get(h.status) ?? 0) + 1);
    m.set('전체', items.length);
    return m;
  }, [items]);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
          긴급 SOS와 구분되는 일반 동행/이동 도움 요청을 운영합니다. 미응답·취소가 잦은 요청은 접근성 제보로 연결할 수 있습니다.
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Link2 size={16} aria-hidden="true" />}
          onClick={() => setSnack('접근성 제보로 변환 (Mock)')}
          sx={{ textTransform: 'none' }}
        >
          제보로 변환
        </Button>
      </Box>

      <Card sx={{ borderRadius: '14px' }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 2, borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="요청자/장소/카테고리 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ flex: 1, minWidth: 220 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={16} aria-hidden="true" />
                  </InputAdornment>
                ),
              }}
            />
            <Tabs
              value={tab}
              onChange={(_e, v) => setTab(v)}
              sx={{ minHeight: 32, '& .MuiTab-root': { minHeight: 32, fontSize: '0.75rem', textTransform: 'none' } }}
            >
              <Tab label={`전체 (${counts.get('전체') ?? 0})`} value="전체" />
              {(['모집중', '매칭완료', '진행중', '종료', '취소'] as const).map((s) => (
                <Tab key={s} label={`${s} (${counts.get(s) ?? 0})`} value={s} />
              ))}
            </Tabs>
          </Box>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#F9FAFB' }}>
                  <TableCell sx={th}>ID</TableCell>
                  <TableCell sx={th}>요청자</TableCell>
                  <TableCell sx={th}>카테고리</TableCell>
                  <TableCell sx={th}>장소</TableCell>
                  <TableCell sx={th}>일정</TableCell>
                  <TableCell sx={th}>상태</TableCell>
                  <TableCell sx={th}>매칭된 도우미</TableCell>
                  <TableCell sx={th} align="right">액션</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((h) => {
                  const sc = STATUS_COLOR[h.status];
                  return (
                    <TableRow key={h.id} hover>
                      <TableCell sx={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{h.id}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 28, height: 28, bgcolor: '#EEF2FF', color: '#4338CA', fontSize: '0.75rem', fontWeight: 800 }}>
                            {h.requester.slice(0, 1)}
                          </Avatar>
                          <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>{h.requester}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={h.category}
                          size="small"
                          sx={{ height: 22, fontWeight: 700, bgcolor: `${CATEGORY_COLOR[h.category]}15`, color: CATEGORY_COLOR[h.category] }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem' }}>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                          <MapPin size={12} aria-hidden="true" /> {h.destination}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem' }}>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarClock size={12} aria-hidden="true" /> {h.scheduledAt}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={h.status} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: sc.bg, color: sc.fg }} />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.8125rem' }}>
                        {h.matchedHelper ?? <Typography component="span" sx={{ color: '#9CA3AF', fontSize: '0.75rem' }}>— 미배정 —</Typography>}
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="도우미 배정">
                          <IconButton size="small" onClick={() => setSnack('도우미 배정 (Mock)')} aria-label="도우미 배정">
                            <UserPlus size={16} aria-hidden="true" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="제보 연결">
                          <IconButton size="small" onClick={() => setSnack('접근성 제보로 연결 (Mock)')} aria-label="제보 연결">
                            <Link2 size={16} aria-hidden="true" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4, color: '#9CA3AF' }}>
                      <HandHeart size={28} aria-hidden="true" />
                      <Typography sx={{ fontSize: '0.8125rem', mt: 1 }}>조건에 맞는 요청이 없습니다</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}

const th = { fontWeight: 700, fontSize: '0.75rem', color: '#6B7280' } as const;
