import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Features from '@/pages/Features';
import ForInstructors from '@/pages/ForInstructors';
import ForInstitutions from '@/pages/ForInstitutions';
import Courses from '@/pages/Courses';
import CourseDetail from '@/pages/CourseDetail';
import CoursePreview from '@/pages/CoursePreview';
import FreeTrial from '@/pages/FreeTrial';
import Pricing from '@/pages/Pricing';
import FAQ from '@/pages/FAQ';
import Testimonials from '@/pages/Testimonials';
import Blog from '@/pages/Blog';
import Contact from '@/pages/Contact';
import Profile from '@/pages/Profile';
import Careers from '@/pages/Careers';
import CommunityForum from '@/pages/CommunityForum';
import StatusPage from '@/pages/StatusPage';
import HelpCenter from '@/pages/HelpCenter';
import APIDocumentation from '@/pages/APIDocumentation';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Cookie from '@/pages/Cookie';
import Accessibility from '@/pages/Accessibility';
import Login from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import StudentDashboard from '@/pages/dashboard/StudentDashboard';
import InstructorDashboard from '@/pages/dashboard/InstructorDashboard';
import InstitutionDashboard from '@/pages/dashboard/InstitutionDashboard';
import AdminDashboard from '@/pages/dashboard/AdminDashboard';
import NotFound from '@/pages/NotFound';

// ScrollToTop component that resets scroll on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Wrapper for public pages (Navbar + Footer)
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster richColors position="top-center" />
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/features" element={<PublicLayout><Features /></PublicLayout>} />
        <Route path="/for-instructors" element={<PublicLayout><ForInstructors /></PublicLayout>} />
        <Route path="/for-institutions" element={<PublicLayout><ForInstitutions /></PublicLayout>} />
        <Route path="/courses" element={<PublicLayout><Courses /></PublicLayout>} />
        <Route path="/courses/:id" element={<PublicLayout><CourseDetail /></PublicLayout>} />
        <Route path="/courses/:id/preview" element={<PublicLayout><CoursePreview /></PublicLayout>} />
        <Route path="/free-trial" element={<PublicLayout><FreeTrial /></PublicLayout>} />
        <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
        <Route path="/faq" element={<PublicLayout><FAQ /></PublicLayout>} />
        <Route path="/testimonials" element={<PublicLayout><Testimonials /></PublicLayout>} />
        <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/profile" element={<PublicLayout><Profile /></PublicLayout>} />

        {/* Footer Link Pages */}
        <Route path="/careers" element={<PublicLayout><Careers /></PublicLayout>} />
        <Route path="/community" element={<PublicLayout><CommunityForum /></PublicLayout>} />
        <Route path="/status" element={<PublicLayout><StatusPage /></PublicLayout>} />
        <Route path="/help" element={<PublicLayout><HelpCenter /></PublicLayout>} />
        <Route path="/api-docs" element={<PublicLayout><APIDocumentation /></PublicLayout>} />
        <Route path="/privacy" element={<PublicLayout><Privacy /></PublicLayout>} />
        <Route path="/terms" element={<PublicLayout><Terms /></PublicLayout>} />
        <Route path="/cookies" element={<PublicLayout><Cookie /></PublicLayout>} />
        <Route path="/accessibility" element={<PublicLayout><Accessibility /></PublicLayout>} />

        {/* Auth Pages */}
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/signup" element={<PublicLayout><Signup /></PublicLayout>} />

        {/* Dashboard Routes */}
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/student/*" element={<StudentDashboard />} />
        <Route path="/dashboard/instructor" element={<InstructorDashboard />} />
        <Route path="/dashboard/instructor/*" element={<InstructorDashboard />} />
        <Route path="/dashboard/institution" element={<InstitutionDashboard />} />
        <Route path="/dashboard/institution/*" element={<InstitutionDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/admin/*" element={<AdminDashboard />} />

        {/* 404 */}
        <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
