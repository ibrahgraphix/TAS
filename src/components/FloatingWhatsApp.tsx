import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppUrl } from '../lib/siteConfig';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const url = buildWhatsAppUrl(t.common.whatsappGreeting);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.chatWhatsApp}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-brand hover:bg-brand-hover text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-lg shadow-forest/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {t.common.chatWhatsApp}
      </span>
    </a>
  );
}
