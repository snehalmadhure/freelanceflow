import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext';
import { DatabaseProvider } from './context/DatabaseContext';

// Landing Page Components
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import RoleSelection from './components/RoleSelection';
import WorkflowSection from './components/WorkflowSection';
import FeaturedProjects from './components/FeaturedProjects';
import TopFreelancers from './components/TopFreelancers';
import Testimonials from './components/Testimonials';
import SecurePayments from './components/SecurePayments';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

// Auth & Marketplace
import Login from './pages/Login';
import Marketplace from './pages/Marketplace';

// Client Pages
import ClientDashboard from './pages/client/Dashboard';
import PostProject from './pages/client/PostProject';
import ClientPayments from './pages/client/Payments';

// Freelancer Pages
import FreelancerDashboard from './pages/freelancer/Dashboard';
import FreelancerProfile from './pages/freelancer/Profile';
import FreelancerInvoices from './pages/freelancer/Invoices';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminClients from './pages/admin/Clients';
import AdminFreelancers from './pages/admin/Freelancers';
import AdminProjects from './pages/admin/Projects';
import AdminTasks from './pages/admin/Tasks';
import AdminTimeLogs from './pages/admin/TimeLogs';
import AdminInvoices from './pages/admin/Invoices';
import AdminPayments from './pages/admin/Payments';

import { navLinks, roleCards, clientSteps, freelancerSteps, featuredProjects, topFreelancers, testimonials, secureFeatures } from './data';

// ─── Protected Route ──────────────────────────────────────────────────────────
function ProtectedRoute({ children, requiredRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/" replace />;

  return children;
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage() {
  const [heroRole, setHeroRole] = useState('client');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <Navbar links={navLinks} />
      <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-6 xl:px-0">
        <HeroSection heroRole={heroRole} setHeroRole={setHeroRole} />
        <div className="mt-16 rounded-3xl bg-slate-900/80 p-6 shadow-soft ring-1 ring-white/10 backdrop-blur-xl lg:px-10 lg:py-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {['Marketing', 'Development', 'Design', 'Writing', 'Business', 'Data'].map((category) => (
              <div key={category} className="rounded-3xl border border-white/5 bg-slate-950/70 px-5 py-4 text-center transition duration-300 hover:-translate-y-1 hover:bg-slate-900">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">Skill</p>
                <h3 className="mt-3 text-lg font-semibold text-white">{category}</h3>
              </div>
            ))}
          </div>
        </div>

        <section className="mt-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Choose your path</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Join Workzen with the role that fits you.</h2>
            </div>
            <p className="max-w-2xl text-slate-400">Whether you are hiring, offering services, or hosting sessions, Workzen gives you modern tools to connect, collaborate, and get paid safely.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <RoleSelection cards={roleCards} />
          </div>
        </section>

        <WorkflowSection clientSteps={clientSteps} freelancerSteps={freelancerSteps} />
        <FeaturedProjects projects={featuredProjects} />
        <TopFreelancers freelancers={topFreelancers} />
        <Testimonials testimonials={testimonials} />
        <SecurePayments features={secureFeatures} />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
function AppWithRouter() {
  return (
    <AuthProvider>
      <DatabaseProvider>
        <ProjectProvider>
          <Router>
            <Routes>
              {/* Public */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/marketplace" element={<Marketplace />} />

              {/* Client */}
              <Route path="/client/dashboard" element={<ProtectedRoute requiredRole="client"><ClientDashboard /></ProtectedRoute>} />
              <Route path="/client/post-project" element={<ProtectedRoute requiredRole="client"><PostProject /></ProtectedRoute>} />
              <Route path="/client/payments" element={<ProtectedRoute requiredRole="client"><ClientPayments /></ProtectedRoute>} />

              {/* Freelancer */}
              <Route path="/freelancer/dashboard" element={<ProtectedRoute requiredRole="freelancer"><FreelancerDashboard /></ProtectedRoute>} />
              <Route path="/freelancer/profile" element={<ProtectedRoute requiredRole="freelancer"><FreelancerProfile /></ProtectedRoute>} />
              <Route path="/freelancer/invoices" element={<ProtectedRoute requiredRole="freelancer"><FreelancerInvoices /></ProtectedRoute>} />

              {/* Admin */}
              <Route path="/admin/dashboard" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/clients" element={<ProtectedRoute requiredRole="admin"><AdminClients /></ProtectedRoute>} />
              <Route path="/admin/freelancers" element={<ProtectedRoute requiredRole="admin"><AdminFreelancers /></ProtectedRoute>} />
              <Route path="/admin/projects" element={<ProtectedRoute requiredRole="admin"><AdminProjects /></ProtectedRoute>} />
              <Route path="/admin/tasks" element={<ProtectedRoute requiredRole="admin"><AdminTasks /></ProtectedRoute>} />
              <Route path="/admin/timelogs" element={<ProtectedRoute requiredRole="admin"><AdminTimeLogs /></ProtectedRoute>} />
              <Route path="/admin/invoices" element={<ProtectedRoute requiredRole="admin"><AdminInvoices /></ProtectedRoute>} />
              <Route path="/admin/payments" element={<ProtectedRoute requiredRole="admin"><AdminPayments /></ProtectedRoute>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Router>
        </ProjectProvider>
      </DatabaseProvider>
    </AuthProvider>
  );
}

export default AppWithRouter;
