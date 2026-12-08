import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  INSIM_CONTACT,
  PROGRAMS,
  UI_COPY,
  type Language,
  type NewsArticle,
  type ProgramItem,
} from '../data/insimData';
import { SafeImage } from './SafeImage';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  children: ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  isOpen,
  onClose,
  titleId,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalShellProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-inverse-surface/60 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}

interface ProgramDetailModalProps {
  lang: Language;
  program: ProgramItem | null;
  onClose: () => void;
  onEnroll: (programId: string) => void;
}

export function ProgramDetailModal({
  lang,
  program,
  onClose,
  onEnroll,
}: ProgramDetailModalProps) {
  const copy = UI_COPY[lang].modals;

  return (
    <ModalShell
      isOpen={Boolean(program)}
      onClose={onClose}
      titleId="program-modal-title"
      maxWidthClass="max-w-3xl"
    >
      {program && (
        <>
          <div className="px-gutter-lg py-gutter-md bg-light-surface border-b border-light-outline-variant flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                {copy.programKickerPrefix}
                {program.tag[lang]}
              </span>
              <h3
                id="program-modal-title"
                className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface"
              >
                {program.title[lang]}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeProgram}
              className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {program.overview[lang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">
                  {copy.durationLabel}
                </span>
                <span className="text-body-md text-light-on-surface">{program.duration[lang]}</span>
              </div>
              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">
                  {copy.formatLabel}
                </span>
                <span className="text-body-md text-light-on-surface">{program.format[lang]}</span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h4 className="font-title text-title-lg text-light-on-surface">
                {copy.levelsTitle}
              </h4>
              <p className="text-body-md text-light-on-surface-variant">
                {program.levels.map((lvl) => lvl[lang]).join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <h4 className="font-title text-title-lg text-light-on-surface">
                  {copy.modulesTitle}
                </h4>
                <ul className="flex flex-col gap-gutter-xs">
                  {program.modules.map((mod, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-gutter-xs text-body-md text-light-on-surface-variant"
                    >
                      <span
                        className="material-symbols-outlined text-title-lg text-light-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{mod[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h4 className="font-title text-title-lg text-light-on-surface">
                  {copy.careersTitle}
                </h4>
                <ul className="flex flex-col gap-gutter-xs">
                  {program.careers.map((career, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-gutter-xs text-body-md text-light-on-surface-variant"
                    >
                      <span
                        className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5 rtl:rotate-180"
                        aria-hidden="true"
                      >
                        arrow_right
                      </span>
                      <span>{career[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="px-gutter-lg py-gutter-md bg-light-surface border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              {copy.close}
            </button>
            <button
              type="button"
              onClick={() => onEnroll(program.id)}
              className="inline-flex items-center gap-gutter-sm px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>{copy.enrollProgram}</span>
              <span
                className="material-symbols-outlined text-title-lg rtl:rotate-180"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}

interface InstitutApproachModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onOpenRegistration: () => void;
}

export function InstitutApproachModal({
  lang,
  isOpen,
  onClose,
  onOpenRegistration,
}: InstitutApproachModalProps) {
  const copy = UI_COPY[lang].modals;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      titleId="institut-modal-title"
      maxWidthClass="max-w-2xl"
    >
      <div className="px-gutter-lg py-gutter-md bg-light-surface border-b border-light-outline-variant flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-tertiary uppercase tracking-wider">
            {copy.institutKicker}
          </span>
          <h3 id="institut-modal-title" className="font-headline text-headline-md text-light-on-surface">
            {copy.institutTitle}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeInstitut}
          className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md">
        <p className="text-body-md text-light-on-surface-variant text-pretty">
          {copy.institutBody}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-lg text-light-primary">{copy.pedagogyTitle}</h4>
            <p className="text-body-sm text-light-on-surface-variant">{copy.pedagogyDesc}</p>
          </div>
          <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-lg text-light-primary">
              {copy.campusAccessTitle}
            </h4>
            <p className="text-body-sm text-light-on-surface-variant">
              {copy.campusAccessPrefix}
              {INSIM_CONTACT.address[lang]}
              {copy.campusAccessSuffix}
            </p>
          </div>
        </div>

        <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface flex flex-col gap-gutter-xs">
          <h4 className="font-title text-title-lg text-light-on-surface">
            {copy.digitalVisionTitle}
          </h4>
          <p className="text-body-sm text-light-on-surface-variant">{copy.digitalVisionDesc}</p>
        </div>
      </div>

      <div className="px-gutter-lg py-gutter-md bg-light-surface border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-gutter-sm">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
        >
          {copy.close}
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenRegistration();
          }}
          className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          {copy.bookAppointment}
        </button>
      </div>
    </ModalShell>
  );
}

interface NewsArticleModalProps {
  lang: Language;
  article: NewsArticle | null;
  onClose: () => void;
  onInquire: () => void;
}

export function NewsArticleModal({ lang, article, onClose, onInquire }: NewsArticleModalProps) {
  const copy = UI_COPY[lang].modals;

  return (
    <ModalShell
      isOpen={Boolean(article)}
      onClose={onClose}
      titleId="news-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {article && (
        <>
          <div className="relative">
            <SafeImage
              src={article.image}
              alt={article.imageAlt[lang]}
              className="w-full h-56 object-cover"
              fallbackLabel={article.kicker[lang]}
              fallbackIcon="article"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeArticle}
              className="absolute top-3 end-3 w-10 h-10 rounded bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm text-label-md">
              <span className={`font-label ${article.kickerColorClass}`}>
                {article.kicker[lang]}
              </span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span className="text-light-on-surface-variant">{article.date[lang]}</span>
              <span aria-hidden="true" className="text-light-outline">
                ·
              </span>
              <span className="text-light-on-surface-variant">{article.location[lang]}</span>
            </div>

            <h3 id="news-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {article.title[lang]}
            </h3>

            <div className="flex flex-col gap-gutter-sm">
              {article.body.map((paragraph, index) => (
                <p key={index} className="text-body-md text-light-on-surface-variant text-pretty">
                  {paragraph[lang]}
                </p>
              ))}
            </div>

            <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary">{copy.keyPoints}</span>
              <ul className="flex flex-col gap-gutter-xs">
                {article.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-gutter-xs text-body-sm text-light-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-body-md text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{highlight[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="px-gutter-lg py-gutter-md bg-light-surface border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              {copy.close}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire();
              }}
              className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {copy.inquireInfo}
            </button>
          </div>
        </>
      )}
    </ModalShell>
  );
}

interface RegistrationModalProps {
  lang: Language;
  isOpen: boolean;
  initialMode: 'student' | 'corporate';
  initialProgramId?: string;
  onClose: () => void;
}

interface SubmittedRequest {
  reference: string;
  mode: 'student' | 'corporate';
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  program: string;
  levelOrTeamSize: string;
  submittedAt: string;
}

export function RegistrationModal({
  lang,
  isOpen,
  initialMode,
  initialProgramId,
  onClose,
}: RegistrationModalProps) {
  const copy = UI_COPY[lang].modals;
  const [mode, setMode] = useState<'student' | 'corporate'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(initialProgramId || PROGRAMS[0].id);
  const [levelOrTeamSize, setLevelOrTeamSize] = useState<string>(copy.levelOptions[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      const modalCopy = UI_COPY[lang].modals;
      setMode(initialMode);
      setProgramId(initialProgramId || PROGRAMS[0].id);
      setLevelOrTeamSize(
        initialMode === 'corporate' ? modalCopy.teamSizeOptions[1] : modalCopy.levelOptions[1],
      );
      setErrors({});
      setSubmitted(null);
    }
  }, [isOpen, initialMode, initialProgramId, lang]);

  const handleModeSwitch = (nextMode: 'student' | 'corporate') => {
    setMode(nextMode);
    setLevelOrTeamSize(
      nextMode === 'corporate' ? copy.teamSizeOptions[1] : copy.levelOptions[1],
    );
    setErrors({});
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = copy.errors.fullName;
    }
    if (mode === 'corporate' && !companyName.trim()) {
      nextErrors.companyName = copy.errors.companyName;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      nextErrors.phone = copy.errors.phone;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedProgramObj = PROGRAMS.find((p) => p.id === programId) || PROGRAMS[0];
    const reference = `INSIM-BLD-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: SubmittedRequest = {
      reference,
      mode,
      fullName: fullName.trim(),
      companyName: mode === 'corporate' ? companyName.trim() : undefined,
      email: email.trim(),
      phone: phone.trim(),
      program: selectedProgramObj.title[lang],
      levelOrTeamSize,
      submittedAt: new Date().toLocaleString(lang === 'ar' ? 'ar-DZ' : 'fr-FR'),
    };

    try {
      const existing = localStorage.getItem('insim_blida_requests');
      const parsed = existing ? (JSON.parse(existing) as SubmittedRequest[]) : [];
      localStorage.setItem('insim_blida_requests', JSON.stringify([record, ...parsed]));
    } catch {
      // Ignore storage quota issues
    }

    setSubmitted(record);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      titleId="registration-modal-title"
      maxWidthClass="max-w-2xl"
    >
      <div className="px-gutter-lg py-gutter-md bg-light-surface border-b border-light-outline-variant flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
            {copy.regKicker}
          </span>
          <h3
            id="registration-modal-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            {mode === 'student' ? copy.regTitleStudent : copy.regTitleCorporate}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeReg}
          className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      {submitted ? (
        <div className="p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto">
          <div className="p-gutter-md rounded-md bg-light-secondary-container border border-light-outline-variant flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-headline-lg text-light-secondary shrink-0"
              aria-hidden="true"
            >
              check_circle
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h4 className="font-title text-title-lg text-light-on-secondary-container">
                {copy.successTitle}
              </h4>
              <p className="text-body-md text-light-on-secondary-container">
                {copy.successRef}{' '}
                <strong dir="ltr" className="font-semibold tabular-nums">
                  {submitted.reference}
                </strong>
              </p>
            </div>
          </div>

          <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <p>
              <strong className="text-light-on-surface">{copy.successApplicant}</strong>{' '}
              {submitted.fullName}
              {submitted.companyName ? ` (${submitted.companyName})` : ''}
            </p>
            <p>
              <strong className="text-light-on-surface">{copy.successProgram}</strong>{' '}
              {submitted.program}
            </p>
            <p>
              <strong className="text-light-on-surface">
                {submitted.mode === 'corporate' ? copy.successTeamSize : copy.successLevel}
              </strong>{' '}
              {submitted.levelOrTeamSize}
            </p>
            <p>
              <strong className="text-light-on-surface">{copy.successContact}</strong>{' '}
              <span dir="ltr">{submitted.phone}</span> · <span dir="ltr">{submitted.email}</span>
            </p>
          </div>

          <p className="text-body-sm text-light-on-surface-variant">
            {copy.successFollowupPrefix}
            <a
              href={`tel:${INSIM_CONTACT.primaryPhoneRaw}`}
              dir="ltr"
              className="text-light-primary font-semibold underline tabular-nums"
            >
              {INSIM_CONTACT.primaryPhoneDisplay}
            </a>
            .
          </p>

          <div className="flex justify-end pt-gutter-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {copy.backHome}
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md"
        >
          {/* Segmented Profile Mode */}
          <div
            role="tablist"
            aria-label={copy.regKicker}
            className="grid grid-cols-2 gap-gutter-xs p-1 rounded bg-light-surface-container-low border border-light-outline-variant"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'student'}
              onClick={() => handleModeSwitch('student')}
              className={`py-2 px-3 rounded text-label-md font-label transition-colors cursor-pointer ${
                mode === 'student'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {copy.tabStudent}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'corporate'}
              onClick={() => handleModeSwitch('corporate')}
              className={`py-2 px-3 rounded text-label-md font-label transition-colors cursor-pointer ${
                mode === 'corporate'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {copy.tabCorporate}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="reg-fullname"
                className="font-label text-label-md text-light-on-surface"
              >
                {copy.fullNameLabel}
              </label>
              <input
                id="reg-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={copy.fullNamePlaceholder}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
              {errors.fullName && (
                <span className="text-body-sm text-light-error">{errors.fullName}</span>
              )}
            </div>

            {mode === 'corporate' ? (
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="reg-company"
                  className="font-label text-label-md text-light-on-surface"
                >
                  {copy.companyLabel}
                </label>
                <input
                  id="reg-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={copy.companyPlaceholder}
                  className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.companyName && (
                  <span className="text-body-sm text-light-error">{errors.companyName}</span>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-level" className="font-label text-label-md text-light-on-surface">
                  {copy.levelLabel}
                </label>
                <select
                  id="reg-level"
                  value={levelOrTeamSize}
                  onChange={(e) => setLevelOrTeamSize(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {copy.levelOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="reg-email" className="font-label text-label-md text-light-on-surface">
                {copy.emailLabel}
              </label>
              <input
                id="reg-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.emailPlaceholder}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
              {errors.email && (
                <span className="text-body-sm text-light-error">{errors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="reg-phone" className="font-label text-label-md text-light-on-surface">
                {copy.phoneLabel}
              </label>
              <input
                id="reg-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={copy.phonePlaceholder}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary tabular-nums"
              />
              {errors.phone && (
                <span className="text-body-sm text-light-error">{errors.phone}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="reg-program"
                className="font-label text-label-md text-light-on-surface"
              >
                {copy.programLabel}
              </label>
              <select
                id="reg-program"
                value={programId}
                onChange={(e) => setProgramId(e.target.value)}
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                {PROGRAMS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title[lang]}
                  </option>
                ))}
              </select>
            </div>

            {mode === 'corporate' && (
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-team" className="font-label text-label-md text-light-on-surface">
                  {copy.teamSizeLabel}
                </label>
                <select
                  id="reg-team"
                  value={levelOrTeamSize}
                  onChange={(e) => setLevelOrTeamSize(e.target.value)}
                  className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {copy.teamSizeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="reg-message" className="font-label text-label-md text-light-on-surface">
              {copy.messageLabel}
            </label>
            <textarea
              id="reg-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                mode === 'corporate'
                  ? copy.messagePlaceholderCorporate
                  : copy.messagePlaceholderStudent
              }
              className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="pt-gutter-xs border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="text-body-sm text-light-on-surface-variant">
              {copy.campusShortPrefix}
              {INSIM_CONTACT.shortAddress[lang]}
            </span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                {copy.cancel}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                {copy.submit}
              </button>
            </div>
          </div>
        </form>
      )}
    </ModalShell>
  );
}
