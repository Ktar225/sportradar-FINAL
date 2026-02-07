import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LoadingSpinner from "./components/ui/LoadingSpinner";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import BusinessLayout from "./layouts/BusinessLayout";

// Public pages
const HomePage = lazy(() => import("./pages/public/HomePage"));
const DiscoverPage = lazy(() => import("./pages/public/DiscoverPage"));
const BusinessInfoPage = lazy(() => import("./pages/public/BusinessInfoPage"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("./pages/auth/RegisterPage"));

// ✅ NEW: Coach & Association page
const CoachAssociationPage = lazy(() => import("./pages/public/CoachAssociationPage"));

// Legal pages
const CGVPage = lazy(() => import("./pages/CGV"));
const CookiesPage = lazy(() => import("./pages/Cookies"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicy"));
const LegalNoticePage = lazy(() => import("./pages/LegalNotice"));

// Public coach marketing page
const BecomeCoachPage = lazy(() => import("./pages/public/BecomeCoachPage"));

// Admin page
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));

// Coach pages
const CoachDashboard = lazy(() => import("./pages/coach/CoachDashboard"));
const CoachPublish = lazy(() => import("./pages/coach/CoachPublish"));

// User dashboard pages
const UserDashboard = lazy(() => import("./pages/user/UserDashboard"));
const UserProfile = lazy(() => import("./pages/user/UserProfile"));
const UserPlanning = lazy(() => import("./pages/user/UserPlanning"));
const UserBadges = lazy(() => import("./pages/user/UserBadges"));

// Business dashboard pages
const BusinessDashboard = lazy(() => import("./pages/business/BusinessDashboard"));
const BusinessEmployees = lazy(() => import("./pages/business/BusinessEmployees"));
const BusinessChallenges = lazy(() => import("./pages/business/BusinessChallenges"));
const BusinessReports = lazy(() => import("./pages/business/BusinessReports"));

type Role = "user" | "coach" | "business" | "admin";

/**
 * ✅ Protection par rôle (propre)
 * - si pas connecté => /login
 * - si mauvais rôle => redirection logique selon rôle
 */
function RequireRole({
  allowedRoles,
  children,
}: {
  allowedRoles: Role[];
  children: JSX.Element;
}) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const role = (user?.role as Role) || "user";
  if (allowedRoles.includes(role)) return children;

  // ✅ redirection logique selon rôle
  if (role === "admin") return <Navigate to="/admin" replace />;
  if (role === "coach") return <Navigate to="/coach" replace />;
  if (role === "business") return <Navigate to="/business" replace />;

  return <Navigate to="/dashboard" replace />;
}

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

            {/* ✅ NEW: Coachs / Associations (dépôt justificatif) */}
            <Route path="/coachs-associations" element={<CoachAssociationPage />} />

            {/* ✅ Pages légales */}
            <Route path="/cgv" element={<CGVPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/confidentialite" element={<PrivacyPolicyPage />} />
            <Route path="/mentions-legales" element={<LegalNoticePage />} />

            {/* ✅ Page publique coach */}
            <Route path="/devenir-coach" element={<BecomeCoachPage />} />

            {/* ✅ Coach (protégé) */}
            <Route
              path="/coach"
              element={
                <RequireRole allowedRoles={["coach"]}>
                  <CoachDashboard />
                </RequireRole>
              }
            />
            <Route
              path="/coach/publish"
              element={
                <RequireRole allowedRoles={["coach"]}>
                  <CoachPublish />
                </RequireRole>
              }
            />

            {/* ✅ Admin (protégé) */}
            <Route
              path="/admin"
              element={
                <RequireRole allowedRoles={["admin"]}>
                  <AdminDashboard />
                </RequireRole>
              }
            />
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
