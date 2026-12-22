"use client"

export const APP_STORE_URL   = "https://apps.apple.com/ae/app/solu-womens-wellness-cycle/id6844181669"
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.solu.solumobile"

const STORE_BUTTONS = [
  {
    href: APP_STORE_URL,
    subtitle: "Download on the",
    title: "App Store",
    icon: (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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

export function SignupSuccess({ whatsappOptIn, headingLevel = "h2" }: { whatsappOptIn: boolean; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
        </svg>
      </div>
      <Heading className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Founding member, unlocked.</Heading>
      <p className="text-gray-700 text-base font-semibold mb-5">Download Solu now.</p>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xs sm:max-w-none">
        {STORE_BUTTONS.map((btn) => (
          <a
            key={btn.title}
            href={btn.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${btn.subtitle} ${btn.title}`}
            className="flex items-center justify-center gap-3 bg-[#0D0D0D] text-white px-6 py-3 rounded-2xl hover:bg-black hover:-translate-y-0.5 transition-all shadow-lg sm:min-w-[180px]"
          >
            {btn.icon}
            <span className="text-left">
              <span className="block text-[10px] text-white/60 leading-none mb-1 font-medium">{btn.subtitle}</span>
              <span className="block text-base font-bold leading-none">{btn.title}</span>
            </span>
          </a>
        ))}
      </div>

      <p className="text-gray-500 text-sm mt-6">
        {whatsappOptIn
          ? "Check WhatsApp for your welcome message."
          : "Check your inbox for your welcome message."}
      </p>
    </div>
  )
}
