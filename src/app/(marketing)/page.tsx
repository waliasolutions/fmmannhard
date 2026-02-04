import Link from 'next/link';
import { fallbackContent } from '@/content/fallback';

export default function HomePage() {
  return (
    <div>
      <section className="section-spacing bg-brand-surface">
        <div className="container-shell grid gap-8 tablet:grid-cols-[1.1fr_0.9fr] tablet:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary">{fallbackContent.site.name}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tablet:text-5xl">
              {fallbackContent.hero.title}
            </h1>
            <p className="mt-4 text-lg text-text-secondary">{fallbackContent.hero.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kontakt"
                className="rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-text-inverted"
              >
                {fallbackContent.hero.ctaPrimary}
              </Link>
              <Link
                href="/leistungen"
                className="rounded-full border border-brand-border px-6 py-3 text-sm font-semibold"
              >
                {fallbackContent.hero.ctaSecondary}
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-brand-muted p-8 text-sm text-text-secondary">
            <p>
              Platzhalterbild (zu prüfen). Ersetzen durch das aktuelle Hero-Visual von mannhard.ch für visuelle Parität.
            </p>
            <div className="mt-4 h-48 rounded-2xl border border-dashed border-brand-border" />
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell grid gap-6 tablet:grid-cols-3">
          {fallbackContent.highlights.map((item) => (
            <article key={item.title} className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm text-text-secondary">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-spacing bg-brand-surface">
        <div className="container-shell grid gap-8 tablet:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">{fallbackContent.courses.title}</h2>
            <p className="mt-3 text-text-secondary">{fallbackContent.courses.subtitle}</p>
            <Link href="/kurse" className="mt-5 inline-flex text-sm font-semibold text-brand-accent">
              {fallbackContent.courses.cta}
            </Link>
          </div>
          <div className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
            <p className="text-sm text-text-secondary">
              Kursvorschau mit Datum, Ort und Preis. Fallback (zu prüfen): spätere Anbindung an edoobox.
            </p>
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container-shell grid gap-8 tablet:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold">{fallbackContent.shop.title}</h2>
            <p className="mt-3 text-text-secondary">{fallbackContent.shop.subtitle}</p>
            <Link href="/shop" className="mt-5 inline-flex text-sm font-semibold text-brand-accent">
              {fallbackContent.shop.cta}
            </Link>
          </div>
          <div className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
            <p className="text-sm text-text-secondary">Produktteaser mit Bild, Preis und Verfügbarkeit.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
