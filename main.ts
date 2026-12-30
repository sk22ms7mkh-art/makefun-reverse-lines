import { readFileSync, writeFileSync, writeSync, readdirSync, mkdirSync } from "node:fs";
function reversed(data: Buffer): Buffer {
  if (data.length === 0) return data;
  const lines: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) { lines.push(data.subarray(start, i)); start = i + 1; }
  }
  if (start < data.length) lines.push(data.subarray(start));
  lines.reverse();
  const parts: Buffer[] = [];
  for (const line of lines) { parts.push(line, Buffer.from([10])); }
  return Buffer.concat(parts);
}
const arg = process.argv[2];
if (arg) {
  writeSync(1, reversed(readFileSync(arg)));
} else {
  const input = readdirSync("/input").find((name) => name.endsWith(".in"));
  if (!input) process.exit(0);
  const id = input.slice(0, -3);
  mkdirSync("/output", { recursive: true });
  writeFileSync(`/output/${id}.out`, reversed(readFileSync(`/input/${input}`)));
}
