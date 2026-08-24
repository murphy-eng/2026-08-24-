import React from 'react';
import { ArrowRight, Lightbulb, Brain, Sparkles, BookOpen } from 'lucide-react';
import { Course } from '../types';

interface CoreCoursesProps {
  onSelectCourse: (courseId: string) => void;
  onOpenConsultation: () => void;
}

export const CoreCourses: React.FC<CoreCoursesProps> = ({
  onSelectCourse,
  onOpenConsultation
}) => {
  return (
    <section id="courses-section" className="py-20 md:py-24 bg-[#f8f9fa] px-4 sm:px-8 md:px-10">
      <div className="max-w-[1280px] mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl text-[#001c4b] font-bold tracking-tight">
            核心課程體系
          </h2>
          <p className="text-base text-[#44464f] max-w-2xl mx-auto">
            為不同階段的學子量身打造的專業教學規劃
          </p>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full mt-2"></div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* 1. High School Card (md:col-span-2) */}
          <div
            onClick={() => onSelectCourse('high-school')}
            className="md:col-span-2 relative group overflow-hidden rounded-xl border border-[#c5c6d0]/30 bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
              alt="高中升大專班 108課綱"
              src="https://lh3.googleusercontent.com/aida/AEtjO1VnhOuENQIQrf4crYKvvBPOMAPYwfTDv9LTvFadayEcEg4GA5Mpb1wiVD9ISNtUM5m3kcWAIfNwp-3CUgf4dyWG-qgdQ0uI0S9HFmutOqF5biZfqE_iS3RmNfoZ5vU1Y66JqV0CUss4RooeU2Ko_lYJ4U_ZtsugBKbjDQXqhQH9jSNei71Lu4b3RvKxJMgC-wRzOZAitJ4iaxT-4XtWM1joIeM5R6x5FOWVIA7Mp5kPv8rJbWYAhqT5e2c"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B3E]/95 via-[#0D1B3E]/50 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white flex flex-col justify-end">
              <div>
                <span className="inline-block px-3 py-1 bg-[#001c4b] text-white rounded text-xs font-semibold mb-3 border border-white/20">
                  高中部
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight group-hover:text-[#D4AF37] transition-colors">
                  高一 / 高二 / 高三 升學專班
                </h3>
                <p className="text-sm md:text-base text-white/85 line-clamp-2 max-w-xl">
                  針對108課綱，提供全方位素養導向教學與精準題庫訓練。
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#D4AF37] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>點擊查看詳細課綱與升學規劃</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 2. Junior High Card (md:col-span-1) */}
          <div
            onClick={() => onSelectCourse('junior-high')}
            className="relative group overflow-hidden rounded-xl border border-[#c5c6d0]/30 bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
              alt="國中會考衝刺班"
              src="https://lh3.googleusercontent.com/aida/AEtjO1Xp1IciIq2VCBocd7YdiG6NB_YVYzkIRD0sl9poaTMna8kVGVqbOchzFaN3SeTB3HR41VsHM_2pQdOpKeEjq-P2Fw_P6sobycFi0zY696_8thcUT6j7PlFLcblJS7Iaw5KOHCVW1h6Ra8X21YuG4BEl8UutzgUPLBD04MXaYHtwqQRKkYmDfDjj7_CBFhGpg4H0fS-xaW7tOZvfkSXRQ1j0DiAZKNN-gs7mkaLrtEn_Uv-WL3qw6N4Gxv8"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B3E]/95 via-[#0D1B3E]/50 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white flex flex-col justify-end">
              <div>
                <span className="inline-block px-3 py-1 bg-[#001c4b] text-white rounded text-xs font-semibold mb-3 border border-white/20">
                  國中部
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight group-hover:text-[#D4AF37] transition-colors">
                  會考衝刺班
                </h3>
              </div>

              <div className="mt-2 flex items-center gap-2 text-xs text-[#D4AF37] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>點擊查看 5A++ 特訓規劃</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 3. Elementary Card (md:col-span-1) */}
          <div
            onClick={() => onSelectCourse('elementary')}
            className="relative group overflow-hidden rounded-xl border border-[#c5c6d0]/30 bg-[#f3f4f5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 md:p-7 cursor-pointer hover:border-[#D4AF37]/50"
          >
            <div>
              <span className="inline-block px-3 py-1 bg-[#003563] text-[#a4c9ff] rounded text-xs font-semibold mb-4">
                國小部
              </span>
              <h3 className="text-2xl font-bold text-[#001c4b] mb-2 tracking-tight group-hover:text-[#7a5909] transition-colors">
                扎根奠基班
              </h3>
              <p className="text-sm text-[#44464f] leading-relaxed">
                培養良好學習習慣與基礎學科能力。
              </p>
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200/60">
              <div className="flex gap-2">
                <span className="px-2.5 py-1 bg-[#e1e3e4] rounded text-xs text-[#191c1d] font-medium">
                  胡適分校
                </span>
                <span className="px-2.5 py-1 bg-[#e1e3e4] rounded text-xs text-[#191c1d] font-medium">
                  埔墘分校
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#D4AF37] shadow-sm group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* 4. Individual Tutoring Card (md:col-span-2) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-xl border border-[#c5c6d0]/30 bg-[#0D1B3E] shadow-sm hover:shadow-xl transition-all duration-300 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] rounded text-xs font-semibold border border-[#D4AF37]/40">
                  一對一 / 一對四
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#D4AF37] tracking-tight">
                真好學個別指導
              </h3>
              <p className="text-sm md:text-base text-white/85 max-w-xl leading-relaxed">
                針對學生個別差異，提供一對一或一對四的高效專屬輔導，精準解決學習盲點。
              </p>
              <div>
                <button
                  onClick={() => onSelectCourse('tutoring')}
                  className="mt-3 px-6 py-2 border border-[#D4AF37] text-[#D4AF37] rounded hover:bg-[#D4AF37] hover:text-[#0D1B3E] transition-all font-semibold text-sm cursor-pointer shadow-sm"
                >
                  了解詳情
                </button>
              </div>
            </div>

            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <svg 
                className="w-16 h-16 text-[#D4AF37]" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.75" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {/* Custom Psychology / Brain Cog SVG */}
                <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.3 4.7 3.3 5.9.4.2.7.6.7 1.1v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1c0-.5.3-.9.7-1.1C17.7 13.7 19 11.5 19 9a7 7 0 0 0-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
                <path d="M12 6.5v-1" />
                <path d="M14.5 9h1" />
                <path d="M12 11.5v1" />
                <path d="M9.5 9h-1" />
                <path d="M9 19h6" />
                <path d="M10 22h4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
