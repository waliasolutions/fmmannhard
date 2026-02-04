'use client';

import { useEffect, useState } from 'react';
import { ConsentState, getStoredConsent } from './consent-banner';

const STORAGE_KEY = 'mannhard-consent';

export function CookieSettingsModal() {
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useState<ConsentState>(getStoredConsent());

  useEffect(() => {
    const handler = (event: Event) => {
      if (event instanceof CustomEvent && event.detail === 'open-cookie-settings') {
        setConsent(getStoredConsent());
        setOpen(true);
      }
    };
    window.addEventListener('cookie-settings', handler);
    return () => window.removeEventListener('cookie-settings', handler);
  }, []);

  const save = () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-brand-secondary p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Cookie-Einstellungen</h2>
          <button type="button" className="text-sm" onClick={() => setOpen(false)}>
            Schliessen
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm text-text-secondary">
          <label className="flex items-center justify-between gap-4">
            <span>Notwendig</span>
            <input type="checkbox" checked disabled className="h-4 w-4" />
          </label>
          <label className="flex items-center justify-between gap-4">
            <span>Analyse</span>
            <input
              type="checkbox"
              checked={consent.analytics}
              onChange={(event) => setConsent({ ...consent, analytics: event.target.checked })}
              className="h-4 w-4"
            />
          </label>
          <label className="flex items-center justify-between gap-4">
            <span>Marketing</span>
            <input
              type="checkbox"
              checked={consent.marketing}
              onChange={(event) => setConsent({ ...consent, marketing: event.target.checked })}
              className="h-4 w-4"
            />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={save}
            className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
          >
            Speichern
          </button>
        </div>
      </div>
    </div>
  );
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cookie-settings', { detail: 'open-cookie-settings' }));
  }
}
