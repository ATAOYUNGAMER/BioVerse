import fs from "node:fs";
import { renderSlide, slideToPng } from "./src/slides.mjs";
const topic = JSON.parse(fs.readFileSync("topics/generated/lesson-cells.json", "utf8"));
fs.mkdirSync("../tmp-slides", { recursive: true });
for (const [i, scene] of topic.scenes.entries()) {
  const svg = renderSlide({ topic, scene, index: i, total: topic.scenes.length });
  await slideToPng(svg, `../tmp-slides/cells-${String(i + 1).padStart(2, "0")}.png`);
  console.log("ok", i + 1, scene.title);
}
