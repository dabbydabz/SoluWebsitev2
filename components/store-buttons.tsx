import type { ReactNode } from "react"
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/app-links"

const BUTTONS = [
  {
    href: APP_STORE_URL,
    subtitle: "Download on the",
    title: "App Store",
    icon: (
      <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
  {
    href: GOOGLE_PLAY_URL,
    subtitle: "Get it on",
    title: "Google Play",
    icon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
      </svg>
    ),
  },
]

// Store download buttons. "light" = white buttons for dark pages.
// appStoreNote: optional small line shown under the App Store button.
export function StoreButtons({ variant = "light", appStoreNote }: { variant?: "light" | "dark"; appStoreNote?: ReactNode }) {
  const style =
    variant === "light"
      ? "bg-white text-[#0D0D0D] hover:bg-white/90"
      : "bg-[#0D0D0D] text-white hover:bg-black"
  const sub = variant === "light" ? "text-[#0D0D0D]/55" : "text-white/60"
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-center gap-3 w-full max-w-[300px] sm:max-w-none mx-auto">
      {BUTTONS.map((btn) => (
        <div key={btn.title} className="flex flex-col items-stretch sm:items-center">
        <a
          href={btn.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${btn.subtitle} ${btn.title}`}
          className={`flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl hover:-translate-y-0.5 transition-all shadow-lg sm:min-w-[190px] ${style}`}
        >
          {btn.icon}
          <span className="text-left">
            <span className={`block text-[10px] leading-none mb-1 font-medium ${sub}`}>{btn.subtitle}</span>
            <span className="block text-[17px] font-bold leading-none">{btn.title}</span>
          </span>
        </a>
        {btn.href === APP_STORE_URL && appStoreNote && (
          <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#3A3A3C]/80">
            <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span>{appStoreNote}</span>
          </div>
        )}
        </div>
      ))}
    </div>
  )
}
