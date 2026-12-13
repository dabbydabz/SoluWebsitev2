"use client"

// Opens the site-wide waitlist popup, which saves sign-ups to the waitlist sheet.
export function openWaitlist() {
  window.dispatchEvent(new CustomEvent("solu:open-waitlist"))
}

export function BlogWaitlistBanner() {
  return (
    <div className="mb-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between rounded-[20px] border border-orange-100 bg-[#FBF8F4] px-5 py-4">
      <p className="text-sm text-gray-700 leading-snug">
        <span className="font-bold text-gray-900">Solu opens to its First Circle first.</span>{" "}
        Get on the list and you&apos;re in before everyone else.
      </p>
      <button
        type="button"
        onClick={openWaitlist}
        className="shrink-0 bg-[#F7941D] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#e8850d] transition-all shadow-md shadow-orange-200/60 whitespace-nowrap cursor-pointer"
      >
        Join the waitlist
      </button>
    </div>
  )
}

export function BlogWaitlistButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={openWaitlist}
      className="inline-block bg-[#F7941D] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#e8850d] transition-all shadow-lg shadow-orange-200/60 cursor-pointer"
    >
      {label}
    </button>
  )
}
