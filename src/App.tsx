import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  BookOpen, 
  ClipboardCheck, 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  Menu, 
  X,
  LogOut,
  LogIn,
  User as UserIcon,
  ShieldCheck
} from 'lucide-react';

import HomePage from './pages/Home';
import MateriPage from './pages/Materi';
import LatihanPage from './pages/Latihan';
import KuisPage from './pages/Kuis';
import PresensiPage from './pages/Presensi';
import SiswaPage from './pages/Siswa';
import LoginPage from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { APP_INFO } from './constants';
import { Student } from './types';

function Layout({ children, user, onLogout }: { children: React.ReactNode, user: Student | null, onLogout: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Beranda', icon: LayoutDashboard },
    { path: '/materi', label: 'Materi', icon: BookOpen },
    { path: '/latihan', label: 'Latihan', icon: ClipboardCheck },
    { path: '/kuis', label: 'Kuis', icon: ClipboardCheck },
    { path: '/presensi', label: 'Presensi', icon: UserCheck },
  ];

  // Add Admin specific items
  if (user?.role === 'admin') {
    navItems.push({ path: '/admin', label: 'Dashboard', icon: ShieldCheck });
    navItems.push({ path: '/siswa', label: 'Siswa', icon: Users });
  }

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-ramadan-cream">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-ramadan-green text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-ramadan-gold rounded-full flex items-center justify-center text-ramadan-green font-bold text-xl">
              🌙
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">DKK TJKT</h1>
              <p className="text-[10px] opacity-80 uppercase tracking-wider">{APP_INFO.school}</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {user && navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-ramadan-gold ${
                  location.pathname === item.path ? 'text-ramadan-gold' : 'text-white'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            ))}
            {user ? (
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-sm font-medium text-rose-200 hover:text-white transition-colors ml-4"
              >
                <LogOut size={18} /> Keluar
              </button>
            ) : (
              <div className="flex items-center gap-2 text-ramadan-gold text-xs italic">
                <LogIn size={16} /> Silakan Login
              </div>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* User Info Bar */}
      {user && (
        <div className="bg-white border-b border-ramadan-gold/10 py-2">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-[11px]">
            <div className="flex items-center gap-2 text-ramadan-night/60">
              <UserIcon size={12} className="text-ramadan-green" />
              Siswa: <span className="font-bold text-ramadan-night">{user.name}</span>
            </div>
            <div className="text-ramadan-night/40">
              NISN: {user.nis}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 md:hidden pt-16"
          >
            <div className="bg-ramadan-green text-white p-4 flex flex-col gap-4 shadow-xl">
              {user && navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-4 p-4 rounded-xl text-lg font-medium ${
                    location.pathname === item.path ? 'bg-ramadan-gold text-ramadan-green' : 'hover:bg-white/10'
                  }`}
                >
                  <item.icon size={24} />
                  {item.label}
                </Link>
              ))}
              {user && (
                <button 
                  onClick={onLogout}
                  className="flex items-center gap-4 p-4 rounded-xl text-lg font-medium text-rose-200"
                >
                  <LogOut size={24} /> Keluar Aplikasi
                </button>
              )}
            </div>
            <div 
              className="flex-1 bg-black/50" 
              onClick={() => setIsMenuOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-ramadan-gold/20 p-6 text-center">
        <p className="text-sm text-ramadan-night/60">
          &copy; 2026 {APP_INFO.teacher} - {APP_INFO.school}
        </p>
        <p className="text-[10px] text-ramadan-gold font-medium mt-1 uppercase tracking-widest">
          {APP_INFO.period}
        </p>
      </footer>
    </div>
  );
}

function AppRoutes({ user, onLogin, onLogout }: { user: Student | null, onLogin: (s: Student) => void, onLogout: () => void }) {
  return (
    <Layout user={user} onLogout={onLogout}>
      <Routes>
        <Route path="/login" element={
          user ? <Navigate to="/" /> : <LoginPage onLogin={onLogin} />
        } />
        <Route path="/" element={
          user ? <HomePage /> : <Navigate to="/login" />
        } />
        <Route path="/materi" element={
          user ? <MateriPage /> : <Navigate to="/login" />
        } />
        <Route path="/latihan" element={
          user ? <LatihanPage /> : <Navigate to="/login" />
        } />
        <Route path="/kuis" element={
          user ? <KuisPage /> : <Navigate to="/login" />
        } />
        <Route path="/presensi" element={
          user ? <PresensiPage /> : <Navigate to="/login" />
        } />
        <Route path="/siswa" element={
          user?.role === 'admin' ? <SiswaPage /> : <Navigate to="/" />
        } />
        <Route path="/admin" element={
          user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
        } />
      </Routes>
    </Layout>
  );
}

export default function App() {
  const [user, setUser] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('tjkt_current_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (student: Student) => {
    setUser(student);
    localStorage.setItem('tjkt_current_user', JSON.stringify(student));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tjkt_current_user');
  };

  if (loading) return null;

  return (
    <Router>
      <AppRoutes user={user} onLogin={handleLogin} onLogout={handleLogout} />
    </Router>
  );
}
