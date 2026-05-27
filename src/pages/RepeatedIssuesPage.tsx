import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Avatar,
  Button,
  Snackbar,
  Alert,
  Divider,
  Chip,
} from '@mui/material';
import { Sparkles, TrendingUp, TrendingDown, Minus, FileBarChart2, Building2 } from 'lucide-react';

import { getCategoryStats, getBuildingStats, listAccessibilityReports } from '../services/api';
import type { AccessibilityReport, BuildingStat, CategoryStat } from '../types';

export default function RepeatedIssuesPage() {
  const [categoryStats, setCategoryStats] = useState<CategoryStat[]>([]);
  const [buildingStats, setBuildingStats] = useState<BuildingStat[]>([]);
  const [topReports, setTopReports] = useState<AccessibilityReport[]>([]);
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    getCategoryStats().then(setCategoryStats);
    getBuildingStats().then(setBuildingStats);
    listAccessibilityReports().then((rows) => {
      setTopReports([...rows].sort((a, b) => b.empathy - a.empathy).slice(0, 5));
    });
  }, []);

  const maxCategory = Math.max(...categoryStats.map((c) => c.count), 1);
  const maxBuilding = Math.max(...buildingStats.map((b) => b.reportCount), 1);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
          유형·건물 단위로 반복되는 접근성 문제를 식별해 개선 우선순위를 결정합니다
        </Typography>
        <Button
          variant="contained"
          startIcon={<FileBarChart2 size={16} aria-hidden="true" />}
          onClick={() => setSnack('월간 리포트에 반영 (Mock)')}
          sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
        >
          월간 리포트에 반영
        </Button>
      </Box>

      {/* AI 요약 */}
      <Card sx={{ borderRadius: '14px', mb: 2.5, bgcolor: '#F5F3FF', border: '1px solid #DDD6FE' }}>
        <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: '#DDD6FE', color: '#6D28D9', width: 40, height: 40 }}>
            <Sparkles size={20} aria-hidden="true" />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: '0.875rem', fontWeight: 800, color: '#5B21B6', mb: 0.5 }}>
              AI 요약
            </Typography>
            <Typography sx={{ fontSize: '0.8125rem', color: '#4C1D95', lineHeight: 1.7 }}>
              지난 30일 접근성 제보는 총 <b>109건</b>으로 전월 대비 <b>+8%</b> 증가했습니다. 카테고리 중 <b>엘리베이터(38건)</b>가 가장 많고,
              건물 중에서는 <b>제1공학관(28건)</b>의 미해결 비율(32%)이 높아 개선 워크플로우 우선 배정을 권장합니다.
              학생회관 경사로 관련 제보는 IMP-128 과제로 묶여 시공 단계에 있습니다.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        {/* 카테고리 분포 */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent>
            <Typography sx={{ fontSize: '0.9375rem', fontWeight: 800, mb: 2 }}>카테고리별 제보 분포</Typography>
            {categoryStats.map((c) => (
              <Box key={c.category} sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>{c.category}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700 }}>{c.count}건</Typography>
                    <TrendIcon trend={c.trend} />
                    <Typography sx={{ fontSize: '0.6875rem', color: c.trend > 0 ? '#B91C1C' : c.trend < 0 ? '#047857' : '#6B7280', fontWeight: 700 }}>
                      {c.trend > 0 ? `+${c.trend}` : c.trend}
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(c.count / maxCategory) * 100}
                  sx={{ height: 8, borderRadius: 4, bgcolor: '#F3F4F6', '& .MuiLinearProgress-bar': { bgcolor: '#4338CA' } }}
                />
              </Box>
            ))}
          </CardContent>
        </Card>

        {/* 건물별 */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent>
            <Typography sx={{ fontSize: '0.9375rem', fontWeight: 800, mb: 2 }}>건물별 제보 / 미해결</Typography>
            {buildingStats.map((b) => (
              <Box key={b.building} sx={{ mb: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Building2 size={14} color="#4338CA" aria-hidden="true" />
                    <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>{b.building}</Typography>
                  </Box>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>
                    <Box component="span" sx={{ fontWeight: 700, color: '#111827' }}>{b.reportCount}</Box>건 ·{' '}
                    <Box component="span" sx={{ fontWeight: 700, color: '#991B1B' }}>미해결 {b.unresolved}</Box>
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(b.reportCount / maxBuilding) * 100}
                  sx={{ height: 8, borderRadius: 4, bgcolor: '#F3F4F6', '& .MuiLinearProgress-bar': { bgcolor: '#BE185D' } }}
                />
              </Box>
            ))}
          </CardContent>
        </Card>
      </Box>

      {/* TOP 5 */}
      <Card sx={{ borderRadius: '14px', mt: 2.5 }}>
        <CardContent>
          <Typography sx={{ fontSize: '0.9375rem', fontWeight: 800, mb: 2 }}>공감 TOP 5 반복 제보</Typography>
          {topReports.map((r, i) => (
            <Box key={r.id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.25 }}>
                <Avatar sx={{ bgcolor: '#FEF3C7', color: '#92400E', width: 36, height: 36, fontWeight: 800 }}>{i + 1}</Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{r.title}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, fontSize: '0.75rem', color: '#6B7280' }}>
                    <Box>{r.building}</Box>
                    <Box>·</Box>
                    <Box>공감 {r.empathy}</Box>
                    <Box>·</Box>
                    <Box>도움요청 {r.helpCount}</Box>
                  </Box>
                </Box>
                <Chip label={r.urgency} size="small" sx={{ height: 22, fontWeight: 700 }} />
              </Box>
              {i < topReports.length - 1 && <Divider />}
            </Box>
          ))}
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

function TrendIcon({ trend }: { trend: number }) {
  if (trend > 0) return <TrendingUp size={14} color="#B91C1C" aria-hidden="true" />;
  if (trend < 0) return <TrendingDown size={14} color="#047857" aria-hidden="true" />;
  return <Minus size={14} color="#6B7280" aria-hidden="true" />;
}
