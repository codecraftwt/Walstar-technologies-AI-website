import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getLandingData, getPopupFormSettings, getSiteSetting, getStrapiMediaUrl } from "@/lib/strapi";
import { PopupSettingsProvider } from "@/components/common/PopupSettingsContext";
import "./globals.css";

const DEFAULT_FAVICON =
  "https://strapicrm.walstartechnologies.com/uploads/favicon_f31ff945db.png";

async function getCachedFaviconUrl(): Promise<string> {
  "use cache";
  const { data: siteSetting } = await getSiteSetting();
  return getStrapiMediaUrl(siteSetting?.favicon?.url) || DEFAULT_FAVICON;
}

async function getCachedPopupFormSettings() {
  "use cache";
  const [{ data }, landing] = await Promise.all([
    getPopupFormSettings(),
    getLandingData(),
  ]);
  return {
    settings: data,
    services: (landing.data.services || [])
      .map((s) => ({
        title: (s.title || (s as { name?: string }).name || '').trim(),
        slug: (s.slug || '').trim(),
      }))
      .filter((s) => s.title && s.slug),
    products: (landing.data.products || [])
      .map((p) => ({
        title: ((p as { title?: string }).title || p.name || '').trim(),
        slug: (p.slug || '').trim(),
      }))
      .filter((p) => p.title && p.slug),
    industries: (landing.data.industries || [])
      .map((i) => ({
        title: (i.title || (i as { name?: string }).name || '').trim(),
        slug: (i.slug || '').trim(),
      }))
      .filter((i) => i.title && i.slug),
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const faviconUrl = await getCachedFaviconUrl();

  const title = "Walstar Technologies | AI, Automation & Software";
  const description =
    "We combine AI, intelligent automation, and modern software engineering to help brands innovate faster and scale with confidence.";

  return {
    title,
    description,
    openGraph: {
      siteName: "Walstar Technologies",
      type: "website",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
      apple: faviconUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const popupData = await getCachedPopupFormSettings();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <PopupSettingsProvider
          settings={popupData.settings}
          initialServices={popupData.services}
          initialProducts={popupData.products}
          initialIndustries={popupData.industries}
        >
          {children}
        </PopupSettingsProvider>
      </body>
    </html>
  );
}
