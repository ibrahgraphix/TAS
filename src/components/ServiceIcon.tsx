import { Globe, LayoutDashboard, Link2, Search, Server, Smartphone } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceIconProps {
  name: ServiceItem['icon'];
  size?: 'sm' | 'md' | 'lg';
}

const ICONS = {
  Globe,
  Smartphone,
  LayoutDashboard,
  Search,
  Server,
  Link2,
} as const;

export function ServiceIcon({ name, size = 'md' }: ServiceIconProps) {
  const Icon = ICONS[name];
  const containerClass =
    size === 'lg'
      ? 'w-14 h-14'
      : size === 'sm'
        ? 'w-10 h-10'
        : 'w-12 h-12';
  const iconClass =
    size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <div
      aria-hidden="true"
      className={`${containerClass} rounded-full bg-brand-light border border-brand/15 flex items-center justify-center text-brand shrink-0`}
    >
      <Icon className={iconClass} strokeWidth={2} />
    </div>
  );
}
