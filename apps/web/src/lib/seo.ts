import type { Metadata } from "next";
import { profile } from "@/content/site";

export const siteOrigin = "https://kiochan.one";
export const homeTitle = "Kiochan — Projects, experiments & tools";

export const publicUrl = (path: string) => new URL(path, siteOrigin).href;
export const projectPath = (slug: string) => `/projects/${slug}`;
export const labPath = (slug: string) => `/lab/${slug}`;

const socialImage = {
  url: "/social/kiochan-share.jpg",
  width: 1200,
  height: 630,
  alt: homeTitle,
};

export function pageMetadata({
  path,
  title,
  description,
  image = socialImage,
}: {
  path: string;
  title?: string;
  description: string;
  image?: typeof socialImage;
}): Metadata {
  const url = publicUrl(path);
  const socialTitle = title ? `${title} — ${profile.name}` : homeTitle;
  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: "en_US",
      title: socialTitle,
      description,
      url,
      images: [{ ...image, url: publicUrl(image.url) }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ ...image, url: publicUrl(image.url) }],
    },
  };
}

export const websiteId = publicUrl("/#website");
export const personId = publicUrl("/about#kiochan");

export function breadcrumb(...pages: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: profile.name, path: "/" }, ...pages].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: publicUrl(path),
      }),
    ),
  };
}
