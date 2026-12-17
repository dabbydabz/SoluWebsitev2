"use client"
import { useState } from "react"

type Role = {
  id: string
  title: string
  hidden?: boolean
  /** Overrides the default "Equity-based" + "Remote" labels */
  tags?: { label: string; tone: "orange" | "green" }[]
  preview: string
  description: string
  bullets: string[]
  closing: string
}

const defaultTags: NonNullable<Role["tags"]> = [
  { label: "Equity-based", tone: "orange" },
  { label: "Remote", tone: "green" },
]

const roles: Role[] = [
  {
    id: "pm",
    title: "Product & Growth Manager",
    preview:
      "Solu is live on the App Store and Google Play, and real women are using it every day. We need someone to find out what makes them stay, and build more of it.",
    description:
      "Solu is an AI-powered women's wellness app built for the MENA region, syncing movement, nutrition, rest and mindset to each woman's cycle. The app is live in English and Arabic. As our Product & Growth Manager, you'll own the product and everything that happens once a user is inside the app, working directly with the founder, our engineer, our user experience designer and our marketing manager.",
    bullets: [
      "Own the roadmap and decide what gets built next, and why",
      "Improve onboarding, activation and retention with real usage data",
      "Run in-app experiments and ship what wins",
      "Stay close to our users through research and feedback",
    ],
    closing:
      "Part-time, 10 to 15 hours a week, reporting to the Founder. 3+ years in product on a consumer mobile app. This role is equity-based until our Seed round is raised, then moves to a salary.",
  },
  {
    id: "mcl",
    title: "Marketing & Community Lead",
    tags: [
      { label: "Equity-based", tone: "orange" },
      { label: "Earn commission", tone: "orange" },
      { label: "Dubai", tone: "green" },
    ],
    preview:
      "We believe no woman should do this alone. Our Hangouts have already brought women together across Dubai, and now we need someone to own that community and the marketing that grows it.",
    description:
      "Solu is a cycle-syncing wellness app for women, launching in Dubai in January. As our Marketing & Community Lead, you'll own our marketing, our community and the brand that brings women into it, working directly with the founder. Trust is the whole job here. Women will join because they believe you, and stay because you kept showing up.",
    bullets: [
      "Lead Solu's marketing and launch campaigns in Dubai, from idea to execution",
      "Bring our First Circle, the first women using Solu, together and keep them close",
      "Plan and host Solu Hangouts with studios, brands and venues across the city",
      "Shape the brand and content so women trust Solu with their daily routine",
    ],
    closing:
      "Based in Dubai, part-time from 15 hours a week including some evenings and weekends, reporting to the Founder. 3+ years in brand, marketing or community. You earn from day one: a flat fee for every paying Solu+ subscriber you bring in, commission on Hangouts and partnerships, plus equity in Solu. There's a path to full-time and salaried as we grow.",
  },
  {
    id: "smm",
    title: "Social Media Manager",
    preview:
      "Women's wellness is one of the most talked-about spaces online right now, and Solu has a genuinely different story to tell. We need someone who lives in that space and can make Solu a presence women want to follow.",
    description:
      "Women's wellness is one of the most talked-about spaces online right now, and Solu has a genuinely different story to tell. As our Social Media Manager, you'll own how Solu shows up on social, day to day. You'll work hand in hand with our Head of Marketing, who sets the brand and strategy, and turn that direction into content women actually stop for.",
    bullets: [
      "Run Solu's presence on TikTok and Instagram (@solu.ae), from content calendar to posting",
      "Create content that educates, resonates and feels like Solu every time",
      "Reply, comment and keep the conversation going with the women who follow us",
      "Spot trends in women's health, fitness and wellness early, and make them ours",
      "Track what's landing and plan the next month of content with the Head of Marketing",
    ],
    closing:
      "You'll be the voice of Solu on social. If you've ever felt let down by wellness content that doesn't speak to you as a woman, this is your chance to change that.",
  },
  {
    id: "fse",
    hidden: true,
    title: "Senior Full-Stack Engineer → Tech Lead",
    preview:
      "You are not here to close tickets. You are here to set the standard: how the app is architected, how it feels to use, and how the team builds it going forward. We need a senior mind, not just a pair of hands.",
    description:
      "Solu is an AI-powered women's wellness app built for the MENA market, syncing nutrition, movement, and lifestyle guidance to each user's cycle. The MVP is built and we are heading to launch in Q4 2026. You are stepping in to build the base of the app, so we need someone senior — not just in code, but in architecture and user experience too. This is a senior, leadership-track role with a clear path to Tech Lead as Solu scales. You will own two TypeScript codebases end to end: a NestJS 11 GraphQL API on the backend and a React Native/Expo app on mobile.",
    bullets: [
      "Own architecture decisions across backend and mobile, and keep them clean as the product grows",
      "Lead on UX: review and guide our designer's flows and interaction decisions",
      "Finish wiring mobile screens to the live API (feed, groups, hangouts, notifications)",
      "Complete auth (token refresh), push notifications, and the notification dispatch pipeline",
      "Set up CI/CD, database migrations, and staging/production deployments",
      "Ship to TestFlight / Play Store and iterate directly with the founders",
      "Add tests where they matter",
    ],
    closing:
      "You bring 6+ years building mobile apps, strong NestJS and GraphQL experience, live products shipped to both stores, and the confidence to guide a designer on UX. Build the actual foundation of the product, not someone else's legacy. Modern tooling, no legacy code, clear roadmap, direct line to the founders. Fully remote, any timezone. Equity now, salary when Seed closes.",
  },
  {
    id: "hom",
    title: "Head of Marketing",
    preview:
      "Most wellness products fail women because they ignore how a woman's body actually works. Solu was built on that insight. We need a Head of Marketing to turn it into a brand women recognise, trust and talk about.",
    description:
      "Most wellness products fail women because they ignore how a woman's body actually works. Solu was built on that insight. As our Head of Marketing, you'll own the Solu brand as a whole: what we stand for, how we speak to women, how we look online, and the strategy that brings it all to market. This is a part-time or fractional role based in Dubai (remote-friendly).",
    bullets: [
      "Set Solu's overall marketing strategy, then lead its execution yourself",
      "Own the brand: our positioning, our message and our tone of voice",
      "Direct the visual look and feel of Solu online, across the website, social, campaigns and app stores",
      "Shape how we communicate with our audience, so every touchpoint sounds and feels like Solu",
      "Plan and run brand campaigns, and report on what's working and what you're changing",
      "Guide our Social Media Manager so the brand comes to life on social every day",
    ],
    closing:
      "You report directly to the Founder, and the brand you build here is genuinely yours. Equity structured around growth milestones, salary when Seed closes.",
  },
  {
    id: "partnerships",
    title: "Partnership Manager",
    preview:
      "You build the partnerships that make Solu part of a woman's real life, not just her phone. Every deal you bring in should give our members something they genuinely value and move Solu forward through reach, revenue, credibility or retention.",
    description:
      "Solu is a women's wellness app built for the MENA market. The app went live in December 2026 and we're heading into a public launch in January. Partnerships are the next lever. You own the full cycle: spotting the opportunity, pitching it, negotiating terms, and running the partnership once it's live. You'll work closely with our Product & Growth Manager on how partner perks show up in the app, and with the Social Media Manager on how partnerships are told to our audience. This is not a role for someone who wants to hand ideas to others. You run your own pipeline.",
    bullets: [
      "Health and wellness professionals — nutritionists, OB-GYNs, physios, yoga instructors and coaches who add real expertise to Solu through content, Hangouts or advisory input",
      "Brands and venue partners — femcare, skincare, activewear, nutrition, studios, cafes, clinics and gyms; member perks, co-branded moments and weekly partner Hangouts",
      "Partnerships nobody has thought of yet — cycle-aware corporate wellness, airlines, hotels, universities, Ramadan programmes, women's sports, telcos; bring us the ideas we haven't considered",
      "Partner operations — a clean pipeline from first contact to signed deal, one-page term sheets, and a monthly read on what each partner is delivering",
    ],
    closing:
      "Part-time, 10–15 hours a week. 0.2% equity, 4-year vest with a 1-year cliff. Salary triggers at Seed close. Start date January 4, 2027. Remote — a working network in the UAE or GCC is a strong plus.",
  },
  {
    id: "fd",
    title: "Finance Director & Investor Relations",
    preview:
      "Solu is on the path to seed funding, and we're looking for someone to help us get there and build what comes after. This combined role is for a strategic finance leader who's as comfortable in a pitch meeting as they are in a spreadsheet.",
    description:
      "Solu is on the path to seed funding, and we're looking for someone to help us get there and build what comes after. This combined role is for a strategic finance leader who's as comfortable in a pitch meeting as they are in a spreadsheet.",
    bullets: [
      "Build and manage Solu's financial model, forecasts, and reporting infrastructure",
      "Lead our investor relations strategy from first contact to term sheet",
      "Prepare pitch materials and financial due diligence documentation",
      "Advise the founding team on financial decisions as we scale toward launch",
    ],
    closing:
      "Early-stage finance roles like this rarely come with the kind of equity and strategic scope we're offering. If you've helped a company raise before and want to do it again for something you believe in, we'd love to talk.",
  },
]

