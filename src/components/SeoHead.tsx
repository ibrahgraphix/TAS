import { useEffect } from 'react';
import { SITE_CONFIG } from '../lib/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  image?: string;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ title, description, path, image }: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${cleanPath}`;
    const ogImageUrl = `${SITE_CONFIG.siteUrl}${image || '/brand/og-image.png'}`;

    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setLinkTag('canonical', canonicalUrl);

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.companyName);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.companyName,
      alternateName: SITE_CONFIG.shortName,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/brand/logo-full.svg`,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phoneDisplay,
      sameAs: [SITE_CONFIG.instagramUrl],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Arusha',
        addressCountry: 'TZ',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.phoneDisplay,
        contactType: 'customer service',
        email: SITE_CONFIG.email,
        areaServed: 'TZ',
        availableLanguage: ['English', 'Swahili'],
      },
    };

    const scriptId = 'tas-org-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(orgSchema);
  }, [title, description, path, image]);

  return null;
}
