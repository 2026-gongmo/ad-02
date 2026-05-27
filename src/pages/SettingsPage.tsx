import { useState } from 'react';
import { Box, Card, CardContent, Typography, Switch, Divider, TextField, Button, Chip, Avatar } from '@mui/material';
import { Building2, Bell, Lock, Users, FileSignature, ExternalLink } from 'lucide-react';

const partners = [
  { name: '한빛대학교 학생처', type: '사회봉사 학점 인정', signed: '2025.08.12' },
  { name: '한빛대 장애학생지원센터', type: '활동확인서 공동 발행', signed: '2025.07.30' },
  { name: '한국장학재단', type: '국가근로 연계 (협의중)', signed: '-' },
];

export default function SettingsPage() {
  const [notif, setNotif] = useState({ sos: true, matching: true, weekly: true, monthly: false });

  return (
    <Box sx={{ p: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 2.5 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        {/* Institution */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Building2 size={20} color="#4338CA" aria-hidden="true" />
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                기관 정보
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField label="기관명" defaultValue="한빛대학교 장애학생지원센터" fullWidth size="small" />
              <TextField label="대표 담당자" defaultValue="김담당" fullWidth size="small" />
              <TextField label="연락처" defaultValue="02-***-1234" fullWidth size="small" />
              <TextField label="대표 이메일" defaultValue="dss@hanbit.ac.kr" fullWidth size="small" />
              <TextField label="주소" defaultValue="서울시 OO구 OO로 1, 학생회관 2층" fullWidth size="small" sx={{ gridColumn: '1 / -1' }} />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
              <Button variant="contained" sx={{ textTransform: 'none', bgcolor: '#4338CA', boxShadow: 'none' }}>저장</Button>
            </Box>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Bell size={20} color="#B45309" aria-hidden="true" />
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                알림
              </Typography>
            </Box>
            <ToggleRow label="SOS 호출 즉시 알림" sub="발생 시 모바일 푸시 + 이메일" on={notif.sos} onChange={(v) => setNotif({ ...notif, sos: v })} />
            <Divider />
            <ToggleRow label="새 매칭 신청 알림" sub="이용자/제공자 등록 시" on={notif.matching} onChange={(v) => setNotif({ ...notif, matching: v })} />
            <Divider />
            <ToggleRow label="주간 운영 요약" sub="매주 월요일 09:00 메일" on={notif.weekly} onChange={(v) => setNotif({ ...notif, weekly: v })} />
            <Divider />
            <ToggleRow label="월간 리포트 자동 발송" sub="매월 1일 학장·총장 비서실 참조" on={notif.monthly} onChange={(v) => setNotif({ ...notif, monthly: v })} />
          </CardContent>
        </Card>

        {/* Permissions */}
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Lock size={20} color="#BE185D" aria-hidden="true" />
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                관리자 권한
              </Typography>
            </Box>
            {[
              { name: '김담당', role: '센터 책임자', email: 'kim@hanbit.ac.kr', can: '전체 권한' },
              { name: '박부담당', role: '매칭 운영', email: 'park@hanbit.ac.kr', can: '매칭·확인서' },
              { name: '조보안', role: '보안실 연계', email: 'cho@hanbit.ac.kr', can: 'SOS 알림 수신' },
            ].map((m, idx) => (
              <Box key={m.email}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5 }}>
                  <Avatar sx={{ width: 36, height: 36, bgcolor: '#EEF0FF', color: '#4338CA', fontSize: '0.8125rem' }}>
                    {m.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{m.name}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{m.role} · {m.email}</Typography>
                  </Box>
                  <Chip
                    label={m.can}
                    size="small"
                    sx={{ height: 22, fontSize: '0.6875rem', bgcolor: '#F3F4F6', fontWeight: 700, color: '#4B5563' }}
                  />
                </Box>
                {idx < 2 && <Divider />}
              </Box>
            ))}
            <Button variant="outlined" startIcon={<Users size={16} aria-hidden="true" />} sx={{ mt: 1.5, textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}>
              관리자 추가
            </Button>
          </CardContent>
        </Card>
      </Box>

      {/* Partners */}
      <Box>
        <Card sx={{ borderRadius: '14px' }}>
          <CardContent sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <FileSignature size={20} color="#047857" aria-hidden="true" />
              <Typography component="h2" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                협약 기관 (MOU)
              </Typography>
            </Box>
            {partners.map((p, idx) => (
              <Box key={p.name}>
                <Box sx={{ py: 1.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                    <Typography sx={{ fontSize: '0.875rem', fontWeight: 700 }}>{p.name}</Typography>
                    <Chip
                      label={p.signed === '-' ? '협의중' : '체결'}
                      size="small"
                      sx={{
                        height: 20, fontSize: '0.6875rem', fontWeight: 700,
                        bgcolor: p.signed === '-' ? '#FEF3C7' : '#D1FAE5',
                        color: p.signed === '-' ? '#92400E' : '#065F46',
                      }}
                    />
                  </Box>
                  <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{p.type}</Typography>
                  <Typography sx={{ fontSize: '0.6875rem', color: '#9CA3AF', mt: 0.25 }}>
                    {p.signed === '-' ? '체결 전' : `체결일 ${p.signed}`}
                  </Typography>
                </Box>
                {idx < partners.length - 1 && <Divider />}
              </Box>
            ))}
            <Button
              fullWidth
              variant="outlined"
              startIcon={<ExternalLink size={14} aria-hidden="true" />}
              sx={{ mt: 1.5, textTransform: 'none', borderColor: '#D1D5DB', color: '#1F2937' }}
            >
              MOU 표준 양식 다운로드
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

function ToggleRow({ label, sub, on, onChange }: { label: string; sub: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}>
      <Box>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{label}</Typography>
        <Typography sx={{ fontSize: '0.75rem', color: '#6B7280' }}>{sub}</Typography>
      </Box>
      <Switch checked={on} onChange={(_, v) => onChange(v)} inputProps={{ 'aria-label': label }} />
    </Box>
  );
}
