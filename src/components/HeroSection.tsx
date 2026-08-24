import React from 'react';

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onExploreMore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenConsultation,
  onExploreMore
}) => {
  return (
    <section className="relative w-full min-h-[580px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Blue Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="科技教育未來教室藍海策略背景"
          src="https://lh3.googleusercontent.com/aida/AEtjO1Xv6oGlvA9MqweLBDcnyKGBw4IQnqQ5Zg46Wt-maHOFTRKcJOu_-RHJqiAq6VGHux7negaCVUEw4AnfpOCtMMjzLSBpx_ms2OBgPy_4X3vpNuW3u9nE1m-tu4b06845uW_gtvc_yy1aZjlGtlUEjb48wKroET1UAyvD0SRmW2yC1NWbfV55JwaKCzFaoXYU2Mkhz4Lw0IavlCWgJTP8G-VN-mecu03SNEbXOtVwT9I93x3kzwZmyBS5Rw"
        />
        <div className="absolute inset-0 bg-[#0D1B3E]/75 backdrop-blur-[2px]"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 md:px-10 py-12 md:py-0 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-left">
        {/* Left Column: Headings & CTA */}
        <div className="flex-1 space-y-6 max-w-2xl">
          <div>
            <span className="inline-block px-4 py-1 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50 rounded-full text-xs font-mono font-semibold uppercase tracking-wider mb-4">
              FUTURE OF EDUCATION
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] text-white font-extrabold leading-[1.2] tracking-tight">
              補教產業藍海策略<br />
              <span className="text-[#D4AF37]">新商模</span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
            集結全國各區域優質補習班，導入智能教學、雲端測評及管理。打造未來教室，升級補教產業，成為科技驅動教育的領航者。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-3 justify-center md:justify-start">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 md:py-4 rounded bg-[#D4AF37] text-[#261900] font-bold text-base shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer hover:bg-[#ecc06b]"
            >
              預約諮詢
            </button>
            <button
              onClick={onExploreMore}
              className="px-8 py-3.5 md:py-4 rounded border-2 border-white text-white font-semibold text-base hover:bg-white/15 transition-all duration-300 cursor-pointer"
            >
              了解更多
            </button>
          </div>
        </div>

        {/* Right Column: Hero Concept Graphic */}
        <div className="flex-1 w-full max-w-md md:max-w-lg mt-4 md:mt-0 flex justify-center md:justify-end">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37]/30 to-blue-600/30 rounded-2xl blur-lg group-hover:opacity-100 transition duration-500"></div>
            <img
              alt="高中升大中心 學測複習"
              className="relative w-full h-auto rounded-xl shadow-2xl border border-white/20 object-contain transform transition-transform duration-500 hover:scale-[1.02]"
              src="https://lh3.googleusercontent.com/aida/AEtjO1W8X4RSydavRCT8kw_FcblTxg2TwiNuaAmbfTeCWbdL3Pt5zBFrZr6JqrPlVTNz7LaW_ozMn0U0BGp7yNUXgJSM-ShTrGpgTQcBfIwbtVdJb4swTTs8_iV4A8srjzW_5aFegfPeM4VhD6lNr3_-BCQGTWYXw-MmYH8jFcKNEZLpy0fiS6Yj-fjEDfLDjl-38VQUdmgogDyH9E4OPbWCqudLm6hKYg_onabCbGeCsJpnF2uWCh1-UHs-mA"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
