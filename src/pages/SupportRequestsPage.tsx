import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Tabs,
  Tab,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Stack,
  Snackbar,
  Alert,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import {
  Search,
  Sparkles,
  Mail,
  Paperclip,
  FileText,
  ClipboardCopy,
  Send,
  Filter,
  Clock,
  GraduationCap,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import { listSupportRequests, generateProfessorEmail } from '../services/api';
import type { SupportRequest, SupportRequestStatus, SupportRequestType } from '../types';

const STATUS_TABS: Array<SupportRequestStatus | '전체'> = [
  '전체',
  '접수',
  '검토중',
  '교수회신대기',
  '승인',
  '반려',
  '완료',
];

const TYPE_COLOR: Record<SupportRequestType, { bg: string; fg: string }> = {
  시험시간연장: { bg: '#EEF2FF', fg: '#4338CA' },
  강의자료사전제공: { bg: '#FCE7F3', fg: '#BE185D' },
  학습보조기기대여: { bg: '#FEF3C7', fg: '#B45309' },
  속기지원: { bg: '#D1FAE5', fg: '#047857' },
  이동지원: { bg: '#E0F2FE', fg: '#0369A1' },
  기타: { bg: '#F3F4F6', fg: '#4B5563' },
};

const STATUS_COLOR: Record<SupportRequestStatus, { bg: string; fg: string }> = {
  접수: { bg: '#F3F4F6', fg: '#4B5563' },
  검토중: { bg: '#FEF3C7', fg: '#92400E' },
  교수회신대기: { bg: '#FFEDD5', fg: '#9A3412' },
  승인: { bg: '#D1FAE5', fg: '#065F46' },
  반려: { bg: '#FEE2E2', fg: '#991B1B' },
  완료: { bg: '#E0E7FF', fg: '#3730A3' },
};

export default function SupportRequestsPage() {
  const [items, setItems] = useState<SupportRequest[]>([]);
  const [tab, setTab] = useState<SupportRequestStatus | '전체'>('전체');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<SupportRequest | null>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailDraft, setEmailDraft] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listSupportRequests().then((rows) => {
      setItems(rows);
      setSelected(rows[0] ?? null);
    });
  }, []);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      if (tab !== '전체' && it.status !== tab) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        it.studentName.toLowerCase().includes(q) ||
        it.studentId.toLowerCase().includes(q) ||
        (it.course ?? '').toLowerCase().includes(q) ||
        (it.professor ?? '').toLowerCase().includes(q) ||
        it.type.toLowerCase().includes(q)
      );
    });
  }, [items, tab, query]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const it of items) map.set(it.status, (map.get(it.status) ?? 0) + 1);
    map.set('전체', items.length);
    return map;
  }, [items]);

  const openEmailDialog = async (req: SupportRequest) => {
    setEmailOpen(true);
    setEmailLoading(true);
    setEmailDraft('');
    const draft = await generateProfessorEmail(req);
    setEmailDraft(draft);
    setEmailLoading(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailDraft);
      setSnack('이메일 초안을 클립보드에 복사했습니다');
    } catch {
      setSnack('복사에 실패했습니다');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* KPI */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 2, mb: 2.5 }}>
        <Kpi label="미처리 신청" value={items.filter((i) => i.status === '접수' || i.status === '검토중').length} color="#4338CA" icon={<Clock size={18} />} />
        <Kpi label="교수회신 대기" value={items.filter((i) => i.status === '교수회신대기').length} color="#B45309" icon={<Mail size={18} />} />
        <Kpi label="이번주 승인" value={items.filter((i) => i.status === '승인').length} color="#047857" icon={<CheckCircle2 size={18} />} />
        <Kpi label="누적 완료" value={items.filter((i) => i.status === '완료').length} color="#3730A3" icon={<GraduationCap size={18} />} />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 2 }}>
        {/* 왼쪽 — 신청 큐 */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ p: 2, borderBottom: '1px solid #F3F4F6' }}>
              <TextField
                size="small"
                fullWidth
                placeholder="학생/학번/강의/교수/유형 검색"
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

            <Box sx={{ maxHeight: 'calc(100vh - 320px)', overflowY: 'auto' }}>
              {filtered.length === 0 && (
                <Box sx={{ p: 5, textAlign: 'center', color: '#9CA3AF' }}>
                  <Filter size={32} aria-hidden="true" />
                  <Typography sx={{ mt: 1, fontSize: '0.8125rem' }}>조건에 맞는 신청이 없습니다</Typography>
                </Box>
              )}
              {filtered.map((it, idx) => {
                const tc = TYPE_COLOR[it.type];
                const sc = STATUS_COLOR[it.status];
                const active = selected?.id === it.id;
                return (
                  <Box
                    key={it.id}
                    onClick={() => setSelected(it)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      bgcolor: active ? '#F5F3FF' : 'transparent',
                      borderLeft: active ? '3px solid #4338CA' : '3px solid transparent',
                      '&:hover': { bgcolor: active ? '#F5F3FF' : '#F9FAFB' },
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <Chip
                          label={it.type}
                          size="small"
                          sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: tc.bg, color: tc.fg }}
                        />
                        <Chip
                          label={it.status}
                          size="small"
                          sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 700, bgcolor: sc.bg, color: sc.fg }}
                        />
                      </Box>
                      <Typography sx={{ fontSize: '0.6875rem', color: '#9CA3AF' }}>{it.id}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, mb: 0.25 }}>
                      {it.studentName} <Typography component="span" sx={{ color: '#9CA3AF', fontWeight: 400 }}>· {it.studentId}</Typography>
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#4B5563' }}>
                      {it.course ? `${it.course} · ${it.professor ?? '담당 미지정'}` : '강의 정보 없음'}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#9CA3AF', mt: 0.25 }}>
                      접수 {it.createdAt}
                      {it.due ? ` · 마감 ${it.due}` : ''}
                    </Typography>
                    {idx < filtered.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                );
              })}
            </Box>
          </CardContent>
        </Card>

        {/* 오른쪽 — 상세 */}
        {selected ? (
          <Card sx={{ borderRadius: '14px' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Avatar sx={{ bgcolor: '#EEF2FF', color: '#4338CA', width: 44, height: 44 }}>
                  {selected.studentName.slice(0, 1)}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 800 }}>
                    {selected.studentName}
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                    {selected.studentId} · {selected.id}
                  </Typography>
                </Box>
                <Chip
                  label={selected.status}
                  size="small"
                  sx={{
                    height: 24,
                    fontWeight: 700,
                    bgcolor: STATUS_COLOR[selected.status].bg,
                    color: STATUS_COLOR[selected.status].fg,
                  }}
                />
              </Box>

              <Divider sx={{ my: 1 }} />

              <Stack spacing={1} sx={{ fontSize: '0.8125rem' }}>
                <Row label="신청 유형">
                  <Chip
                    label={selected.type}
                    size="small"
                    sx={{ height: 22, fontWeight: 700, bgcolor: TYPE_COLOR[selected.type].bg, color: TYPE_COLOR[selected.type].fg }}
                  />
                </Row>
                <Row label="강의">{selected.course ?? '—'}</Row>
                <Row label="담당 교수">{selected.professor ?? '—'}</Row>
                <Row label="처리 마감">{selected.due ?? '—'}</Row>
                <Row label="첨부">
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                    <Paperclip size={14} aria-hidden="true" />
                    {selected.attachments}건
                  </Box>
                </Row>
              </Stack>

              <Box
                sx={{
                  mt: 2,
                  p: 1.5,
                  borderRadius: '10px',
                  bgcolor: '#F5F3FF',
                  border: '1px solid #DDD6FE',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                  <Sparkles size={14} color="#6D28D9" aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#5B21B6' }}>
                    AI 요약
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: '0.8125rem', color: '#4C1D95', lineHeight: 1.6 }}>
                  {selected.aiSummary}
                </Typography>
              </Box>

              {selected.note && (
                <Box sx={{ mt: 1.5, p: 1.5, bgcolor: '#F9FAFB', borderRadius: '10px' }}>
                  <Typography sx={{ fontSize: '0.6875rem', fontWeight: 700, color: '#6B7280', mb: 0.5 }}>
                    처리 메모
                  </Typography>
                  <Typography sx={{ fontSize: '0.8125rem' }}>{selected.note}</Typography>
                </Box>
              )}

              <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  startIcon={<Mail size={16} aria-hidden="true" />}
                  onClick={() => openEmailDialog(selected)}
                  sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
                >
                  교수자 이메일 초안
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<CheckCircle2 size={16} aria-hidden="true" />}
                  onClick={() => setSnack('승인 처리 (Mock)')}
                  sx={{ textTransform: 'none', borderColor: '#047857', color: '#047857' }}
                >
                  승인
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<XCircle size={16} aria-hidden="true" />}
                  onClick={() => setSnack('반려 처리 (Mock)')}
                  sx={{ textTransform: 'none', borderColor: '#B91C1C', color: '#B91C1C' }}
                >
                  반려
                </Button>
                <Tooltip title="신청서 PDF 미리보기 (Mock)">
                  <IconButton aria-label="신청서 PDF" onClick={() => setSnack('신청서 PDF 미리보기 (Mock)')}>
                    <FileText size={18} aria-hidden="true" />
                  </IconButton>
                </Tooltip>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Card sx={{ borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 240 }}>
            <Typography color="text.secondary">신청을 선택하세요</Typography>
          </Card>
        )}
      </Box>

      {/* 교수자 이메일 다이얼로그 */}
      <Dialog open={emailOpen} onClose={() => setEmailOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Sparkles size={18} color="#6D28D9" aria-hidden="true" />
          AI가 생성한 교수자 이메일 초안
        </DialogTitle>
        <DialogContent dividers>
          {emailLoading ? (
            <Box sx={{ py: 3 }}>
              <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280', mb: 1 }}>
                AI가 초안을 작성하고 있습니다…
              </Typography>
              <LinearProgress />
            </Box>
          ) : (
            <TextField
              fullWidth
              multiline
              minRows={10}
              value={emailDraft}
              onChange={(e) => setEmailDraft(e.target.value)}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={copyEmail} startIcon={<ClipboardCopy size={16} aria-hidden="true" />} sx={{ textTransform: 'none' }}>
            클립보드 복사
          </Button>
          <Button
            variant="contained"
            startIcon={<Send size={16} aria-hidden="true" />}
            onClick={() => {
              setEmailOpen(false);
              setSnack('이메일 발송 요청을 큐에 추가했습니다 (Mock)');
            }}
            sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
          >
            발송 큐에 추가
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}

function Kpi({ label, value, color, icon }: { label: string; value: number; color: string; icon: React.ReactNode }) {
  return (
    <Card sx={{ borderRadius: '14px' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 2 }}>
        <Avatar sx={{ bgcolor: `${color}15`, color, width: 38, height: 38 }}>{icon}</Avatar>
        <Box>
          <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{label}</Typography>
          <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', lineHeight: 1.2 }}>
            {value}
          </Typography>
        </Box>
      </CardContent>
    </Card>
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
