import { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, Divider, AppBar, Toolbar, IconButton, Badge, Chip } from '@mui/material';
import {
  LayoutDashboard,
  Users,
  HeartHandshake,
  Award,
  MapPin,
  ShieldAlert,
  FileBarChart2,
  Megaphone,
  Settings,
  Bell,
  Search,
  GraduationCap,
  Sparkles,
  AlertTriangle,
  Repeat,
  Workflow,
  FileText,
  MessageSquareQuote,
  HandHeart,
  Box as CubeIcon,
} from 'lucide-react';
import DashboardPage from './pages/DashboardPage';
import StudentsPage from './pages/StudentsPage';
import MatchingsPage from './pages/MatchingsPage';
import CertificatesPage from './pages/CertificatesPage';
import FacilitiesPage from './pages/FacilitiesPage';
import SosLogPage from './pages/SosLogPage';
import ReportsPage from './pages/ReportsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import SettingsPage from './pages/SettingsPage';
import SupportRequestsPage from './pages/SupportRequestsPage';
import AccessibilityReportsPage from './pages/AccessibilityReportsPage';
import SplatScenesPage from './pages/SplatScenesPage';
import RepeatedIssuesPage from './pages/RepeatedIssuesPage';
import ImprovementWorkflowPage from './pages/ImprovementWorkflowPage';
import AccessibilityMonthlyReportPage from './pages/AccessibilityMonthlyReportPage';
import StoriesModerationPage from './pages/StoriesModerationPage';
import HelpRequestsPage from './pages/HelpRequestsPage';

