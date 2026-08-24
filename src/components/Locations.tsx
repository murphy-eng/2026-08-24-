import React from 'react';
import { MapPin, Phone, ExternalLink, Calendar, Navigation } from 'lucide-react';
import { BRANCHES_DATA } from '../data/academyData';

interface LocationsProps {
  onSelectBranchConsultation: (branchName: string) => void;
}

export const Locations: React.FC<LocationsProps> = ({ onSelectBranchConsultation }) => {
  return (
    <section id="locations-section" className="py-20 md:py-24 bg-[#f8f9fa] px-4 sm:px-8 md:px-10">
      <div className="max-w-[1280px] mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl text-[#001c4b] font-bold tracking-tight">
            全台據點
          </h2>
          <p className="text-base text-[#44464f] max-w-2xl mx-auto">
            優質教學資源，深入各地區
          </p>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full mt-2"></div>
        </div>

        {/* 3 Branch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRANCHES_DATA.map((branch) => (
            <div
              key={branch.id}
              className="bg-white border border-[#c5c6d0]/30 rounded-xl p-6 md:p-7 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-[#001c4b] border-l-4 border-[#D4AF37] pl-3">
                    {branch.name}
                  </h3>
                  <span className="text-xs px-2.5 py-1 rounded bg-[#f3f4f5] text-[#44464f] font-medium">
                    直營旗艦
                  </span>
                </div>

                <div className="space-y-3.5 mb-6">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#7a5909] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#44464f] leading-relaxed">
                      {branch.address}
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#7a5909] flex-shrink-0" />
                    <a
                      href={`tel:${branch.phone}`}
                      className="text-sm font-semibold text-[#001c4b] hover:text-[#D4AF37] hover:underline transition-colors"
                    >
                      {branch.phone}
                    </a>
                  </div>

                  {/* Transit info */}
                  {branch.transit && (
                    <div className="flex items-center gap-3 text-xs text-[#757780]">
                      <Navigation className="w-4 h-4 text-[#757780] flex-shrink-0" />
                      <span>{branch.transit}</span>
                    </div>
                  )}
                </div>

                {/* Features Pill list */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {branch.features.map((feat, idx) => (
                    <span key={idx} className="text-xs px-2 py-0.5 bg-[#f8f9fa] border border-gray-100 text-[#44464f] rounded">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2">
                <button
                  onClick={() => onSelectBranchConsultation(branch.name)}
                  className="flex-1 py-2 px-3 rounded bg-[#0D1B3E] hover:bg-[#1a3263] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  預約校區參觀
                </button>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded border border-gray-200 text-gray-600 hover:text-[#001c4b] hover:border-[#001c4b] transition-colors"
                  title="在 Google 地圖中開啟"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
