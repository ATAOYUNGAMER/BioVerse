import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { getDeviceProfile } from './device';

/**
 * Ortak 3D laboratuvar çerçevesi.
 *
 * Tüm 3D lablar (hücre, kloroplast, DNA, enzim, molekül, 9. sınıf zar sahnesi)
 * tek bir paylaşılan requestAnimationFrame döngüsünü, tek görünürlük/sekme
 * duraklatma mantığını, cihaz yeteneğine göre ölçeklenen çözünürlüğü,
 * dokunmatik kontrolleri ve WebGL hata/yedek davranışını buradan alır.
 */

export type Lab3DTick = (dt: number, elapsed: number, now: number) => void;

export interface Lab3DControlsOptions {
  enableDamping?: boolean;
  dampingFactor?: number;
  minDistance?: number;
  maxDistance?: number;
  enablePan?: boolean;
  target?: [number, number, number];
}

export interface Lab3DFrameOptions {
  /** Boyutu layout tarafından belirlenen dış kapsayıcı. Görünürlük ve yeniden boyutlandırma buradan izlenir. */
  container: HTMLElement;
  /** Canvas'ın ekleneceği öğe. Varsayılan: container. */
  mount?: HTMLElement;
  isDark?: boolean;
  alpha?: boolean;
  antialias?: boolean;
  enableShadows?: boolean;
  exposure?: number;
  /** Ek piksel oranı üst sınırı (cihaz profili ve yazılım GL tespiti ayrıca uygulanır). */
  maxPixelRatio?: number;
  clearAlpha?: number;
  /** Sahne arka plan rengi. Verilmezse saydam kalır (null). */
  background?: THREE.ColorRepresentation | null;
  camera?: {
    fov?: number;
    near?: number;
    far?: number;
    position?: [number, number, number];
  };
  controls?: Lab3DControlsOptions | false;
  fallbackWidth?: number;
  fallbackHeight?: number;
  onContextLost?: () => void;
  onContextRestored?: () => void;
  onResize?: (width: number, height: number) => void;
}

export interface Lab3DFrame {
  container: HTMLElement;
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls | null;
  canvas: HTMLCanvasElement;
  /** Yazılım tabanlı GPU (SwiftShader vb.) tespit edildi mi? */
  isSoftwareGl: boolean;
  /** Düşük güçlü cihaz veya yazılım GL. */
  isLowPower: boolean;
  /** Bu cihaz için seçilen çözünürlük çarpanı. */
  pixelRatio: number;
  /** Paylaşılan animasyon döngüsüne katıl. tick her karede çağrılır, ardından çizim yapılır. */
  start(tick?: Lab3DTick): void;
  /** Animasyon döngüsünü duraklat (kare çizimi istek üzerine devam eder). */
  stop(): void;
  /** Bir sonraki paylaşılan karede tek çizim iste (görünür değilse görünür olunca çizilir). */
  requestRender(): void;
  /** Hemen çiz (kontrol değişikliği gibi anlık geri bildirimler için). */
  renderNow(): void;
  /** Varsayılan renderer.render çağrısını laba özel çizim fonksiyonuyla değiştir. */
  setDraw(draw: () => void): void;
  isRunning(): boolean;
  dispose(): void;
}

const SOFTWARE_GL_PATTERN = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i;

interface FrameRecord {
  inView: boolean;
  loopRunning: boolean;
  loopTick: Lab3DTick | null;
  renderQueued: boolean;
  elapsed: number;
  contextLost: boolean;
  lastLoopDrawAt: number;
  minLoopIntervalMs: number;
  draw: () => void;
}

const records = new Set<FrameRecord>();
let sharedRafId = 0;
let lastTickTime = 0;
let docHidden = typeof document !== 'undefined' ? document.hidden : false;
let docListenerAttached = false;

function ensureDocumentListener(): void {
  if (docListenerAttached || typeof document === 'undefined') return;
  docListenerAttached = true;
  docHidden = document.hidden;
  document.addEventListener('visibilitychange', () => {
    docHidden = document.hidden;
    if (docHidden) {
      if (sharedRafId) {
        window.cancelAnimationFrame(sharedRafId);
        sharedRafId = 0;
      }
      return;
    }
    lastTickTime = performance.now();
    scheduleSharedLoop();
  });
}

