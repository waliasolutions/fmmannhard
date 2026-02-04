import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Datenschutzerklärung',
  description: 'Informationen zum Datenschutz und zur Datenverarbeitung.'
};

export default function DatenschutzPage() {
  return (
    <PageShell title="Datenschutzerklärung" description="Schweizer nFADP-konform. Fallback (zu prüfen).">
      <div className="space-y-4 text-sm text-text-secondary">
        <p>
          Wir verarbeiten Personendaten zur Bereitstellung dieser Website, zur Kommunikation und zur Erfüllung vertraglicher
          Leistungen. Kategorien: Kontaktdaten, Nutzungsdaten, Bestelldaten.
        </p>
        <p>
          Zwecke: Betrieb der Website, Sicherheit, Analyse (nur mit Einwilligung), Marketing (nur mit Einwilligung),
          Vertragsabwicklung.
        </p>
        <p>Aufbewahrung: Solange erforderlich oder gesetzlich vorgeschrieben.</p>
        <p>
          Ihre Rechte: Auskunft, Berichtigung, Löschung, Widerspruch. Kontakt: datenschutz@mannhard.ch.
        </p>
        <p>
          Hosting/Processoren: Vercel (Standard), optional Schweizer Hosting für Datenresidenz. Drittlandübermittlungen nur
          mit geeigneten Garantien.
        </p>
        <p>Cookies: Notwendig, Analyse, Marketing. Einstellungen können jederzeit angepasst werden.</p>
      </div>
    </PageShell>
  );
}
