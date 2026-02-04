import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Leistungen',
  description: 'Beratung, Planung und Umsetzung für Ihr Projekt.'
};

export default function LeistungenPage() {
  return (
    <PageShell
      title="Leistungen"
      description="Beratung, Planung und Umsetzung – abgestimmt auf Ihre Anforderungen. Fallback (zu prüfen)."
    >
      <div className="grid gap-6 tablet:grid-cols-2">
        <div className="rounded-2xl border border-brand-border p-6">
          <h2 className="text-xl font-semibold">Beratung</h2>
          <p className="mt-3 text-sm text-text-secondary">
            Wir analysieren den Bedarf, priorisieren Ziele und begleiten Entscheide mit Schweizer Sorgfalt.
          </p>
        </div>
        <div className="rounded-2xl border border-brand-border p-6">
          <h2 className="text-xl font-semibold">Projektumsetzung</h2>
          <p className="mt-3 text-sm text-text-secondary">
            Saubere Planung, klare Abläufe und transparente Kommunikation – damit Termine und Qualität stimmen.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
