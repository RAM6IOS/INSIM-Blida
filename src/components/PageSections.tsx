import {
  CORPORATE_PILLARS,
  ENGAGEMENTS,
  INSIM_CONTACT,
  INSIM_IMAGES,
  NEWS_ARTICLES,
  UI_COPY,
  type Language,
  type NewsArticle,
} from '../data/insimData';
import { SafeImage } from './SafeImage';

interface InstitutSectionProps {
  lang: Language;
  onOpenApproach: () => void;
}

export function InstitutSection({ lang, onOpenApproach }: InstitutSectionProps) {
  const copy = UI_COPY[lang].institut;

  return (
    <section id="institut" className="py-16 lg:py-20 bg-light-background">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-tertiary uppercase tracking-wider">
              {copy.kicker}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {copy.title}
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {copy.p1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {copy.p2Prefix}
              {INSIM_CONTACT.shortAddress[lang]}
              {copy.p2Suffix}
            </p>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={onOpenApproach}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer"
              >
                <span>{copy.cta}</span>
                <span
                  className="material-symbols-outlined text-title-lg rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EngagementsSection({ lang }: { lang: Language }) {
  const copy = UI_COPY[lang].engagements;

  return (
    <section className="py-16 lg:py-20 bg-light-background">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-tertiary uppercase tracking-wider">
            {copy.kicker}
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            {copy.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {ENGAGEMENTS.map((item) => (
            <div
              key={item.id}
              className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-headline-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {item.title[lang]}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  {item.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface CorporateSectionProps {
  lang: Language;
  onOpenCorporateInquiry: () => void;
}

export function CorporateSection({ lang, onOpenCorporateInquiry }: CorporateSectionProps) {
  const copy = UI_COPY[lang].corporate;

  return (
    <section
      id="entreprises"
      className="py-16 lg:py-20 bg-light-surface border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
              <SafeImage
                src={INSIM_IMAGES.corporateTraining}
                alt={copy.imageAlt}
                className="w-full h-72 sm:h-96 object-cover"
                fallbackLabel={copy.fallbackLabel}
                fallbackIcon="corporate_fare"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
              {copy.kicker}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {copy.title}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {copy.subtitle}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm py-gutter-xs">
              {CORPORATE_PILLARS.map((pillar, index) => (
                <li
                  key={index}
                  className="flex items-center gap-gutter-sm text-body-md text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{pillar[lang]}</span>
                </li>
              ))}
            </ul>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={onOpenCorporateInquiry}
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.cta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CampusLifeSection({ lang }: { lang: Language }) {
  const copy = UI_COPY[lang].campus;

  return (
    <section id="campus" className="py-16 lg:py-20 bg-light-background">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-tertiary uppercase tracking-wider">
              {copy.kicker}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {copy.title}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {copy.p1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {copy.p2}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
              <SafeImage
                src={INSIM_IMAGES.campusLife}
                alt={copy.imageAlt}
                className="w-full h-72 sm:h-96 object-cover"
                fallbackLabel={copy.fallbackLabel}
                fallbackIcon="apartment"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface NewsSectionProps {
  lang: Language;
  onSelectArticle: (article: NewsArticle) => void;
}

export function NewsSection({ lang, onSelectArticle }: NewsSectionProps) {
  const copy = UI_COPY[lang].news;

  return (
    <section
      id="actualites"
      className="py-16 lg:py-20 bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
              {copy.kicker}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {copy.title}
            </h2>
          </div>
          <span className="text-body-sm text-light-on-surface-variant">{copy.editorialNote}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {NEWS_ARTICLES.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onSelectArticle(article)}
              className="group h-full flex flex-col text-start rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-150 hover:border-light-primary cursor-pointer"
            >
              <SafeImage
                src={article.image}
                alt={article.imageAlt[lang]}
                className="w-full h-48 object-cover shrink-0"
                fallbackLabel={article.kicker[lang]}
                fallbackIcon="article"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className={`text-label-md font-label ${article.kickerColorClass}`}>
                  {article.kicker[lang]}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-150">
                  {article.title[lang]}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  {article.summary[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface RegistrationCtaSectionProps {
  lang: Language;
  onOpenRegistration: (mode?: 'student' | 'corporate') => void;
}

export function RegistrationCtaSection({ lang, onOpenRegistration }: RegistrationCtaSectionProps) {
  const copy = UI_COPY[lang].ctaBanner;

  return (
    <section id="inscription" className="py-16 lg:py-20 bg-light-primary text-light-on-primary">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-primary text-balance">
            {copy.title}
          </h2>
          <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => onOpenRegistration('student')}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.button}</span>
          </button>

          <a
            href={`tel:${INSIM_CONTACT.primaryPhoneRaw}`}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded border border-light-on-primary-container text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              call
            </span>
            <span dir="ltr" className="tabular-nums">
              {INSIM_CONTACT.primaryPhoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
