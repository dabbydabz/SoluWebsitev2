// Substantive-revision dates for blog posts.
//
// Each post in `lib/posts/articles/` carries a single `date` (first publication) and is owned
// by the article cron, so it has no place to record when an article's body was
// later rewritten. This map fills that gap: it maps a post slug to the ISO date
// (YYYY-MM-DD) of its most recent *substantive* content revision.
//
// It feeds the Article schema `dateModified` on /blog/[slug] and a visible
// "Last updated" line, so Google and AI answer engines can see that older
// articles have been refreshed. 2026 AEO research treats a `dateModified` that is
// distinct from `datePublished` as a hard freshness signal for citation
// eligibility; when it equals `datePublished` the refresh work is invisible.
//
// Only add an entry when an article's *content* changed in a meaningful way
// (rewritten sections, new citations, restructured answer) — not for typo fixes
// or metadata-only edits. Dates below are sourced from real commits in this repo:
//   43866b1  2026-07-01  Monthly article patch (Answer Blocks, citations)
//   8c792b9  2026-08-02  Monthly article patch (Answer Blocks, Solu mentions, citations)
//   6407d9d  2026-10-01  Monthly article patch (Answer Blocks, Solu mentions, PMID citations, internal links)
//   eff5c42  2026-11-01  Monthly article patch (Answer Blocks, verified PMID citations, comparison tables, internal links)
//   92893d4  2026-12-01  Monthly article patch (corrected miscited PMID, evidence-scope trust lines, question H2s, specific app links)
//   8fa1bf0  2027-01-01  Monthly article patch (corrected citations, rewritten Answer Blocks, 2025 wearable accuracy studies)
//   2ba96f8  2027-01-01  Citation fixes in what-foods-help-balance-hormones-naturally
//
// The monthly article-patch cron should append to this map when it patches a post.

export const postRevisions: Record<string, string> = {
  "eating-for-your-cycle": "2027-01-01",
  "which-health-tracker-is-best-for-women": "2027-01-01",
  "top-health-apps-for-women": "2027-01-01",
  "what-foods-help-balance-hormones-naturally": "2027-01-01",
  "understanding-your-four-cycle-phases": "2026-12-01",
  "how-to-train-with-your-cycle": "2026-12-01",
  "which-health-app-is-most-accurate-for-women": "2026-11-01",
  "what-is-the-3-3-3-rule-for-working-out": "2026-11-01",
  "top-10-health-and-fitness-apps-for-women": "2026-11-01",
  "which-exercise-is-best-for-females": "2026-10-01",
  "is-female-focused-fitness-worth-it": "2026-10-01",
  "what-is-the-best-way-to-track-your-hormones-at-home": "2026-10-01",
}

/** ISO revision date for a slug, or undefined if the post has not been revised since publication. */
export function getRevisionDate(slug: string): string | undefined {
  return postRevisions[slug]
}
