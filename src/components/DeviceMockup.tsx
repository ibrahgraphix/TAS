import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ScreenshotImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ScreenshotImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover object-top',
  loading = 'lazy',
}: ScreenshotImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-forest via-forest-soft to-brand/80 flex flex-col items-center justify-center p-6 text-center text-white">
        <Monitor className="w-10 h-10 text-accent mb-3" aria-hidden="true" />
        <p className="font-display font-bold text-lg">{title}</p>
        <p className="text-xs text-white/75 mt-1">Tanzania Apps Solutions</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface LaptopMockupProps {
  src: string;
  alt: string;
  title: string;
  loading?: 'lazy' | 'eager';
  className?: string;
}

export function LaptopMockup({
  src,
  alt,
  title,
  loading = 'lazy',
  className = '',
}: LaptopMockupProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Laptop lid */}
      <div className="rounded-t-2xl bg-[#101D18] p-2 sm:p-2.5 shadow-2xl shadow-forest/20 border border-white/10">
        <div className="flex items-center gap-1.5 mb-2 px-1" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-cream">
          <ScreenshotImage src={src} alt={alt} title={title} loading={loading} />
        </div>
      </div>
      {/* Laptop base */}
      <div
        aria-hidden="true"
        className="mx-auto w-[108%] -ml-[4%] h-3 sm:h-3.5 rounded-b-xl bg-gradient-to-b from-[#D7DDD9] to-[#B6C0BA] shadow-md"
      >
        <div className="mx-auto w-20 sm:w-24 h-1 rounded-b-md bg-[#8E9A93]" />
      </div>
    </div>
  );
}

interface TabletMockupProps {
  src: string;
  alt: string;
  title: string;
  loading?: 'lazy' | 'eager';
  className?: string;
}

export function TabletMockup({
  src,
  alt,
  title,
  loading = 'eager',
  className = '',
}: TabletMockupProps) {
  return (
    <div
      className={`rounded-[1.25rem] bg-[#101D18] p-2 sm:p-2.5 shadow-2xl shadow-forest/25 border border-white/15 ${className}`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
        <ScreenshotImage src={src} alt={alt} title={title} loading={loading} />
      </div>
    </div>
  );
}

interface PhoneMockupProps {
  src: string;
  alt: string;
  title: string;
  loading?: 'lazy' | 'eager';
  className?: string;
}

export function PhoneMockup({
  src,
  alt,
  title,
  loading = 'lazy',
  className = 'w-full max-w-[280px]',
}: PhoneMockupProps) {
  return (
    <div className={`mx-auto ${className}`}>
      <div className="rounded-[2rem] bg-[#101D18] p-2 sm:p-2.5 shadow-2xl shadow-forest/25 border border-white/15">
        <div className="flex justify-center mb-2" aria-hidden="true">
          <span className="w-16 sm:w-20 h-1.5 rounded-full bg-white/20" />
        </div>
        <div className="aspect-[9/19] w-full overflow-hidden rounded-[1.4rem] bg-cream">
          <ScreenshotImage src={src} alt={alt} title={title} loading={loading} />
        </div>
      </div>
    </div>
  );
}
