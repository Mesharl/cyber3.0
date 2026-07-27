import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Lesson from './pages/Lesson';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import OrganizationDashboard from './pages/OrganizationDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Catalog from './pages/Catalog';
import Labs from './pages/Labs';
import AI from './pages/AI';
import Exams from './pages/Exams';
import Certificates from './pages/Certificates';
import Community from './pages/Community';
import Career from './pages/Career';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Documentation from './pages/Documentation';
import Contact from './pages/Contact';
import Support from './pages/Support';
import './styles/global.css';

function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/lessons/:lessonId" element={<Lesson />} />
            <Route path="/quiz/:moduleId" element={<Quiz />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/instructor-dashboard" element={<InstructorDashboard />} />
            <Route path="/organization-dashboard" element={<OrganizationDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/ai-tutor" element={<AI />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/community" element={<Community />} />
            <Route path="/career" element={<Career />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/support" element={<Support />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={
              <div className="section" style={{textAlign:'center'}}>
                <h1 style={{fontFamily:'var(--font-display)', fontSize:'3rem', color:'var(--red-light)'}}>404</h1>
                <p style={{color:'var(--gray)', marginTop: 12}}>Page not found.</p>
                <a href="/" className="btn btn-secondary" style={{marginTop: 24, display:'inline-flex'}}>Go Home</a>
              </div>
            } />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}
