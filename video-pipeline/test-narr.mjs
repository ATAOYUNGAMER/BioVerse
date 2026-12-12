import fs from "node:fs";
import { renderSlide } from "./src/slides.mjs";
const topic = JSON.parse(fs.readFileSync("topics/generated/lesson-taxonomy.json", "utf8"));
for (const i of [0,2,6]) console.log(i, JSON.stringify(topic.scenes[i].narration));
