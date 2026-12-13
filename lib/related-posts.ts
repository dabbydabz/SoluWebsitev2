import type { Post } from "./posts"

const overlap = (a: string[] = [], b: string[] = []) => a.filter((x) => b.includes(x)).length

// Picks the posts closest in subject to `post`, using the tags every article
// already carries. Ties go to the posts that follow it in publication order
// (wrapping round), so internal links spread across the whole blog instead of
// every article pointing at the same few.
export function getRelatedPosts(post: Post, posts: Post[], count = 2): Post[] {
  const start = posts.findIndex((p) => p.slug === post.slug)
  const others = [...posts.slice(start + 1), ...posts.slice(0, start)]
  const score = (p: Post) =>
    overlap(post.topics, p.topics) * 3 +
    (post.phase && post.phase !== "General" && post.phase === p.phase ? 2 : 0) +
    (post.category === p.category ? 2 : 0) +
    overlap(post.interests, p.interests)
  // Array.sort is stable, so equal scores keep the order of `others`.
  return others.sort((a, b) => score(b) - score(a)).slice(0, count)
}
