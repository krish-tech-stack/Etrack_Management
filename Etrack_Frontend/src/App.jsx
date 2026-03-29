import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ReportsProvider } from './context/ReportsContext';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Floor } from './pages/Floor';
import { Hall } from './pages/Hall';
import { Room } from './pages/Room';
import { Inventory } from './pages/Inventory';
import { BuildingMap } from './pages/BuildingMap';
import AdminDetails from './pages/AdminDetails';
import AddFloor from './pages/AddFloor';
import { Reports } from './pages/Reports';
import { StudentModuleLayout } from './modules/student/pages/StudentModuleLayout';
import { StudentLandingPage } from './modules/student/pages/StudentLandingPage';
import { StudentRaiseComplaintPage } from './modules/student/pages/StudentRaiseComplaintPage';
import { StudentReportsPage } from './modules/student/pages/StudentReportsPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const isAdminRole = (u) => (u?.role || "").toLowerCase() === "admin";

const FullPageSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
  </div>
);

/** Dashboard and admin UI: only users with role `admin`. Floor incharge is redirected to /student. */
const AdminRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdminRole(user)) {
    return <Navigate to="/student" replace />;
  }

  return <>{children}</>;
};

/** Student module: requires login. Admins are sent to the dashboard; only non-admin roles may use /student. */
const StudentRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (isAdminRole(user)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const LoginRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageSpinner />;
  }

  if (user) {
    return <Navigate to={isAdminRole(user) ? "/" : "/student"} replace />;
  }

  return <Login />;
};

const DefaultRedirect = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <FullPageSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={isAdminRole(user) ? "/" : "/student"} replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />

      <Route
        path="/student"
        element={
          <StudentRoute>
            <StudentModuleLayout />
          </StudentRoute>
        }
      >
        <Route index element={<StudentLandingPage />} />
        <Route path="raise" element={<StudentRaiseComplaintPage />} />
        <Route path="reports" element={<StudentReportsPage />} />
      </Route>
      
      <Route path="/" element={
        <AdminRoute>
          <Layout>
            <Dashboard />
          </Layout>
        </AdminRoute>
      } />
      
      <Route path="/inventory" element={
        <AdminRoute>
          <Layout>
            <Inventory />
          </Layout>
        </AdminRoute>
      } />
      
      <Route path="/map" element={
        <AdminRoute>
          <Layout>
            <BuildingMap />
          </Layout>
        </AdminRoute>
      } />

      <Route path="/reports" element={
        <AdminRoute>
          <Layout>
            <Reports />
          </Layout>
        </AdminRoute>
      } />
      
      <Route path="/floors/:floorId" element={
        <AdminRoute>
          <Layout>
            <Floor />
          </Layout>
        </AdminRoute>
      } />
      
      <Route path="/floors/:floorId/halls/:hallId" element={
        <AdminRoute>
          <Layout>
            <Hall />
          </Layout>
        </AdminRoute>
      } />
      
      <Route path="/floors/:floorId/halls/:hallId/rooms/:roomId" element={
        <AdminRoute>
          <Layout>
            <Room />
          </Layout>
        </AdminRoute>
      } />

      <Route path="/admin-details" element={
        <AdminRoute>
          <Layout>
            <AdminDetails />
          </Layout>
        </AdminRoute>
      } />
      <Route path="/add-floor" element={
        <AdminRoute>
          <Layout>
            <AddFloor />
          </Layout>
        </AdminRoute>
      } />

      
      <Route path="*" element={<DefaultRedirect />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{ zIndex: 9999 }}
      />
      <ThemeProvider>
        <AuthProvider>
          <ReportsProvider>
            <AppRoutes />
          </ReportsProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;