function hasRunnableFrame(): boolean {
  if (docHidden) return false;
  for (const rec of records) {
    if (!rec.inView || rec.contextLost) continue;
    if (rec.loopRunning || rec.renderQueued) return true;
  }
  return false;
}

/** Kayıtlı tüm lablar için tek paylaşılan requestAnimationFrame döngüsünü başlatır. */
function scheduleSharedLoop(): void {
  if (sharedRafId || typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!hasRunnableFrame()) return;
  lastTickTime = performance.now();
  sharedRafId = window.requestAnimationFrame(runSharedLoop);
}

function runSharedLoop(now: number): void {
  sharedRafId = 0;
  const dt = Math.min(0.05, Math.max(0, (now - lastTickTime) / 1000));

  for (const rec of records) {
    if (!rec.inView || rec.contextLost) continue;

    if (rec.loopRunning && rec.loopTick) {
      // Yazılım GL cihazlarda animasyonu ~18 fps ile sınırlayarak pil ve CPU tasarrufu sağla.
      if (rec.minLoopIntervalMs > 0 && now - rec.lastLoopDrawAt < rec.minLoopIntervalMs) {
        continue;
      }
      rec.lastLoopDrawAt = now;
      rec.elapsed += dt;
      try {
        rec.loopTick(dt, rec.elapsed, now);
      } catch (error) {
        console.error('[lab3d] frame tick failed', error);
      }
      if (rec.contextLost) continue;
      rec.renderQueued = false;
      try {
        rec.draw();
      } catch (error) {
        console.error('[lab3d] frame draw failed', error);
      }
    } else if (rec.renderQueued) {
      rec.renderQueued = false;
      try {
        rec.draw();
      } catch (error) {
        console.error('[lab3d] frame draw failed', error);
      }
    }
  }

  if (hasRunnableFrame()) {
    lastTickTime = now;
    sharedRafId = window.requestAnimationFrame(runSharedLoop);
  }
}

/** WebGL bu cihaz/tarayıcıda kullanılabilir mi? */
export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function readRendererString(renderer: THREE.WebGLRenderer): string {
  try {
    const gl = renderer.getContext();
    return gl ? String(gl.getParameter(gl.RENDERER) || '') : '';
  } catch {
    return '';
  }
}

function attachContextHandlers(
  canvas: HTMLCanvasElement,
  onLost: () => void,
  onRestored: () => void,
): () => void {
  const handleLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  const handleRestored = () => onRestored();
  canvas.addEventListener('webglcontextlost', handleLost, false);
  canvas.addEventListener('webglcontextrestored', handleRestored, false);
  return () => {
    canvas.removeEventListener('webglcontextlost', handleLost, false);
    canvas.removeEventListener('webglcontextrestored', handleRestored, false);
  };
}

/**
 * Ortak 3D sahne/kamera/döngü çerçevesini kurar.
 * WebGL başlatılamazsa null döner; çağıran taraf yedek görünüm göstermelidir.
 */
