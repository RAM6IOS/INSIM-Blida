import {
  FILTER_OPTIONS,
  PROGRAMS,
  UI_COPY,
  type Language,
  type ProgramFilterCategory,
  type ProgramItem,
} from '../data/insimData';

interface ProgramsSectionProps {
  lang: Language;
  activeFilter: ProgramFilterCategory;
  onFilterChange: (filter: ProgramFilterCategory) => void;
  onSelectProgram: (program: ProgramItem) => void;
}

export function ProgramsSection({
  lang,
  activeFilter,
  onFilterChange,
  onSelectProgram,
}: ProgramsSectionProps) {
  const copy = UI_COPY[lang].programs;
  const visiblePrograms =
    activeFilter === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === activeFilter);

  return (
    <section
      id="formations"
      className="py-16 lg:py-20 bg-light-surface border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
              {copy.kicker}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              {copy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onFilterChange('all')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150 shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span>{copy.viewAll}</span>
            <span
              className="material-symbols-outlined text-title-lg rtl:rotate-180"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        </div>

        {/* Interactive Category Filters */}
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="tablist"
          aria-label={copy.filterAria}
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(option.id)}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                }`}
              >
                {option.label[lang]}
              </button>
            );
          })}
        </div>

        {/* 8 Training Category Cards (4 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {visiblePrograms.map((program) => (
            <article
              key={program.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-150 hover:border-light-primary"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md font-label">
                  {program.tag[lang]}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {program.title[lang]}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  {program.shortDescription[lang]}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectProgram(program)}
                  className="inline-flex items-center gap-gutter-xs text-label-lg font-label text-light-primary hover:text-light-secondary transition-colors duration-150 cursor-pointer"
                >
                  <span>{copy.learnMore}</span>
                  <span
                    className="material-symbols-outlined text-title-lg rtl:rotate-180"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
