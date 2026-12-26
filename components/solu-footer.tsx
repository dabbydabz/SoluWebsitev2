import Image from "next/image"
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/app-links"

export function SoluFooter() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-12">
          {/* Logo + tagline */}
          <div className="space-y-3">
            <Image
              src="/images/solu-logo-full.png"
              alt="Solu"
              width={120}
              height={40}
              className="h-10 w-auto object-contain"
            />
            <p className="text-white/40 text-sm font-light">live in sync with your cycle.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {[
              { label: "Why Solu", href: "/#why-solu" },
              { label: "Our Story", href: "/our-story" },
              { label: "Health Blog", href: "/blog" },
              { label: "Early Access", href: "/early-access" },
              { label: "FAQ", href: "/#faq" },
              { label: "Help Centre", href: "/help" },
              { label: "Careers", href: "/careers" },
              { label: "For You", href: "/#for-you" },
              { label: "Privacy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
              { label: "Delete Account", href: "/delete-account" },
              { label: "Contact", href: "/contact" },
              // Seasonal: drops out on the first deploy after the Dubai Fitness Challenge ends (Nov 29, 2026)
              ...(new Date() < new Date("2026-11-30T00:00:00+04:00")
                ? [{ label: "DFC Cycle Planner", href: "/dfc" }]
                : []),
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/50 text-sm hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Store listings + social */}
          <div className="flex flex-wrap items-center gap-4">
            {[
              { label: "App Store", href: APP_STORE_URL },
              { label: "Google Play", href: GOOGLE_PLAY_URL },
              { label: "Instagram", href: "https://www.instagram.com/solu.ae" },
              { label: "TikTok", href: "https://www.tiktok.com/@solu.ae" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 text-xs hover:text-white/80 transition-colors uppercase tracking-wider"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© {new Date().getFullYear()} Solu. All rights reserved.</p>
          <p className="text-white/20 text-xs">Made with 🧡 for women everywhere.</p>
        </div>
      </div>
    </footer>
  )
}
