import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PROJECT_TYPE_VALUES,
  type ProjectTypeValue,
  normalizeTanzanianPhone,
} from '../lib/validation';
import { buildWhatsAppUrl } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';

interface ProjectRequestFormProps {
  initialService?: ProjectTypeValue;
  sourcePage?: string;
  compact?: boolean;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  description?: string;
}

interface SubmittedData {
  projectType: ProjectTypeValue;
  name: string;
  phone: string;
  description: string;
  referenceId: string;
}

export function ProjectRequestForm({
  initialService = 'website',
  sourcePage = '/contact',
  compact = false,
}: ProjectRequestFormProps) {
  const { lang, t } = useLanguage();

  const [projectType, setProjectType] = useState<ProjectTypeValue>(initialService);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+255 ');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);

  const buildSummaryWhatsAppUrl = (data: {
    projectType: ProjectTypeValue;
    name: string;
    phone: string;
    description: string;
  }) => {
    const typeLabel = t.form.projectTypes[data.projectType];
    const message = [
      t.form.whatsAppSummaryIntro,
      '',
      `${t.form.whatsAppLabels.type}: ${typeLabel}`,
      `${t.form.whatsAppLabels.name}: ${data.name}`,
      `${t.form.whatsAppLabels.phone}: ${data.phone}`,
      `${t.form.whatsAppLabels.description}: ${data.description}`,
    ].join('\n');
    return buildWhatsAppUrl(message);
  };

  const validate = (): { ok: boolean; normalizedPhone: string | null } => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedDesc = description.trim();
    const normalizedPhone = normalizeTanzanianPhone(phone);

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      nextErrors.name = t.form.errors.nameRequired;
    }
    if (!normalizedPhone) {
      nextErrors.phone = t.form.errors.phoneInvalid;
    }
    if (trimmedDesc.length < 20) {
      nextErrors.description = t.form.errors.descriptionShort;
    } else if (trimmedDesc.length > 2000) {
      nextErrors.description = t.form.errors.descriptionLong;
    }

    setFieldErrors(nextErrors);
    return { ok: Object.keys(nextErrors).length === 0, normalizedPhone };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const { ok, normalizedPhone } = validate();
    if (!ok || !normalizedPhone) return;

    setStatus('submitting');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectType,
          name: name.trim(),
          phone: normalizedPhone,
          description: description.trim(),
          language: lang,
          sourcePage,
          website_url: honeypot,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? ((await response.json()) as { ok?: boolean; referenceId?: string; error?: string })
        : null;

      if (!response.ok || !payload?.ok) {
        throw new Error(payload?.error || 'Request failed');
      }

      const referenceId = payload.referenceId || 'TAS-PENDING';
      setSubmitted({
        projectType,
        name: name.trim(),
        phone: normalizedPhone,
        description: description.trim(),
        referenceId,
      });
      setStatus('success');
      trackEvent('lead_submitted', { projectType, lang });
    } catch {
      setStatus('error');
      setSubmitError(t.form.errors.submitFailed);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('+255 ');
    setDescription('');
    setHoneypot('');
    setFieldErrors({});
    setSubmitError('');
    setSubmitted(null);
    setStatus('idle');
  };

  if (status === 'success' && submitted) {
    const waUrl = buildSummaryWhatsAppUrl(submitted);
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-brand-light border border-brand/25 p-6 sm:p-8 text-center"
      >
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand text-white flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="font-display font-bold text-2xl text-forest mb-2">
          {t.form.successTitle}
        </h3>
        <p className="text-muted leading-relaxed max-w-md mx-auto mb-3">
          {t.form.successMessage}
        </p>
        <p className="text-xs font-semibold text-forest/75 mb-6 tabular-nums">
          {t.form.referenceLabel}: {submitted.referenceId}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.form.continueWhatsApp}</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-cream text-forest border border-border font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.form.sendAnother}</span>
          </button>
        </div>
      </div>
    );
  }

  const normalizedForFallback = normalizeTanzanianPhone(phone) || phone.trim();
  const fallbackWaUrl = buildSummaryWhatsAppUrl({
    projectType,
    name: name.trim() || '-',
    phone: normalizedForFallback || '-',
    description: description.trim() || t.common.whatsappGreeting,
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {/* Hidden honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website_url_${sourcePage}`}>Website URL</label>
        <input
          id={`website_url_${sourcePage}`}
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Project Type */}
      <div>
        <label
          htmlFor={`project-type-${sourcePage}`}
          className="block text-sm font-semibold text-forest mb-1.5"
        >
          {t.form.projectTypeLabel} <span className="text-brand">*</span>
        </label>
        <select
          id={`project-type-${sourcePage}`}
          name="projectType"
          required
          value={projectType}
          onChange={(e) => setProjectType(e.target.value as ProjectTypeValue)}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm sm:text-base text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        >
          {PROJECT_TYPE_VALUES.map((val) => (
            <option key={val} value={val}>
              {t.form.projectTypes[val]}
            </option>
          ))}
        </select>
      </div>

      {/* Full Name & Phone */}
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-5'}>
        <div>
          <label
            htmlFor={`full-name-${sourcePage}`}
            className="block text-sm font-semibold text-forest mb-1.5"
          >
            {t.form.nameLabel} <span className="text-brand">*</span>
          </label>
          <input
            id={`full-name-${sourcePage}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={t.form.namePlaceholder}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `name-err-${sourcePage}` : undefined}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 ${
              fieldErrors.name
                ? 'border-red-600 focus:ring-red-600/20'
                : 'border-border focus:border-brand focus:ring-brand/20'
            }`}
          />
          {fieldErrors.name && (
            <p
              id={`name-err-${sourcePage}`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`phone-${sourcePage}`}
            className="block text-sm font-semibold text-forest mb-1.5"
          >
            {t.form.phoneLabel} <span className="text-brand">*</span>
          </label>
          <input
            id={`phone-${sourcePage}`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={t.form.phonePlaceholder}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={
              fieldErrors.phone ? `phone-err-${sourcePage}` : `phone-hint-${sourcePage}`
            }
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 tabular-nums ${
              fieldErrors.phone
                ? 'border-red-600 focus:ring-red-600/20'
                : 'border-border focus:border-brand focus:ring-brand/20'
            }`}
          />
          {fieldErrors.phone ? (
            <p
              id={`phone-err-${sourcePage}`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {fieldErrors.phone}
            </p>
          ) : (
            <p id={`phone-hint-${sourcePage}`} className="mt-1.5 text-xs text-muted">
              {t.form.phoneHint}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor={`description-${sourcePage}`}
            className="block text-sm font-semibold text-forest"
          >
            {t.form.descriptionLabel} <span className="text-brand">*</span>
          </label>
          <span className="text-xs text-muted tabular-nums">
            {description.trim().length} / 2000 {t.form.charactersLabel}
          </span>
        </div>
        <textarea
          id={`description-${sourcePage}`}
          name="description"
          required
          rows={compact ? 4 : 5}
          maxLength={2000}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (fieldErrors.description) {
              setFieldErrors((prev) => ({ ...prev, description: undefined }));
            }
          }}
          placeholder={t.form.descriptionPlaceholder}
          aria-invalid={Boolean(fieldErrors.description)}
          aria-describedby={fieldErrors.description ? `desc-err-${sourcePage}` : undefined}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 resize-y ${
            fieldErrors.description
              ? 'border-red-600 focus:ring-red-600/20'
              : 'border-border focus:border-brand focus:ring-brand/20'
          }`}
        />
        {fieldErrors.description && (
          <p
            id={`desc-err-${sourcePage}`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {fieldErrors.description}
          </p>
        )}
      </div>

      {/* API Error Alert with Retry + WhatsApp fallback */}
      {status === 'error' && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{submitError}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-red-300 text-red-900 font-semibold text-xs hover:bg-red-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.form.retryButton}
            </button>
            <a
              href={fallbackWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand text-white font-semibold text-xs hover:bg-brand-hover transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              {t.form.continueWhatsApp}
            </a>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-semibold text-base transition-colors shadow-sm cursor-pointer disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            <span>{t.form.submittingButton}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t.form.submitButton}</span>
          </>
        )}
      </button>

      <p className="text-xs text-muted text-center">
        {t.form.privacyNotePrefix}{' '}
        <Link to="/privacy" className="text-brand font-medium hover:underline">
          {t.form.privacyLinkLabel}
        </Link>
        .
      </p>
    </form>
  );
}
