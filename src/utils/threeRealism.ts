import * as THREE from 'three';

/**
 * BIOVERSE 3D realism pass.
 *
 * Procedural biology scenes tend to look like toys when materials use fully
 * saturated "candy" colors. Real microscopy/anatomy references are much more
 * muted: dusty roses, olive greens, ochre browns and slate violets.
 *
 * This helper keeps the hue relationships the scenes were built with, but
 * lowers saturation and caps lightness for chromatic materials, and dims
 * emissive glow. Neutral materials (white, greys, black) are left untouched.
 */

interface SoftenOptions {
  /** Multiplier applied to HSL saturation (0 = greyscale, 1 = unchanged). */
  saturationFactor?: number;
  /** Chromatic colors brighter than this are pulled down gently. */
  maxLightness?: number;
}

export function softenColor(color: THREE.Color, options: SoftenOptions = {}): void {
  const { saturationFactor = 0.4, maxLightness = 0.68 } = options;
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);
  // Keep whites, greys and near-blacks exactly as authored.
  if (hsl.s < 0.09) return;
  const lightness =
    hsl.l > maxLightness ? maxLightness - (hsl.l - maxLightness) * 0.35 : hsl.l;
  color.setHSL(hsl.h, hsl.s * saturationFactor, lightness);
}

/**
 * Softens every colored material under a scene graph. Call once, right before
 * the first render, so the animation loop keeps its own color updates.
 */
export function softenSceneMaterials(root: THREE.Object3D, options: SoftenOptions = {}): void {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      const standard = material as THREE.MeshStandardMaterial;
      if (!standard) continue;
      if (standard.color) softenColor(standard.color, options);
      if (standard.emissive) {
        softenColor(standard.emissive, options);
        if (typeof standard.emissiveIntensity === 'number' && standard.emissiveIntensity > 0.18) {
          standard.emissiveIntensity = 0.18;
        }
      }
    }
  });
}
