import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

async function loginAction(formData: FormData) {
  'use server';
  const password = formData.get('password');
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || password !== adminPassword) {
    return { error: 'Passwort ungültig.' };
  }

  cookies().set('admin_session', 'active', {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/'
  });

  redirect('/admin');
}

export default function AdminLoginPage() {
  return (
    <div className="section-spacing">
      <div className="container-shell max-w-md">
        <h1 className="text-2xl font-semibold">Admin Login</h1>
        <form action={loginAction} className="mt-6 grid gap-4 rounded-2xl border border-brand-border p-6">
          <label className="grid gap-2 text-sm">
            Passwort
            <input className="rounded-lg border border-brand-border px-3 py-2" name="password" type="password" />
          </label>
          <button
            type="submit"
            className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
          >
            Einloggen
          </button>
          <p className="text-xs text-text-secondary">Passwort wird über ADMIN_PASSWORD gesetzt.</p>
        </form>
      </div>
    </div>
  );
}
