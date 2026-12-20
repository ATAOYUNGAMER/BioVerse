import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * BIOVERSE 3D realism & lifecycle helpers.
 *
 * Shared procedural PBR textures, studio lighting, safe PMREM/RoomEnvironment
 * disposal, and WebGL context-loss handling so every 3D lab looks grounded
 * (BioDigital / Mol* / Allen Cell Explorer inspired) without leaking GPU memory.
 */

interface SoftenOptions {
  /** Multiplier applied to HSL saturation (0 = greyscale, 1 = unchanged). */
  saturationFactor?: number;
  /** Chromatic colors brighter than this are pulled down gently. */
  maxLightness?: number;
}

export function softenColor(color: THREE.Color, options: SoftenOptions = {}): void {
  const { saturationFactor = 0.9, maxLightness = 0.66 } = options;
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);
  if (hsl.s < 0.08) return;
  const lightness =
    hsl.l > maxLightness ? maxLightness - (hsl.l - maxLightness) * 0.25 : hsl.l;
  color.setHSL(hsl.h, Math.min(1, hsl.s * saturationFactor), lightness);
}

/** Deterministic PRNG (Mulberry32) for repeatable organic textures. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Creates a seamless tileable organic cellular bump texture using layered
 * soft radial blobs on an offscreen canvas. Breaks up the flat "plastic toy"
 * look on membranes, organelles, organs, and globular proteins.
 */
