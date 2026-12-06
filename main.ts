import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, reviewed as if dinner on the Moon had just ended:
// the view earns the stars, the floating soup and the bill lose them.
const review =
  "Two stars for the Moon: an unmatched Earthrise view, undone by soup that left the bowl before I could taste it, service in slow orbit, and a bill so steep it was the only thing with gravity.";

// Fail loudly rather than submit an entry the gate would refuse:
// the brief allows one sentence of at most 240 characters.
if (review.length > 240 || review.split(".").length !== 2) {
  throw new Error(`review must be one sentence within 240 chars, got ${review.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
