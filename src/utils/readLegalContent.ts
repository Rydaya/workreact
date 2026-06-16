import { readFileSync } from "fs";
import path from "path";

export function readLegalContent(fileName: string) {
  return readFileSync(path.join(process.cwd(), "src/data", fileName), "utf-8");
}
