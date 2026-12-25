import fs from "fs";
const [name] = fs.readdirSync("/input");
const lines = fs.readFileSync("/input/" + name, "utf8").split("\n");
if (lines.at(-1)) lines.push("");
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", lines.map(line => [...line].reverse().join("")).join("\n"));
