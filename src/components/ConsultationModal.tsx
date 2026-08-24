import React, { useState } from 'react';
import { X, CheckCircle2, Send, Calendar, Phone, User, GraduationCap, MapPin } from 'lucide-react';
import { BRANCHES_DATA } from '../data/academyData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBranch?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultBranch
}) => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    grade: '國三（會考衝刺）',
    branch: defaultBranch || '南港分校',
    subjects: ['數學', '英文'],
    preferredTime: '平日晚上',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  if (!isOpen) return null;

  const subjectOptions = [
    '數學', '英文', '理化/自然', '國文', '社會', '會考全科衝刺', '學測素養專班', '一對一個別指導'
  ];

  const handleSubjectToggle = (subj: string) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subj)
        ? prev.subjects.filter((s) => s !== subj)
        : [...prev.subjects, subj]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomTicket = 'LYH-' + Math.floor(100000 + Math.random() * 900000);
    setTicketNumber(randomTicket);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center">
          <div>
            <span className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              CONSULTATION & TRIAL
            </span>
            <h3 className="text-xl font-bold">預約課程諮詢 / 免費試聽</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-[#001c4b]">預約諮詢已成功送出！</h4>
              <p className="text-sm text-gray-600 max-w-sm mx-auto">
                感謝您的預約，預約編號為 <span className="font-mono font-bold text-[#001c4b]">{ticketNumber}</span>。
                我們的升學輔導主任將於 24 小時內致電與您確認試聽時段。
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl text-left text-xs space-y-1.5 text-gray-600 border border-gray-100">
              <p><strong className="text-gray-900">預約校區：</strong>{formData.branch}</p>
              <p><strong className="text-gray-900">學生姓名：</strong>{formData.studentName || '未填寫'} ({formData.grade})</p>
              <p><strong className="text-gray-900">諮詢科目：</strong>{formData.subjects.join('、')}</p>
            </div>
            <button
              onClick={handleReset}
              className="w-full py-3 bg-[#D4AF37] text-[#261900] font-bold rounded-lg hover:bg-[#ecc06b] transition-colors"
            >
              完成並返回
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Student & Parent Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  學生姓名 *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    required
                    type="text"
                    placeholder="請輸入學生姓名"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  家長稱謂 / 聯絡人 *
                </label>
                <input
                  required
                  type="text"
                  placeholder="例如：陳爸爸 / 林媽媽"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                聯絡手機號碼 *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  required
                  type="tel"
                  placeholder="0912-345-678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                />
              </div>
            </div>

            {/* Grade & Branch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  目前年級 *
                </label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E] bg-white"
                >
                  <option value="國小高年級">國小高年級（扎根班）</option>
                  <option value="國一先修/在學">國一先修 / 在學</option>
                  <option value="國二在學">國二在學</option>
                  <option value="國三（會考衝刺）">國三（會考衝刺 5A++）</option>
                  <option value="高一升學班">高一（108課綱新班）</option>
                  <option value="高二專班">高二（學測先修）</option>
                  <option value="高三學測/分科">高三（學測/分科全科）</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  欲諮詢校區 *
                </label>
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E] bg-white"
                >
                  {BRANCHES_DATA.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name} ({b.address.slice(3, 8)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Subjects selection */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                想加強的科目 / 班系（可複選）
              </label>
              <div className="flex flex-wrap gap-2">
                {subjectOptions.map((subj) => {
                  const isChecked = formData.subjects.includes(subj);
                  return (
                    <button
                      type="button"
                      key={subj}
                      onClick={() => handleSubjectToggle(subj)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-[#0D1B3E] text-white border-[#0D1B3E] font-medium'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {subj}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                備註說明（例如期望試聽時段或特別學習需求）
              </label>
              <textarea
                rows={2}
                placeholder="若有特定學校、段考目標或特殊時間需求，可於此備註..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#D4AF37] hover:bg-[#ecc06b] text-[#261900] font-bold text-base rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <Send className="w-4 h-4" />
              確認送出諮詢預約
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
