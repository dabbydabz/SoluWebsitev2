"use client"
import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import {
  Footprints,
  Leaf,
  Moon,
  PenLine,
  ChevronLeft,
  Heart,
  MessageCircle,
  ThumbsUp,
  Bookmark,
  MapPin,
  Pin,
  Users,
  Droplet,
  Zap,
  Sparkles,
} from "lucide-react"

/*
  Apple-style scroll story for the Solu app.
  A tall track holds a sticky stage. Scroll progress (0 to 1) drives
  three chapters: plan your day, know why you feel this way, never alone.
*/

const ORANGE = "#F7941D"
const ROSE = "#C9667F"

const CHAPTERS = [
  {
    n: "01",
    eyebrow: "Plan",
    title: "Your day, planned around your cycle.",
    body: "Every morning Solu picks how to move, what to eat, when to rest and what to reflect on, based on your phase.",
  },
  {
    n: "02",
    eyebrow: "Understand",
    title: "Know why you feel the way you do.",
    body: "A short daily read explains what is happening in your body, so the cravings and the low days finally make sense.",
  },
  {
    n: "03",
    eyebrow: "Belong",
    title: "You're never in this alone.",
    body: "Join groups for your phase and meet women who get it, online and at Hangouts in Dubai.",
  },
]

// Scroll windows for each chapter [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd]
const WIN = [
  [-1, 0, 0.3, 0.35],
  [0.35, 0.4, 0.63, 0.68],
  [0.68, 0.73, 2, 3],
] as const

function useWindow(p: MotionValue<number>, i: number) {
  const [a, b, c, d] = WIN[i]
  const opacity = useTransform(p, [a, b, c, d], [0, 1, 1, 0])
  const y = useTransform(p, [a, b, c, d], [40, 0, 0, -40])
  return { opacity, y }
}

export function SoluAppShowcase() {
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] })

  const bg = useTransform(p, [0, 0.5, 1], ["#FBE9E4", "#FAE4EC", "#F1E8F8"])
  const blobA = useTransform(p, [0, 1], [0, 160])
  const blobB = useTransform(p, [0, 1], [0, -120])

  return (
    <section id="for-you" aria-label="The Solu app" className="relative">
      {/* Intro */}
      <motion.div style={{ backgroundColor: bg }} className="relative overflow-hidden">
        <div className="absolute w-[520px] h-[420px] rounded-full bg-[#F4A88A] blur-[110px] -top-[120px] -left-[160px] opacity-50 pointer-events-none" />
        <div className="absolute w-[460px] h-[420px] rounded-full bg-[#B48AE8] blur-[110px] -top-[80px] -right-[160px] opacity-40 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 sm:pt-32 pb-6 sm:pb-10 text-center">
          <div className="inline-flex items-center border border-[#F7941D]/60 text-[#F7941D] text-sm font-semibold px-5 py-2 rounded-full mb-5 select-none">
            The Solu app
          </div>
          <h2 className="font-black text-gray-900 leading-[1.1] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
            Built around <span className="font-light text-[1.15em]">your</span> cycle.
          </h2>
          <p className="text-[#3A3A3C] text-base sm:text-lg mt-4">Scroll to see what a day with Solu looks like.</p>
        </div>
      </motion.div>

      {/* Scroll track */}
      <div ref={track} className="relative h-[360vh]">
        <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Drifting blobs */}
          <motion.div style={{ y: blobA }} className="absolute w-[600px] h-[500px] rounded-full bg-[#F4A88A] blur-[110px] -top-[200px] -left-[180px] opacity-50 pointer-events-none" />
          <motion.div style={{ y: blobB }} className="absolute w-[520px] h-[500px] rounded-full bg-[#B48AE8] blur-[110px] top-[30%] -right-[160px] opacity-40 pointer-events-none" />
          <div className="absolute w-[560px] h-[460px] rounded-full bg-[#F3B48C] blur-[110px] -bottom-[200px] left-[20%] opacity-50 pointer-events-none" />

          <div className="relative z-10 h-full max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-8 lg:gap-16 pt-20 pb-6 lg:py-0">
            {/* Copy */}
            <div className="relative w-full lg:flex-1 h-[150px] sm:h-[170px] lg:h-[320px] shrink-0">
              {CHAPTERS.map((c, i) => (
                <ChapterCopy key={c.n} p={p} i={i} />
              ))}
              <Progress p={p} />
            </div>

            {/* Phone stage */}
            <div className="relative shrink-0 w-[216px] h-[468px] sm:w-[248px] sm:h-[537px] lg:w-[300px] lg:h-[650px]" aria-hidden="true">
              <div className="absolute top-0 left-0 w-[300px] h-[650px] origin-top-left scale-[0.72] sm:scale-[0.826] lg:scale-100">
                <Stage p={p} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Soft hand-off to the next section */}
      <motion.div style={{ backgroundColor: bg }} className="h-16">
        <div className="h-full bg-gradient-to-b from-transparent to-[#FBF8F4]" />
      </motion.div>
    </section>
  )
}

