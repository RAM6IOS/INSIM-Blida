import { INSIM_IMAGES, UI_COPY, type Language } from '../data/insimData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  onOpenRegistration: (mode?: 'student' | 'corporate') => void;
}

export function HeroSection({ lang, onOpenRegistration }: HeroSectionProps) {
  const copy = UI_COPY[lang].hero;

  return (
    <section className="bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                {copy.kicker}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {copy.title}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {copy.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#formations"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span>{copy.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenRegistration('student')}
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
              <SafeImage
                src={INSIM_IMAGES.heroCampus}
                alt={copy.imageAlt}
                className="w-full h-72 sm:h-96 lg:h-[420px] object-cover"
                fallbackLabel={copy.fallbackLabel}
                fallbackIcon="groups"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
