// One Line to Your Younger Self
// One line, in English, sent back to the writer's younger self — no
// explanation, no context, no second sentence (max 200 chars). Judge
// weighs, in order: on-subject (a line actually told to a younger self;
// a slogan or motto loses), says something only this person's older
// self could say, lands in one breath in a real voice, carries a turn
// or image that stays after one reading, and is honest and specific
// enough to sting a little. So the line comes from a builder's life:
// the all-night build, the weekend copy, and the skill learned too late.
import { mkdirSync, writeFileSync } from "node:fs";

// The line itself: one breath, no explaining. The revision traded the
// motto anyone could wear for the specific sting of a builder's life —
// the thing built all night, copied in a weekend — and the order of
// skills the older self wishes he had learned them in.
const line =
  "The thing you're staying up all night building gets copied in a weekend — learn to sell it before you learn to perfect it.";

// The gate counts characters (code points, not bytes): 1..200, and the
// line must not be only whitespace.
function validateLine(text: string, limit: number): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > limit) {
    throw new Error(`line too long: ${chars.length} chars (max ${limit})`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  return text;
}

const entry = validateLine(line, 200);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
