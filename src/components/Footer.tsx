import React from 'react';

interface FooterProps {
  onOpenAbout: () => void;
  onOpenFaculty: () => void;
  onOpenInfoModal: (type: 'privacy' | 'terms' | 'faq') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAbout,
  onOpenFaculty,
  onOpenInfoModal
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full border-t border-gray-800 bg-[#0D1B3E] text-white">
      <div className="w-full py-12 md:py-16 px-4 sm:px-8 md:px-10 max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Brand Col */}
          <div className="space-y-4 max-w-sm">
            <div className="text-2xl md:text-3xl text-[#D4AF37] font-bold tracking-tight">
              劉益和教育學院
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              致力於提供最高品質的教學與輔導，導入智能測評與科技教學，成為科技驅動教育的領航者。
            </p>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col sm:flex-row gap-10 md:gap-20">
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-white font-bold text-base tracking-wide">
                快速連結
              </h4>
              <div className="flex flex-col space-y-2.5">
                <button
                  onClick={onOpenAbout}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  關於我們
                </button>
                <button
                  onClick={() => scrollToSection('courses-section')}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  課程資訊
                </button>
                <button
                  onClick={onOpenFaculty}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  師資介紹
                </button>
                <button
                  onClick={() => scrollToSection('honor-section')}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  卓越榜單
                </button>
              </div>
            </div>

            {/* Support / Legal */}
            <div className="space-y-4">
              <h4 className="text-white font-bold text-base tracking-wide">
                支援服務
              </h4>
              <div className="flex flex-col space-y-2.5">
                <button
                  onClick={() => onOpenInfoModal('privacy')}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  隱私政策
                </button>
                <button
                  onClick={() => onOpenInfoModal('terms')}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  服務條款
                </button>
                <button
                  onClick={() => onOpenInfoModal('faq')}
                  className="text-left text-sm text-white/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  常見問題
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center">
          <p className="text-white/50 text-xs md:text-sm">
            © 2024 劉益和教育學院 Liu Yi-He Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
