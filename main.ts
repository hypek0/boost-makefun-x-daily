// Place the bounty post list in the configured output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Keep paths configurable for the make.fun runner and local use.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

/** Copy the bounty's post list into the requested output directory. */
function copyPosts(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const source = join(BOT_DIR, "POSTS.json");
  const destination = join(OUTPUT_DIR, "POSTS.json");
  copyFileSync(source, destination);
}

// The entry packages the four quote-post URLs for the bounty evaluator.
try {
  copyPosts();
} catch (error) {
  console.error("Failed to copy POSTS.json:", error);
  process.exit(1);
}
