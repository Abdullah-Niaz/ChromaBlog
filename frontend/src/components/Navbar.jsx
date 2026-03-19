import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, PenSquare, LogOut, User as UserIcon } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass border-b-0 border-white/5 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-indigo-500/20 rounded-xl group-hover:bg-indigo-500/30 transition-colors">
              <Sparkles className="w-6 h-6 text-indigo-400 group-hover:animate-pulse" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              ChromaBlog
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/categories" className="hover:text-white transition-colors">Categories</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </div>
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link to="/create" className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors font-semibold shadow-lg shadow-indigo-500/20 text-sm">
                  <PenSquare className="w-4 h-4" /> Write
                </Link>
                <div className="flex items-center gap-2 text-slate-300 text-sm font-medium pl-2 border-l border-white/10">
                  <UserIcon className="w-4 h-4" /> {user.username}
                </div>
                <button onClick={handleLogout} className="text-slate-400 hover:text-white transition-colors p-2" title="Logout">
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Log in</Link>
                <Link to="/signup" className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm font-medium border border-white/10">Sign up</Link>
              </>
            )}
          </div>
          <button className="md:hidden p-2 text-slate-300 hover:text-white bg-white/5 rounded-lg">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
