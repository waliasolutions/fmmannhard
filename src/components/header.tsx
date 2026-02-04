import Link from 'next/link';
import { fallbackContent } from '@/content/fallback';

export function Header() {
  return (
    <header className="border-b border-brand-border bg-brand-secondary">
      <div className="container-shell flex items-center justify-between py-5">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          {fallbackContent.site.name}
        </Link>
        <nav className="hidden tablet:flex items-center gap-8 text-sm font-medium">
          {fallbackContent.navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/kontakt"
          className="hidden tablet:inline-flex rounded-full bg-brand-primary px-5 py-2 text-sm font-semibold text-text-inverted"
        >
          Kontakt
        </Link>
        <button
          type="button"
          className="tablet:hidden inline-flex items-center justify-center rounded-full border border-brand-border px-4 py-2 text-sm"
          aria-label="Menü öffnen"
        >
          Menü
        </button>
      </div>
    </header>
  );
}
