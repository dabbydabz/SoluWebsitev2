import Link from "next/link"
import type { Metadata } from "next"
import { StoreButtons } from "@/components/store-buttons"

export const metadata: Metadata = {
  title: "Welcome to Solu+ | Solu",
  description: "Your Solu+ membership is active. Download Solu to get started.",
  robots: { index: false, follow: false },
}

const UNLOCKED = [
  "Insights for every phase of your cycle",
  "Your weekly phase forecast",
  "A monthly cycle report",
  "Member pricing on Hangouts",
]

function Check() {
  return (
    <span className="w-5 h-5 rounded-full bg-white/80 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" aria-hidden="true">
        <path d="M2 5.2l1.9 1.9 4-4.3" fill="none" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-[#0D0D0D] flex flex-col items-center px-6 pt-12 pb-16 sm:pt-16 relative overflow-hidden">

      {/* Background glows */}
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] bg-[#FC7B00] opacity-[0.14] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[62%] left-1/2 -translate-x-1/2 w-[420px] h-[320px] bg-[#B48AE8] opacity-[0.10] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-md sm:max-w-xl w-full text-center">

        {/* Logo */}
        <Link href="/" className="inline-block">
          <img src="/images/solu-logo-full.png" alt="Solu" className="h-16 w-auto object-contain mx-auto" />
        </Link>

        {/* Heading */}
        <div className="mt-12 sm:mt-14">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#FC7B00] bg-[#FC7B00]/10 border border-[#FC7B00]/25 px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FC7B00]" />
            Solu+ is active
          </span>
          <h1 className="mt-6 text-[44px] sm:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
            Welcome to <span className="text-[#FC7B00]">Solu+</span>
          </h1>
          <p className="mt-5 text-white/60 text-[17px] leading-relaxed max-w-[340px] mx-auto">
            Download Solu and sign in with the email you used at checkout. Your membership is already there.
          </p>
        </div>

        {/* Store buttons */}
        <div className="mt-9">
          <StoreButtons variant="light" />
        </div>

        {/* Unlocked card, styled like the Solu+ pricing card */}
        <div className="mt-12 max-w-md mx-auto bg-white rounded-[28px] p-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.5)] text-left">
          <div
            className="rounded-[20px] bg-[#FBE9E4] p-6 relative overflow-hidden"
            style={{ transform: "translateZ(0)", isolation: "isolate", WebkitMaskImage: "-webkit-radial-gradient(white, black)" } as React.CSSProperties}
          >
            <div className="absolute w-[220px] h-[180px] rounded-full bg-[#F4A88A] blur-[40px] -top-[70px] left-[90px] opacity-[0.85] pointer-events-none" />
            <div className="absolute w-[180px] h-[180px] rounded-full bg-[#B48AE8] blur-[40px] -top-[50px] -right-[40px] opacity-[0.90] pointer-events-none" />
            <div className="absolute w-[200px] h-[160px] rounded-full bg-[#F3B48C] blur-[40px] -bottom-[80px] -right-[30px] opacity-[0.85] pointer-events-none" />

            <div className="relative flex items-center justify-between">
              <div className="text-[18px] font-semibold text-[#1A1A1A]">Now unlocked</div>
              <span className="text-[11px] font-semibold bg-white/75 text-[#7B4FB8] px-3 py-1.5 rounded-full">Solu+</span>
            </div>
            <ul className="relative mt-5 space-y-3.5">
              {UNLOCKED.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-[#2C2C2E]">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Help */}
        <p className="mt-10 text-white/40 text-sm">
          Need a hand?{" "}
          <a href="mailto:hello@solu.ae" className="text-white/70 underline underline-offset-4 hover:text-white">
            hello@solu.ae
          </a>
        </p>

        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 text-white/40 text-sm font-medium hover:text-white/70 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to solu.ae
        </Link>

      </div>
    </main>
  )
}
