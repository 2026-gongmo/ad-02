import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Avatar,
  Button,
  Snackbar,
  Alert,
  Divider,
  Tabs,
  Tab,
  Stack,
} from '@mui/material';
import { Building2, CalendarClock, Users, Link2, ArrowRight } from 'lucide-react';

import { listImprovementTasks } from '../services/api';
import type { ImprovementTask, WorkflowStage } from '../types';

const STAGES: WorkflowStage[] = ['접수', '분석', '협의', '시공', '검증', '완료'];

const STAGE_COLOR: Record<WorkflowStage, { bg: string; fg: string }> = {
  접수: { bg: '#F3F4F6', fg: '#4B5563' },
  분석: { bg: '#FEF3C7', fg: '#92400E' },
  협의: { bg: '#FFEDD5', fg: '#9A3412' },
  시공: { bg: '#DBEAFE', fg: '#1E40AF' },
  검증: { bg: '#E0E7FF', fg: '#3730A3' },
  완료: { bg: '#D1FAE5', fg: '#065F46' },
};

export default function ImprovementWorkflowPage() {
  const [tasks, setTasks] = useState<ImprovementTask[]>([]);
  const [stageFilter, setStageFilter] = useState<WorkflowStage | '전체'>('전체');
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listImprovementTasks().then(setTasks);
  }, []);

  const counts = useMemo(() => {
    const m = new Map<WorkflowStage, number>();
    for (const s of STAGES) m.set(s, 0);
    for (const t of tasks) m.set(t.stage, (m.get(t.stage) ?? 0) + 1);
    return m;
  }, [tasks]);

  const filtered = stageFilter === '전체' ? tasks : tasks.filter((t) => t.stage === stageFilter);

  const advance = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = STAGES.indexOf(t.stage);
        const next = STAGES[Math.min(idx + 1, STAGES.length - 1)];
        return { ...t, stage: next, progress: Math.min(100, t.progress + 15) };
      }),
    );
    setSnack('다음 단계로 이동했습니다 (Mock)');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 단계별 카운트 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 1.5, mb: 2.5 }}>
        {STAGES.map((s) => {
          const c = STAGE_COLOR[s];
          return (
            <Card
              key={s}
              onClick={() => setStageFilter(stageFilter === s ? '전체' : s)}
              sx={{
                borderRadius: '12px',
                cursor: 'pointer',
                border: stageFilter === s ? `2px solid ${c.fg}` : '1px solid transparent',
              }}
            >
              <CardContent sx={{ py: 1.5, textAlign: 'center' }}>
                <Typography sx={{ fontSize: '0.6875rem', color: c.fg, fontWeight: 800, letterSpacing: '0.05em' }}>
                  {s}
                </Typography>
                <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', lineHeight: 1.2, mt: 0.25 }}>
                  {counts.get(s) ?? 0}
                </Typography>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Tabs
          value={stageFilter}
          onChange={(_e, v) => setStageFilter(v)}
          sx={{ minHeight: 32, '& .MuiTab-root': { minHeight: 32, fontSize: '0.75rem', textTransform: 'none' } }}
        >
          <Tab label={`전체 (${tasks.length})`} value="전체" />
          {STAGES.map((s) => (
            <Tab key={s} label={`${s} (${counts.get(s) ?? 0})`} value={s} />
          ))}
        </Tabs>
      </Box>

      {/* 과제 카드 */}
      <Stack spacing={2}>
        {filtered.map((t) => {
          const sc = STAGE_COLOR[t.stage];
          return (
            <Card key={t.id} sx={{ borderRadius: '14px' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                  <Avatar sx={{ bgcolor: sc.bg, color: sc.fg, width: 42, height: 42 }}>
                    <Building2 size={20} aria-hidden="true" />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25, flexWrap: 'wrap' }}>
                      <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700 }}>{t.title}</Typography>
                      <Chip label={t.stage} size="small" sx={{ height: 22, fontWeight: 700, bgcolor: sc.bg, color: sc.fg }} />
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2, fontSize: '0.75rem', color: '#6B7280', flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <Building2 size={12} aria-hidden="true" /> {t.building}
                      </Box>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarClock size={12} aria-hidden="true" /> {t.dueDate}
                      </Box>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <Users size={12} aria-hidden="true" /> {t.owner} ({t.department})
                      </Box>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <Link2 size={12} aria-hidden="true" /> 연결 제보 {t.linkedReports}건
                      </Box>
                    </Box>
                  </Box>
                  <Button
                    size="small"
                    variant="contained"
                    endIcon={<ArrowRight size={14} aria-hidden="true" />}
                    onClick={() => advance(t.id)}
                    disabled={t.stage === '완료'}
                    sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
                  >
                    다음 단계
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <LinearProgress
                    variant="determinate"
                    value={t.progress}
                    sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: '#F3F4F6', '& .MuiLinearProgress-bar': { bgcolor: sc.fg } }}
                  />
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151', width: 36, textAlign: 'right' }}>
                    {t.progress}%
                  </Typography>
                </Box>

                <Divider sx={{ my: 1.5 }} />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280', fontWeight: 700 }}>근거</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: '#374151' }}>{t.evidence}</Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}