export function createOrganicBumpTexture(seed = 42, size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    const rand = mulberry32(seed);

    // Broad organic undulations
    for (let i = 0; i < 65; i += 1) {
      const x = rand() * size;
      const y = rand() * size;
      const r = size * (0.06 + rand() * 0.14);
      const shade = Math.round(92 + rand() * 72);
      const drawBlob = (ox: number, oy: number) => {
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0, `rgba(${shade},${shade},${shade},0.34)`);
        grad.addColorStop(1, `rgba(${shade},${shade},${shade},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      };
      drawBlob(x, y);
      // Wrap edges for seamless tiling
      if (x - r < 0) drawBlob(x + size, y);
      if (x + r > size) drawBlob(x - size, y);
      if (y - r < 0) drawBlob(x, y + size);
      if (y + r > size) drawBlob(x, y - size);
    }

    // Fine micro-grain for cellular surface realism
    const img = ctx.getImageData(0, 0, size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = (rand() - 0.5) * 18;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a soft biological roughness variation map (higher values = matte,
 * lower values = slightly moist sheen).
 */
export function createTissueRoughnessTexture(seed = 99, size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#9a9a9a';
    ctx.fillRect(0, 0, size, size);
    const rand = mulberry32(seed);
    for (let i = 0; i < 48; i += 1) {
      const x = rand() * size;
      const y = rand() * size;
      const r = size * (0.08 + rand() * 0.16);
      const val = Math.round(110 + rand() * 95);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, `rgba(${val},${val},${val},0.35)`);
      grad.addColorStop(1, `rgba(${val},${val},${val},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Soft radial contact shadow texture placed beneath a 3D specimen so it
 * feels grounded inside the studio viewport instead of floating in a void.
 */
export function createContactShadowTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.48,
    );
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
    grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.12)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a grounded contact shadow plane mesh beneath a specimen.
 */
export function createContactShadowPlane(
  radius = 4.2,
  yOffset = -2.8,
  isDark = false,
): { mesh: THREE.Mesh; dispose: () => void } {
  const texture = createContactShadowTexture();
  const geometry = new THREE.PlaneGeometry(radius * 2, radius * 2);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: isDark ? 0.55 : 0.42,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = yOffset;
  mesh.renderOrder = -10;
  return {
    mesh,
    dispose: () => {
      texture.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}

/**
 * Safely creates a PMREM studio environment and immediately disposes the
 * temporary RoomEnvironment scene so it never leaks GPU geometries/materials.
 */
export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
): { dispose: () => void } {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const envTarget = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  scene.environment = envTarget.texture;
  return {
    dispose: () => {
      if (scene.environment === envTarget.texture) {
        scene.environment = null;
      }
      envTarget.dispose();
      pmrem.dispose();
    },
  };
}

/**
 * Clean 3-point scientific studio lighting rig (Key, Fill/Hemisphere, Rim)
 * inspired by BioDigital Human & Mol* viewers.
 */
export function setupStudioLighting(
  scene: THREE.Scene,
  isDark: boolean,
  options: { enableShadows?: boolean; keyPosition?: [number, number, number] } = {},
): { dispose: () => void } {
  const { enableShadows = true, keyPosition = [6, 9, 7] } = options;

  const hemi = new THREE.HemisphereLight(
    isDark ? 0xcbd5e1 : 0xffffff,
    isDark ? 0x1e293b : 0x94a3b8,
    isDark ? 0.65 : 0.9,
  );
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfffaf2, isDark ? 1.55 : 1.35);
  key.position.set(keyPosition[0], keyPosition[1], keyPosition[2]);
  if (enableShadows) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 35;
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -8;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 3;
  }
  scene.add(key);

  const fill = new THREE.DirectionalLight(isDark ? 0x93c5fd : 0xe0f2fe, isDark ? 0.55 : 0.45);
  fill.position.set(-7, -2, 5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(isDark ? 0x99f6e4 : 0xc7d2fe, isDark ? 0.75 : 0.45);
  rim.position.set(-3, 6, -8);
  scene.add(rim);

  return {
    dispose: () => {
      scene.remove(hemi, key, fill, rim);
      hemi.dispose();
      key.dispose();
      fill.dispose();
      rim.dispose();
    },
  };
}

/**
 * Attaches WebGL context loss/restore listeners so mobile browsers reclaiming
 * GPU memory show a graceful recovery state instead of a blank canvas.
 */
export function attachWebGLContextHandlers(
  canvas: HTMLCanvasElement,
  onLost: () => void,
  onRestored?: () => void,
): () => void {
  const handleLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  const handleRestored = () => {
    onRestored?.();
  };
  canvas.addEventListener('webglcontextlost', handleLost, false);
  canvas.addEventListener('webglcontextrestored', handleRestored, false);
  return () => {
    canvas.removeEventListener('webglcontextlost', handleLost, false);
    canvas.removeEventListener('webglcontextrestored', handleRestored, false);
  };
}

export interface SafeRendererOptions {
  isDark?: boolean;
  enableShadows?: boolean;
  maxPixelRatio?: number;
  exposure?: number;
}

/**
 * Safely creates a physically-calibrated WebGLRenderer (ACES Filmic tone mapping,
 * sRGB output, soft shadows) or returns null if WebGL is unavailable on the device.
 */
export function createSafeWebGLRenderer(
  options: SafeRendererOptions = {},
): THREE.WebGLRenderer | null {
  const {
    isDark = false,
    enableShadows = true,
    maxPixelRatio = 2,
    exposure,
  } = options;
  try {
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    // Mobile browsers keep orbit/pinch gestures on the canvas instead of scrolling the page.
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.display = 'block';
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = exposure ?? (isDark ? 1.06 : 1.0);
    if (enableShadows) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    return renderer;
  } catch {
    return null;
  }
}

export interface BioPhysicalUpgradeOptions extends SoftenOptions {
  /** Shared organic bump map to attach when the material has no bump/normal map. */
  bumpTexture?: THREE.Texture | null;
  /** Shared roughness variation map to attach when the material has no roughness map. */
  roughnessTexture?: THREE.Texture | null;
  bumpScale?: number;
  minRoughness?: number;
  /** Optional BioDigital-style moist clearcoat (applied on MeshPhysicalMaterial). */
  clearcoat?: number;
  clearcoatRoughness?: number;
}

/**
 * Upgrades a single Three.js material (or material array) with natural color
 * softening, organic bump/roughness variation, and optional physical clearcoat.
 */
export function upgradeMaterialToBioPhysical(
  material: THREE.Material | THREE.Material[] | null | undefined,
  options: BioPhysicalUpgradeOptions = {},
): void {
  if (!material) return;
  const {
    bumpTexture = null,
    roughnessTexture = null,
    bumpScale = 0.03,
    minRoughness = 0.36,
    clearcoat,
    clearcoatRoughness = 0.28,
    ...softenOpts
  } = options;

  const list = Array.isArray(material) ? material : [material];
  for (const item of list) {
    const standard = item as THREE.MeshStandardMaterial;
    if (!standard) continue;

    if (standard.color) softenColor(standard.color, softenOpts);
    if (standard.emissive) {
      softenColor(standard.emissive, softenOpts);
      if (typeof standard.emissiveIntensity === 'number' && standard.emissiveIntensity > 0.16) {
        standard.emissiveIntensity = 0.16;
      }
    }

    const physical = item as THREE.MeshPhysicalMaterial;
    const isPbr = standard.isMeshStandardMaterial || physical.isMeshPhysicalMaterial;
    if (!isPbr || standard.wireframe) continue;

    if (typeof standard.roughness === 'number' && standard.roughness < minRoughness && !standard.transparent) {
      standard.roughness = minRoughness;
    }
    if (bumpTexture && !standard.bumpMap && !standard.normalMap) {
      standard.bumpMap = bumpTexture;
      standard.bumpScale = standard.transparent ? bumpScale * 0.45 : bumpScale;
      standard.needsUpdate = true;
    }
    if (roughnessTexture && !standard.roughnessMap && !standard.transparent) {
      standard.roughnessMap = roughnessTexture;
      standard.needsUpdate = true;
    }
    if (typeof clearcoat === 'number' && physical.isMeshPhysicalMaterial) {
      physical.clearcoat = Math.max(physical.clearcoat || 0, clearcoat);
      physical.clearcoatRoughness = clearcoatRoughness;
      physical.needsUpdate = true;
    }
  }
}

export interface BioMaterialPassOptions extends SoftenOptions {
  /** Apply organic procedural bump map to untextured opaque/semi-opaque meshes. */
  addOrganicBump?: boolean;
  bumpScale?: number;
  /** Apply subtle roughness variation map. */
  addRoughnessMap?: boolean;
  /** Override minimum roughness to prevent plastic mirror reflections. */
  minRoughness?: number;
  /** Optional clearcoat applied to MeshPhysicalMaterial instances. */
  clearcoat?: number;
  clearcoatRoughness?: number;
}

/**
 * Softens every colored material under a scene graph and optionally attaches
 * shared procedural organic bump/roughness maps so models feel tactile and
 * biological rather than flat plastic. Returns a dispose() function for any
 * generated textures.
 */
export function softenSceneMaterials(
  root: THREE.Object3D,
  options: BioMaterialPassOptions = {},
): () => void {
  const {
    addOrganicBump = true,
    bumpScale = 0.03,
    addRoughnessMap = false,
    minRoughness = 0.36,
    clearcoat,
    clearcoatRoughness,
    ...softenOpts
  } = options;

  const bumpTex = addOrganicBump ? createOrganicBumpTexture(42, 256) : null;
  const roughTex = addRoughnessMap ? createTissueRoughnessTexture(99, 128) : null;

  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    upgradeMaterialToBioPhysical(mesh.material, {
      ...softenOpts,
      bumpTexture: bumpTex,
      roughnessTexture: roughTex,
      bumpScale,
      minRoughness,
      clearcoat,
      clearcoatRoughness,
    });
  });

  return () => {
    bumpTex?.dispose();
    roughTex?.dispose();
  };
}
