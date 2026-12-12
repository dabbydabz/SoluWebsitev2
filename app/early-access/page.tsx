"use client"
import { useEffect, useState } from "react"
import { SoluHeader } from "@/components/solu-header"
import { SoluFooter } from "@/components/solu-footer"

const COUNT_KEY   = "solu_waitlist_count"
const START_COUNT = 99
const MAX_COUNT   = 300

function readCount(): number {
  try { const v = localStorage.getItem(COUNT_KEY); return v ? parseInt(v, 10) : START_COUNT } catch { return START_COUNT }
}
function bumpCount(): number {
  try {
    const next = Math.min(readCount() + 1, MAX_COUNT)
    localStorage.setItem(COUNT_KEY, String(next))
    return next
  } catch { return START_COUNT + 1 }
}

const CONFETTI_PARTICLES = [
  { emoji: "🎉", left: "4%",  top: "15%", delay: "0s",    dur: "2.4s", dir: "up"   },
  { emoji: "✨", left: "12%", top: "70%", delay: "0.1s",  dur: "2.1s", dir: "down" },
  { emoji: "🌸", left: "22%", top: "10%", delay: "0.2s",  dur: "2.6s", dir: "up"   },
  { emoji: "💜", left: "33%", top: "80%", delay: "0.05s", dur: "2.2s", dir: "down" },
  { emoji: "🧡", left: "44%", top: "8%",  delay: "0.3s",  dur: "2.5s", dir: "up"   },
  { emoji: "🎊", left: "55%", top: "75%", delay: "0.15s", dur: "2.0s", dir: "down" },
  { emoji: "💫", left: "64%", top: "12%", delay: "0.4s",  dur: "2.7s", dir: "up"   },
  { emoji: "✨", left: "74%", top: "65%", delay: "0.1s",  dur: "2.3s", dir: "down" },
  { emoji: "🎉", left: "83%", top: "20%", delay: "0.25s", dur: "2.4s", dir: "up"   },
  { emoji: "🌸", left: "91%", top: "55%", delay: "0.35s", dur: "2.1s", dir: "down" },
  { emoji: "💜", left: "8%",  top: "45%", delay: "0.5s",  dur: "2.8s", dir: "up"   },
  { emoji: "🧡", left: "50%", top: "88%", delay: "0.2s",  dur: "2.2s", dir: "down" },
  { emoji: "💫", left: "78%", top: "40%", delay: "0.45s", dur: "2.5s", dir: "up"   },
  { emoji: "🎊", left: "28%", top: "90%", delay: "0.6s",  dur: "2.0s", dir: "down" },
  { emoji: "✨", left: "68%", top: "5%",  delay: "0.3s",  dur: "2.3s", dir: "up"   },
  { emoji: "🎉", left: "38%", top: "50%", delay: "0.1s",  dur: "2.6s", dir: "down" },
  { emoji: "🌸", left: "58%", top: "30%", delay: "0.4s",  dur: "2.2s", dir: "up"   },
  { emoji: "💜", left: "88%", top: "85%", delay: "0.15s", dur: "2.4s", dir: "down" },
  { emoji: "🧡", left: "18%", top: "35%", delay: "0.55s", dur: "2.1s", dir: "up"   },
  { emoji: "🎊", left: "96%", top: "25%", delay: "0.2s",  dur: "2.7s", dir: "up"   },
]

