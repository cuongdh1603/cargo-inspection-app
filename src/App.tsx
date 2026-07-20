import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { WelcomePage } from './pages/WelcomePage';
import { FlightListPage } from './pages/FlightListPage';
import { FlightOverviewPage } from './pages/FlightOverviewPage';
import { UldInspectionPage } from './pages/UldInspectionPage';
import { SupervisorDashboardPage } from './pages/SupervisorDashboardPage';
import { SupervisorReviewDetailPage } from './pages/SupervisorReviewDetailPage';
import { FlightReportPage } from './pages/FlightReportPage';
import { LearningPage } from './pages/LearningPage';

function ShellLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route element={<ShellLayout />}>
        <Route path="/flights" element={<FlightListPage />} />
        <Route path="/flights/:flightId" element={<FlightOverviewPage />} />
        <Route path="/flights/:flightId/uld/:uldId" element={<UldInspectionPage />} />
        <Route path="/supervisor" element={<SupervisorDashboardPage />} />
        <Route path="/supervisor/reviews/:inspectionId" element={<SupervisorReviewDetailPage />} />
        <Route path="/report/:flightId" element={<FlightReportPage />} />
        <Route path="/learn" element={<LearningPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
