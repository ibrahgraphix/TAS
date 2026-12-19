import { z } from 'zod';

export type ProjectTypeValue = 'website' | 'web-system' | 'mobile-app' | 'maintenance';

export const PROJECT_TYPE_VALUES: ProjectTypeValue[] = [
  'website',
  'web-system',
  'mobile-app',
  'maintenance',
];

/**
 * Normalizes a Tanzanian mobile phone number to +255XXXXXXXXX (9 digits after country code).
 * Accepts +255XXXXXXXXX, 255XXXXXXXXX, or 0XXXXXXXXX (spaces/dashes stripped).
 */
export function normalizeTanzanianPhone(input: string): string | null {
  const cleaned = input.replace(/[\s\-()]/g, '');
  if (/^\+255\d{9}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^255\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^0\d{9}$/.test(cleaned)) {
    return `+255${cleaned.slice(1)}`;
  }
  // Allow user entering just 9 digits when +255 prefix is already shown
  if (/^\d{9}$/.test(cleaned)) {
    return `+255${cleaned}`;
  }
  return null;
}

export function isValidProjectType(value: string | null | undefined): value is ProjectTypeValue {
  return typeof value === 'string' && PROJECT_TYPE_VALUES.includes(value as ProjectTypeValue);
}

export function mapServiceParamToProjectType(serviceParam: string | null): ProjectTypeValue {
  if (!serviceParam) return 'website';
  const normalized = serviceParam.toLowerCase();
  if (normalized === 'website' || normalized === 'websites') return 'website';
  if (normalized === 'web-system' || normalized === 'web-systems') return 'web-system';
  if (normalized === 'mobile-app' || normalized === 'mobile-apps') return 'mobile-app';
  if (
    normalized === 'maintenance' ||
    normalized === 'seo' ||
    normalized === 'hosting' ||
    normalized === 'domain'
  ) {
    return 'maintenance';
  }
  return 'website';
}

export const leadFormSchema = z.object({
  projectType: z.enum(['website', 'web-system', 'mobile-app', 'maintenance']),
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().refine((val) => normalizeTanzanianPhone(val) !== null, {
    message: 'invalid_phone',
  }),
  description: z.string().trim().min(20).max(2000),
  website_url: z.string().max(200).optional().default(''),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;
