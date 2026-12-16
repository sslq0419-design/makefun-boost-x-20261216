// Validates POSTS.json for the make.fun Boost X bounty entry.
// Run with Node 22.18+: node main.ts
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must contain 1-4 posts");
}
for (const post of data.posts) {
  if (!post.quotedPostUrl?.startsWith("https://x.com/makefunai/status/")) {
    throw new Error(`Invalid quoted post URL: ${post.quotedPostUrl}`);
  }
  if (!post.text?.includes("@makefunai")) {
    throw new Error("Each post must mention @makefunai");
  }
  if (!/makefun-[a-z0-9]+-[a-z0-9]+-[a-z0-9]+/i.test(post.text)) {
    throw new Error("Each post must include a play code");
  }
}
console.log(`OK: ${data.posts.length} posts ready`);
