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
  Avatar,
  Button,
  Stack,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Search,
  MapPin,
  AlertTriangle,
  Sparkles,
  UserCircle2,
  Database,
  FileEdit,
} from 'lucide-react';

import { listAccessibilityReports } from '../services/api';
import type { AccessibilityReport, ReportStatus, Urgency } from '../types';

const STATUS_TABS: Array<ReportStatus | '전체'> = ['전체', '접수', '확인중', '담당배정', '처리중', '완료', '보류'];

const URGENCY_COLOR: Record<Urgency, { bg: string; fg: string }> = {
  낮음: { bg: '#F3F4F6', fg: '#4B5563' },
  보통: { bg: '#FEF3C7', fg: '#92400E' },
  높음: { bg: '#FFE4E6', fg: '#9F1239' },
  긴급: { bg: '#FEE2E2', fg: '#991B1B' },
};

const STATUS_COLOR: Record<ReportStatus, { bg: string; fg: string }> = {
  접수: { bg: '#F3F4F6', fg: '#4B5563' },
  확인중: { bg: '#FEF3C7', fg: '#92400E' },
  담당배정: { bg: '#E0E7FF', fg: '#3730A3' },
  처리중: { bg: '#DBEAFE', fg: '#1E40AF' },
  완료: { bg: '#D1FAE5', fg: '#065F46' },
  보류: { bg: '#FEE2E2', fg: '#991B1B' },
};

