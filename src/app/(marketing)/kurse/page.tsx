import Link from 'next/link';
import { PageShell } from '@/components/page-shell';

export const metadata = {
  title: 'Kurse',
  description: 'Praxisnahe Kurse und Workshops mit klaren Lernzielen.'
};

export default function KursePage() {
  return (
    <PageShell
      title="Kurse"
      description="Praxisnahe Trainings – online oder vor Ort. Fallback (zu prüfen)."
    >
      <div className="grid gap-6">
        <article className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
          <h2 className="text-xl font-semibold">Kursbeispiel: Grundlagen</h2>
          <p className="mt-2 text-sm text-text-secondary">Datum: 12. Oktober 2024 · Ort: Zürich · Preis: CHF 480.-</p>
          <p className="mt-4 text-sm text-text-secondary">
            Überblick über die wichtigsten Themen mit Praxisanteil. Fallback (zu prüfen).
          </p>
          <Link
            href="#"
            className="mt-4 inline-flex rounded-full border border-brand-border px-4 py-2 text-sm font-semibold"
          >
            Kursdetails
          </Link>
        </article>
      </div>
    </PageShell>
  );
}
