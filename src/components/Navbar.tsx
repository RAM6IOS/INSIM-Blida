import { useEffect, useRef, useState } from 'react';
import {
  INSIM_CONTACT,
  INSIM_IMAGES,
  PROGRAMS,
  UI_COPY,
  type Language,
  type ProgramItem,
} from '../data/insimData';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenRegistration: (mode?: 'student' | 'corporate') => void;
  onSelectProgram: (program: ProgramItem) => void;
}

export function Navbar({
  lang,
  onLanguageChange,
  onOpenRegistration,
  onSelectProgram,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('#accueil');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  const navLinks = [
    { href: '#entreprises', label: copy.nav.corporate },
    { href: '#campus', label: copy.nav.campus },
    { href: '#actualites', label: copy.nav.news },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <>
      {/* Concept Notice & Institutional Info Bar */}
      <div className="bg-light-primary text-light-on-primary border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs">
          <p className="text-body-sm text-light-on-primary-container hidden sm:block">
            {copy.topBarTitle}
          </p>
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-gutter-md text-body-sm text-light-on-primary">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href={`tel:${INSIM_CONTACT.primaryPhoneRaw}`}
                className="inline-flex items-center gap-gutter-xs hover:text-light-inverse-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  call
                </span>
                <span dir="ltr" className="tabular-nums">
                  {INSIM_CONTACT.phonesDisplay}
                </span>
              </a>
              <a
                href={`mailto:${INSIM_CONTACT.email}`}
                className="inline-flex items-center gap-gutter-xs hover:text-light-inverse-primary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span dir="ltr">{INSIM_CONTACT.email}</span>
              </a>
            </div>

            {/* Language Switcher (FR / العربية) */}
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex items-center rounded border border-light-on-primary-container/30 overflow-hidden shrink-0"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2.5 py-1 text-label-md font-label transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-light-surface-container-lowest text-light-primary'
                    : 'text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ar')}
                aria-pressed={lang === 'ar'}
                className={`px-2.5 py-1 text-label-md font-label transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-light-surface-container-lowest text-light-primary'
                    : 'text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-background border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
          {/* Brand Mark (Official INSIM Logo) */}
          <a
            href="#accueil"
            onClick={() => handleNavClick('#accueil')}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded"
          >
            <SafeImage
              src={INSIM_IMAGES.logo}
              alt="INSIM Business School — Campus de Blida"
              className="h-12 w-auto object-contain"
              fallbackLabel="INSIM"
              fallbackIcon="school"
            />
            <div className="hidden sm:flex flex-col border-s border-light-outline-variant ps-gutter-sm">
              <span className="font-headline text-label-lg text-light-primary whitespace-nowrap">
                {copy.brandName}
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant whitespace-nowrap">
                {copy.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={copy.nav.mainNavLabel}
            className="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg whitespace-nowrap"
          >
            <a
              href="#accueil"
              onClick={() => handleNavClick('#accueil')}
              className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeNav === '#accueil'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {copy.nav.home}
            </a>
            <a
              href="#institut"
              onClick={() => handleNavClick('#institut')}
              className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                activeNav === '#institut'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {copy.nav.institute}
            </a>

            {/* Dropdown: Nos formations */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="nav-dropdown-menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-gutter-xs font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeNav === '#formations'
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span>{copy.nav.programs}</span>
                <span
                  className={`material-symbols-outlined text-title-lg transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {dropdownOpen && (
                <div
                  id="nav-dropdown-menu"
                  className="absolute start-0 top-full mt-2 w-72 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-gutter-sm z-50"
                >
                  <div className="grid grid-cols-1 gap-gutter-xs">
                    {PROGRAMS.map((program) => (
                      <button
                        key={program.id}
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          setActiveNav('#formations');
                          onSelectProgram(program);
                        }}
                        className="w-full text-start px-3 py-2 rounded text-body-sm font-medium text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary transition-colors duration-150 cursor-pointer"
                      >
                        {program.title[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeNav === link.href
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Header CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onOpenRegistration('student')}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.nav.preRegister}</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:bg-light-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-light-outline-variant bg-light-background px-gutter-md py-gutter-md"
          >
            <nav aria-label={copy.nav.mobileNavLabel} className="flex flex-col gap-gutter-sm">
              <a
                href="#accueil"
                onClick={() => handleNavClick('#accueil')}
                className="px-3 py-2 rounded bg-light-surface-container-low font-label text-label-lg text-light-primary"
              >
                {copy.nav.home}
              </a>
              <a
                href="#institut"
                onClick={() => handleNavClick('#institut')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.institute}
              </a>
              <a
                href="#formations"
                onClick={() => handleNavClick('#formations')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.programs}
              </a>
              <a
                href="#entreprises"
                onClick={() => handleNavClick('#entreprises')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.corporate}
              </a>
              <a
                href="#campus"
                onClick={() => handleNavClick('#campus')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.campus}
              </a>
              <a
                href="#actualites"
                onClick={() => handleNavClick('#actualites')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.news}
              </a>
              <a
                href="#contact"
                onClick={() => handleNavClick('#contact')}
                className="px-3 py-2 rounded font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                {copy.nav.contact}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegistration('student');
                }}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
              >
                {copy.nav.preRegister}
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
