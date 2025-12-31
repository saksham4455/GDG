import { Shield, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t-2 border-[#D9D2C6] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#F5F2EC] p-1.5 rounded-lg">
                <Shield className="w-5 h-5 text-[#8C7864]" />
              </div>
              <span className="text-lg font-bold text-[#4E4034]">SENTINEL</span>
            </div>
            <p className="text-sm text-[#8C7864] leading-relaxed">
              AI-powered early warning system for mental health. Detecting emotional drift before it becomes a crisis.
            </p>
          </div>

          {/* Resources Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#4E4034] uppercase tracking-wide">Resources</h3>
            <ul className="space-y-2.5">
              <li>
                <a 
                  href="https://988lifeline.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors"
                >
                  Crisis Support (988)
                </a>
              </li>
              <li>
                <a 
                  href="https://www.crisistextline.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors"
                >
                  Crisis Text Line
                </a>
              </li>
              <li>
                <a 
                  href="https://www.mentalhealth.gov/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors"
                >
                  Mental Health Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#4E4034] uppercase tracking-wide">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <button className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors hover:underline">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors hover:underline">
                  Terms of Service
                </button>
              </li>
              <li>
                <button className="text-sm text-[#8C7864] hover:text-[#4E4034] transition-colors hover:underline">
                  Data Security
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-10 pt-6 border-t-2 border-[#D9D2C6]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-sm text-[#8C7864] font-medium">
              © {currentYear} SENTINEL. All rights reserved.
            </p>
            <p className="flex items-center gap-1.5 text-sm text-[#8C7864] font-medium">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> for mental wellness
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