function ChapterCopy({ p, i }: { p: MotionValue<number>; i: number }) {
  const c = CHAPTERS[i]
  const { opacity, y } = useWindow(p, i)
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"))
  return (
    <motion.div style={{ opacity, y, pointerEvents }} className="absolute inset-0 flex flex-col justify-center text-center lg:text-left">
      <p className="text-[#F7941D] text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-2 sm:mb-3">
        {c.n} <span className="text-gray-400 mx-1">/</span> {c.eyebrow}
      </p>
      <h3 className="font-black text-gray-900 leading-[1.08] tracking-tight text-[26px] sm:text-4xl lg:text-5xl">{c.title}</h3>
      <p className="text-[#3A3A3C] text-sm sm:text-base lg:text-lg mt-2 sm:mt-4 max-w-md mx-auto lg:mx-0 leading-relaxed">{c.body}</p>
      {i === 2 && (
        <div className="mt-4 sm:mt-6 hidden sm:block">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("solu:open-waitlist"))}
            className="bg-[#F7941D] text-white font-bold px-7 py-3 rounded-full text-sm shadow-lg hover:bg-[#C06A05] transition-colors"
          >
            Try Solu for Free
          </button>
        </div>
      )}
    </motion.div>
  )
}

function Progress({ p }: { p: MotionValue<number> }) {
  return (
    <div className="hidden lg:flex absolute -bottom-16 left-0 gap-2">
      {[0, 1, 2].map((i) => (
        <ProgressDot key={i} p={p} i={i} />
      ))}
    </div>
  )
}

function ProgressDot({ p, i }: { p: MotionValue<number>; i: number }) {
  const start = i / 3
  const fill = useTransform(p, [start, start + 1 / 3], ["0%", "100%"])
  return (
    <div className="w-12 h-1 rounded-full bg-gray-900/10 overflow-hidden">
      <motion.div style={{ width: fill }} className="h-full bg-[#F7941D] rounded-full" />
    </div>
  )
}

/* ───────────────────────── Phone stage ───────────────────────── */

