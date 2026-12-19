export const SITE_CONFIG = {
  companyName: 'Tanzania Apps Solutions',
  shortName: 'TAS',
  location: 'Arusha, Tanzania',
  phoneDisplay: '+255 668 825 010',
  phoneRaw: '255668825010',
  whatsappBaseUrl: 'https://wa.me/255668825010',
  email: 'tanzaniaappssolutions@gmail.com',
  instagramUrl: 'https://www.instagram.com/tanzania_apps_solutions/',
  instagramHandle: '@tanzania_apps_solutions',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://tanzaniaappssolutions.vercel.app',
  copyrightYear: 2026,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
