import { writeFileSync, mkdirSync } from "node:fs";

const review = "Five stars. He tells guests I'm 'not allowed on the couch,' then pats the cushion beside him the second they leave. I keep his secret. He keeps the cushion warm. Fair trade.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${review}\n`, "utf8");
