import { readFileSync, writeFileSync } from "node:fs";

function decodeManchester(samples: unknown): string {
  if (!Array.isArray(samples) || samples.length === 0 || samples.length % 2 !== 0) {
    throw new Error("Expected a non-empty array containing an even number of voltage samples.");
  }

  const bits: string[] = [];

  // Each bit is represented by two readings, one from each half of the bit.
  for (let index = 0; index < samples.length; index += 2) {
    const first: unknown = samples[index];
    const second: unknown = samples[index + 1];

    if (typeof first !== "number" || typeof second !== "number" ||
        !Number.isFinite(first) || !Number.isFinite(second) || first === second) {
      throw new Error("Invalid voltage transition at sample pair " + (index / 2 + 1) + ".");
    }

    bits.push(second > first ? "1" : "0");
  }

  return bits.join("");
}

const inputPath = process.argv[2] ?? "currents.json";
const samples: unknown = JSON.parse(readFileSync(inputPath, "utf8"));
const binary = decodeManchester(samples);
writeFileSync("binary-data.txt", binary, "utf8");
