import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Dna,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  ZoomIn,
} from 'lucide-react';
import { locText as L } from '../../i18n/translationStore';
import {
  attachWebGLContextHandlers,
  createContactShadowPlane,
  createSafeWebGLRenderer,
  createStudioEnvironment,
  setupStudioLighting,
  softenSceneMaterials,
} from '../../utils/threeRealism';
import { LabViewportFrame } from './LabViewportFrame';

interface Dna3DLabProps {
  lang: string;
  isDark: boolean;
}

const BASES = ['A', 'T', 'G', 'C'] as const;
type Base = (typeof BASES)[number];

const BASE_COLORS: Record<Base, number> = {
  A: 0xd8a45a,
  T: 0xc4677a,
  G: 0x8a7cc0,
  C: 0x5b9ab8,
};

const PAIR_OF: Record<Base, Base> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const BONDS_OF: Record<Base, number> = { A: 2, T: 2, G: 3, C: 3 };

interface PairInfo {
  index: number;
  left: Base;
  right: Base;
}

function buildSequence(count: number): Base[] {
  const pattern: Base[] = ['A', 'T', 'G', 'C', 'G', 'C', 'T', 'A', 'A', 'T', 'C', 'G'];
  return Array.from({ length: count }, (_, i) => pattern[i % pattern.length]);
}

