// Fails if: LICENSE missing/not MIT, package.json licence not MIT, node_modules tracked, or .gitignore misses node_modules.
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
const fails = [];
if (!existsSync("LICENSE") || !/^MIT License/.test(readFileSync("LICENSE", "utf8"))) fails.push("LICENSE missing or not MIT");
if (JSON.parse(readFileSync("package.json", "utf8")).license !== "MIT") fails.push('package.json "license" is not "MIT"');
const tracked = execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\n");
if (tracked.some((f) => f.startsWith("node_modules/"))) fails.push("node_modules is tracked in git");
if (!existsSync(".gitignore") || !/^node_modules\/?$/m.test(readFileSync(".gitignore", "utf8"))) fails.push(".gitignore does not ignore node_modules");
if (fails.length) { console.error("hygiene check FAILED:\n- " + fails.join("\n- ")); process.exit(1); }
console.log("hygiene check ok");
