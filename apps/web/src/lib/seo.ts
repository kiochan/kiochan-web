import type { Metadata } from "next";
import { profile } from "@/content/site";
import { type ReportLocale, reportLocales } from "@/lib/report-locale";

export const siteOrigin = "https://kiochan.one";
export const homeTitle =
  "Kiochan — Software, Browser Experiments & Social Observations";

export const publicUrl = (path: string) => new URL(path, siteOrigin).href;
export const projectPath = (slug: string) => `/projects/${slug}`;
export const labPath = (slug: string) => `/lab/${slug}`;

const socialImage = {
  url: "/social/kiochan.png",
  width: 1200,
  height: 630,
  alt: "Kiochan — Projects, experiments & tools",
};

export type EditionPath = (locale: ReportLocale) => string;

const graphLocales: Record<ReportLocale, string> = {
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
  de: "de_DE",
  ko: "ko_KR",
};

export function languageAlternates(pathFor: EditionPath) {
  const languages: Record<string, string> = {};
  for (const locale of reportLocales) {
    languages[locale] = publicUrl(pathFor(locale));
  }
  languages["x-default"] = languages.en;
  return languages;
}

export function pageMetadata({
  path,
  title,
  description,
  image = socialImage,
  type = "website",
  edition,
}: {
  path: string;
  title?: string;
  description: string;
  image?: typeof socialImage;
  type?: "website" | "article";
  edition?: { locale: ReportLocale; pathFor: EditionPath };
}): Metadata {
  const url = publicUrl(path);
  const socialTitle = title ? `${title} — ${profile.name}` : homeTitle;
  const images = [{ ...image, url: publicUrl(image.url) }];
  return {
    title: { absolute: socialTitle },
    description,
    alternates: {
      canonical: url,
      languages: edition && languageAlternates(edition.pathFor),
    },
    openGraph: {
      type,
      siteName: profile.name,
      locale: graphLocales[edition?.locale ?? "en"],
      alternateLocale:
        edition &&
        reportLocales
          .filter((code) => code !== edition.locale)
          .map((code) => graphLocales[code]),
      title: socialTitle,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}

export const websiteId = publicUrl("/#website");
export const personId = publicUrl("/about#kiochan");

type PageReference = { name: string; path: string };

function breadcrumbId(path: string) {
  return publicUrl(`${path}#breadcrumb`);
}

export function pageNode(
  page: PageReference & {
    description?: string;
    inLanguage?: ReportLocale | readonly ReportLocale[];
  },
  type:
    | "WebPage"
    | "CollectionPage"
    | "ContactPage"
    | "ProfilePage" = "WebPage",
) {
  const url = publicUrl(page.path);
  return {
    "@type": type,
    "@id": url,
    url,
    name: page.name,
    description: page.description,
    inLanguage: page.inLanguage ?? "en",
    isPartOf: { "@id": websiteId },
    breadcrumb:
      page.path === "/" ? undefined : { "@id": breadcrumbId(page.path) },
  };
}

export function articleNodes({
  name,
  description,
  locale,
  pathFor,
  image,
}: {
  name: string;
  description: string;
  locale: ReportLocale;
  pathFor: EditionPath;
  image?: string;
}) {
  const path = pathFor(locale);
  const page = pageNode({ name, description, path, inLanguage: locale });
  const id = `${page.url}#article`;
  return [
    { ...page, mainEntity: { "@id": id } },
    {
      "@type": "Article",
      "@id": id,
      url: page.url,
      headline: name,
      description,
      inLanguage: locale,
      image: image && publicUrl(image),
      mainEntityOfPage: { "@id": page.url },
      publisher: { "@type": "Person", "@id": personId, name: profile.name },
      translationOfWork:
        locale === "en"
          ? undefined
          : {
              "@id": publicUrl(`${pathFor("en")}#article`),
            },
    },
  ];
}

export function collectionNode(
  page: PageReference & { description: string },
  items: PageReference[],
) {
  return {
    ...pageNode(page, "CollectionPage"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map(({ name, path }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        url: publicUrl(path),
      })),
    },
  };
}

export function breadcrumb(...pages: PageReference[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(pages[pages.length - 1].path),
    itemListElement: pages.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: publicUrl(path),
    })),
  };
}
