import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthProvider';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menus from './pages/Menus';
import Events from './pages/Events';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import Blog from './pages/Blog';
import AdminDashboard from './pages/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin } = useAuth();
  
  if (loading) return null;
  if (!user || !isAdmin) return <Navigate to="/" />;
  
  return <>{children}</>;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/menus" element={<PageWrapper><Menus /></PageWrapper>} />
        <Route path="/events" element={<PageWrapper><Events /></PageWrapper>} />
        <Route path="/bookings" element={<PageWrapper><Bookings /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
        <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <PageWrapper><AdminDashboard /></PageWrapper>
            </ProtectedRoute>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white/40 py-16 md:py-24 px-6 border-t border-white/5">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
        <div className="sm:col-span-2">
          <h2 className="font-serif text-3xl md:text-4xl font-black text-white mb-6 md:mb-8 tracking-tighter">
            F.T <span className="text-gold-500 italic font-light">KITCHEN</span>
          </h2>
          <p className="max-w-sm mb-8 md:mb-10 text-base md:text-lg font-light leading-relaxed">
            The gold standard of grill in Nairobi. We redefine the Nyama Choma experience with passion and precision.
          </p>
          <div className="flex gap-4">
             <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black hover:border-gold-500 cursor-pointer transition-all">IG</div>
             <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black hover:border-gold-500 cursor-pointer transition-all">TW</div>
          </div>
        </div>
        <div>
          <h4 className="text-gold-500 font-black text-xs uppercase tracking-[0.2em] mb-6 md:mb-8">Navigation</h4>
          <ul className="space-y-3 md:space-y-4 text-[11px] md:text-sm font-bold uppercase tracking-widest">
            <li><Link to="/menus" className="hover:text-white transition-colors">Menus</Link></li>
            <li><Link to="/events" className="hover:text-white transition-colors">Events</Link></li>
            <li><Link to="/bookings" className="hover:text-white transition-colors">Bookings</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors">Profile</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold-500 font-black text-xs uppercase tracking-[0.2em] mb-6 md:mb-8">Headquarters</h4>
          <ul className="space-y-3 md:space-y-4 text-xs md:text-sm font-light">
            <li className="text-white font-bold">Just A Bar Offroad Langata</li>
            <li>Opposite Freedom Heights Mall,<br />Nairobi, Kenya</li>
            <li className="text-gold-500 font-black">0720 818 383</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase font-black tracking-[0.3em]">
        <p>© 2024 FAN TIMES KITCHEN. ALL RIGHTS RESERVED.</p>
        <p className="text-gold-500">Crafted for the bold.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
