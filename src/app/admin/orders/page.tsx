export default function OrdersAdminPage() {
  return (
    <section className="rounded-2xl border border-brand-border bg-brand-secondary p-6">
      <h2 className="text-xl font-semibold">Bestellungen</h2>
      <p className="mt-2 text-sm text-text-secondary">Nur lesend. Fallback (zu prüfen).</p>
      <div className="mt-4 overflow-hidden rounded-xl border border-brand-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-muted text-text-secondary">
            <tr>
              <th className="px-4 py-3">Bestellung</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Datum</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-4 py-3">#0001</td>
              <td className="px-4 py-3">Bezahlt</td>
              <td className="px-4 py-3">CHF 240.-</td>
              <td className="px-4 py-3">01.02.2024</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
