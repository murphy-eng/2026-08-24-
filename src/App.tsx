import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoreCourses } from './components/CoreCourses';
import { HonorRoll } from './components/HonorRoll';
import { Locations } from './components/Locations';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { AuthModal } from './components/AuthModal';
import { HonorRollModal } from './components/HonorRollModal';
import { CourseDetailModal } from './components/CourseDetailModal';
import { FacultyModal } from './components/FacultyModal';
import { InfoModal } from './components/InfoModal';
import { MessageSquare, PhoneCall, ArrowUp } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('courses');
  
  // Modal states
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<string | undefined>();
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'register' }>({
    isOpen: false,
    mode: 'login'
  });
  const [honorRollOpen, setHonorRollOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [facultyOpen, setFacultyOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<'about' | 'privacy' | 'terms' | 'faq' | null>(null);

  const handleOpenConsultation = (branchName?: string) => {
    setSelectedBranch(branchName);
    setConsultationOpen(true);
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
  };

  const scrollToCourses = () => {
    const el = document.getElementById('courses-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa] text-[#191c1d] selection:bg-[#D4AF37]/30">
      {/* 1. Sticky Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={handleOpenAuth}
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenFaculty={() => setFacultyOpen(true)}
        onOpenAbout={() => setInfoModalType('about')}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 2. Hero Section */}
        <HeroSection
          onOpenConsultation={() => handleOpenConsultation()}
          onExploreMore={scrollToCourses}
        />

        {/* 3. Core Courses Bento Grid Section */}
        <CoreCourses
          onSelectCourse={handleSelectCourse}
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* 4. Honor Roll Section */}
        <HonorRoll
          onViewAll={() => setHonorRollOpen(true)}
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* 5. Locations / Campuses Section */}
        <Locations
          onSelectBranchConsultation={(branch) => handleOpenConsultation(branch)}
        />
      </main>

      {/* 6. Footer */}
      <Footer
        onOpenAbout={() => setInfoModalType('about')}
        onOpenFaculty={() => setFacultyOpen(true)}
        onOpenInfoModal={(type) => setInfoModalType(type)}
      />

      {/* Floating Quick Action Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => handleOpenConsultation()}
          className="px-4 py-3 bg-[#D4AF37] hover:bg-[#ecc06b] text-[#261900] rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-bold text-sm border-2 border-white/60 cursor-pointer"
          title="線上預約諮詢"
        >
          <PhoneCall className="w-4 h-4" />
          <span className="hidden sm:inline">線上預約試聽</span>
        </button>
      </div>

      {/* Modal Dialogs */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => {
          setConsultationOpen(false);
          setSelectedBranch(undefined);
        }}
        defaultBranch={selectedBranch}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        onClose={() => setAuthModal({ isOpen: false, mode: 'login' })}
      />

      <HonorRollModal
        isOpen={honorRollOpen}
        onClose={() => setHonorRollOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <CourseDetailModal
        courseId={selectedCourseId}
        onClose={() => setSelectedCourseId(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <FacultyModal
        isOpen={facultyOpen}
        onClose={() => setFacultyOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <InfoModal
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />
    </div>
  );
}
