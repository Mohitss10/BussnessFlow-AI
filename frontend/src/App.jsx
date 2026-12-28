import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';
import { ToastProvider } from './components/common/Toast.jsx';
import { AppShell } from './components/layout/AppShell.jsx';
import { PageTransition } from './components/common/MotionPrimitives.jsx';
import { AppBootSkeleton } from './components/common/Skeletons.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { WorkspaceProvider } from './context/WorkspaceContext.jsx';
import { LoginPage } from './pages/auth/LoginPage.jsx';
import { RegisterPage } from './pages/auth/RegisterPage.jsx';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { OverviewPage } from './pages/OverviewPage.jsx';
import { CustomersPage } from './pages/CustomersPage.jsx';
import { OrdersPage } from './pages/OrdersPage.jsx';
import { TasksPage } from './pages/TasksPage.jsx';
import { AnalyticsPage } from './pages/AnalyticsPage.jsx';
import { AssistantPage } from './pages/AssistantPage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';

function ProtectedRoute({ children }) {
  const { user, authReady } = useAuth();
  if (!authReady) return <AppBootSkeleton />;
  if (!user) return <Navigate to="/login" replace />;
  return (
    <AppShell>
      <PageTransition>{children}</PageTransition>
    </AppShell>
  );
}

function HomeRoute() {
  const { user, authReady } = useAuth();
  if (!authReady) return <AppBootSkeleton />;
  if (!user) {
    return (
      <PageTransition>
        <LandingPage />
      </PageTransition>
    );
  }
  return (
    <AppShell>
      <PageTransition>
        <OverviewPage />
      </PageTransition>
    </AppShell>
  );
}

function PublicOnlyRoute({ children }) {
  const { user, authReady } = useAuth();
  if (!authReady) return null;
  if (user) return <Navigate to="/" replace />;
  return <PageTransition>{children}</PageTransition>;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/welcome"
          element={
            <PageTransition>
              <LandingPage />
            </PageTransition>
          }
        />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicOnlyRoute>
              <ForgotPasswordPage />
            </PublicOnlyRoute>
          }
        />
        <Route path="/" element={<HomeRoute />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <OverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <CustomersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TasksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assistant"
          element={
            <ProtectedRoute>
              <AssistantPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <ToastProvider>
          <AuthProvider>
            <WorkspaceProvider>
              <BrowserRouter>
                <AnimatedRoutes />
              </BrowserRouter>
            </WorkspaceProvider>
          </AuthProvider>
        </ToastProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
}
