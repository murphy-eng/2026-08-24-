import React from 'react';
import { X, CheckCircle, BookOpen, Clock, Users, Award, ArrowRight } from 'lucide-react';
import { COURSES_DATA } from '../data/academyData';

interface CourseDetailModalProps {
  courseId: string | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  courseId,
  onClose,
  onOpenConsultation
}) => {
  if (!courseId) return null;

  const course = COURSES_DATA.find((c) => c.id === courseId);
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center">
          <div>
            <span className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              {course.gradeBadge} 課程詳情
            </span>
            <h3 className="text-xl md:text-2xl font-bold mt-0.5">{course.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Main Description */}
          <div className="p-4 bg-amber-50/60 border border-[#D4AF37]/30 rounded-xl">
            <p className="text-sm md:text-base text-[#191c1d] font-medium leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Highlights & Features */}
          <div>
            <h4 className="text-base font-bold text-[#001c4b] mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4AF37]" />
              核心教學特色與優勢
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.features?.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-gray-700 bg-[#f8f9fa] p-2.5 rounded-lg border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Curriculum Syllabus */}
          <div>
            <h4 className="text-base font-bold text-[#001c4b] mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" />
              規劃重點與培養目標
            </h4>
            <ul className="space-y-2.5">
              {course.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-[#44464f] leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-[#001c4b] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-mono">
                    {idx + 1}
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTA */}
          <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <span className="text-xs text-gray-500">
              各分校名額有限，建議提前預約適性診斷與免費試聽。
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#D4AF37] hover:bg-[#ecc06b] text-[#261900] font-bold text-sm rounded-xl transition-all shadow cursor-pointer flex items-center justify-center gap-2"
            >
              <span>立即預約免費試聽</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
