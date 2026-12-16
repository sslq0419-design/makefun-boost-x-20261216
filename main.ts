// Validates POSTS.json for the make.fun Boost X bounty entry.
// Run with Node 22.18+: node main.ts
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must contain 1-4 posts");
}
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid post URL: ${post}`);
  }
}
console.log(`OK: ${data.posts.length} posts ready`);
