import Link from 'next/link';
import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Shop',
  description: 'Produkte und Materialien für Ihre Projekte.'
};

export default function ShopPage() {
  return (
    <PageShell title="Shop" description="Produkte für professionelle Projekte. Fallback (zu prüfen).">
      <div className="grid gap-6 tablet:grid-cols-3">
        {['Produkt A', 'Produkt B', 'Produkt C'].map((product) => (
          <article key={product} className="rounded-2xl border border-brand-border p-5">
            <div className="h-32 rounded-xl bg-brand-muted" />
            <h2 className="mt-4 text-lg font-semibold">{product}</h2>
            <p className="mt-2 text-sm text-text-secondary">CHF 120.-</p>
            <Link
              href="#"
              className="mt-4 inline-flex rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
            >
              In den Warenkorb
            </Link>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
