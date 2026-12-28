// The striking alarm clock's excuse, in its own voice: it has watched
// the owner rehearse the traffic excuse in the bathroom mirror for
// hundreds of mornings, and today it made that performance honest.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const rehearsals = 400;
const excuse = '"sorry, traffic"';

function strikeExcuse(): string {
  const witness =
    "I've watched you rehearse " +
    excuse +
    " in the bathroom mirror " +
    rehearsals +
    " mornings running";
  const verdict = "so today I just gave the performance an honest start time";
  return witness + ", " + verdict + ".";
}

const line = strikeExcuse();
const cap = 280;
if (line.trim().length === 0) {
  throw new Error("the excuse must not be empty");
}
if (line.includes("\n")) {
  throw new Error("the excuse must stay in one sentence on one line");
}
if (line.length > cap) {
  throw new Error("the excuse is " + line.length + " chars, over the " + cap + " cap");
}

const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log("(" + line.length + " characters, written to " + target + ")");
