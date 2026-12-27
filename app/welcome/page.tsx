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
    <span className="w-5 h-5 rounded-full bg-[#F7941D]/15 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" aria-hidden="true">
        <path d="M2 5.2l1.9 1.9 4-4.3" fill="none" stroke="#F7941D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export default function WelcomePage() {
  return (
    <div className="relative min-h-screen bg-[#FBE9E4] overflow-hidden">

      {/* Gradient blobs, same as the early-access page */}
      <div className="absolute w-[600px] h-[500px] rounded-full bg-[#F4A88A] blur-[100px] -top-[200px] -left-[100px] opacity-60 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#B48AE8] blur-[100px] -top-[150px] -right-[50px] opacity-50 pointer-events-none" />
      <div className="absolute w-[600px] h-[500px] rounded-full bg-[#F3B48C] blur-[100px] bottom-0 right-0 opacity-60 pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center min-h-screen px-6 pt-10 pb-16 sm:pt-14 text-center">

        {/* Logo */}
        <Link href="/" className="inline-block">
          <img src="/images/solu-logo-full.png" alt="Solu" className="h-16 w-auto object-contain mx-auto" />
        </Link>

        {/* Heading */}
        <div className="mt-10 sm:mt-14 w-full max-w-xl">
          <div className="inline-flex items-center gap-2 border border-[#F7941D]/60 text-[#F7941D] text-sm font-semibold px-5 py-2 rounded-full select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D]" />
            Solu+ is active
          </div>
          <h1 className="mt-5 font-black text-gray-900 leading-[1.1] tracking-tight whitespace-nowrap text-[9.5vw] sm:text-6xl">
            Welcome to <span className="font-light text-[1.1em]">Solu+</span>
          </h1>
          <p className="mt-4 text-[#3A3A3C] text-base leading-relaxed max-w-[340px] mx-auto">
            Download Solu and sign in with the email you used at checkout. <span className="font-semibold">Your membership is already there.</span>
          </p>
        </div>

        {/* Store buttons */}
        <div className="mt-8 w-full">
          <StoreButtons variant="dark" />
        </div>

        {/* Unlocked card, same card style as the early-access form */}
        <div className="mt-10 w-full max-w-sm bg-white/80 border border-gray-200/80 rounded-2xl px-6 py-6 shadow-lg backdrop-blur-md text-left">
          <div className="flex items-center justify-between">
            <p className="text-[17px] font-bold text-gray-900">Now unlocked</p>
            <span className="text-[11px] font-semibold bg-[#B48AE8]/15 text-[#7B4FB8] px-3 py-1.5 rounded-full">Solu+</span>
          </div>
          <ul className="mt-4 space-y-3">
            {UNLOCKED.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[15px] text-[#2C2C2E]">
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <p className="mt-10 text-[#3A3A3C]/70 text-sm">
          Need a hand?{" "}
          <a href="mailto:hello@solu.ae" className="text-gray-900 font-semibold underline underline-offset-4 hover:text-[#F7941D]">
            hello@solu.ae
          </a>
        </p>

        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-2 text-[#3A3A3C]/60 text-sm font-medium hover:text-gray-900 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to solu.ae
        </Link>

      </main>
    </div>
  )
}
