import type { Metadata } from "next"

const title = "Solu Early Access: Founding Member Pricing | Solu"
const description =
  "Join Solu early access. The first 300 founding members get Solu+ at AED 149.99/year, locked in for as long as your subscription stays active."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.solu.ae/early-access",
  },
  openGraph: {
    title,
    description,
    url: "https://www.solu.ae/early-access",
    siteName: "Solu",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://www.solu.ae/opengraph-image", width: 1200, height: 630, alt: "Solu: Women's health, fitness & wellness in sync with your cycle" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.solu.ae/opengraph-image"],
  },
}

export default function EarlyAccessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
