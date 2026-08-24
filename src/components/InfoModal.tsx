import React from 'react';
import { X, ShieldCheck, FileText, HelpCircle, Building2, CheckCircle2 } from 'lucide-react';
import { FAQS_DATA } from '../data/academyData';

interface InfoModalProps {
  type: 'about' | 'privacy' | 'terms' | 'faq' | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  type,
  onClose,
  onOpenConsultation
}) => {
  if (!type) return null;

  const renderContent = () => {
    switch (type) {
      case 'about':
        return (
          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
            <div className="p-4 bg-amber-50 rounded-xl border border-[#D4AF37]/30">
              <h4 className="text-base font-bold text-[#001c4b] mb-1">
                補教產業藍海策略與創新商模
              </h4>
              <p className="text-xs md:text-sm text-gray-800">
                劉益和教育學院創立於大台北地區，深耕教育逾25年。我們致力於打破傳統填鴨補習的框架，以「科技驅動、素養導向、精準測評、個別陪伴」為四大核心支柱。
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-base text-[#001c4b]">三大辦學願景：</h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <strong className="block text-[#001c4b] font-bold text-sm mb-1">01. 未來教室</strong>
                  導入大數據智能題庫分析與雙師互動科技，精準定位學生學習弱點。
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <strong className="block text-[#001c4b] font-bold text-sm mb-1">02. 頂尖榜單</strong>
                  年年培育無數學子挺進建中、北一女、師大附中與台清交成政等頂尖志願。
                </div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <strong className="block text-[#001c4b] font-bold text-sm mb-1">03. 全人素養</strong>
                  配合108課綱，啟發批判思考與跨領域整合應用能力，點燃終身自主學習熱情。
                </div>
              </div>
            </div>
          </div>
        );

      case 'faq':
        return (
          <div className="space-y-4">
            {FAQS_DATA.map((faq, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                <h5 className="font-bold text-sm text-[#001c4b] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#261900] text-xs flex items-center justify-center font-bold">
                    Q
                  </span>
                  {faq.q}
                </h5>
                <p className="text-xs md:text-sm text-gray-600 pl-7 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-4 text-xs md:text-sm text-gray-600 leading-relaxed max-h-[60vh] overflow-y-auto">
            <p>
              劉益和教育學院（以下簡稱「本學院」）非常重視學員及家長之個人資料保護。本隱私權政策說明我們如何蒐集、處理及利用您的個人資訊：
            </p>
            <div className="space-y-2">
              <h6 className="font-bold text-[#001c4b]">一、個人資料之蒐集項目</h6>
              <p>包括但不限於學生姓名、家長姓名、聯絡電話、電子信箱、就讀學校、年級與諮詢記錄等。</p>
              <h6 className="font-bold text-[#001c4b]">二、資料利用之目的與方式</h6>
              <p>蒐集之個人資料僅用於提供課程諮詢、試聽安排、成績管理、升學落點分析及校務通知。</p>
              <h6 className="font-bold text-[#001c4b]">三、資料安全與保密</h6>
              <p>我們採用符合業界標準之安全防護機制，絕不向未授權之第三方透露或販售您的個人資料。</p>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-4 text-xs md:text-sm text-gray-600 leading-relaxed max-h-[60vh] overflow-y-auto">
            <p>
              歡迎使用劉益和教育學院各項教學與線上服務，使用本平台即代表您同意遵守下列服務條款：
            </p>
            <div className="space-y-2">
              <h6 className="font-bold text-[#001c4b]">一、課程與服務內容</h6>
              <p>本學院保留因應天候天災（如颱風停課標準）或教育部規範調整上課形式（線上/實體）之權利。</p>
              <h6 className="font-bold text-[#001c4b]">二、退費與補課規範</h6>
              <p>所有退費標準均嚴格恪遵臺北市及新北市短期補習班設立及管理規則辦理，保障家長與學生最高權益。</p>
              <h6 className="font-bold text-[#001c4b]">三、智慧財產權聲明</h6>
              <p>學院所有自編講義、測評題庫及線上錄影版權均屬本學院所有，嚴禁未經授權重製或轉傳。</p>
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'about': return '關於劉益和教育學院';
      case 'faq': return '常見問題解答 (FAQ)';
      case 'privacy': return '隱私政策聲明';
      case 'terms': return '服務條款與修業守則';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center">
          <h3 className="text-xl font-bold">{getTitle()}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs md:text-sm font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            關閉視窗
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-5 py-2 bg-[#D4AF37] text-[#261900] font-bold text-xs md:text-sm rounded-lg hover:bg-[#ecc06b] transition-colors cursor-pointer shadow-sm"
          >
            預約專人諮詢
          </button>
        </div>
      </div>
    </div>
  );
};
