'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { PopupFormSettings } from '@/types/strapi';

const PopupSettingsContext = createContext<PopupFormSettings | null>(null);

export function PopupSettingsProvider({
  settings,
  children,
}: {
  settings: PopupFormSettings | null;
  children: ReactNode;
}) {
  return (
    <PopupSettingsContext.Provider value={settings}>
      {children}
    </PopupSettingsContext.Provider>
  );
}

export function usePopupSettings(): PopupFormSettings | null {
  return useContext(PopupSettingsContext);
}
