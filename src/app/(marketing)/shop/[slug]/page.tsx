import Link from 'next/link';
import { PageShell } from '@/components/page-shell';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  return (
    <PageShell title="Produktdetail" description={`Produkt: ${params.slug} (Fallback)`}>
      <div className="grid gap-6 tablet:grid-cols-[1fr_1fr]">
        <div className="h-64 rounded-2xl bg-brand-muted" />
        <div>
          <h2 className="text-2xl font-semibold">Produktname</h2>
          <p className="mt-2 text-sm text-text-secondary">CHF 120.-</p>
          <p className="mt-4 text-sm text-text-secondary">
            Produktbeschreibung mit Nutzen und Anwendung. Fallback (zu prüfen).
          </p>
          <div className="mt-6 flex gap-3">
            <button className="rounded-full bg-brand-primary px-5 py-2 text-sm font-semibold text-text-inverted">
              In den Warenkorb
            </button>
            <Link href="/shop/cart" className="rounded-full border border-brand-border px-5 py-2 text-sm">
              Zum Warenkorb
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