function Stage({ p }: { p: MotionValue<number> }) {
  // Screen swap: Today -> Community
  const todayOpacity = useTransform(p, [0.67, 0.72], [1, 0])
  const communityOpacity = useTransform(p, [0.67, 0.72], [0, 1])
  const communityY = useTransform(p, [0.67, 0.74], [30, 0])

  // Chapter 2: dim the phone while the insight pops out
  const dim = useTransform(p, [0.36, 0.42, 0.62, 0.68], [0, 0.35, 0.35, 0])

  // Gentle tilt and float of the whole phone across the story
  const rotate = useTransform(p, [0, 0.35, 0.7, 1], [-4, 0, 3, 0])
  const phoneY = useTransform(p, [0, 0.15], [40, 0])

  return (
    <div className="relative w-[300px] h-[650px]">
      {/* Glow */}
      <div className="absolute inset-6 rounded-[60px] bg-[#F7941D]/30 blur-[50px]" />

      <motion.div style={{ rotate, y: phoneY }} className="absolute inset-0">
        {/* Phone frame */}
        <div className="absolute inset-0 rounded-[54px] bg-gradient-to-b from-[#2B2B2E] to-[#161618] p-[10px] shadow-[0_40px_90px_rgba(80,30,10,0.35)]">
          <div className="relative w-full h-full rounded-[44px] overflow-hidden bg-[#FAF6F3]">
            <motion.div style={{ opacity: todayOpacity }} className="absolute inset-0">
              <TodayScreen p={p} />
            </motion.div>
            <motion.div style={{ opacity: communityOpacity, y: communityY }} className="absolute inset-0">
              <CommunityScreen p={p} />
            </motion.div>
            <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none" />
            {/* Dynamic island */}
            <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[92px] h-[26px] bg-black rounded-full" />
          </div>
        </div>
        {/* Side buttons */}
        <div className="absolute -left-[3px] top-[120px] w-[3px] h-[30px] bg-[#2B2B2E] rounded-l" />
        <div className="absolute -left-[3px] top-[165px] w-[3px] h-[52px] bg-[#2B2B2E] rounded-l" />
        <div className="absolute -right-[3px] top-[150px] w-[3px] h-[70px] bg-[#2B2B2E] rounded-r" />
      </motion.div>

      {/* Pop-outs that live outside the screen */}
      <ChipsChapter1 p={p} />
      <InsightPopout p={p} />
      <EventPopout p={p} />
    </div>
  )
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-7 pt-[14px] h-[44px] text-[12px] font-semibold ${dark ? "text-white" : "text-gray-900"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="w-4 h-2.5 rounded-[3px] border border-current opacity-80" />
      </span>
    </div>
  )
}

/* ───────────── Screen 1: Today ───────────── */

const PHASES = [
  { color: "#D9667F", len: 0.2 },
  { color: "#8BC48A", len: 0.3 },
  { color: "#F2C14E", len: 0.12 },
  { color: "#A98BD9", len: 0.38 },
]