export const Dna3DLab: React.FC<Dna3DLabProps> = ({ lang, isDark }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const helixRef = useRef<THREE.Group | null>(null);
  const copyRef = useRef<THREE.Group | null>(null);
  const pairMeshesRef = useRef<THREE.Mesh[]>([]);
  const autoRotateRef = useRef(true);
  const replicateRef = useRef(false);
  const replicateTRef = useRef(0);
  const selectedRef = useRef(-1);

  const [autoRotate, setAutoRotate] = useState(true);
  const [replicating, setReplicating] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [selected, setSelected] = useState<PairInfo | null>(null);

  const sequence = useMemo(() => buildSequence(24), []);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    replicateRef.current = replicating;
    if (!replicating) replicateTRef.current = 0;
  }, [replicating]);

  useEffect(() => {
    selectedRef.current = selected?.index ?? -1;
  }, [selected]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const renderer = createSafeWebGLRenderer({ isDark, enableShadows: true, exposure: 1.06 });
    if (!renderer) {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    renderer.setClearAlpha(0);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const detachContextHandlers = attachWebGLContextHandlers(
      renderer.domElement,
      () => setWebglError(true),
      () => setWebglError(false),
    );

    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.PerspectiveCamera(
      45,
      (container.clientWidth || 640) / (container.clientHeight || 480),
      0.1,
      100,
    );
    camera.position.set(0, 0.4, 9.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4.5;
    controls.maxDistance = 16;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    const studioEnv = createStudioEnvironment(renderer, scene);
    const studioLights = setupStudioLighting(scene, isDark, { enableShadows: true, keyPosition: [4, 6, 8] });
    const contactShadow = createContactShadowPlane(3.2, -4.3, isDark);
    scene.add(contactShadow.mesh);

    const makeHelix = (opacity: number, offsetX: number): THREE.Group => {
      const group = new THREE.Group();
      group.position.x = offsetX;
      const strandGeo = track(new THREE.SphereGeometry(0.13, 16, 16));
      const matA = track(
        new THREE.MeshPhysicalMaterial({
          color: 0x2563eb,
          emissive: 0x0f172a,
          emissiveIntensity: 0.1,
          roughness: 0.28,
          metalness: 0.08,
          clearcoat: 0.42,
          clearcoatRoughness: 0.18,
          transparent: opacity < 1,
          opacity,
        }),
      );
      const matB = track(
        new THREE.MeshPhysicalMaterial({
          color: 0x0284c7,
          emissive: 0x0f172a,
          emissiveIntensity: 0.1,
          roughness: 0.28,
          metalness: 0.08,
          clearcoat: 0.42,
          clearcoatRoughness: 0.18,
          transparent: opacity < 1,
          opacity,
        }),
      );

      const radius = 1.18;
      const step = 0.3;
      const total = sequence.length;
      const yStart = -((total - 1) * step) / 2;

      const pointsA: THREE.Vector3[] = [];
      const pointsB: THREE.Vector3[] = [];
      for (let i = 0; i < total; i += 1) {
        const y = yStart + i * step;
        const angle = i * 0.52;
        const a = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        const b = new THREE.Vector3(-a.x, y, -a.z);
        pointsA.push(a);
        pointsB.push(b);
      }

      const tubeA = track(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pointsA), 120, 0.055, 8, false),
      );
      const tubeB = track(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pointsB), 120, 0.055, 8, false),
      );
      group.add(new THREE.Mesh(tubeA, matA));
      group.add(new THREE.Mesh(tubeB, matB));

      pointsA.forEach((p) => {
        const s = new THREE.Mesh(strandGeo, matA);
        s.position.copy(p);
        group.add(s);
      });
      pointsB.forEach((p) => {
        const s = new THREE.Mesh(strandGeo, matB);
        s.position.copy(p);
        group.add(s);
      });

      // Base-pair rungs: two half cylinders meeting at the helix axis.
      const rungGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 1, 8));
      sequence.forEach((left, i) => {
        const right = PAIR_OF[left];
        const y = yStart + i * step;
        const angle = i * 0.52;
        const a = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);

        const makeHalf = (from: THREE.Vector3, to: THREE.Vector3, base: Base) => {
          const dir = new THREE.Vector3().subVectors(to, from);
          const len = dir.length();
          const material = track(
            new THREE.MeshPhysicalMaterial({
              color: BASE_COLORS[base],
              emissive: BASE_COLORS[base],
              emissiveIntensity: 0.06,
              roughness: 0.3,
              metalness: 0.06,
              clearcoat: 0.36,
              clearcoatRoughness: 0.2,
              transparent: opacity < 1,
              opacity,
            }),
          );
          const mesh = new THREE.Mesh(rungGeo, material);
          mesh.scale.set(1, len, 1);
          mesh.position.copy(from).add(dir.clone().multiplyScalar(0.5));
          mesh.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            dir.clone().normalize(),
          );
          mesh.castShadow = opacity === 1;
          mesh.userData = { index: i, left, right };
          group.add(mesh);
          return mesh;
        };

        const center = new THREE.Vector3(0, y, 0);
        const firstHalf = makeHalf(a, center, left);
        const secondHalf = makeHalf(center, new THREE.Vector3(-a.x, y, -a.z), right);
        if (offsetX === 0) pairMeshesRef.current.push(firstHalf, secondHalf);
      });

      return group;
    };

    pairMeshesRef.current = [];
    const helix = makeHelix(1, 0);
    helix.rotation.z = 0.08;
    scene.add(helix);
    helixRef.current = helix;

    const copy = makeHelix(0.55, -4.2);
    copy.visible = false;
    copy.rotation.z = 0.08;
    scene.add(copy);
    copyRef.current = copy;

    const disposeMaterialPass = softenSceneMaterials(scene, {
      saturationFactor: 0.94,
      maxLightness: 0.65,
      addOrganicBump: false,
      minRoughness: 0.24,
      clearcoat: 0.36,
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const handlePointerDown = (event: PointerEvent) => {
      downX = event.clientX;
      downY = event.clientY;
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - downX, event.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pairMeshesRef.current, false);
      const info = hits[0]?.object.userData as { index: number; left: Base; right: Base } | undefined;
      if (info) setSelected({ index: info.index, left: info.left, right: info.right });
    };
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();

      if (autoRotateRef.current && !replicateRef.current) {
        helix.rotation.y += dt * 0.28;
      }

      // Highlight the selected base pair.
      for (const mesh of pairMeshesRef.current) {
        const isSelected = mesh.userData.index === selectedRef.current;
        const material = mesh.material as THREE.MeshStandardMaterial;
        material.emissiveIntensity = isSelected ? 0.35 + Math.sin(t * 4) * 0.1 : 0.06;
      }

      // Replication choreography: copy slides in beside the template helix.
      if (replicateRef.current) {
        copy.visible = true;
        replicateTRef.current = Math.min(1, replicateTRef.current + dt * 0.55);
        const p = replicateTRef.current;
        const ease = 1 - Math.pow(1 - p, 3);
        copy.position.x = -4.2 + ease * 4.2;
        copy.position.y = Math.sin(ease * Math.PI) * 0.35;
        copy.rotation.y = helix.rotation.y;
        helix.rotation.y += dt * 0.12;
      } else {
        copy.visible = false;
        copy.position.x = -4.2;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || 640;
      const h = containerRef.current.clientHeight || 480;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);
    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      detachContextHandlers();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      disposeMaterialPass();
      contactShadow.dispose();
      studioLights.dispose();
      studioEnv.dispose();
      for (const item of disposables) item.dispose();
      renderer.dispose();
      mount.innerHTML = '';
      rendererRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, [isDark, sequence, retryKey]);

  const resetCamera = () => {
    cameraRef.current?.position.set(0, 0.4, 9.4);
    controlsRef.current?.target.set(0, 0, 0);
    controlsRef.current?.update();
  };

  const legend: Array<{ base: Base; label: string }> = [
    { base: 'A', label: L(lang, 'Adenin', 'Adenine') },
    { base: 'T', label: L(lang, 'Timin', 'Thymine') },
    { base: 'G', label: L(lang, 'Guanin', 'Guanine') },
    { base: 'C', label: L(lang, 'Sitozin', 'Cytosine') },
  ];

  const selectedBondCount = selected ? BONDS_OF[selected.left] : 0;

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-3 z-50 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 overflow-auto shadow-2xl space-y-4'
          : 'p-4 sm:p-5 space-y-4'
      }
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Dna className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            {L(lang, 'DNA Çift Sarmalı 3D Laboratuvarı', 'DNA Double Helix 3D Lab')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(lang, 'Sarmalı döndür, baz çiftine tıkla, replikasyonu adım adım izle.', 'Spin the helix, click a base pair, watch replication step by step.')}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              autoRotate
                ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            {autoRotate ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {L(lang, 'Döndür', 'Spin')}
          </button>
          <button
            type="button"
            onClick={() => setReplicating((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              replicating
                ? 'bg-violet-600 text-white border-violet-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            {L(lang, 'Replikasyon', 'Replicate')}
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label={L(lang, 'Kamerayı sıfırla', 'Reset camera')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8">
          <div ref={containerRef}>
            <LabViewportFrame
              isDark={isDark}
              error={webglError}
              onRetry={() => {
                setWebglError(false);
                setRetryKey((k) => k + 1);
              }}
              className={isFullscreen ? 'h-[calc(100vh-11rem)] min-h-[460px]' : 'h-[420px] sm:h-[520px]'}
              topLeft={
                <span className="inline-flex items-center rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-slate-800 dark:text-slate-100 shadow-sm backdrop-blur-sm">
                  {selected
                    ? `#${selected.index + 1} · ${selected.left} — ${selected.right} (${selectedBondCount} H)`
                    : L(lang, 'Baz çiftine tıkla', 'Click a base pair')}
                </span>
              }
              topRight={
                <button
                  type="button"
                  onClick={() => setSelected({ index: 0, left: 'A', right: 'T' })}
                  className="p-2 rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 shadow-sm backdrop-blur-sm transition"
                  aria-label={L(lang, 'Baz çifti seç', 'Pick a base pair')}
                >
                  <MousePointerClick className="w-4 h-4" />
                </button>
              }
              bottomBar={
                <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <ZoomIn className="w-3 h-3 text-sky-300" />
                  {sequence.length} {L(lang, 'baz çifti', 'base pairs')}
                </span>
              }
              hint={L(lang, 'Sürükle: Döndür · Kaydır: Yakınlaştır', 'Drag: Orbit · Scroll: Zoom')}
            >
              <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            </LabViewportFrame>
          </div>
        </div>

        <aside className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'Baz eşleşme kuralı', 'Base-pairing rule')}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { pair: 'A = T', color: '#ffca5c', bonds: 2 },
                { pair: 'G ≡ C', color: '#a78bfa', bonds: 3 },
              ].map((rule) => (
                <div key={rule.pair} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2">
                  <div className="text-sm font-mono font-bold" style={{ color: rule.color }}>{rule.pair}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {rule.bonds} {L(lang, 'hidrojen bağı', 'hydrogen bonds')}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {legend.map((item) => (
                <div key={item.base} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                  <span className="w-3 h-3 rounded-sm" style={{ background: `#${BASE_COLORS[item.base].toString(16).padStart(6, '0')}` }} />
                  <span className="font-mono font-bold w-4">{item.base}</span>
                  <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'Seçili baz çifti', 'Selected base pair')}
            </div>
            {selected ? (
              <div className="mt-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-10 h-10 rounded-xl grid place-items-center text-lg font-black text-slate-950"
                    style={{ background: `#${BASE_COLORS[selected.left].toString(16).padStart(6, '0')}` }}
                  >
                    {selected.left}
                  </span>
                  <span className="text-slate-400">—</span>
                  <span
                    className="w-10 h-10 rounded-xl grid place-items-center text-lg font-black text-slate-950"
                    style={{ background: `#${BASE_COLORS[selected.right].toString(16).padStart(6, '0')}` }}
                  >
                    {selected.right}
                  </span>
                  <div className="ms-1 text-xs text-slate-600 dark:text-slate-300">
                    <div className="font-bold">#{selected.index + 1}</div>
                    <div>{selectedBondCount} {L(lang, 'hidrojen bağı', 'H-bonds')}</div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {L(
                    lang,
                    'Pürin (A/G) her zaman pirimidin (T/C) ile eşleşir. A-T arasında 2, G-C arasında 3 hidrojen bağı kurulur; bu yüzden G-C bakımından zengin bölgeler daha kararlıdır.',
                    'A purine (A/G) always pairs with a pyrimidine (T/C). A–T forms 2 hydrogen bonds, G–C forms 3, so GC-rich regions are more stable.')}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {L(lang, 'Modelde bir baz çiftine tıkla; hangi bazların eşleştiğini ve bağ sayısını gör.', 'Click a base pair in the model to see which bases pair and how many bonds they form.')}
              </p>
            )}
          </div>

          <div className={`rounded-2xl border p-4 transition ${replicating ? 'border-violet-400/50 bg-violet-500/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}>
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-300">
              <Sparkles className="w-3 h-3" />
              {L(lang, 'Yarı korunumlu replikasyon', 'Semiconservative replication')}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {L(
                lang,
                'Her yeni DNA molekülü bir eski (kalıp) ve bir yeni zincir taşır. “Replikasyon” düğmesine basınca ikinci sarmalın kalıp zincirin yanına nasıl eklendiğini izle.',
                'Each new DNA molecule keeps one old (template) strand and one new strand. Press “Replicate” to watch a second helix assemble alongside the template.')}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
