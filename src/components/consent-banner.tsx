'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mannhard-consent';

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

const defaultConsent: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false
};

export function getStoredConsent(): ConsentState {
  if (typeof window === 'undefined') {
    return defaultConsent;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return defaultConsent;
  }
  try {
    const parsed = JSON.parse(stored) as ConsentState;
    return { ...defaultConsent, ...parsed };
  } catch {
    return defaultConsent;
  }
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useState<ConsentState>(defaultConsent);

  useEffect(() => {
    const stored = getStoredConsent();
    setConsent(stored);
    setOpen(!window.localStorage.getItem(STORAGE_KEY));
  }, []);

  const updateStorage = (next: ConsentState) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setConsent(next);
  };

  const acceptAll = () => {
    updateStorage({ necessary: true, analytics: true, marketing: true });
    setOpen(false);
  };

  const acceptNecessary = () => {
    updateStorage({ necessary: true, analytics: false, marketing: false });
    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-brand-border bg-brand-secondary p-6 shadow-lg tablet:left-6 tablet:right-auto tablet:max-w-lg">
      <h2 className="text-base font-semibold">Cookie-Einstellungen</h2>
      <p className="mt-2 text-sm text-text-secondary">
        Wir verwenden Cookies, um die Website zuverlässig zu betreiben und – falls Sie zustimmen – zur Analyse und
        Marketingzwecken. Sie können Ihre Auswahl jederzeit anpassen.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={acceptNecessary}
          className="rounded-full border border-brand-border px-4 py-2 text-sm"
        >
          Nur notwendig
        </button>
        <button
          type="button"
          onClick={acceptAll}
          className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-text-inverted"
        >
          Alle akzeptieren
        </button>
      </div>
    </div>
  );
}
