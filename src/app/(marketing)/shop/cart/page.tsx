import Link from 'next/link';
import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Warenkorb'
};

export default function CartPage() {
  return (
    <PageShell title="Warenkorb" description="Übersicht Ihrer Produkte. Fallback (zu prüfen).">
      <div className="rounded-2xl border border-brand-border p-6">
        <p className="text-sm text-text-secondary">1 × Produkt A – CHF 120.-</p>
        <div className="mt-4 flex justify-between text-sm font-semibold">
          <span>Total</span>
          <span>CHF 120.-</span>
        </div>
        <div className="mt-6 flex gap-3">
          <Link href="/shop/checkout" className="rounded-full bg-brand-primary px-5 py-2 text-sm text-text-inverted">
            Checkout starten
          </Link>
          <Link href="/shop" className="rounded-full border border-brand-border px-5 py-2 text-sm">
            Weiter einkaufen
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
