import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Home, FileText, User, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Footer } from './Footer';

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export function Layout({ children, showNav = false }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useApp();

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: FileText, label: 'Check-In', path: '/check-in' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] fade-in flex flex-col">
      {showNav && (
        <nav className="bg-white/90 backdrop-blur-sm border-b border-[#D9D2C6] sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#8C7864]" />
                <span className="text-xl font-semibold text-[#4E4034]">SENTINEL</span>
              </div>

              <div className="hidden md:flex items-center gap-6">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-[#D9D2C6] text-[#4E4034]'
                          : 'text-[#8C7864] hover:text-[#4E4034] hover:bg-[#F5F2EC]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-[#8C7864] hover:text-[#4E4034] hover:bg-[#F5F2EC] rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>

              <div className="md:hidden">
                <button
                  onClick={handleLogout}
                  className="p-2 text-[#8C7864] hover:text-[#4E4034]"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden border-t border-[#D9D2C6]">
            <div className="flex justify-around py-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#D9D2C6] text-[#4E4034]'
                        : 'text-[#8C7864]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      <main className={showNav ? 'pb-20 md:pb-8 flex-1' : 'flex-1'}>
        {children}
      </main>

      {!showNav && <Footer />}
    </div>
  );
}