export function createLab3DFrame(options: Lab3DFrameOptions): Lab3DFrame | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  const { container } = options;
  const mount = options.mount ?? container;
  const profile = getDeviceProfile();
  const fallbackWidth = options.fallbackWidth ?? 640;
  const fallbackHeight = options.fallbackHeight ?? 420;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: options.antialias ?? true,
      alpha: options.alpha ?? true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const isSoftwareGl = SOFTWARE_GL_PATTERN.test(readRendererString(renderer));
  const isLowPower = profile.isLowPower || isSoftwareGl;
  const pixelRatio = isSoftwareGl
    ? 1
    : Math.min(window.devicePixelRatio || 1, profile.maxPixelRatio, options.maxPixelRatio ?? 2);

  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = options.exposure ?? (options.isDark ? 1.06 : 1.0);
  if (options.enableShadows && !isSoftwareGl) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  if (options.clearAlpha !== undefined) renderer.setClearAlpha(options.clearAlpha);

  const canvas = renderer.domElement;
  canvas.style.touchAction = 'none';
  canvas.style.display = 'block';

  const width = container.clientWidth || fallbackWidth;
  const height = container.clientHeight || fallbackHeight;
  renderer.setSize(width, height);
  mount.innerHTML = '';
  mount.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.background =
    options.background === undefined || options.background === null
      ? null
      : new THREE.Color(options.background);

  const cameraCfg = options.camera ?? {};
  const camera = new THREE.PerspectiveCamera(
    cameraCfg.fov ?? 42,
    width / height,
    cameraCfg.near ?? 0.1,
    cameraCfg.far ?? 100,
  );
  if (cameraCfg.position) camera.position.set(...cameraCfg.position);
  else camera.position.set(0, 0, 8);

  let controls: OrbitControls | null = null;
  if (options.controls !== false) {
    const ctrlCfg = options.controls ?? {};
    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = ctrlCfg.enableDamping ?? true;
    controls.dampingFactor = ctrlCfg.dampingFactor ?? 0.08;
    controls.minDistance = ctrlCfg.minDistance ?? 0;
    controls.maxDistance = ctrlCfg.maxDistance ?? Infinity;
    controls.enablePan = ctrlCfg.enablePan ?? true;
    // Dokunmatik: tek parmak döndürme, iki parmak yakınlaştırma + kaydırma.
    controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    if (ctrlCfg.target) controls.target.set(...ctrlCfg.target);
    controls.update();
  }

  const record: FrameRecord = {
    inView: true,
    loopRunning: false,
    loopTick: null,
    renderQueued: false,
    elapsed: 0,
    contextLost: false,
    lastLoopDrawAt: 0,
    minLoopIntervalMs: isSoftwareGl ? 55 : 0,
    draw: () => renderer.render(scene, camera),
  };

  let disposed = false;

  const requestRender = () => {
    if (disposed) return;
    record.renderQueued = true;
    ensureDocumentListener();
    scheduleSharedLoop();
  };

  const renderNow = () => {
    if (disposed || record.contextLost) return;
    record.draw();
  };

  let frame!: Lab3DFrame;

  const detachContext = attachContextHandlers(
    canvas,
    () => {
      record.contextLost = true;
      record.renderQueued = false;
      options.onContextLost?.();
    },
    () => {
      record.contextLost = false;
      options.onContextRestored?.();
      requestRender();
    },
  );

  // Görünür alan dışına çıkınca döngüyü duraklat.
  let intersectionObserver: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          record.inView = entry.isIntersecting || entry.intersectionRatio > 0;
        }
        if (record.inView) {
          lastTickTime = performance.now();
          scheduleSharedLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);
  }

  let lastWidth = width;
  let lastHeight = height;
  const applyResize = () => {
    if (disposed) return;
    const nextW = container.clientWidth || fallbackWidth;
    const nextH = container.clientHeight || fallbackHeight;
    if (nextW === lastWidth && nextH === lastHeight) return;
    lastWidth = nextW;
    lastHeight = nextH;
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
    options.onResize?.(nextW, nextH);
    requestRender();
  };

  let resizeObserver: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(applyResize);
    resizeObserver.observe(container);
  }
  window.addEventListener('resize', applyResize);
  window.addEventListener('orientationchange', applyResize);

  frame = {
    container,
    renderer,
    scene,
    camera,
    controls,
    canvas,
    isSoftwareGl,
    isLowPower,
    pixelRatio,
    start(tick?: Lab3DTick) {
      if (disposed) return;
      record.loopTick = tick ?? (() => undefined);
      record.loopRunning = true;
      ensureDocumentListener();
      lastTickTime = performance.now();
      scheduleSharedLoop();
    },
    stop() {
      record.loopRunning = false;
      record.loopTick = null;
    },
    requestRender,
    renderNow,
    setDraw(draw: () => void) {
      record.draw = draw;
    },
    isRunning() {
      return record.loopRunning;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      record.loopRunning = false;
      record.renderQueued = false;
      records.delete(record);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', applyResize);
      window.removeEventListener('orientationchange', applyResize);
      detachContext();
      controls?.dispose();
      renderer.dispose();
      if (canvas.parentElement === mount) canvas.remove();
    },
  };

  records.add(record);
  ensureDocumentListener();

  return frame;
}
