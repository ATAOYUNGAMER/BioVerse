import fs from "node:fs";
import { renderSlide, slideToPng } from "./src/slides.mjs";
for (const id of ["lesson-living-traits","lesson-biodiversity","lesson-taxonomy","lesson-membrane"]) {
  const topic = JSON.parse(fs.readFileSync(`topics/generated/${id}.json`, "utf8"));
  for (const idx of [0, 2, 6]) {
    const scene = topic.scenes[idx];
    const svg = renderSlide({ topic, scene, index: idx, total: topic.scenes.length });
    await slideToPng(svg, `../tmp-slides/${id}-${String(idx + 1).padStart(2, "0")}.png`);
  }
  console.log("ok", id);
}
