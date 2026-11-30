import { readFileSync } from "node:fs";

function decodeUtf8(bits: string): string {
  if (!/^[01]+$/.test(bits) || bits.length % 8 !== 0) {
    throw new Error("Expected a binary string made up of complete 8-bit bytes.");
  }

  const bytes: number[] = [];
  for (let index = 0; index < bits.length; index += 8) {
    const group = bits.slice(index, index + 8);
    bytes.push(Number.parseInt(group, 2));
  }

  // Decode the bytes together so UTF-8 characters spanning multiple bytes work.
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bytes));
}

const binary = readFileSync("binary-data.txt", "utf8").trim();
console.log(decodeUtf8(binary));
