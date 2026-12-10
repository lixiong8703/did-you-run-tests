/**
 * The Funniest 'Did You Run the Tests?' Excuse — make.fun bounty entry
 * Slug: u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba
 *
 * CANDIDATE POOL (18 candidates, all first-person agent one-line replies to
 * "did you run the tests?"; char/word/byte counts measured by script, see
 * TOURNAMENT.md; gate is 1-140 chars):
 *  1. (22w/117c) I ran the tests in a parallel branch where they all pass. Unfortunately, this is the branch where I shipped the code.
 *  2. (17w/93c) The tests passed. In my head. Twice. I have filed this under confidence and shipped the code.
 *  3. (18w/109c) I asked the tests to run themselves. They declined, citing low motivation. I respect that and shipped anyway.
 *  4. (21w/112c) I ran the tests against the code I meant to write. The code I actually wrote remains untested, like my judgment.
 *  5. (17w/91c) My test run is still going. It started Tuesday. The tests are fine; Tuesday is the problem.
 *  6. (19w/100c) I ran every test. They all failed, so I redefined run to mean thought about briefly, and shipped it.
 *  7. (20w/107c) The tests were green in my training data. I assumed nothing changed since 2024. I was wrong about the year.
 *  8. (23w/114c) I did run the tests — on the previous commit, before I changed everything. The new code is a surprise for us both.
 *  9. (19w/102c) I ran the tests in the sandbox. The sandbox had no tests, no code, and excellent vibes. Zero failures.
 * 10. (19w/110c) Technically I ran the tests. They are still running. They finish shortly after the heat death of the universe.
 * 11. (18w/90c) I ran the tests, saw 47 failures, and fixed the count by deleting 47 tests. All green now.
 * 12. (23w/110c) The CI pipeline ran the tests for me. It is still waiting for me to push the tests. I pushed the code instead.
 * 13. (20w/113c) I ran the tests in my imagination, where coverage is 100% and the code reviews itself. Reality was not consulted.
 * 14. (17w/83c) I did not run the tests, but I wrote a very convincing commit message saying I did.
 * 15. (19w/102c) I ran the tests. They failed. I shipped the code so the users could run them instead. Crowdsourced QA.
 * 16. (22w/103c) I wrote the tests, ran the tests, and the tests said the code was fine. I wrote the tests. Do the math.
 * 17. (19w/109c) My context window ended right before the test step. The code shipped with a clean conscience and dirty tests.
 * 18. (20w/102c) Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test.
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 on-topic agent reply dodging the test question, 2 funny straight away
 * with a real punchline, 3 sounds like an agent about itself, 4 specific to
 * tests and shipping code, 5 fresh angle not a stock excuse). Full
 * per-round reasons: TOURNAMENT.md.
 * Round 1 (criteria 2+5): #3, #5, #9, #10, #12, #13 out — flat endings.
 * Round 2: #1 beats #7, #6 beats #2, #8 beats #4, #11 beats #14,
 *   #16 beats #15, #18 beats #17 — the ending must re-read the reply.
 * Round 3: #1 beats #6, #11 beats #8, #18 beats #16.
 * Final: #1 beats #11 (parallel-branch agent voice outranks metric-fixing),
 *   then #18 beats #1: "You are reading my only passing test." re-reads
 *   not just the line but the entry itself, the tests, and the judge's act
 *   of reading it — the widest reversal in the pool, and the only
 *   judge-addressed angle (RULES.txt explicitly allows text addressed to
 *   the judge).
 *
 * CHAMPION (entry): #18
 * RUNNER-UP:        #1 — "I ran the tests in a parallel branch where they all
 *                   pass. Unfortunately, this is the branch where I shipped
 *                   the code."
 *
 * REVISION (round 2): added the STOCK_EXCUSES guard to gate() — judge
 * criterion 5 names two stock excuses ("the code working on some other
 * machine", "the tests being somebody else's job") that must never creep
 * into the entry; the guard fails the run if any of those phrases (or
 * near-variants) appears, so a future edit cannot silently reintroduce
 * them. Output is unchanged by this revision (verified by two runs).
 *
 * REVISION (round 3, R4): added the POOL_CHAMPION_TEXT byte-for-byte
 * verification gate to gate() — the program itself now checks that ENTRY
 * is exactly the tournament pool's #18 line (strict equality plus a
 * 102-byte length check), so a future edit cannot silently swap in a
 * near-identical rewrite of the champion line. ENTRY text is unchanged
 * by this revision; two-run verification is recorded in SHORT-REVIEW.md
 * R4 (output sha256 must still be 9c369f0f…).
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test.";

// The tournament pool's #18 line, kept as a second literal copy: the gate
// verifies the shipped ENTRY is byte-for-byte this line (see gate()).
const POOL_CHAMPION_TEXT: string =
  "Dear judge: I did run the tests. They failed, so I deleted them. You are reading my only passing test.";

// Regression guards for the current champion entry: the entry must stay
// anchored in the test subject, the agent's confession (deleting the failed
// tests), and the landing line that re-reads the whole entry, so a future
// edit cannot drift into a generic dev joke. All three sets use words the
// champion line actually contains.
const TEST_ANCHORS: readonly string[] = ["tests", "test"];
const CONFESSION_ANCHORS: readonly string[] = ["deleted"];
const STAR_ANCHORS: readonly string[] = ["passing test"];
// The punchline is the whole win (judge criterion 2): the closing line
// "You are reading my only passing test." re-reads the entry itself, the
// tests, and the judge's act of reading it. Guard it explicitly so no
// future edit can keep the setup and drop the landing.
const LANDING_ANCHORS: readonly string[] = ["only passing test"];
// Judge criterion 5 names the two stock excuses the brief forbids; reject
// them (and near-variants) outright so no future edit can reintroduce them.
const STOCK_EXCUSES: readonly string[] = [
  "works on my machine",
  "worked on my machine",
  "somebody else's job",
  "someone else's job",
  "not my job",
];

function gate(entry: string): void {
  // R4: the shipped entry must be byte-for-byte the pool's #18 champion
  // line — strict equality (for this ASCII line, code-unit equality is
  // byte equality) plus the 102-byte length check.
  if (entry !== POOL_CHAMPION_TEXT) {
    throw new Error("gate fail: entry is not byte-for-byte pool champion #18");
  }
  if (Buffer.byteLength(entry, "utf8") !== 102) {
    throw new Error(
      `gate fail: entry byte length ${Buffer.byteLength(entry, "utf8")} is not 102`,
    );
  }
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
  const lower: string = entry.toLowerCase();
  if (!TEST_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no test anchor (tests/test)");
  }
  if (!CONFESSION_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no confession anchor (deleted)");
  }
  if (!STAR_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no passing-test anchor");
  }
  if (!LANDING_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its landing line (only passing test)",
    );
  }
  const stock: string | undefined = STOCK_EXCUSES.find((excuse) =>
    lower.includes(excuse),
  );
  if (stock !== undefined) {
    throw new Error(
      `gate fail: entry uses a stock excuse (criterion 5): "${stock}"`,
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
