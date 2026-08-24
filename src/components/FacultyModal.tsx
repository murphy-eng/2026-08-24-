import React from 'react';
import { X, GraduationCap, Award, BookOpen, Quote } from 'lucide-react';
import { FACULTY_DATA } from '../data/academyData';

interface FacultyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const FacultyModal: React.FC<FacultyModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <span className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                DISTINGUISHED EDUCATORS
              </span>
              <h3 className="text-xl font-bold">劉益和教育學院 名師團隊</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Faculty Cards Grid */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          <div className="text-center max-w-2xl mx-auto mb-4">
            <h4 className="text-xl font-bold text-[#001c4b]">頂尖師資團隊，引領學術卓越</h4>
            <p className="text-xs md:text-sm text-gray-600 mt-1">
              由台清交名校碩博與全國金牌指導名師領軍，兼具深厚學科功底與創新科技教學思維。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACULTY_DATA.map((teacher) => (
              <div
                key={teacher.id}
                className="p-5 rounded-xl border border-gray-200 bg-[#f8f9fa] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-14 h-14 rounded-full bg-[#0D1B3E] text-[#D4AF37] flex items-center justify-center font-bold text-xl flex-shrink-0 border-2 border-[#D4AF37]">
                      {teacher.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="text-lg font-bold text-[#001c4b]">{teacher.name}</h5>
                        <span className="text-xs px-2 py-0.5 rounded bg-[#001c4b] text-white font-medium">
                          {teacher.subject}
                        </span>
                      </div>
                      <p className="text-xs text-[#7a5909] font-semibold mt-0.5">{teacher.title}</p>
                      <p className="text-xs text-gray-500">{teacher.education}</p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-700 leading-relaxed mb-3">
                    {teacher.experience}
                  </p>
                </div>

                <div className="p-3 bg-white rounded-lg border border-gray-100 text-xs italic text-[#001c4b]/90 flex items-start gap-2">
                  <Quote className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span>{teacher.intro}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between flex-shrink-0">
          <span className="text-xs text-gray-500">歡迎預約指定名師試聽與升學輔導座談</span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-5 py-2 bg-[#D4AF37] text-[#261900] font-bold text-xs md:text-sm rounded-lg hover:bg-[#ecc06b] transition-colors shadow-sm cursor-pointer"
          >
            預約名師課堂試聽
          </button>
        </div>
      </div>
    </div>
  );
};
