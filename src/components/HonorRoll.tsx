import React, { useState } from 'react';
import { ArrowRight, Trophy, GraduationCap, ZoomIn, CheckCircle2, Award } from 'lucide-react';
import { HONOR_STUDENTS } from '../data/academyData';

interface HonorRollProps {
  onViewAll: () => void;
  onOpenConsultation: () => void;
}

export const HonorRoll: React.FC<HonorRollProps> = ({
  onViewAll,
  onOpenConsultation
}) => {
  const [zoomImage, setZoomImage] = useState(false);

  return (
    <section id="honor-section" className="py-20 md:py-24 bg-[#F4EBD0] px-4 sm:px-8 md:px-10">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl text-[#001c4b] font-bold tracking-tight">
              卓越榜單
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>
          <button
            onClick={onViewAll}
            className="text-[#001c4b] font-semibold text-base flex items-center gap-2 hover:text-[#7a5909] transition-colors cursor-pointer group"
          >
            <span>查看完整榜單</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#D4AF37]" />
          </button>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Honor Poster Card */}
          <div className="relative group bg-white rounded-xl p-2 md:p-3 shadow-sm border border-[#c5c6d0]/20 overflow-hidden">
            <div className="relative rounded-lg overflow-hidden cursor-pointer" onClick={() => setZoomImage(true)}>
              <img
                alt="115年 會考風雲榜單"
                className="w-full h-auto rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                src="https://lh3.googleusercontent.com/aida/AEtjO1VE-q7h8h4dyh_kfL1RWapUMH3By2AZJDQshAkprCF5UZbArLtE7p09M5fiz2Yn1zcXR1dlKxy1bj8ELKWOqfpyojdYRMKpLZE3CnpVzEPKbI075qkkKHnM4MucvWUoc19TVIsipu5tVUmZnojFC8gNi8ScP_WlwwtjScMwADMw126btT-ryfMeZgHSaiXvUZ9gl_wW87yZpxSPEsHwa-SZL3NWvubJazREwHGTkA58qTV_v_a8nLHA2A"
              />
              <div className="absolute inset-0 bg-[#0D1B3E]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-4 py-2 bg-white/90 text-[#0D1B3E] rounded-full text-sm font-semibold flex items-center gap-2 shadow">
                  <ZoomIn className="w-4 h-4 text-[#D4AF37]" /> 點擊放大檢視完整榜單
                </span>
              </div>
            </div>
            <div className="p-3 text-center">
              <span className="text-xs text-[#44464f] font-medium">115年 國中會考錄取風雲榜</span>
            </div>
          </div>

          {/* Right: Key Achievements */}
          <div className="flex flex-col justify-center space-y-6 bg-white p-6 md:p-8 lg:p-10 rounded-xl border border-[#c5c6d0]/20 shadow-sm h-full">
            <h3 className="text-2xl md:text-3xl text-[#001c4b] font-bold border-l-4 border-[#D4AF37] pl-4">
              升學佳績，有目共睹
            </h3>

            <div className="space-y-6 pt-2">
              {/* Item 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Trophy className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#191c1d]">國中會考成績優異</h4>
                  <p className="text-sm text-[#44464f] mt-1 leading-relaxed">
                    多位學子錄取建中、北一女、師大附中、成功高中、中山女高、政大附中等前三志願。
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-[#191c1d]">高中學測成績拔尖</h4>
                  <p className="text-sm text-[#44464f] mt-1 leading-relaxed">
                    頂尖大學錄取率創新高，臺成清交政與醫學相關科系成果豐碩。
                  </p>
                </div>
              </div>
            </div>

            {/* Quick ticker of top schools */}
            <div className="pt-4 border-t border-gray-100">
              <span className="text-xs font-semibold text-[#7a5909] uppercase tracking-wider block mb-2">
                最新金榜題名精選
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {HONOR_STUDENTS.slice(0, 6).map((student) => (
                  <div key={student.id} className="p-2 rounded bg-[#f8f9fa] border border-gray-100 flex items-center justify-between">
                    <span className="font-bold text-[#001c4b]">{student.name}</span>
                    <span className="text-[#44464f] truncate ml-1">{student.admittedSchool.replace('臺北市立', '').replace('國立', '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onViewAll}
                className="w-full py-3 rounded bg-[#001c4b] text-white hover:bg-[#0D1B3E] font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Award className="w-4 h-4 text-[#D4AF37]" />
                檢索歷屆金榜完整名單
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Poster Zoom */}
      {zoomImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomImage(false)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-auto bg-white rounded-xl p-4 shadow-2xl">
            <button
              onClick={() => setZoomImage(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-gray-900/80 text-white flex items-center justify-center hover:bg-black"
            >
              ✕
            </button>
            <img
              alt="115年 會考風雲榜單"
              className="w-full h-auto rounded-lg object-contain"
              src="https://lh3.googleusercontent.com/aida/AEtjO1VE-q7h8h4dyh_kfL1RWapUMH3By2AZJDQshAkprCF5UZbArLtE7p09M5fiz2Yn1zcXR1dlKxy1bj8ELKWOqfpyojdYRMKpLZE3CnpVzEPKbI075qkkKHnM4MucvWUoc19TVIsipu5tVUmZnojFC8gNi8ScP_WlwwtjScMwADMw126btT-ryfMeZgHSaiXvUZ9gl_wW87yZpxSPEsHwa-SZL3NWvubJazREwHGTkA58qTV_v_a8nLHA2A"
            />
          </div>
        </div>
      )}
    </section>
  );
};