type FormState = "idle" | "submitting" | "success" | "error"

export function CareersRoles() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [applyRole, setApplyRole] = useState<string | null>(null)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [github, setGithub] = useState("")
  const [portfolio, setPortfolio] = useState("")
  const [message, setMessage] = useState("")
  const [partnershipDeal, setPartnershipDeal] = useState("")
  const [partnershipIdea, setPartnershipIdea] = useState("")
  const [whySucceed, setWhySucceed] = useState("")
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [formState, setFormState] = useState<FormState>("idle")
  const [errors, setErrors] = useState<{ name?: string; email?: string; github?: string; whySucceed?: string }>({})

  const openModal = (roleTitle: string) => {
    setApplyRole(roleTitle)
    setFormState("idle")
    setName("")
    setEmail("")
    setGithub("")
    setPortfolio("")
    setMessage("")
    setPartnershipDeal("")
    setPartnershipIdea("")
    setWhySucceed("")
    setCvFile(null)
    setErrors({})
  }

  const closeModal = () => setApplyRole(null)

  const isFSE = applyRole === "Senior Full-Stack Engineer → Tech Lead"
  const isPartnershipManager = applyRole === "Partnership Manager"
  const isCommunityLead = applyRole === "Marketing & Community Lead"

  const validate = () => {
    const e: { name?: string; email?: string; github?: string; whySucceed?: string } = {}
    if (!name.trim()) e.name = "Please enter your name."
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address."
    if (isFSE && !github.trim()) e.github = "Please share your GitHub profile URL."
    if (isCommunityLead && !whySucceed.trim()) e.whySucceed = "Please tell us why you'd succeed in this role."
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setFormState("submitting")
    try {
      const fd = new FormData()
      fd.append("name", name)
      fd.append("email", email)
      fd.append("role", applyRole ?? "")
      if (isFSE && github.trim()) fd.append("github", github.trim())
      if (portfolio.trim()) fd.append("portfolio", portfolio.trim())
      if (message.trim()) fd.append("message", message.trim())
      if (isPartnershipManager && partnershipDeal.trim()) fd.append("partnershipDeal", partnershipDeal.trim())
      if (isPartnershipManager && partnershipIdea.trim()) fd.append("partnershipIdea", partnershipIdea.trim())
      if (isCommunityLead) fd.append("whySucceed", whySucceed.trim())
      if (cvFile) fd.append("attachment", cvFile)
      const res = await fetch("/api/apply", {
        method: "POST",
        body: fd,
      })
      const json = await res.json().catch(() => null)
      setFormState(res.ok && json?.success === true ? "success" : "error")
    } catch {
      setFormState("error")
    }
  }

  return (
    <>
      <div className="space-y-3">
        {roles.filter((role) => !role.hidden).map((role) => {
          const isOpen = openId === role.id
          return (
            <div
              key={role.id}
              className={`bg-white rounded-[20px] border transition-colors duration-200 ${isOpen ? "border-[#F7941D]" : "border-gray-100"} shadow-sm`}
            >
              <div className="px-6 pt-5 pb-2">
                {/* Title row */}
                <div className={`flex items-start justify-between ${role.tags ? "flex-col gap-2 sm:flex-row sm:gap-4" : "gap-4"}`}>
                  <p className="text-base font-semibold text-gray-900">{role.title}</p>
                  <div className={`flex shrink-0 pt-0.5 ${role.tags ? "flex-wrap gap-1.5 sm:gap-2" : "gap-2"}`}>
                    {(role.tags ?? defaultTags).map((tag) => (
                      <span
                        key={tag.label}
                        className={`text-xs font-medium py-1 rounded-full whitespace-nowrap ${role.tags ? "px-2.5 sm:px-3" : "px-3"} ${tag.tone === "orange" ? "bg-orange-50 text-[#C06A05]" : "bg-green-50 text-green-700"}`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Preview (collapsed) */}
                {!isOpen && (
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-2">{role.preview}</p>
                )}

                {/* Expanded content */}
                {isOpen && (
                  <div className="mt-3 space-y-3">
                    <p className="text-sm text-gray-500 leading-relaxed">{role.description}</p>
                    <ul className="list-disc list-inside space-y-1.5 pl-1">
                      {role.bullets.map((b) => (
                        <li key={b} className="text-sm text-gray-500 leading-relaxed">{b}</li>
                      ))}
                    </ul>
                    <p className="text-sm text-gray-500 leading-relaxed">{role.closing}</p>
                    <button
                      onClick={() => openModal(role.title)}
                      className="inline-flex items-center gap-2 bg-[#F7941D] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#e08510] transition-all shadow-md shadow-orange-200/50 mt-1"
                    >
                      Apply for this role
                      <svg width="14" height="14" fill="none" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7h9M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                )}

                {/* Toggle button */}
                <button
                  onClick={() => setOpenId(isOpen ? null : role.id)}
                  className="mt-2 mb-3 text-[#F7941D] text-sm font-medium inline-flex items-center gap-1 hover:text-[#C06A05] transition-colors"
                  aria-expanded={isOpen}
                >
                  {isOpen ? "See less" : "See more"}
                  <svg
                    width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Application modal */}
      {applyRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal() }}
        >
          <div className="bg-white rounded-[28px] w-full max-w-md shadow-2xl p-7 relative max-h-[90vh] overflow-y-auto">
            {/* Close */}
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors text-lg leading-none"
            >
              ×
            </button>

            {formState === "success" ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-4">
                  <svg width="22" height="22" fill="none" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 11l5 5 9-9" stroke="#F7941D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Application received!</h3>
                <p className="text-sm text-gray-500 leading-relaxed">Thanks for applying for the {applyRole} role. We'll be in touch soon.</p>
                <button onClick={closeModal} className="mt-5 text-sm text-[#F7941D] font-medium hover:text-[#C06A05]">Close</button>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C06A05]">Applying for</span>
                  <h2 className="text-lg font-bold text-gray-900 mt-0.5">{applyRole}</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-name">Your name</label>
                    <input
                      id="apply-name"
                      type="text"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })) }}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors"
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-email">Email address</label>
                    <input
                      id="apply-email"
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-role-select">Role</label>
                    <select
                      id="apply-role-select"
                      value={applyRole}
                      onChange={(e) => setApplyRole(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors bg-white"
                    >
                      {roles.filter((r) => !r.hidden).map((r) => (
                        <option key={r.id} value={r.title}>{r.title}</option>
                      ))}
                    </select>
                  </div>

                  {isFSE && (
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-github">
                        GitHub profile <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="apply-github"
                        type="url"
                        value={github}
                        onChange={(e) => { setGithub(e.target.value); setErrors((p) => ({ ...p, github: undefined })) }}
                        placeholder="https://github.com/yourhandle"
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors"
                      />
                      {errors.github && <p className="text-xs text-red-500 mt-1">{errors.github}</p>}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-portfolio">Portfolio or work you're proud of <span className="text-gray-300">(optional)</span></label>
                    <input
                      id="apply-portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://yourwork.com"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors"
                    />
                  </div>

                  {isCommunityLead && (
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-why">
                        Why would you succeed in this role? <span className="text-red-400">*</span>
                      </label>
                      <p id="apply-why-hint" className="text-xs text-gray-400 mb-1.5">Be specific. Tell us about a community, event or campaign you made happen, and what you&apos;d do with Solu.</p>
                      <textarea
                        id="apply-why"
                        rows={5}
                        required
                        aria-describedby="apply-why-hint"
                        value={whySucceed}
                        onChange={(e) => { setWhySucceed(e.target.value); setErrors((p) => ({ ...p, whySucceed: undefined })) }}
                        placeholder="I'd succeed at this because..."
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors resize-none"
                      />
                      {errors.whySucceed && <p className="text-xs text-red-500 mt-1">{errors.whySucceed}</p>}
                    </div>
                  )}

                  {isPartnershipManager ? (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-deal">
                          A partnership you&apos;ve closed <span className="text-gray-300">(optional)</span>
                        </label>
                        <p className="text-xs text-gray-400 mb-1.5">Tell us in plain words: who the partner was, what the deal looked like, and what it delivered for both sides.</p>
                        <textarea
                          id="apply-deal"
                          rows={4}
                          value={partnershipDeal}
                          onChange={(e) => setPartnershipDeal(e.target.value)}
                          placeholder="e.g. Negotiated a co-branded activation with a GCC skincare brand — they got access to our community, our members got a free product sampler. Generated 400 new signups in 2 weeks."
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-idea">
                          Your out-of-the-box idea for Solu <span className="text-[#F7941D]">*</span>
                        </label>
                        <p className="text-xs text-gray-400 mb-1.5">One partnership nobody in MENA femtech is doing yet — under 200 words. Who the partner is, what our member gets, and what Solu gets. The idea matters more than the CV.</p>
                        <textarea
                          id="apply-idea"
                          rows={5}
                          value={partnershipIdea}
                          onChange={(e) => setPartnershipIdea(e.target.value)}
                          placeholder="e.g. Partner with Emirates airline's loyalty programme — Solu members earn Skywards miles for hitting cycle-synced wellness goals. Emirates gets data on a high-value female demographic. Members get a tangible reward that fits their lifestyle..."
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors resize-none"
                        />
                        <p className="text-xs text-gray-400 mt-1 text-right">{partnershipIdea.trim().split(/\s+/).filter(Boolean).length} / 200 words</p>
                      </div>
                    </>
                  ) : (
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5" htmlFor="apply-message">Tell us about yourself <span className="text-gray-300">(optional)</span></label>
                    <textarea
                      id="apply-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Why does Solu's mission resonate with you?"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7941D] transition-colors resize-none"
                    />
                  </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">CV / Resume <span className="text-gray-300">(optional)</span></label>
                    <label
                      htmlFor="apply-cv"
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border cursor-pointer transition-colors text-sm ${
                        cvFile ? "border-[#F7941D] bg-orange-50" : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <svg width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 text-[#F7941D]">
                        <path d="M9 1H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6L9 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                        <path d="M9 1v5h5M5.5 9.5 8 7l2.5 2.5M8 7v5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className={cvFile ? "text-gray-800 truncate" : "text-gray-400"}>
                        {cvFile ? cvFile.name : "Upload your CV or resume"}
                      </span>
                      {cvFile && (
                        <button
                          type="button"
                          onClick={(e) => { e.preventDefault(); setCvFile(null) }}
                          className="ml-auto shrink-0 text-gray-400 hover:text-gray-600"
                          aria-label="Remove file"
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                        </button>
                      )}
                    </label>
                    <input
                      id="apply-cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
                    />
                    <p className="text-xs text-gray-400 mt-1">PDF, DOC or DOCX up to 5 MB</p>
                  </div>

                  {formState === "error" && (
                    <p className="text-xs text-red-500">Something went wrong. Please try again or email us directly.</p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="w-full bg-[#F7941D] text-white text-sm font-semibold py-3 rounded-full hover:bg-[#e08510] transition-all shadow-md shadow-orange-200/50 disabled:opacity-60"
                  >
                    {formState === "submitting" ? "Sending..." : "Submit application"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