function CycleRing({ p }: { p: MotionValue<number> }) {
  const draw = useTransform(p, [0.0, 0.16], [0, 1])
  const r = 26
  let offset = 0
  return (
    <div className="relative w-[70px] h-[70px]">
      <svg viewBox="0 0 70 70" className="w-full h-full -rotate-90">
        <circle cx="35" cy="35" r={r} fill="none" stroke="#F1E9E4" strokeWidth="7" />
        {PHASES.map((ph, i) => {
          const start = offset
          offset += ph.len
          return <Arc key={i} p={draw} start={start} len={ph.len - 0.015} color={ph.color} r={r} />
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[18px] font-black" style={{ color: ROSE }}>2</span>
        <span className="text-[8px] text-gray-400 mt-0.5">of 24</span>
      </div>
    </div>
  )
}

function Arc({ p, start, len, color, r }: { p: MotionValue<number>; start: number; len: number; color: string; r: number }) {
  const circ = 2 * Math.PI * r
  // Each arc draws in sequence as p goes 0 -> 1
  const visible = useTransform(p, (v) => Math.max(0, Math.min(len, v - start)))
  const dash = useTransform(visible, (v) => `${v * circ} ${circ}`)
  return (
    <motion.circle
      cx="35"
      cy="35"
      r={r}
      fill="none"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
      style={{ strokeDasharray: dash, strokeDashoffset: -start * circ }}
    />
  )
}

const TILES = [
  { tag: "Move", title: "Gentle movement", icon: Footprints, tint: "#FDEBD9", color: ORANGE, done: 2 },
  { tag: "Nourish", title: "Iron-rich comfort food", icon: Leaf, tint: "#E4F2E1", color: "#5B9A2E", done: 1 },
  { tag: "Rest", title: "Warm, early nights", icon: Moon, tint: "#ECE6F7", color: "#8A6CC9", done: 0 },
  { tag: "Mind", title: "Journal prompt", icon: PenLine, tint: "#E3ECFA", color: "#5A82C9", done: 0 },
]

function TodayScreen({ p }: { p: MotionValue<number> }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#FBEDE6] via-[#FAF6F3] to-[#FAF6F3]">
      <StatusBar />
      <div className="px-5">
        <div className="flex items-center justify-between mt-1">
          <p className="text-[22px] font-black text-gray-900">Today</p>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F4A88A] to-[#C9667F] text-white text-[12px] font-bold flex items-center justify-center">S</div>
        </div>
        <p className="text-[12px] text-gray-600 mt-2">Good morning, Sara</p>

        {/* Cycle card */}
        <div className="mt-3 bg-white rounded-2xl p-3.5 shadow-[0_6px_20px_rgba(0,0,0,0.05)] flex items-center justify-between">
          <div>
            <p className="text-[9px] font-semibold" style={{ color: ROSE }}>My cycle</p>
            <p className="text-[20px] font-black leading-tight" style={{ color: ROSE }}>Menstrual</p>
            <span className="inline-block mt-1 text-[8px] font-bold text-white px-2 py-0.5 rounded-full" style={{ backgroundColor: ROSE }}>Rest mode</span>
            <p className="text-[9px] text-gray-400 mt-1.5">Day 2 of 24 · Menstrual phase</p>
          </div>
          <CycleRing p={p} />
        </div>

        <p className="text-[12px] font-bold text-gray-900 mt-4 mb-2">Your day at a glance</p>

        {/* Insight card (in-screen) */}
        <div className="rounded-2xl p-3.5 text-white" style={{ backgroundColor: ROSE }}>
          <p className="text-[8px] font-bold tracking-wider opacity-80">TODAY&apos;S INSIGHT</p>
          <p className="text-[13px] font-bold leading-snug mt-1">Your body needs more than it usually does right now.</p>
        </div>

        {/* Tiles */}
        <div className="grid grid-cols-2 gap-2.5 mt-2.5">
          {TILES.map((t, i) => (
            <Tile key={t.tag} p={p} i={i} t={t} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Tile({ p, i, t }: { p: MotionValue<number>; i: number; t: (typeof TILES)[number] }) {
  const s = 0.05 + i * 0.035
  const opacity = useTransform(p, [s, s + 0.06], [0, 1])
  const y = useTransform(p, [s, s + 0.06], [24, 0])
  const scale = useTransform(p, [s, s + 0.06], [0.9, 1])
  const Icon = t.icon
  return (
    <motion.div style={{ opacity, y, scale }} className="bg-white rounded-2xl p-3 shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: t.tint }}>
          <Icon size={14} color={t.color} strokeWidth={2} />
        </div>
        <span className="text-[9px] text-gray-400">{t.done}/4</span>
      </div>
      <p className="text-[8px] font-bold uppercase mt-2" style={{ color: t.color }}>{t.tag}</p>
      <p className="text-[11px] font-semibold text-gray-900 leading-tight mt-0.5 h-[28px]">{t.title}</p>
      <div className="flex gap-1 mt-1.5">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex-1 h-[3px] rounded-full" style={{ backgroundColor: k < t.done ? t.color : "#EEE8E4" }} />
        ))}
      </div>
    </motion.div>
  )
}

function ChipsChapter1({ p }: { p: MotionValue<number> }) {
  const opacity = useTransform(p, [0.08, 0.16, 0.28, 0.34], [0, 1, 1, 0])
  const xL = useTransform(p, [0.08, 0.16], [30, 0])
  const xR = useTransform(p, [0.12, 0.2], [-30, 0])
  const opacityR = useTransform(p, [0.12, 0.2, 0.28, 0.34], [0, 1, 1, 0])
  return (
    <>
      <motion.div style={{ opacity, x: xL }} className="hidden sm:flex absolute -left-[150px] top-[150px] bg-white/90 backdrop-blur rounded-2xl px-3.5 py-2.5 shadow-xl items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#FBE3E8]">
          <Droplet size={13} color={ROSE} strokeWidth={2.2} />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-gray-400">Phase</p>
          <p className="text-[12px] font-bold text-gray-900">Menstrual, day 2</p>
        </div>
      </motion.div>
      <motion.div style={{ opacity: opacityR, x: xR }} className="hidden sm:flex absolute -right-[118px] top-[470px] bg-white/90 backdrop-blur rounded-2xl px-3.5 py-2.5 shadow-xl items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#FDEBD9]">
          <Zap size={13} color={ORANGE} strokeWidth={2.2} />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-gray-400">Today</p>
          <p className="text-[12px] font-bold text-gray-900">4 small steps</p>
        </div>
      </motion.div>
    </>
  )
}

/* ───────────── Chapter 2: insight pop-out ───────────── */

const INSIGHT_LINES = [
  { icon: Heart, text: "Your uterine lining is shedding while new follicles start to grow." },
  { icon: Zap, text: "Energy is lower. Be patient with your output today." },
  { icon: Leaf, text: "Fuel well rather than restrict. Your body is asking for it." },
]

function InsightPopout({ p }: { p: MotionValue<number> }) {
  const opacity = useTransform(p, [0.35, 0.37, 0.64, 0.68], [0, 1, 1, 0])
  const scale = useTransform(p, [0.36, 0.44], [1, 1.12])
  const y = useTransform(p, [0.36, 0.44], [0, -150])
  const shadow = useTransform(p, [0.36, 0.44], ["0 0 0 rgba(0,0,0,0)", "0 30px 60px rgba(120,40,60,0.35)"])
  const height = useTransform(p, [0.42, 0.5], [86, 270])
  return (
    // Sits exactly over the in-screen insight card (left 30, top 293), then lifts and grows
    <motion.div
      style={{ opacity, scale, y, boxShadow: shadow, height, backgroundColor: ROSE }}
      className="absolute left-[30px] top-[293px] w-[240px] rounded-2xl p-3.5 text-white overflow-hidden origin-top"
    >
      <p className="text-[8px] font-bold tracking-wider opacity-80">TODAY&apos;S INSIGHT</p>
      <p className="text-[13px] font-bold leading-snug mt-1">Your body needs more than it usually does right now.</p>
      <div className="mt-3 space-y-2.5">
        {INSIGHT_LINES.map((l, i) => (
          <InsightLine key={i} p={p} i={i} l={l} />
        ))}
      </div>
    </motion.div>
  )
}

function InsightLine({ p, i, l }: { p: MotionValue<number>; i: number; l: (typeof INSIGHT_LINES)[number] }) {
  const s = 0.47 + i * 0.04
  const opacity = useTransform(p, [s, s + 0.04], [0, 1])
  const x = useTransform(p, [s, s + 0.04], [12, 0])
  const Icon = l.icon
  return (
    <motion.div style={{ opacity, x }} className="flex gap-2 items-start bg-white/15 rounded-xl px-2.5 py-2">
      <Icon size={12} className="shrink-0 mt-0.5" strokeWidth={2.2} />
      <p className="text-[10px] leading-snug">{l.text}</p>
    </motion.div>
  )
}

/* ───────────── Screen 2: Community ───────────── */

function CommunityScreen({ p }: { p: MotionValue<number> }) {
  const members = useTransform(p, [0.7, 0.8], [180, 248])
  const membersText = useTransform(members, (v) => `${Math.round(v)} members`)
  const postScale = useTransform(p, [0.76, 0.84], [1, 1.08])
  const postY = useTransform(p, [0.76, 0.84], [0, -8])
  const postShadow = useTransform(p, [0.76, 0.84], ["0 6px 20px rgba(0,0,0,0.05)", "0 24px 50px rgba(80,30,60,0.25)"])
  return (
    <div className="relative w-full h-full bg-[#FAF6F3]">
      <div className="bg-gradient-to-b from-[#4A4448] to-[#6B6268] pb-3">
        <StatusBar dark />
        <div className="flex items-center gap-2.5 px-4 mt-1">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <ChevronLeft size={14} color="white" />
          </div>
          <div className="w-7 h-7 rounded-lg bg-white/25 flex items-center justify-center">
            <Users size={13} color="white" />
          </div>
          <div className="leading-tight">
            <p className="text-[12px] font-bold text-white">Period Week Support</p>
            <motion.p className="text-[9px] text-white/70">{membersText}</motion.p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-3">
        <div className="flex items-center justify-between text-[9px]">
          <span className="flex items-center gap-1.5 text-[#C9667F] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9667F] animate-pulse" />
            23 members in Menstrual phase right now
          </span>
        </div>
        <p className="text-[11px] text-gray-600 leading-snug mt-2.5">Cramps, cosy nights and gentle days, shared with women on their period right now.</p>

        <div className="mt-3 rounded-2xl bg-[#F6E3EA] p-3">
          <p className="text-[10px] text-[#A4506A] leading-snug">You joined automatically for your Menstrual phase. You&apos;ll leave when it ends.</p>
          <span className="inline-block mt-2 text-[9px] font-semibold text-[#A4506A] bg-white rounded-full px-2.5 py-1">Stay in this group</span>
        </div>

        <div className="mt-2.5 rounded-2xl bg-[#EFE8F6] p-3">
          <p className="text-[8px] font-bold text-[#7A62A8] flex items-center gap-1"><Pin size={9} /> PINNED</p>
          <p className="text-[10px] text-gray-600 leading-snug mt-1">You&apos;re here because you&apos;re in your menstrual phase. Choose to stay anytime.</p>
        </div>

        <p className="text-[11px] font-bold text-gray-900 mt-4 mb-2">Recent posts</p>
        <motion.div style={{ scale: postScale, y: postY, boxShadow: postShadow }} className="bg-white rounded-2xl p-3 origin-center">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F3B48C] to-[#B48AE8]" />
            <div className="leading-tight flex-1">
              <p className="text-[11px] font-bold text-gray-900 flex items-center gap-1.5">
                Layla H.
                <span className="text-[7px] font-semibold text-[#C9667F] bg-[#F6E3EA] rounded-full px-1.5 py-0.5">Menstrual phase</span>
              </p>
              <p className="text-[8px] text-gray-400">2h ago</p>
            </div>
            <Bookmark size={12} className="text-gray-300" />
          </div>
          <p className="text-[11px] text-gray-800 leading-snug mt-2">Hot water bottle, fuzzy socks and an early night. Day 3 survival kit. What&apos;s in yours?</p>
          <div className="flex items-center justify-between mt-2.5">
            <div className="flex items-center gap-3 text-[9px] text-gray-400">
              <span className="flex items-center gap-1"><Heart size={11} /> 6</span>
              <span className="flex items-center gap-1"><MessageCircle size={11} /> 1</span>
            </div>
            <span className="flex items-center gap-1 text-[9px] font-semibold text-[#5B9A2E] bg-[#E4F2E1] rounded-full px-2 py-0.5">
              Helpful <ThumbsUp size={9} />
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function EventPopout({ p }: { p: MotionValue<number> }) {
  const opacity = useTransform(p, [0.82, 0.88], [0, 1])
  const x = useTransform(p, [0.82, 0.9], [60, 0])
  const y = useTransform(p, [0.82, 0.9], [20, 0])
  const chipOpacity = useTransform(p, [0.74, 0.8], [0, 1])
  const chipX = useTransform(p, [0.74, 0.8], [30, 0])
  return (
    <>
      <motion.div style={{ opacity: chipOpacity, x: chipX }} className="hidden sm:flex absolute -left-[170px] top-[120px] bg-white/90 backdrop-blur rounded-2xl px-3.5 py-2.5 shadow-xl items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#EFE8F6]">
          <Sparkles size={13} color="#7A62A8" strokeWidth={2.2} />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-gray-400">Groups</p>
          <p className="text-[12px] font-bold text-gray-900">Matched to your phase</p>
        </div>
      </motion.div>

      <motion.div style={{ opacity, x, y }} className="absolute -right-[80px] top-[505px] w-[230px] bg-white rounded-2xl p-3 shadow-[0_30px_60px_rgba(80,30,60,0.25)]">
        <div className="relative h-[70px] rounded-xl overflow-hidden bg-gradient-to-br from-[#F4A88A] via-[#E8A0B8] to-[#B48AE8] flex items-end p-2">
          <span className="absolute top-2 right-2 text-[8px] font-bold bg-white rounded-full px-2 py-0.5 text-gray-800">Hangout</span>
          <MapPin size={14} color="white" />
          <span className="text-[9px] text-white font-semibold ml-1">Dubai</span>
        </div>
        <p className="text-[12px] font-bold text-gray-900 mt-2">Sleep &amp; Stress Reset Workshop</p>
        <p className="text-[9px] text-gray-400 mt-0.5">Online and in Dubai · 7:00 PM</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[9px] text-gray-500">21 women going</span>
          <span className="text-[10px] font-bold text-white rounded-full px-3 py-1" style={{ backgroundColor: ORANGE }}>RSVP free</span>
        </div>
      </motion.div>
    </>
  )
}