const theme = createTheme({
  palette: {
    primary: { main: '#4338CA' },
    secondary: { main: '#BE185D' },
    background: { default: '#F3F4F6' },
  },
  typography: {
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`,
  },
});

const DRAWER_WIDTH = 248;

type NavItem = {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
};

const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: '운영',
    items: [
      { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
      { id: 'matchings', label: '매칭 관리', icon: HeartHandshake, badge: 12 },
      { id: 'certificates', label: '봉사·활동확인서', icon: Award, badge: 7 },
      { id: 'sos', label: 'SOS 모니터링', icon: ShieldAlert, badge: 2 },
    ],
  },
  {
    title: 'AI 행정지원',
    items: [
      { id: 'support', label: '편의지원 신청', icon: Sparkles, badge: 5 },
      { id: 'helpRequests', label: '동행 도움 요청', icon: HandHeart },
    ],
  },
  {
    title: '접근성 개선',
    items: [
      { id: 'accReports', label: '접근성 제보', icon: AlertTriangle, badge: 9 },
      { id: 'repeated', label: '반복 문제 분석', icon: Repeat },
      { id: 'workflow', label: '개선 워크플로우', icon: Workflow },
      { id: 'stories', label: '경험 피드 검수', icon: MessageSquareQuote },
    ],
  },
  {
    title: '데이터',
    items: [
      { id: 'students', label: '학생 관리', icon: Users },
      { id: 'facilities', label: '시설(무장애 지도)', icon: MapPin },
      { id: 'splat', label: '3D 씬 관리', icon: CubeIcon },
    ],
  },
  {
    title: '리포트',
    items: [
      { id: 'reports', label: '리포트·평가지표', icon: FileBarChart2 },
      { id: 'monthlyReport', label: '접근성 월간 리포트', icon: FileText },
    ],
  },
  {
    title: '소통',
    items: [
      { id: 'announcements', label: '공지', icon: Megaphone },
      { id: 'settings', label: '설정', icon: Settings },
    ],
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'students':
        return <StudentsPage />;
      case 'matchings':
        return <MatchingsPage />;
      case 'certificates':
        return <CertificatesPage />;
      case 'facilities':
        return <FacilitiesPage />;
      case 'sos':
        return <SosLogPage />;
      case 'reports':
        return <ReportsPage />;
      case 'announcements':
        return <AnnouncementsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'support':
        return <SupportRequestsPage />;
      case 'helpRequests':
        return <HelpRequestsPage />;
      case 'accReports':
        return <AccessibilityReportsPage />;
      case 'repeated':
        return <RepeatedIssuesPage />;
      case 'workflow':
        return <ImprovementWorkflowPage />;
      case 'stories':
        return <StoriesModerationPage />;
      case 'splat':
        return <SplatScenesPage />;
      case 'monthlyReport':
        return <AccessibilityMonthlyReportPage />;
      default:
        return <DashboardPage />;
    }
  };

  const currentLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === currentPage)?.label ?? '대시보드';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F3F4F6' }}>
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              bgcolor: '#0F172A',
              color: '#fff',
              border: 'none',
            },
          }}
        >
          <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4338CA, #BE185D)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                color: '#fff',
              }}
              aria-hidden="true"
            >
              B
            </Box>
            <Box>
              <Typography sx={{ fontSize: '1rem', fontWeight: 800, lineHeight: 1.1 }}>
                베프 관리자
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                장애학생지원센터
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

          <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Avatar sx={{ width: 36, height: 36, bgcolor: '#4338CA', fontSize: '0.875rem' }}>
              김
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff' }}>
                김담당 선생님
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                한빛대 장애학생지원센터
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              mt: 1,
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              '&::-webkit-scrollbar': {
                display: 'none',
              },
            }}
          >
            {navGroups.map((group) => (
              <Box key={group.title} sx={{ mb: 1 }}>
                <Typography
                  sx={{
                    px: 2.5,
                    pt: 1.5,
                    pb: 0.5,
                    fontSize: '0.6875rem',
                    color: '#64748B',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                  }}
                >
                  {group.title.toUpperCase()}
                </Typography>
                <List sx={{ py: 0 }}>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = currentPage === item.id;
                    return (
                      <ListItemButton
                        key={item.id}
                        onClick={() => setCurrentPage(item.id)}
                        aria-current={active ? 'page' : undefined}
                        sx={{
                          mx: 1.25,
                          my: 0.25,
                          borderRadius: '10px',
                          color: active ? '#fff' : '#CBD5E1',
                          bgcolor: active ? 'rgba(67,56,202,0.35)' : 'transparent',
                          '&:hover': {
                            bgcolor: active ? 'rgba(67,56,202,0.45)' : 'rgba(255,255,255,0.06)',
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                          <Icon size={18} aria-hidden="true" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item.label}
                          primaryTypographyProps={{
                            fontSize: '0.875rem',
                            fontWeight: active ? 700 : 500,
                          }}
                        />
                        {item.badge ? (
                          <Chip
                            label={item.badge}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.6875rem',
                              fontWeight: 700,
                              bgcolor: '#BE185D',
                              color: '#fff',
                            }}
                          />
                        ) : null}
                      </ListItemButton>
                    );
                  })}
                </List>
              </Box>
            ))}
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
          <Box sx={{ p: 2 }}>
            <Box
              sx={{
                p: 1.5,
                bgcolor: 'rgba(67,56,202,0.15)',
                borderRadius: '10px',
                border: '1px solid rgba(67,56,202,0.3)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                <GraduationCap size={14} color="#A5B4FC" aria-hidden="true" />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#A5B4FC' }}>
                  2026-1학기
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '0.6875rem', color: '#94A3B8', lineHeight: 1.5 }}>
                활동 기간: 03.04 - 06.20
                <br />
                D-32 · 진행률 68%
              </Typography>
            </Box>
          </Box>
        </Drawer>

        <Box component="main" sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              bgcolor: '#fff',
              color: '#111827',
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <Toolbar sx={{ minHeight: 60, gap: 2 }}>
              <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, flex: 1 }}>
                {currentLabel}
              </Typography>
              <IconButton aria-label="검색" sx={{ color: '#6B7280' }}>
                <Search size={20} aria-hidden="true" />
              </IconButton>
              <IconButton aria-label="알림" sx={{ color: '#6B7280' }}>
                <Badge badgeContent={5} color="error">
                  <Bell size={20} aria-hidden="true" />
                </Badge>
              </IconButton>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 1 }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: '#4338CA', fontSize: '0.8125rem' }}>
                  김
                </Avatar>
                <Box>
                  <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.2 }}>
                    김담당
                  </Typography>
                  <Typography sx={{ fontSize: '0.6875rem', color: '#6B7280' }}>
                    관리자
                  </Typography>
                </Box>
              </Box>
            </Toolbar>
          </AppBar>

          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {renderPage()}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
