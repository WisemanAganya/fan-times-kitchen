import { Link } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { ChefHat, Instagram, Twitter, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, signIn, logout, isAdmin } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-white/10 px-8 py-5 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="bg-gold-500 p-2.5 rounded-lg group-hover:rotate-12 transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
          <ChefHat className="w-6 h-6 text-black" />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-black text-white tracking-tighter leading-none group-hover:text-gold-500 transition-colors">
            F.T <span className="font-light italic text-gold-500">KITCHEN</span>
          </h1>
          <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-white/40">The Gold Standard of Grill</p>
        </div>
      </Link>

      <div className="hidden md:flex items-center gap-10 text-[11px] font-extrabold uppercase tracking-widest text-white/70">
        <Link to="/menus" className="hover:text-gold-500 transition-colors flex items-center gap-2">
          Menus
        </Link>
        <Link to="/events" className="hover:text-gold-500 transition-colors flex items-center gap-2">
          Events
        </Link>
        <Link to="/bookings" className="hover:text-gold-500 transition-colors flex items-center gap-2">
          Bookings
        </Link>
        <Link to="/blog" className="hover:text-gold-500 transition-colors flex items-center gap-2">
          Journal
        </Link>
        {isAdmin && (
          <Link to="/admin" className="text-gold-500 font-black border border-gold-500/20 px-4 py-1.5 rounded-full hover:bg-gold-500 hover:text-black transition-all">
            DASHBOARD
          </Link>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-4 text-white/40">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors"><Instagram className="w-4 h-4" /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors"><Twitter className="w-4 h-4" /></a>
        </div>
        
        {user ? (
          <div className="flex items-center gap-4 pl-6 border-l border-white/10">
            <Link to="/profile" className="text-[10px] font-black text-white uppercase tracking-tighter hover:text-gold-500 transition-colors">
              {user.displayName}
            </Link>
            <div className="flex items-center justify-end gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
              <p className="text-[9px] text-gold-500 font-bold uppercase tracking-widest">{user.role}</p>
            </div>
            <button 
              onClick={logout}
              className="p-2 bg-white/5 hover:bg-gold-500/10 rounded-xl text-white/70 hover:text-gold-500 transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={signIn}
            className="gold-gradient text-black px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_10px_20px_rgba(212,175,55,0.2)]"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