export default function EarlyAccessPage() {
  const [celebPhase, setCelebPhase]   = useState<"counting" | "live" | "done">("counting")
  const [countdownNum, setCountdownNum] = useState(3)
  const [showConfetti, setShowConfetti] = useState(false)
  const [fieldsOpen, setFieldsOpen]   = useState(false)
  const [name, setName]               = useState("")
  const [email, setEmail]             = useState("")
  const [countryCode, setCountryCode] = useState("+971")
  const [phone, setPhone]             = useState("")
  const [whatsappOptIn, setWhatsappOptIn] = useState(false)
  const [state, setState]             = useState<"idle" | "loading" | "success" | "error">("idle")
  const [count, setCount]             = useState(START_COUNT)

  useEffect(() => { setCount(readCount()) }, [])

  useEffect(() => {
    const t1 = setTimeout(() => setCountdownNum(2), 1000)
    const t2 = setTimeout(() => setCountdownNum(1), 2000)
    const t3 = setTimeout(() => {
      setCelebPhase("live")
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
      setTimeout(() => setCelebPhase("done"), 3500)
    }, 3000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim()) return
    setState("loading")
    try {
      const whatsapp = `${countryCode}${phone.trim()}`
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), whatsapp, whatsappOptIn }),
      })
      if (res.ok) {
        setCount(bumpCount())
        setState("success")
      } else {
        setState("error")
      }
    } catch {
      setState("error")
    }
  }

  const spotsLeft = MAX_COUNT - count
  const showExact = spotsLeft <= 30
  const showFifty = !showExact && spotsLeft <= 50

  return (
    <div className="relative min-h-screen bg-[#FBE9E4] overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes floatUp {
          0%   { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-180px) scale(0.4) rotate(20deg); opacity: 0; }
        }
        @keyframes floatDown {
          0%   { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
          100% { transform: translateY(180px) scale(0.4) rotate(-20deg); opacity: 0; }
        }
        @keyframes countTick {
          0%   { transform: scale(0.6); opacity: 0; }
          15%  { transform: scale(1.1); opacity: 1; }
          75%  { transform: scale(1);   opacity: 1; }
          100% { transform: scale(0.8); opacity: 0; }
        }
        @keyframes fadeSlideIn {
          0%   { transform: translateY(16px); opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes fadeOut {
          0%   { opacity: 1; }
          100% { opacity: 0; }
        }
      `}} />

      {/* Confetti overlay */}
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          {CONFETTI_PARTICLES.map((p, i) => (
            <span
              key={i}
              className="absolute text-3xl sm:text-4xl"
              style={{
                left: p.left,
                top: p.top,
                animationName: p.dir === "up" ? "floatUp" : "floatDown",
                animationDuration: p.dur,
                animationDelay: p.delay,
                animationTimingFunction: "ease-out",
                animationFillMode: "both",
              }}
            >
              {p.emoji}
            </span>
          ))}
        </div>
      )}

      {/* Gradient blobs */}
      <div className="absolute w-[600px] h-[500px] rounded-full bg-[#F4A88A] blur-[100px] -top-[200px] -left-[100px] opacity-60 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[#B48AE8] blur-[100px] -top-[150px] -right-[50px] opacity-50 pointer-events-none" />
      <div className="absolute w-[600px] h-[500px] rounded-full bg-[#F3B48C] blur-[100px] bottom-0 right-0 opacity-60 pointer-events-none" />

      <SoluHeader />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-32 pb-24 text-center">
        {state === "success" ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
              <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Founding member, unlocked.</h1>
            <p className="text-gray-500 text-base">Watch your inbox. You&apos;re getting in before anyone else.</p>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center border border-[#F7941D]/60 text-[#F7941D] text-sm font-semibold px-5 py-2 rounded-full mb-5 pulse-pill select-none">
              Early access
            </div>

            <h1 className="font-black text-gray-900 leading-[1.15] tracking-tight mb-4">
              <span className="block whitespace-nowrap text-[7.5vw] sm:text-5xl lg:text-6xl">The <span className="text-[1.25em] font-light">biggest</span> upgrade</span>
              <span className="block whitespace-nowrap text-[7.5vw] sm:text-5xl lg:text-6xl">to women&apos;s wellness</span>
            </h1>

            <p className="text-[#3A3A3C] text-sm mb-1">
              Lock in your price{" "}
              <span className="font-black underline underline-offset-2">forever</span>*{" "}
              and get in before the public.
            </p>
            <p className="text-[#3A3A3C] text-sm font-semibold mb-8">
              300 founding members only.
            </p>

            {/* Countdown → Live → Done transition */}
            <div className="mb-8 h-20 flex items-center justify-center">
              {celebPhase === "counting" && (
                <span
                  key={countdownNum}
                  className="text-8xl sm:text-9xl font-black text-gray-900 tabular-nums"
                  style={{ animation: "countTick 1s ease-in-out forwards" }}
                >
                  {countdownNum}
                </span>
              )}
              {celebPhase === "live" && (
                <div style={{ animation: "fadeSlideIn 0.6s ease-out forwards" }}>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">
                    First Circle Access is Live 🎉
                  </p>
                </div>
              )}
            </div>

            {/* Form card */}
            <div className="w-full max-w-sm bg-white/80 border border-gray-200/80 rounded-2xl px-5 py-5 shadow-lg backdrop-blur-md">
              <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFieldsOpen(true)}
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#F7941D] transition-colors"
                />

                <div className={`space-y-2.5 overflow-hidden transition-all duration-300 ${fieldsOpen ? "max-h-56 opacity-100" : "max-h-0 opacity-0"}`}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    autoComplete="email"
                    inputMode="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#F7941D] transition-colors"
                  />
                  <div className="flex rounded-xl border border-gray-200 bg-white overflow-hidden focus-within:border-[#F7941D] transition-colors">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="shrink-0 bg-gray-50 border-r border-gray-200 text-sm text-gray-700 px-2 py-3 focus:outline-none cursor-pointer"
                      aria-label="Country code"
                    >
                      {[
                        ["🇦🇪", "+971", "UAE"],
                        ["🇸🇦", "+966", "Saudi Arabia"],
                        ["🇰🇼", "+965", "Kuwait"],
                        ["🇶🇦", "+974", "Qatar"],
                        ["🇧🇭", "+973", "Bahrain"],
                        ["🇴🇲", "+968", "Oman"],
                        ["🇪🇬", "+20",  "Egypt"],
                        ["🇯🇴", "+962", "Jordan"],
                        ["🇱🇧", "+961", "Lebanon"],
                        ["🇬🇧", "+44",  "UK"],
                        ["🇺🇸", "+1",   "USA"],
                        ["🇮🇳", "+91",  "India"],
                        ["🇵🇰", "+92",  "Pakistan"],
                        ["🇵🇭", "+63",  "Philippines"],
                      ].map(([flag, code, name]) => (
                        <option key={code} value={code}>{flag} {code} {name}</option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      placeholder="WhatsApp number"
                      required
                      autoComplete="tel-national"
                      inputMode="numeric"
                      className="flex-1 px-3 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-white"
                    />
                  </div>
                  <label className="flex items-start gap-2 px-1 text-left cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatsappOptIn}
                      onChange={(e) => setWhatsappOptIn(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 accent-[#F7941D] cursor-pointer"
                    />
                    <span className="text-xs text-gray-500">Send me Solu early access updates on WhatsApp</span>
                  </label>
                  <p className="text-xs text-gray-400 text-left px-1">We&apos;ll never sell your information.</p>
                </div>

                {state === "error" && (
                  <p className="text-xs text-red-500 text-left">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={state === "loading" || !name.trim() || !email.trim() || !phone.trim()}
                  className="w-full bg-[#F7941D] text-white font-bold py-3.5 rounded-xl hover:bg-[#C06A05] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 text-sm"
                >
                  {state === "loading" ? "Claiming your spot..." : "Claim my founding member spot"}
                </button>
              </form>

              <p className="text-xs text-gray-400 mt-3 flex items-center justify-center gap-1.5 flex-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/solu-favicon.png" alt="Solu" className="w-4 h-4 shrink-0 object-contain" />
                <span>
                  Join <strong className="text-gray-600">{count}</strong> others
                  {showExact && <span className="text-[#F7941D] font-semibold ml-1">· {spotsLeft} spots remaining</span>}
                  {showFifty && <span className="text-[#F7941D] font-semibold ml-1">· 50 spots remaining</span>}
                </span>
              </p>
            </div>

            <p className="text-[10px] text-gray-400 mt-8 max-w-xs leading-relaxed">
              *Forever means for as long as your subscription stays active. If you cancel and resubscribe later, standard pricing applies and founding member benefits end.
            </p>
          </>
        )}
      </main>

      <SoluFooter />
    </div>
  )
}
