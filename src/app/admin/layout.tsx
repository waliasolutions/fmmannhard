import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-surface">
      <div className="container-shell flex flex-col gap-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">Admin</h1>
          <nav className="flex flex-wrap gap-4 text-sm">
            <Link href="/admin">Übersicht</Link>
            <Link href="/admin/content">Inhalte</Link>
            <Link href="/admin/kurse">Kurse</Link>
            <Link href="/admin/produkte">Produkte</Link>
            <Link href="/admin/orders">Bestellungen</Link>
            <Link href="/admin/settings">Einstellungen</Link>
          </nav>
        </div>
        {children}
      </div>
    </div>
  );
}
