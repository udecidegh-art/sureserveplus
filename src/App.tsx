import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { AdminSetup } from './pages/AdminSetup';
import { ApplicantProfileSetup } from './pages/applicant/ProfileSetup';
import { ApplicantDashboard } from './pages/applicant/Dashboard';
import { EmployerProfileSetup } from './pages/employer/ProfileSetup';
import { EmployerDashboard } from './pages/employer/Dashboard';
import { AdminDashboard } from './pages/admin/Dashboard';

const ProtectedRoute: React.FC<{
  children: React.ReactNode;
  allowedRoles: string[];
}> = ({ children, allowedRoles }) => {
  const { user, userRole, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

function App() {
  console.log('App component rendering...');

  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin-setup" element={<AdminSetup />} />

            <Route
              path="/applicant/profile-setup"
              element={
                <ProtectedRoute allowedRoles={['applicant']}>
                  <ApplicantProfileSetup />
                </ProtectedRoute>
              }
            />
            <Route
              path="/applicant/dashboard"
              element={
                <ProtectedRoute allowedRoles={['applicant']}>
                  <ApplicantDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employer/profile-setup"
              element={
                <ProtectedRoute allowedRoles={['employer']}>
                  <EmployerProfileSetup />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['employer']}>
                  <EmployerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
