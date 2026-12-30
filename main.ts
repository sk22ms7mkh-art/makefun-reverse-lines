import { readFileSync, writeSync } from "node:fs";
const text = readFileSync(process.argv[2], "utf8");
if (text.length === 0) process.exit(0);
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
lines.reverse();
writeSync(1, lines.join("\n") + "\n");
