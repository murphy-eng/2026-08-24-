import React, { useState } from 'react';
import { X, Search, Trophy, School, Award, Filter, Sparkles } from 'lucide-react';
import { HONOR_STUDENTS } from '../data/academyData';

interface HonorRollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const HonorRollModal: React.FC<HonorRollModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'全部' | '國中會考' | '高中學測'>('全部');
  const [activeYear, setActiveYear] = useState('115');

  if (!isOpen) return null;

  const filteredStudents = HONOR_STUDENTS.filter((student) => {
    const matchesSearch =
      student.name.includes(searchTerm) ||
      student.originSchool.includes(searchTerm) ||
      student.admittedSchool.includes(searchTerm);
    const matchesCategory =
      activeCategory === '全部' || student.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <span className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
                ACADEMY HONOR ROLL
              </span>
              <h3 className="text-xl font-bold">劉益和教育學院 卓越風雲榜</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 md:p-6 bg-[#f8f9fa] border-b border-gray-200 space-y-4 flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
            {/* Category Tabs */}
            <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
              {(['全部', '國中會考', '高中學測'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#001c4b] text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative flex-1 max-w-xs">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="搜尋學生姓名、原校或錄取學校..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs md:text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#001c4b]"
              />
            </div>
          </div>
        </div>

        {/* Students Table / Grid */}
        <div className="p-4 md:p-6 overflow-y-auto flex-grow">
          {filteredStudents.length === 0 ? (
            <div className="py-12 text-center text-gray-500 text-sm">
              查無符合「{searchTerm}」之榜單資料，請嘗試其他關鍵字。
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {filteredStudents.map((student) => {
                const isFirstTier =
                  student.admittedSchool.includes('建國') ||
                  student.admittedSchool.includes('第一女子') ||
                  student.admittedSchool.includes('師範大學附屬') ||
                  student.admittedSchool.includes('成功') ||
                  student.admittedSchool.includes('中山女子') ||
                  student.admittedSchool.includes('臺灣大學');

                return (
                  <div
                    key={student.id}
                    className={`p-4 rounded-xl border transition-all ${
                      isFirstTier
                        ? 'bg-amber-50/40 border-[#D4AF37]/40 shadow-sm'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-[#0D1B3E] text-white font-medium">
                        {student.category}
                      </span>
                      {isFirstTier && (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-[#7a5909]">
                          <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                          第一志願
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="text-base font-bold text-[#001c4b] flex items-center gap-2">
                        <span>{student.name}</span>
                        <span className="text-xs font-normal text-gray-500">
                          ({student.originSchool})
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#7a5909]">
                        榮登：{student.admittedSchool}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div className="p-4 bg-[#f8f9fa] border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <span className="text-xs text-gray-500">
            想要成為下一位金榜題名的優秀學子？立即預約專業升學諮詢。
          </span>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-6 py-2 bg-[#D4AF37] hover:bg-[#ecc06b] text-[#261900] font-bold text-xs md:text-sm rounded-lg transition-colors cursor-pointer shadow"
          >
            預約試聽與落點診斷
          </button>
        </div>
      </div>
    </div>
  );
};
