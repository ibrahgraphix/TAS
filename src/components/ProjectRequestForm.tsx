import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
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

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { ok, normalizedPhone } = validate();
    if (!ok || !normalizedPhone) return;

    const waUrl = buildSummaryWhatsAppUrl({
      projectType,
      name: name.trim(),
      phone: normalizedPhone,
      description: description.trim(),
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    trackEvent('lead_submitted', { projectType, lang });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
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

      {/* Submit */}
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-base transition-colors shadow-sm cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{t.form.submitButton}</span>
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
