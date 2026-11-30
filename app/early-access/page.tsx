"use client"
import { useEffect, useState } from "react"
import { SoluHeader } from "@/components/solu-header"
import { SoluFooter } from "@/components/solu-footer"

const COUNT_KEY   = "solu_waitlist_count"
const LAUNCH_DATE = new Date("2026-12-03T00:00:00+04:00")
const START_COUNT = 99
const MAX_COUNT   = 300

function useCountdown() {
  const [t, setT] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  useEffect(() => {
    function calc() {
      const diff = LAUNCH_DATE.getTime() - Date.now()
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
      return {
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000)  / 60000),
        seconds: Math.floor((diff % 60000)    / 1000),
      }
    }
    setT(calc())
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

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

export default function EarlyAccessPage() {
  const [fieldsOpen, setFieldsOpen]   = useState(false)
  const [name, setName]               = useState("")
  const [email, setEmail]             = useState("")
  const [countryCode, setCountryCode] = useState("+971")
  const [phone, setPhone]             = useState("")
  const [state, setState]             = useState<"idle" | "loading" | "success" | "error">("idle")
  const [count, setCount]             = useState(START_COUNT)
  const { days, hours, minutes, seconds } = useCountdown()

  useEffect(() => { setCount(readCount()) }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim()) return
    setState("loading")
    try {
      const whatsapp = `${countryCode}${phone.trim()}`
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), whatsapp }),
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

            {/* Countdown */}
            <div className="flex items-start gap-3 sm:gap-6 mb-8">
              {[
                { value: days,    label: "DAYS"  },
                { value: hours,   label: "HOURS" },
                { value: minutes, label: "MIN"   },
                { value: seconds, label: "SEC"   },
              ].map((unit, i) => (
                <div key={unit.label} className="flex items-start gap-3 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <span className="text-[44px] sm:text-7xl font-bold tracking-tight text-gray-900 tabular-nums leading-none">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] sm:text-xs font-semibold tracking-widest text-[#55555A] mt-2">{unit.label}</span>
                  </div>
                  {i < 3 && (
                    <span className="text-[30px] sm:text-6xl font-bold text-[#B48AE8]/60 leading-none mt-1">:</span>
                  )}
                </div>
              ))}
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
