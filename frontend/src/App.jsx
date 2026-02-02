import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ErrorBoundary } from './components/common';

// Layouts
import { DashboardLayout, MainLayout } from './components/layout';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoachDetailPage from './pages/CoachDetailPage';
import NotFoundPage from './pages/NotFoundPage';

// Student Pages
import {
  StudentDashboard,
  FindCoaches,
  StudentGuidances,
  StudentTarget,
  StudentTasks,
  StudentReviews,
} from './pages/student';

// Coach Pages
import {
  CoachDashboard,
  CoachStudents,
  CoachGuidances,
  CoachReviews,
  CoachProfile,
} from './pages/coach';

// Admin Pages
import {
  AdminDashboard,
  AdminStudents,
  AdminCoaches,
  AdminUsers,
} from './pages/admin';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    // Redirect to appropriate dashboard based on role
    if (user?.role === 'STUDENT') {
      return <Navigate to="/student/dashboard" replace />;
    } else if (user?.role === 'COACH') {
      return <Navigate to="/coach/dashboard" replace />;
    } else if (user?.role === 'ADMIN') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

// Public Route Component (redirects authenticated users)
const PublicRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated()) {
    if (user?.role === 'STUDENT') {
      return <Navigate to="/student/dashboard" replace />;
    } else if (user?.role === 'COACH') {
      return <Navigate to="/coach/dashboard" replace />;
    } else if (user?.role === 'ADMIN') {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />

      {/* Coach Profile Page (Public) */}
      <Route path="/coach/:email" element={<CoachDetailPage />} />

      {/* Student Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/coaches" element={<FindCoaches />} />
        <Route path="/student/guidances" element={<StudentGuidances />} />
        <Route path="/student/target" element={<StudentTarget />} />
        <Route path="/student/tasks" element={<StudentTasks />} />
        <Route path="/student/reviews" element={<StudentReviews />} />
      </Route>

      {/* Coach Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['COACH']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/coach/dashboard" element={<CoachDashboard />} />
        <Route path="/coach/students" element={<CoachStudents />} />
        <Route path="/coach/guidances" element={<CoachGuidances />} />
        <Route path="/coach/reviews" element={<CoachReviews />} />
        <Route path="/coach/profile" element={<CoachProfile />} />
      </Route>

      {/* Admin Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/coaches" element={<AdminCoaches />} />
      </Route>

      {/* Coaches List Page (Protected for logged in users) */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/coaches" element={<FindCoaches />} />
      </Route>

      {/* Legacy routes redirect */}
      <Route path="/student-panel" element={<Navigate to="/student/dashboard" replace />} />
      <Route path="/coach-panel" element={<Navigate to="/coach/dashboard" replace />} />

      {/* 404 Not Found */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
