import type { Metadata } from "next"

const OG_IMAGE = "https://www.solu.ae/opengraph-image"

// Next.js replaces openGraph and twitter wholesale rather than merging them, so a
// help page that omits either one inherits the homepage's title, URL or no image.
export function helpMetadata({ title, description, url }: { title: string; description: string; url: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Solu",
      type: "website",
      locale: "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Solu: Women's health, fitness & wellness in sync with your cycle" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  }
}
