import { NextResponse } from "next/server"
import { posts } from "@/lib/posts"

// Full-text index for the blog search box, fetched only when a reader uses it.
// Keeping it out of /blog stops every article body being embedded in that
// page's HTML (Googlebot reads only the first 2MB of a page).

export const dynamic = "force-static"

export function GET() {
  const index = Object.fromEntries(
    posts.map((p) => [p.slug, p.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toLowerCase()]),
  )
  return NextResponse.json(index, { headers: { "X-Robots-Tag": "noindex" } })
}
