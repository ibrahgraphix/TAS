/**
 * Optional privacy-friendly analytics hook (disabled by default).
 * Enable by setting VITE_ANALYTICS_ENABLED=true and wiring your preferred
 * cookieless provider (e.g., Plausible or Umami) inside trackEvent/trackPageView.
 */
const ANALYTICS_ENABLED = import.meta.env.VITE_ANALYTICS_ENABLED === 'true';

export function trackPageView(path: string): void {
  if (!ANALYTICS_ENABLED) return;
  // Hook point for cookieless analytics provider
  void path;
}

export function trackEvent(name: string, props?: Record<string, string>): void {
  if (!ANALYTICS_ENABLED) return;
  // Hook point for cookieless analytics provider
  void name;
  void props;
}
