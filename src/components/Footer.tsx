import {
  INSIM_CONTACT,
  INSIM_IMAGES,
  UI_COPY,
  type Language,
  type ProgramFilterCategory,
} from '../data/insimData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  lang: Language;
  onSelectFilter: (filter: ProgramFilterCategory) => void;
}

export function Footer({ lang, onSelectFilter }: FooterProps) {
  const copy = UI_COPY[lang];

  const handleDomainLink = (filter: ProgramFilterCategory) => {
    onSelectFilter(filter);
    const el = document.getElementById('formations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* Column 1: Brand & Address */}
          <div className="flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm bg-light-surface-container-lowest px-3 py-2 rounded self-start">
              <SafeImage
                src={INSIM_IMAGES.logo}
                alt="Logo INSIM Business School"
                className="h-10 w-auto object-contain"
                fallbackLabel="INSIM"
                fallbackIcon="school"
              />
            </div>
            <p className="text-body-sm text-light-inverse-on-surface text-pretty">
              {copy.footer.description}
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-light-inverse-on-surface">
              {copy.footer.navTitle}
            </h3>
            <ul className="flex flex-col gap-gutter-xs text-body-sm">
              <li>
                <a href="#accueil" className="hover:text-light-inverse-primary transition-colors">
                  {copy.nav.home}
                </a>
              </li>
              <li>
                <a href="#institut" className="hover:text-light-inverse-primary transition-colors">
                  {copy.nav.institute}
                </a>
              </li>
              <li>
                <a href="#formations" className="hover:text-light-inverse-primary transition-colors">
                  {copy.nav.programs}
                </a>
              </li>
              <li>
                <a
                  href="#entreprises"
                  className="hover:text-light-inverse-primary transition-colors"
                >
                  {copy.nav.corporate}
                </a>
              </li>
              <li>
                <a href="#campus" className="hover:text-light-inverse-primary transition-colors">
                  {copy.nav.campus}
                </a>
              </li>
              <li>
                <a href="#actualites" className="hover:text-light-inverse-primary transition-colors">
                  {copy.nav.news}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Domains */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-light-inverse-on-surface">
              {copy.footer.domainsTitle}
            </h3>
            <ul className="flex flex-col gap-gutter-xs text-body-sm">
              {copy.footer.domainLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleDomainLink(item.filter)}
                    className="text-start hover:text-light-inverse-primary transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Blida */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-light-inverse-on-surface">
              {copy.footer.campusTitle}
            </h3>
            <ul className="flex flex-col gap-gutter-sm text-body-sm">
              <li className="flex items-start gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>{INSIM_CONTACT.address[lang]}</span>
              </li>
              <li className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <a
                  href={`tel:${INSIM_CONTACT.primaryPhoneRaw}`}
                  dir="ltr"
                  className="tabular-nums hover:text-light-inverse-primary transition-colors"
                >
                  {INSIM_CONTACT.phonesDisplay}
                </a>
              </li>
              <li className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <a
                  href={`mailto:${INSIM_CONTACT.email}`}
                  dir="ltr"
                  className="hover:text-light-inverse-primary transition-colors"
                >
                  {INSIM_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-gutter-lg border-t border-light-on-surface-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm text-body-sm">
          <p>{copy.footer.noticeLeft}</p>
          <p>{copy.footer.noticeRight}</p>
        </div>
      </div>
    </footer>
  );
}
