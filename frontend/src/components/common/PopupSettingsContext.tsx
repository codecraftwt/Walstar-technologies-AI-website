'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { PopupFormSettings } from '@/types/strapi';

const PopupSettingsContext = createContext<PopupFormSettings | null>(null);

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL?.replace(/\/+$/, '') ||
  'https://strapicrm.walstartechnologies.com';

export function PopupSettingsProvider({
  settings,
  children,
}: {
  settings: PopupFormSettings | null;
  children: ReactNode;
}) {
  const [liveSettings, setLiveSettings] = useState<PopupFormSettings | null>(
    settings
  );

  useEffect(() => {
    let active = true;
    fetch(`${STRAPI_URL}/api/popup-form-setting?populate=*`, {
      cache: 'no-store',
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.data) {
          setLiveSettings(json.data as PopupFormSettings);
        }
      })
      .catch(() => {
        // Keep initial server-provided settings on network error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PopupSettingsContext.Provider value={liveSettings}>
      {children}
    </PopupSettingsContext.Provider>
  );
}

export function usePopupSettings(): PopupFormSettings | null {
  return useContext(PopupSettingsContext);
}
