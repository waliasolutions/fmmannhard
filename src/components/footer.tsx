import Link from 'next/link';
import { fallbackContent } from '@/content/fallback';
import { CookieSettingsLink } from './cookie-settings-link';

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-surface">
      <div className="container-shell flex flex-col gap-6 py-10 tablet:flex-row tablet:items-center tablet:justify-between">
        <div>
          <div className="text-lg font-semibold">{fallbackContent.site.name}</div>
          <p className="text-sm text-text-secondary">{fallbackContent.site.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm">
          {fallbackContent.footerLinks.map((item) =>
            item.href === '#cookie-settings' ? (
              <CookieSettingsLink key={item.href} />
            ) : (
              <Link key={item.href} href={item.href} className="hover:text-brand-accent">
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </footer>
  );
}
