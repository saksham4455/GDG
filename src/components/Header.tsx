import { Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function Header() {
  const navigate = useNavigate();
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  return (
    <header className="bg-white border-b-2 border-[#D9D2C6] shadow-sm sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button 
            onClick={() => navigate('/')}
            onMouseEnter={() => setIsLogoHovered(true)}
            onMouseLeave={() => setIsLogoHovered(false)}
            className="flex items-center gap-2.5 hover:opacity-80 transition-all active:scale-95 group"
            aria-label="Go to homepage"
          >
            <div className={`p-1.5 rounded-lg transition-all duration-300 ${
              isLogoHovered 
                ? 'bg-gradient-to-br from-[#B7A996] to-[#8C7864] shadow-md' 
                : 'bg-[#F5F2EC]'
            }`}>
              <Shield className={`w-6 h-6 transition-all duration-300 ${
                isLogoHovered ? 'text-white scale-110' : 'text-[#8C7864]'
              }`} />
            </div>
            <span className="text-xl font-bold text-[#4E4034] group-hover:text-[#8C7864] transition-colors">
              SENTINEL
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-sm font-semibold text-[#8C7864] hover:text-[#4E4034] transition-all px-3 py-2 rounded-lg hover:bg-[#F5F2EC]"
            >
              Home
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#8C7864] to-[#4E4034] hover:from-[#4E4034] hover:to-[#8C7864] rounded-lg transition-all shadow-sm hover:shadow-lg active:scale-95 hover:scale-105"
            >
              Get Started
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
