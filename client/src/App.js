import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
import Registration from './pages/Registration';
import AdminDashboard from './pages/admin/AdminDashboard';
import ApplicationsList from './pages/admin/ApplicationsList';
import ExportPage from './pages/admin/ExportPage';
import CommunicationPage from './pages/admin/CommunicationPage';
import AdminLogin from './pages/admin/AdminLogin';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import AdmittedDashboard from './pages/AdmittedDashboard';
import RejectedDashboard from './pages/RejectedDashboard';
import PrivateRoute from './components/PrivateRoute';
import AdminApplicationView from './pages/admin/AdminApplicationView';
import NotFound from './pages/NotFound';

function App() {
  const hideNavbarPaths = ['/admin/login', '/student/login'];
  const shouldHideNavbar = hideNavbarPaths.includes(window.location.pathname);

  return (
    <Router>
      {!shouldHideNavbar && <Navbar />}
      <div>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/*" element={<NotFound />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <PrivateRoute role="admin">
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/applications"
            element={
              <PrivateRoute role="admin">
                <ApplicationsList />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/application/:id"
            element={
              <PrivateRoute role="admin">
                <AdminApplicationView />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/export"
            element={
              <PrivateRoute role="admin">
                <ExportPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/communication"
            element={
              <PrivateRoute role="admin">
                <CommunicationPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/student/dashboard"
            element={
              <PrivateRoute role="student">
                <StudentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/student/admitted-dashboard"
            element={
              <PrivateRoute role="student">
                <AdmittedDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/student/rejected-dashboard"
            element={
              <PrivateRoute role="student">
                <RejectedDashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;