export default function AccessibilityReportsPage() {
  const [items, setItems] = useState<AccessibilityReport[]>([]);
  const [tab, setTab] = useState<ReportStatus | '전체'>('전체');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<AccessibilityReport | null>(null);
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listAccessibilityReports().then((rows) => {
      setItems(rows);
      setSelected(rows[0] ?? null);
    });
  }, []);

  const filtered = useMemo(() => {
    return items.filter((r) => {
      if (tab !== '전체' && r.status !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.building.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.assignee ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, tab, query]);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of items) m.set(r.status, (m.get(r.status) ?? 0) + 1);
    m.set('전체', items.length);
    return m;
  }, [items]);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 2 }}>
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #F3F4F6' }}>
              <TextField
                size="small"
                fullWidth
                placeholder="제보 제목/건물/카테고리/담당자 검색"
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
                variant="scrollable"
                scrollButtons={false}
                sx={{ mt: 1.5, minHeight: 32, '& .MuiTab-root': { minHeight: 32, fontSize: '0.75rem', textTransform: 'none' } }}
              >
                {STATUS_TABS.map((s) => (
                  <Tab key={s} value={s} label={`${s} (${counts.get(s) ?? 0})`} />
                ))}
              </Tabs>
            </Box>

            <Box sx={{ maxHeight: 'calc(100vh - 260px)', overflowY: 'auto' }}>
              {filtered.map((r, idx) => {
                const uc = URGENCY_COLOR[r.urgency];
                const sc = STATUS_COLOR[r.status];
                const active = selected?.id === r.id;
                return (
                  <Box
                    key={r.id}
                    onClick={() => setSelected(r)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      bgcolor: active ? '#F5F3FF' : 'transparent',
                      borderLeft: active ? '3px solid #4338CA' : '3px solid transparent',
                      '&:hover': { bgcolor: active ? '#F5F3FF' : '#F9FAFB' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5, flexWrap: 'wrap' }}>
                      <Chip label={r.urgency} size="small" sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: uc.bg, color: uc.fg }} />
                      <Chip label={r.status} size="small" sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: sc.bg, color: sc.fg }} />
                      <Chip label={r.category} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.6875rem' }} />
                    </Box>
                    <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700, mb: 0.25 }}>{r.title}</Typography>
                    <Box sx={{ display: 'flex', gap: 1.25, fontSize: '0.75rem', color: '#6B7280', flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <MapPin size={12} aria-hidden="true" />
                        {r.building}
                      </Box>
                      <Box>공감 {r.empathy}</Box>
                      <Box>도움요청 {r.helpCount}</Box>
                      <Box>{r.createdAt}</Box>
                    </Box>
                    {idx < filtered.length - 1 && <Divider sx={{ mt: 2 }} />}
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
                <Avatar sx={{ bgcolor: '#FEE2E2', color: '#991B1B', width: 44, height: 44 }}>
                  <AlertTriangle size={22} aria-hidden="true" />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 800 }}>{selected.title}</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{selected.id} · {selected.createdAt}</Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 1 }} />

              <Stack spacing={1} sx={{ fontSize: '0.8125rem' }}>
                <Row label="장소">
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                    <MapPin size={14} aria-hidden="true" /> {selected.building}
                  </Box>
                </Row>
                <Row label="카테고리"><Chip label={selected.category} size="small" variant="outlined" sx={{ height: 22 }} /></Row>
                <Row label="긴급도">
                  <Chip label={selected.urgency} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: URGENCY_COLOR[selected.urgency].bg, color: URGENCY_COLOR[selected.urgency].fg }} />
                </Row>
                <Row label="상태">
                  <Chip label={selected.status} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: STATUS_COLOR[selected.status].bg, color: STATUS_COLOR[selected.status].fg }} />
                </Row>
                <Row label="제보자">
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                    <UserCircle2 size={14} aria-hidden="true" /> {selected.reporter} ({selected.reporterRole})
                  </Box>
                </Row>
                <Row label="담당자">{selected.assignee ?? '— 미배정 —'}</Row>
                <Row label="공감 / 도움요청">{selected.empathy} / {selected.helpCount}</Row>
              </Stack>

              <Box sx={{ mt: 2, p: 1.5, bgcolor: '#F9FAFB', borderRadius: '10px' }}>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280', mb: 0.5, fontWeight: 700 }}>제보 요약</Typography>
                <Typography sx={{ fontSize: '0.8125rem', lineHeight: 1.6 }}>{selected.summary}</Typography>
              </Box>

              {selected.publicDataMatch && (
                <Box sx={{ mt: 1.5, p: 1.5, bgcolor: '#EEF2FF', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Database size={16} color="#4338CA" aria-hidden="true" />
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: '0.6875rem', color: '#4338CA', fontWeight: 700 }}>연결된 공공데이터</Typography>
                    <Typography sx={{ fontSize: '0.8125rem' }}>{selected.publicDataMatch}</Typography>
                  </Box>
                </Box>
              )}

              <Box sx={{ mt: 1.5, p: 1.5, bgcolor: '#F5F3FF', borderRadius: '10px', border: '1px solid #DDD6FE' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                  <Sparkles size={14} color="#6D28D9" aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#5B21B6' }}>AI 추천 조치</Typography>
                </Box>
                <Typography sx={{ fontSize: '0.8125rem', color: '#4C1D95', lineHeight: 1.6 }}>
                  유사 제보 5건과 함께 「{selected.building} 정문 동선」 개선 과제로 묶어 시설팀에 전달하는 것을 권장합니다. 평균 처리 기간 4.2일 기준 6월 초까지 처리 가능합니다.
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" startIcon={<FileEdit size={16} aria-hidden="true" />} onClick={() => setSnack('개선 요청서 초안 생성 (Mock)')} sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}>
                  개선 요청서 초안
                </Button>
                <Button variant="outlined" onClick={() => setSnack('담당자 배정 (Mock)')} sx={{ textTransform: 'none' }}>담당자 배정</Button>
                <Button variant="outlined" onClick={() => setSnack('처리중으로 변경 (Mock)')} sx={{ textTransform: 'none' }}>상태 변경</Button>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Card sx={{ borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
            <Typography color="text.secondary">제보를 선택하세요</Typography>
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

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{label}</Typography>
      <Box sx={{ fontSize: '0.8125rem', color: '#111827' }}>{children}</Box>
    </Box>
  );
}
