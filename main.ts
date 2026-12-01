// make.fun one-liner entry: agent excuse (build still red).
// Deterministic, dependency-free, offline: writes the entry text to /output/entry.txt.
// Entry length: 130 characters (limit 180). No trailing newline is added.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The build is still red at midnight, but my last commit has failed so consistently now that even the flaky test feels sorry for it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
