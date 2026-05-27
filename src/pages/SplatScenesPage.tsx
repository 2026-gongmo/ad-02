import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Switch,
  Avatar,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
  Divider,
} from '@mui/material';
import { Plus, Box as Cube, Eye, EyeOff, Upload, FileText, MoreHorizontal, Sparkles } from 'lucide-react';

import { listSplatScenes } from '../services/api';
import type { SplatScene } from '../types';

const STATUS_COLOR: Record<SplatScene['status'], { bg: string; fg: string }> = {
  처리중: { bg: '#FEF3C7', fg: '#92400E' },
  게시: { bg: '#D1FAE5', fg: '#065F46' },
  비공개: { bg: '#F3F4F6', fg: '#4B5563' },
  실패: { bg: '#FEE2E2', fg: '#991B1B' },
};

export default function SplatScenesPage() {
  const [scenes, setScenes] = useState<SplatScene[]>([]);
  const [snack, setSnack] = useState<string | null>(null);

  useEffect(() => {
    listSplatScenes().then(setScenes);
  }, []);

  const toggleVisible = (id: string) => {
    setScenes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visible: !s.visible, status: !s.visible ? '게시' : '비공개' } : s)),
    );
    setSnack('씬 공개 상태가 변경되었습니다 (Mock)');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 헤더 */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography sx={{ fontSize: '0.8125rem', color: '#6B7280' }}>
            Gaussian Splatting 기반 캠퍼스 3D 씬을 업로드·관리합니다
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Upload size={16} aria-hidden="true" />}
          onClick={() => setSnack('Splat 파일 업로드 (Mock)')}
          sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}
        >
          새 씬 업로드
        </Button>
      </Box>

      {/* AI 추천 카드 */}
      <Card sx={{ borderRadius: '14px', mb: 2.5, bgcolor: '#F5F3FF', border: '1px solid #DDD6FE' }}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: '#DDD6FE', color: '#6D28D9', width: 40, height: 40 }}>
            <Sparkles size={20} aria-hidden="true" />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontSize: '0.875rem', fontWeight: 800, color: '#5B21B6' }}>
              AI 추천: 인문관 1층 입구 씬 우선 촬영
            </Typography>
            <Typography sx={{ fontSize: '0.8125rem', color: '#5B21B6', mt: 0.25 }}>
              해당 구역 접근성 제보가 최근 30일간 6건 발생했습니다. 3D 씬을 제공하면 사전 동선 확인이 가능해집니다.
            </Typography>
          </Box>
          <Button size="small" variant="outlined" sx={{ textTransform: 'none', borderColor: '#6D28D9', color: '#6D28D9' }} onClick={() => setSnack('촬영 일정 등록 (Mock)')}>
            촬영 일정
          </Button>
        </CardContent>
      </Card>

      {/* 그리드 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2 }}>
        {scenes.map((s) => {
          const sc = STATUS_COLOR[s.status];
          return (
            <Card key={s.id} sx={{ borderRadius: '14px', overflow: 'hidden' }}>
              <Box
                sx={{
                  height: 160,
                  bgcolor: s.thumbnail,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <Cube size={48} color="#4338CA" aria-hidden="true" />
                <Chip
                  label={s.status}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    height: 22,
                    fontWeight: 700,
                    bgcolor: sc.bg,
                    color: sc.fg,
                  }}
                />
                <Tooltip title={s.visible ? '공개중' : '비공개'}>
                  <IconButton
                    size="small"
                    onClick={() => toggleVisible(s.id)}
                    aria-label={s.visible ? '비공개로 전환' : '공개로 전환'}
                    sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(255,255,255,0.85)', '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' } }}
                  >
                    {s.visible ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
                  </IconButton>
                </Tooltip>
              </Box>
              <CardContent>
                <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700, mb: 0.25 }}>{s.facilityName}</Typography>
                <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{s.building}</Typography>

                <Divider sx={{ my: 1.25 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#6B7280' }}>
                  <Box>업로드</Box>
                  <Box sx={{ color: '#111827', fontWeight: 600 }}>{s.uploadedAt}</Box>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#6B7280', mt: 0.5 }}>
                  <Box>크기</Box>
                  <Box sx={{ color: '#111827', fontWeight: 600 }}>{s.fileSize}</Box>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#6B7280', mt: 0.5 }}>
                  <Box>업로더</Box>
                  <Box sx={{ color: '#111827', fontWeight: 600 }}>{s.uploadedBy}</Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Switch
                      size="small"
                      checked={s.visible}
                      onChange={() => toggleVisible(s.id)}
                      inputProps={{ 'aria-label': '공개 여부' }}
                    />
                    <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>사용자 앱 노출</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 0.25 }}>
                    <Tooltip title="메타데이터">
                      <IconButton size="small" onClick={() => setSnack('씬 메타데이터 편집 (Mock)')} aria-label="메타데이터">
                        <FileText size={16} aria-hidden="true" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="추가 메뉴">
                      <IconButton size="small" aria-label="추가 메뉴">
                        <MoreHorizontal size={16} aria-hidden="true" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          );
        })}

        {/* 새 씬 추가 카드 */}
        <Card
          sx={{
            borderRadius: '14px',
            border: '2px dashed #C7D2FE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 360,
            cursor: 'pointer',
            '&:hover': { bgcolor: '#F8FAFF' },
          }}
          onClick={() => setSnack('Splat 파일 업로드 (Mock)')}
        >
          <Box sx={{ textAlign: 'center', color: '#4338CA' }}>
            <Plus size={32} aria-hidden="true" />
            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, mt: 0.5 }}>새 씬 업로드</Typography>
            <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280', mt: 0.25 }}>.splat / .ply 지원</Typography>
          </Box>
        </Card>
      </Box>

      <Snackbar open={!!snack} autoHideDuration={2200} onClose={() => setSnack(null)}>
        <Alert severity="success" variant="filled" onClose={() => setSnack(null)} sx={{ bgcolor: '#4338CA' }}>
          {snack}
        </Alert>
      </Snackbar>
    </Box>
  );
}
