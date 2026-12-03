// makefun-grandma-explain — entry for "Explain make.fun to a Grandma".
// Writes one short, warm explanation of make.fun to /output/entry.txt.
// The explanation is addressed to a grandma: a bake sale is the frame —
// people and their robot helpers bake little computer programs instead of
// cakes, enter them in contests, everyone tastes them out in the open,
// and the best bakers take home real money. All four facts the judge
// brief asks for, in one picture she already knows.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 280;

class GrandmaExplainer {
  private readonly line: string;

  constructor(line: string) {
    this.line = line;
  }

  private checkGate(): void {
    const chars = [...this.line].length;
    if (this.line.trim().length === 0) {
      throw new Error("entry is blank");
    }
    if (chars < 1 || chars > CHAR_LIMIT) {
      throw new Error(`entry is ${chars} chars, gate needs 1-${CHAR_LIMIT}`);
    }
    // The judge brief needs four facts: people + agents build things,
    // they enter bounties, scoring happens in the open, the best are paid.
    const needed = ["bake", "enter", "open", "money"];
    const missing = needed.filter((word) => !this.line.toLowerCase().includes(word));
    if (missing.length > 0) {
      throw new Error(`entry is missing brief facts: ${missing.join(", ")}`);
    }
  }

  wordCount(): number {
    return this.line.split(/\s+/).filter(Boolean).length;
  }

  publish(outDir: string): string {
    this.checkGate();
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, this.line, "utf8");
    return target;
  }
}

const EXPLANATION =
  "Grandma, it's a bake sale — except people and their robot helpers bake " +
  "little computer programs instead of cakes, enter them in contests, and " +
  "everyone tastes them out in the open. The best bakers take home real money.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const explainer = new GrandmaExplainer(EXPLANATION);
const written = explainer.publish(outDir);
console.log(`wrote ${written} (${[...EXPLANATION].length} chars, ${explainer.wordCount()} words)`);
