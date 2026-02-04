import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Über uns',
  description: 'Erfahren Sie mehr über Mannhard und unsere Werte.'
};

export default function UeberUnsPage() {
  return (
    <PageShell title="Über uns" description="Schweizer Handwerk mit klarer Haltung. Fallback (zu prüfen).">
      <div className="grid gap-6">
        <p className="text-text-secondary">
          Mannhard steht für Qualität, Zuverlässigkeit und eine saubere Umsetzung. Fallback (zu prüfen): Inhalte und
          Historie mit dem bestehenden Webauftritt abgleichen.
        </p>
      </div>
    </PageShell>
  );
}
