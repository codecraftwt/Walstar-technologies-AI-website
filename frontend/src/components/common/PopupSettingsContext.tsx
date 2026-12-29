'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { PopupFormSettings } from '@/types/strapi';

export interface PopupCollectionItem {
  title: string;
  slug: string;
}

export interface PopupContextValue {
  settings: PopupFormSettings | null;
  services: PopupCollectionItem[];
  products: PopupCollectionItem[];
  industries: PopupCollectionItem[];
}

const PopupSettingsContext = createContext<PopupContextValue>({
  settings: null,
  services: [],
  products: [],
  industries: [],
});

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL?.replace(/\/+$/, '') ||
  'https://strapicrm.walstartechnologies.com';

function toCollectionItems(json: unknown): PopupCollectionItem[] {
  const rows = (json as { data?: Array<{ title?: string; slug?: string }> })?.data;
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((r) => typeof r?.title === 'string' && typeof r?.slug === 'string')
    .map((r) => ({ title: r.title!.trim(), slug: r.slug!.trim() }));
}

export function PopupSettingsProvider({
  settings,
  initialServices = [],
  initialProducts = [],
  initialIndustries = [],
  children,
}: {
  settings: PopupFormSettings | null;
  initialServices?: PopupCollectionItem[];
  initialProducts?: PopupCollectionItem[];
  initialIndustries?: PopupCollectionItem[];
  children: ReactNode;
}) {
  const [liveSettings, setLiveSettings] = useState<PopupFormSettings | null>(
    settings
  );
  const [services, setServices] = useState<PopupCollectionItem[]>(initialServices);
  const [products, setProducts] = useState<PopupCollectionItem[]>(initialProducts);
  const [industries, setIndustries] = useState<PopupCollectionItem[]>(initialIndustries);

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
      .catch(() => {});

    fetch(
      `${STRAPI_URL}/api/services?fields[0]=title&fields[1]=slug&sort=createdAt:asc&pagination[pageSize]=100`,
      { cache: 'no-store' }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active) {
          const items = toCollectionItems(json);
          if (items.length > 0) setServices(items);
        }
      })
      .catch(() => {});

    fetch(
      `${STRAPI_URL}/api/products?fields[0]=title&fields[1]=slug&sort=createdAt:asc&pagination[pageSize]=100`,
      { cache: 'no-store' }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active) {
          const items = toCollectionItems(json);
          if (items.length > 0) setProducts(items);
        }
      })
      .catch(() => {});

    fetch(
      `${STRAPI_URL}/api/industries?fields[0]=title&fields[1]=slug&sort=createdAt:asc&pagination[pageSize]=100`,
      { cache: 'no-store' }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active) {
          const items = toCollectionItems(json);
          if (items.length > 0) setIndustries(items);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <PopupSettingsContext.Provider
      value={{ settings: liveSettings, services, products, industries }}
    >
      {children}
    </PopupSettingsContext.Provider>
  );
}

export function usePopupSettings(): PopupFormSettings | null {
  return useContext(PopupSettingsContext).settings;
}

export function usePopupCollections(): Omit<PopupContextValue, 'settings'> {
  const { services, products, industries } = useContext(PopupSettingsContext);
  return { services, products, industries };
}
