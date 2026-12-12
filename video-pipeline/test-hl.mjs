import fs from "node:fs";
import { extractHighlights } from "./src/slides.mjs";
const topic = JSON.parse(fs.readFileSync("topics/generated/lesson-cells.json", "utf8"));
for (const s of topic.scenes) console.log(s.id, JSON.stringify(extractHighlights(s.narration)));
