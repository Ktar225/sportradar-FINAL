import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import LoadingSpinner from './components/ui/LoadingSpinner';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import BusinessLayout from './layouts/BusinessLayout';

// Public pages
const HomePage = lazy(() => import('./pages/public/HomePage'));
const DiscoverPage = lazy(() => import('./pages/public/DiscoverPage'));
const BusinessInfoPage = lazy(() => import('./pages/public/BusinessInfoPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));

// ✅ AJOUT CGV
const CGVPage = lazy(() => import('./pages/CGV'));

// ✅ AJOUT COOKIES
const CookiesPage = lazy(() => import('./pages/Cookies'));

// ✅ AJOUT DEVENIR COACH (page publique)
const BecomeCoachPage = lazy(() => import('./pages/public/BecomeCoachPage'));

// ✅ AJOUT CONFIDENTIALITÉ + MENTIONS LÉGALES
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicy'));
const LegalNoticePage = lazy(() => import('./pages/LegalNotice'));

// ✅ AJOUT ADMIN (page front)
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

// User dashboard pages
const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));
const UserProfile = lazy(() => import('./pages/user/UserProfile'));
const UserPlanning = lazy(() => import('./pages/user/UserPlanning'));
const UserBadges = lazy(() => import('./pages/user/UserBadges'));

// Business dashboard pages
const BusinessDashboard = lazy(() => import('./pages/business/BusinessDashboard'));
const BusinessEmployees = lazy(() => import('./pages/business/BusinessEmployees'));
const BusinessChallenges = lazy(() => import('./pages/business/BusinessChallenges'));
const BusinessReports = lazy(() => import('./pages/business/BusinessReports'));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* 🌍 Routes publiques */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/business-info" element={<BusinessInfoPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ✅ ROUTE CGV */}
            <Route path="/cgv" element={<CGVPage />} />

            {/* ✅ ROUTE COOKIES */}
            <Route path="/cookies" element={<CookiesPage />} />

            {/* ✅ ROUTE DEVENIR COACH */}
            <Route path="/devenir-coach" element={<BecomeCoachPage />} />

            {/* ✅ ROUTES LÉGALES */}
            <Route path="/confidentialite" element={<PrivacyPolicyPage />} />
            <Route path="/mentions-legales" element={<LegalNoticePage />} />

            {/* ✅ ROUTE ADMIN */}
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* 👤 Tableau de bord utilisateur */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<UserDashboard />} />
            <Route path="profile" element={<UserProfile />} />
            <Route path="planning" element={<UserPlanning />} />
            <Route path="badges" element={<UserBadges />} />
          </Route>

          {/* 🏢 Tableau de bord entreprise */}
          <Route path="/business" element={<BusinessLayout />}>
            <Route index element={<BusinessDashboard />} />
            <Route path="employees" element={<BusinessEmployees />} />
            <Route path="challenges" element={<BusinessChallenges />} />
            <Route path="reports" element={<BusinessReports />} />
          </Route>

          {/* 🚧 Redirection des routes inconnues */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
