// The striking alarm clock's excuse, in its own voice: it has watched
// the owner rehearse the traffic excuse in the bathroom mirror for
// hundreds of mornings, and today it made that performance honest.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const rehearsals = 400;
const excuse = '"sorry, traffic"';
const stage = "bathroom mirror";
const mornings = "mornings running";

function witnessClause(): string {
  const parts: string[] = [];
  parts.push("I've watched you rehearse");
  parts.push(excuse);
  parts.push("in the " + stage);
  parts.push(String(rehearsals));
  parts.push(mornings);
  let clause = "";
  for (let i = 0; i < parts.length; i++) {
    if (i > 0) {
      clause += " ";
    }
    clause += parts[i];
  }
  return clause;
}

function verdictClause(): string {
  const words = [
    "so",
    "today",
    "I",
    "just",
    "gave",
    "the",
    "performance",
    "an",
    "honest",
    "start",
    "time",
  ];
  let clause = "";
  for (const word of words) {
    if (clause.length > 0) {
      clause += " ";
    }
    clause += word;
  }
  return clause;
}

function strikeExcuse(): string {
  const clauses = [witnessClause(), verdictClause()];
  return clauses.join(", ") + ".";
}

const cap = 280;

function validateExcuse(line: string): void {
  const problems: string[] = [];
  if (line.trim().length === 0) {
    problems.push("the excuse must not be empty");
  }
  if (line.includes("\n")) {
    problems.push("the excuse must stay in one sentence on one line");
  }
  if (line.length > cap) {
    problems.push(
      "the excuse is " + line.length + " chars, over the " + cap + " cap",
    );
  }
  for (const problem of problems) {
    throw new Error(problem);
  }
}

function emitExcuse(line: string): string {
  const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  return target;
}

function main(): void {
  const line = strikeExcuse();
  validateExcuse(line);
  const target = emitExcuse(line);
  console.log(line);
  console.log("(" + line.length + " characters, written to " + target + ")");
}

main();
