import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Impressum',
  description: 'Rechtliche Angaben gemäss Schweizer Recht.'
};

export default function ImpressumPage() {
  return (
    <PageShell title="Impressum" description="Pflichtangaben gemäss Schweizer Recht. Fallback (zu prüfen).">
      <div className="space-y-4 text-sm text-text-secondary">
        <p>Firma/Name: Mannhard AG</p>
        <p>Adresse: Musterstrasse 1, 8000 Zürich</p>
        <p>Kontakt: +41 00 000 00 00 · hallo@mannhard.ch</p>
        <p>UID/MWST: CHE-000.000.000</p>
        <p>Handelsregister: HRB 00000 (falls zutreffend)</p>
      </div>
    </PageShell>
  );
}
