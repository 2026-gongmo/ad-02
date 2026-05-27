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
  Divider,
  Button,
  Avatar,
  Snackbar,
  Alert,
  Stack,
} from '@mui/material';
import { Search, Eye, EyeOff, Lock, ShieldAlert, Sparkles, MessageSquareQuote } from 'lucide-react';

import { listStories } from '../services/api';
import type { Story } from '../types';

const VISIBILITY_COLOR: Record<Story['visibility'], { bg: string; fg: string; icon: React.ReactNode }> = {
  공개: { bg: '#D1FAE5', fg: '#065F46', icon: <Eye size={12} /> },
  센터전용: { bg: '#FEF3C7', fg: '#92400E', icon: <Lock size={12} /> },
  비공개: { bg: '#F3F4F6', fg: '#4B5563', icon: <EyeOff size={12} /> },
};

const CATEGORY_COLOR: Record<Story['category'], { bg: string; fg: string }> = {
  이동: { bg: '#EEF2FF', fg: '#4338CA' },
  수업: { bg: '#FCE7F3', fg: '#BE185D' },
  생활: { bg: '#D1FAE5', fg: '#047857' },
  진로: { bg: '#E0F2FE', fg: '#0369A1' },
};

export default function StoriesModerationPage() {
  const [items, setItems] = useState<Story[]>([]);
  const [tab, setTab] = useState<'전체' | '센터전용' | '공개' | '비공개'>('전체');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Story | null>(null);
  const [anonText, setAnonText] = useState('');
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listStories().then((rows) => {
      setItems(rows);
      setSelected(rows[0] ?? null);
      if (rows[0]) setAnonText(buildAnonymized(rows[0].excerpt));
    });
  }, []);

  const filtered = useMemo(() => {
    return items.filter((s) => {
      if (tab !== '전체' && s.visibility !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return s.title.toLowerCase().includes(q) || s.author.toLowerCase().includes(q) || s.excerpt.toLowerCase().includes(q);
    });
  }, [items, tab, query]);

  const setVisibility = (v: Story['visibility']) => {
    if (!selected) return;
    setItems((prev) => prev.map((s) => (s.id === selected.id ? { ...s, visibility: v } : s)));
    setSelected({ ...selected, visibility: v });
    setSnack(`${v}로 변경했습니다`);
  };

  const onSelect = (s: Story) => {
    setSelected(s);
    setAnonText(buildAnonymized(s.excerpt));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280', mb: 2 }}>
        장애학생이 작성한 경험 피드를 검수하고 공개 범위를 조정합니다. 민감 정보는 AI 익명화 결과를 검토 후 게시합니다.
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 2 }}>
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #F3F4F6' }}>
              <TextField
                size="small"
                fullWidth
                placeholder="제목/작성자/본문 검색"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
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
                sx={{ mt: 1.5, minHeight: 32, '& .MuiTab-root': { minHeight: 32, fontSize: '0.75rem', textTransform: 'none' } }}
              >
                <Tab label="전체" value="전체" />
                <Tab label="센터전용" value="센터전용" />
                <Tab label="비공개" value="비공개" />
                <Tab label="공개" value="공개" />
              </Tabs>
            </Box>

            <Box sx={{ maxHeight: 'calc(100vh - 260px)', overflowY: 'auto' }}>
              {filtered.map((s, idx) => {
                const vc = VISIBILITY_COLOR[s.visibility];
                const cc = CATEGORY_COLOR[s.category];
                const active = selected?.id === s.id;
                return (
                  <Box
                    key={s.id}
                    onClick={() => onSelect(s)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      bgcolor: active ? '#F5F3FF' : 'transparent',
                      borderLeft: active ? '3px solid #4338CA' : '3px solid transparent',
                      '&:hover': { bgcolor: active ? '#F5F3FF' : '#F9FAFB' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5, flexWrap: 'wrap' }}>
                      <Chip
                        icon={vc.icon as any}
                        label={s.visibility}
                        size="small"
                        sx={{ height: 22, fontWeight: 700, bgcolor: vc.bg, color: vc.fg, '& .MuiChip-icon': { color: vc.fg } }}
                      />
                      <Chip label={s.category} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: cc.bg, color: cc.fg }} />
                      {s.hasSensitive && (
                        <Chip
                          icon={<ShieldAlert size={12} />}
                          label="민감"
                          size="small"
                          sx={{ height: 22, fontWeight: 700, bgcolor: '#FEE2E2', color: '#991B1B', '& .MuiChip-icon': { color: '#991B1B' } }}
                        />
                      )}
                    </Box>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, mb: 0.25 }}>{s.title}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                      {s.author} · {s.createdAt}
                    </Typography>
                    {idx < filtered.length - 1 && <Divider sx={{ mt: 1.5 }} />}
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>

        {selected ? (
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Avatar sx={{ bgcolor: '#FCE7F3', color: '#BE185D', width: 44, height: 44 }}>
                  <MessageSquareQuote size={22} aria-hidden="true" />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 800 }}>{selected.title}</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{selected.author} · {selected.createdAt}</Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 1 }} />

              <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280', fontWeight: 700, mb: 0.5 }}>원문</Typography>
              <Box sx={{ p: 1.5, bgcolor: '#FEF2F2', borderRadius: '10px', mb: 1.5 }}>
                <Typography sx={{ fontSize: '0.8125rem', color: '#7F1D1D', lineHeight: 1.7 }}>
                  {selected.excerpt}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                <Sparkles size={14} color="#6D28D9" aria-hidden="true" />
                <Typography sx={{ fontSize: '0.6875rem', color: '#5B21B6', fontWeight: 800 }}>AI 익명화 결과</Typography>
              </Box>
              <TextField
                fullWidth
                multiline
                minRows={4}
                value={anonText}
                onChange={(e) => setAnonText(e.target.value)}
                sx={{ '& .MuiInputBase-root': { fontSize: '0.8125rem' } }}
              />

              <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" onClick={() => setVisibility('공개')} sx={{ textTransform: 'none', bgcolor: '#047857', boxShadow: 'none' }}>
                  공개로 전환
                </Button>
                <Button variant="outlined" onClick={() => setVisibility('센터전용')} sx={{ textTransform: 'none', borderColor: '#92400E', color: '#92400E' }}>
                  센터전용
                </Button>
                <Button variant="outlined" onClick={() => setVisibility('비공개')} sx={{ textTransform: 'none' }}>
                  비공개
                </Button>
                <Button variant="text" onClick={() => setSnack('월간 리포트에 인용 (Mock)')} sx={{ textTransform: 'none', color: '#4338CA' }}>
                  리포트에 인용
                </Button>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Card sx={{ borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
            <Typography color="text.secondary">경험 피드를 선택하세요</Typography>
          </Card>
        )}
      </Box>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}

function buildAnonymized(text: string) {
  return text
    .replace(/[가-힣]{2,3}( ?\*\*)?/g, '[학생]')
    .replace(/\d+호/g, '[강의실]')
    .replace(/\d+층/g, '[층]');
}
