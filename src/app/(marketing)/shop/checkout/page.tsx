import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Checkout'
};

export default function CheckoutPage() {
  return (
    <PageShell title="Checkout" description="Kurzer, klarer Checkout. Fallback (zu prüfen).">
      <form className="grid gap-6 rounded-2xl border border-brand-border p-6 text-sm">
        <div className="grid gap-4 tablet:grid-cols-2">
          <label className="grid gap-2">
            Vorname
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
          <label className="grid gap-2">
            Nachname
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
        </div>
        <label className="grid gap-2">
          E-Mail
          <input className="rounded-lg border border-brand-border px-3 py-2" type="email" />
        </label>
        <label className="grid gap-2">
          Adresse
          <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
        </label>
        <div className="grid gap-4 tablet:grid-cols-3">
          <label className="grid gap-2">
            PLZ
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
          <label className="grid gap-2">
            Ort
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
          <label className="grid gap-2">
            Land
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
        </div>
        <div className="rounded-xl bg-brand-muted p-4">
          <p className="text-sm text-text-secondary">Zahlungsanbieter wird über das Payment-Interface integriert.</p>
        </div>
        <button type="submit" className="rounded-full bg-brand-primary px-5 py-2 text-sm text-text-inverted">
          Zahlungspflichtig bestellen
        </button>
      </form>
    </PageShell>
  );
}
