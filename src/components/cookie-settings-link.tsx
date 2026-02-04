'use client';

import { openCookieSettings } from './cookie-settings';

export function CookieSettingsLink() {
  return (
    <button type="button" onClick={openCookieSettings} className="hover:text-brand-accent">
      Cookie-Einstellungen
    </button>
  );
}
