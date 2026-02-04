import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Kontakt',
  description: 'Nehmen Sie Kontakt auf – wir freuen uns auf Ihre Anfrage.'
};

export default function KontaktPage() {
  return (
    <PageShell title="Kontakt" description="Wir melden uns zeitnah. Fallback (zu prüfen).">
      <div className="grid gap-6 tablet:grid-cols-[1fr_1fr]">
        <div className="space-y-3 text-sm text-text-secondary">
          <p>Telefon: +41 00 000 00 00</p>
          <p>E-Mail: hallo@mannhard.ch</p>
          <p>Adresse: Musterstrasse 1, 8000 Zürich</p>
        </div>
        <form className="grid gap-4 rounded-2xl border border-brand-border p-6">
          <label className="grid gap-2 text-sm">
            Name
            <input className="rounded-lg border border-brand-border px-3 py-2" type="text" />
          </label>
          <label className="grid gap-2 text-sm">
            E-Mail
            <input className="rounded-lg border border-brand-border px-3 py-2" type="email" />
          </label>
          <label className="grid gap-2 text-sm">
            Nachricht
            <textarea className="min-h-[120px] rounded-lg border border-brand-border px-3 py-2" />
          </label>
          <button
            type="submit"
            className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
          >
            Nachricht senden
          </button>
        </form>
      </div>
    </PageShell>
  );
}
