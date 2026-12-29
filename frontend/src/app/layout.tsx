import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getPopupFormSettings, getSiteSetting, getStrapiMediaUrl } from "@/lib/strapi";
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
  const { data } = await getPopupFormSettings();
  return data;
}

export async function generateMetadata(): Promise<Metadata> {
  const faviconUrl = await getCachedFaviconUrl();

  return {
    title: "Walstar Technologies | AI, Automation & Software",
    description:
      "We combine artificial intelligence, intelligent automation, and modern software engineering to help brands work smarter, innovate faster, and scale with confidence.",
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
  const popupSettings = await getCachedPopupFormSettings();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <PopupSettingsProvider settings={popupSettings}>
          {children}
        </PopupSettingsProvider>
      </body>
    </html>
  );
}
