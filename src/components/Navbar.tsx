import React, { useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenConsultation: () => void;
  onOpenFaculty: () => void;
  onOpenAbout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuth,
  onOpenConsultation,
  onOpenFaculty,
  onOpenAbout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: string, action?: () => void) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (action) {
      action();
      return;
    }
    const sectionMap: Record<string, string> = {
      'about': 'about-section',
      'courses': 'courses-section',
      'faculty': 'faculty-section',
      'contact': 'locations-section'
    };
    const targetId = sectionMap[tab];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 border-b border-[#c5c6d0]/30 transition-all duration-300">
      <div className="flex justify-between items-center w-full px-4 sm:px-8 md:px-10 max-w-[1280px] mx-auto h-20">
        {/* Brand Logo & Name */}
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 md:gap-4 group cursor-pointer"
        >
          <img
            alt="劉益和教育學院 Logo"
            className="h-11 w-11 md:h-12 md:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida/AEtjO1V2AJqkefUZa19WWP6enXOuViJOkC6Eai7dP4JZ7VxMaqsBdDYWw9PZUYMUD9fq8aourzDR_mOptKSBtrNfcbGxv3i6ppWEG_LwoEzsSTCSn0PBpbFHi9RRTulyC9HeiyJU9XLC6nDLhLcPbqNM3aZ78g66huzZc1SPmBxPUSSj7kRMUx_qixAcfKNnF1lwAZpc5fvo0l-Kq3_-LAgyyxXQA4LC4KJ3RwTtSn_3NzVZS2Of9PfO8FbmAbI"
          />
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-[#0D1B3E]">
              劉益和教育學院
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          <button
            onClick={() => handleNavClick('about', onOpenAbout)}
            className={`font-semibold text-base transition-colors duration-200 cursor-pointer ${
              activeTab === 'about'
                ? 'text-[#7a5909] border-b-2 border-[#7a5909] pb-1'
                : 'text-[#191c1d] hover:text-[#7a5909]'
            }`}
          >
            關於我們
          </button>
          <button
            onClick={() => handleNavClick('courses')}
            className={`font-semibold text-base transition-colors duration-200 cursor-pointer ${
              activeTab === 'courses'
                ? 'text-[#7a5909] border-b-2 border-[#7a5909] pb-1'
                : 'text-[#191c1d] hover:text-[#7a5909]'
            }`}
          >
            課程資訊
          </button>
          <button
            onClick={() => handleNavClick('faculty', onOpenFaculty)}
            className={`font-semibold text-base transition-colors duration-200 cursor-pointer ${
              activeTab === 'faculty'
                ? 'text-[#7a5909] border-b-2 border-[#7a5909] pb-1'
                : 'text-[#191c1d] hover:text-[#7a5909]'
            }`}
          >
            師資介紹
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`font-semibold text-base transition-colors duration-200 cursor-pointer ${
              activeTab === 'contact'
                ? 'text-[#7a5909] border-b-2 border-[#7a5909] pb-1'
                : 'text-[#191c1d] hover:text-[#7a5909]'
            }`}
          >
            聯絡我們
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <button
            onClick={() => onOpenAuth('login')}
            className="px-6 py-2 rounded font-semibold text-base border border-[#0D1B3E] text-[#0D1B3E] hover:bg-[#e1e3e4]/60 transition-colors cursor-pointer"
          >
            登入
          </button>
          <button
            onClick={() => onOpenAuth('register')}
            className="px-6 py-2 rounded font-semibold text-base bg-[#D4AF37] text-[#261900] hover:bg-[#ecc06b] transition-all shadow-sm hover:shadow cursor-pointer"
          >
            立即註冊
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden gap-2">
          <button
            onClick={() => onOpenAuth('login')}
            className="text-xs px-3 py-1.5 rounded border border-[#0D1B3E] text-[#0D1B3E] font-medium"
          >
            登入
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#191c1d] hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/95 px-5 py-4 space-y-3 shadow-lg">
          <button
            onClick={() => handleNavClick('about', onOpenAbout)}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#7a5909]"
          >
            關於我們
          </button>
          <button
            onClick={() => handleNavClick('courses')}
            className="block w-full text-left py-2 font-semibold text-[#7a5909]"
          >
            課程資訊
          </button>
          <button
            onClick={() => handleNavClick('faculty', onOpenFaculty)}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#7a5909]"
          >
            師資介紹
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2 font-semibold text-gray-800 hover:text-[#7a5909]"
          >
            聯絡我們
          </button>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 rounded bg-[#D4AF37] text-[#261900] font-semibold text-center shadow-sm"
            >
              預約免費諮詢
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('register');
              }}
              className="w-full py-2.5 rounded border border-[#0D1B3E] text-[#0D1B3E] font-semibold text-center"
            >
              學員/家長註冊
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
