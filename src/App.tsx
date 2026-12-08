import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  InstitutApproachModal,
  NewsArticleModal,
  ProgramDetailModal,
  RegistrationModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import {
  CampusLifeSection,
  CorporateSection,
  EngagementsSection,
  InstitutSection,
  NewsSection,
  RegistrationCtaSection,
} from './components/PageSections';
import { ProgramsSection } from './components/ProgramsSection';
import {
  UI_COPY,
  type Language,
  type NewsArticle,
  type ProgramFilterCategory,
  type ProgramItem,
} from './data/insimData';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('insim_blida_lang');
      return saved === 'ar' ? 'ar' : 'fr';
    } catch {
      return 'fr';
    }
  });
  const [activeFilter, setActiveFilter] = useState<ProgramFilterCategory>('all');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [isApproachOpen, setIsApproachOpen] = useState(false);
  const [registrationState, setRegistrationState] = useState<{
    isOpen: boolean;
    mode: 'student' | 'corporate';
    programId?: string;
  }>({
    isOpen: false,
    mode: 'student',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_COPY[lang].pageTitle;
    try {
      localStorage.setItem('insim_blida_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  const openRegistration = (mode: 'student' | 'corporate' = 'student', programId?: string) => {
    setRegistrationState({ isOpen: true, mode, programId });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onOpenRegistration={(mode) => openRegistration(mode ?? 'student')}
        onSelectProgram={(program) => setSelectedProgram(program)}
      />

      <main id="accueil" className="flex-1">
        <HeroSection
          lang={lang}
          onOpenRegistration={(mode) => openRegistration(mode ?? 'student')}
        />

        <InstitutSection lang={lang} onOpenApproach={() => setIsApproachOpen(true)} />

        <ProgramsSection
          lang={lang}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProgram={(program) => setSelectedProgram(program)}
        />

        <EngagementsSection lang={lang} />

        <CorporateSection lang={lang} onOpenCorporateInquiry={() => openRegistration('corporate')} />

        <CampusLifeSection lang={lang} />

        <NewsSection lang={lang} onSelectArticle={(article) => setSelectedArticle(article)} />

        <RegistrationCtaSection
          lang={lang}
          onOpenRegistration={(mode) => openRegistration(mode ?? 'student')}
        />
      </main>

      <Footer lang={lang} onSelectFilter={setActiveFilter} />

      <ProgramDetailModal
        lang={lang}
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onEnroll={(programId) => {
          setSelectedProgram(null);
          openRegistration('student', programId);
        }}
      />

      <InstitutApproachModal
        lang={lang}
        isOpen={isApproachOpen}
        onClose={() => setIsApproachOpen(false)}
        onOpenRegistration={() => openRegistration('student')}
      />

      <NewsArticleModal
        lang={lang}
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onInquire={() => openRegistration('student')}
      />

      <RegistrationModal
        lang={lang}
        isOpen={registrationState.isOpen}
        initialMode={registrationState.mode}
        initialProgramId={registrationState.programId}
        onClose={() => setRegistrationState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
