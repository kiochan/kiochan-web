import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider, Localized } from "@/components/language-provider";
import { NavigationProgress } from "@/components/navigation-progress";
import { PageViewCounter } from "@/components/page-view-counter";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/content/site";
import { homeTitle, siteOrigin } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: homeTitle,
    template: "%s — Kiochan",
  },
  description: profile.description,
  robots: { "max-image-preview": "large" },
  icons: {
    icon: { url: "/favicon-k-dot.png", type: "image/png", sizes: "96x96" },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <NavigationProgress>
              <PageViewCounter origin={siteOrigin} />
              <ScrollReveal />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-surface focus:p-4"
              >
                <Localized text="Skip to content" />{" "}
              </a>
              <div className="flex min-h-dvh flex-col">
                <SiteHeader />
                <main id="main-content" className="flex-1" tabIndex={-1}>
                  {children}
                </main>
                <SiteFooter />
              </div>
            </NavigationProgress>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
