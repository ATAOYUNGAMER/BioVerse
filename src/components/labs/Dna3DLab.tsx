import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Fiziksel tabanlı aydınlatma: PBR yansımaları için ortam haritası ve filmik ton eşlemesi.
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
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

    scene.add(track(new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.15)));
    const key = track(new THREE.DirectionalLight(0xffffff, isDark ? 1.6 : 1.2));
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = track(new THREE.PointLight(0x2de2c5, 8, 30));
    rim.position.set(-6, -2, 4);
    scene.add(rim);
    const rim2 = track(new THREE.PointLight(0xa78bfa, 5, 30));
    rim2.position.set(6, 3, -5);
    scene.add(rim2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envTarget.texture;

    const makeHelix = (opacity: number, offsetX: number): THREE.Group => {
      const group = new THREE.Group();
      group.position.x = offsetX;
      const strandGeo = track(new THREE.SphereGeometry(0.13, 14, 14));
      const matA = track(
        new THREE.MeshStandardMaterial({
          color: 0x3f8f86,
          emissive: 0x0a3a36,
          emissiveIntensity: 0.18,
          roughness: 0.55,
          metalness: 0.1,
          transparent: opacity < 1,
          opacity,
        }),
      );
      const matB = track(
        new THREE.MeshStandardMaterial({
          color: 0x3d7fa6,
          emissive: 0x0a2f42,
          emissiveIntensity: 0.16,
          roughness: 0.55,
          metalness: 0.1,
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
            new THREE.MeshStandardMaterial({
              color: BASE_COLORS[base],
              emissive: BASE_COLORS[base],
              emissiveIntensity: 0.06,
              roughness: 0.5,
              metalness: 0.08,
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
          mesh.userData = { index: i, left, right };
          group.add(mesh);
          return mesh;
        };

        const center = new THREE.Vector3(0, y, 0);
        makeHalf(a, center, left);
        const other = makeHalf(center, new THREE.Vector3(-a.x, y, -a.z), right);
        if (offsetX === 0) pairMeshesRef.current.push(other);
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

    // Ground glow disc
    const discGeo = track(new THREE.CircleGeometry(3.4, 64));
    const discMat = track(
      new THREE.MeshBasicMaterial({
        color: isDark ? 0x64748b : 0x475569,
        transparent: true,
        opacity: isDark ? 0.14 : 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = -4.3;
    scene.add(disc);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const handlePointerDown = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pairMeshesRef.current, false);
      const info = hits[0]?.object.userData as { index: number; left: Base; right: Base } | undefined;
      if (info) setSelected({ index: info.index, left: info.left, right: info.right });
    };
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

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
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      controls.dispose();
      for (const item of disposables) item.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      mount.innerHTML = '';
      rendererRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, [isDark, sequence]);

  const resetCamera = () => {
    cameraRef.current?.position.set(0, 0.4, 9.4);
    controlsRef.current?.target.set(0, 0, 0);
    controlsRef.current?.update();
  };

  const legend: Array<{ base: Base; label: string }> = [
    { base: 'A', label: L(lang, 'Adenin', 'Adenine', 'أدينين', 'أدينين') },
    { base: 'T', label: L(lang, 'Timin', 'Thymine', 'ثايمين', 'ثايمين') },
    { base: 'G', label: L(lang, 'Guanin', 'Guanine', 'غوانين', 'غوانين') },
    { base: 'C', label: L(lang, 'Sitozin', 'Cytosine', 'سيتوزين', 'سيتوزين') },
  ];

  const selectedBondCount = selected ? BONDS_OF[selected.left] : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Dna className="w-4 h-4 text-emerald-500" />
            {L(lang, 'DNA Çift Sarmalı 3D Laboratuvarı', 'DNA Double Helix 3D Lab', 'مختبر اللولب المزدوج ثلاثي الأبعاد', 'مختبر اللولب المزدوج ثلاثي الأبعاد')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(lang, 'Sarmalı döndür, baz çiftine tıkla, replikasyonu adım adım izle.', 'Spin the helix, click a base pair, watch replication step by step.', 'بچرخان اللولب وانقر زوجاً قاعدياً وتابع التضاعف.', 'بچرخان اللولب وانقر زوجاً قاعدياً وتابع التضاعف.')}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              autoRotate
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            {autoRotate ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {L(lang, 'Döndür', 'Spin', 'تدوير', 'تدوير')}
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
            {L(lang, 'Replikasyon', 'Replicate', 'التضاعف', 'التضاعف')}
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label={L(lang, 'Kamerayı sıfırla', 'Reset camera', 'إعادة الضبط', 'إعادة الضبط')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={L(lang, 'Tam ekran', 'Fullscreen', 'ملء الشاشة', 'ملء الشاشة')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className={`grid grid-cols-1 xl:grid-cols-12 gap-4 ${isFullscreen ? 'fixed inset-3 z-50 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl overflow-auto' : ''}`}>
        <div className="xl:col-span-8">
          <div
            ref={containerRef}
            className="relative w-full h-[420px] sm:h-[540px] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-gradient-to-br from-slate-50 to-sky-50 dark:from-[#050d12] dark:to-[#07161d]"
          >
            <div ref={mountRef} className="absolute inset-0" />
            {webglError ? (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-slate-500">
                {L(lang, 'Bu cihazda WebGL başlatılamadı.', 'WebGL could not start on this device.', 'تعذر تشغيل WebGL.', 'تعذّر تشغيل WebGL.')}
              </div>
            ) : (
              <>
                <div className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-slate-950/70 bio-glass text-[10px] font-mono text-emerald-300 border border-white/10">
                  {L(lang, 'Baz çiftine tıkla', 'Click a base pair', 'انقر زوجاً قاعدياً', 'انقر زوجاً قاعدياً')}
                </div>
                <div className="absolute bottom-3 start-3 end-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-300">
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10 inline-flex items-center gap-1">
                    <ZoomIn className="w-3 h-3" />
                    {L(lang, 'Sürükle: döndür · Tekerlek: yakınlaştır', 'Drag: rotate · Wheel: zoom', 'اسحب للتدوير · عجلة للتكبير', 'اسحب للتدوير · عجلة للتكبير')}
                  </span>
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10">
                    {sequence.length} {L(lang, 'baz çifti', 'base pairs', 'زوج قاعدي', 'زوج قاعدي')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected({ index: 0, left: 'A', right: 'T' })}
                  className="absolute top-3 end-3 p-2 rounded-lg bg-slate-950/70 bio-glass border border-white/10 text-emerald-300 hover:text-white"
                  aria-label={L(lang, 'Baz çifti seç', 'Pick a base pair', 'اختر زوجاً', 'اختر زوجاً')}
                >
                  <MousePointerClick className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        <aside className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'Baz eşleşme kuralı', 'Base-pairing rule', 'قاعدة الازدواج', 'قاعدة الازدواج')}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { pair: 'A = T', color: '#ffca5c', bonds: 2 },
                { pair: 'G ≡ C', color: '#a78bfa', bonds: 3 },
              ].map((rule) => (
                <div key={rule.pair} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2">
                  <div className="text-sm font-mono font-bold" style={{ color: rule.color }}>{rule.pair}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {rule.bonds} {L(lang, 'hidrojen bağı', 'hydrogen bonds', 'روابط هيدروجينية', 'روابط هيدروجينية')}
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
              {L(lang, 'Seçili baz çifti', 'Selected base pair', 'الزوج المحدد', 'الزوج المحدد')}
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
                    <div>{selectedBondCount} {L(lang, 'hidrojen bağı', 'H-bonds', 'روابط', 'روابط')}</div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {L(
                    lang,
                    'Pürin (A/G) her zaman pirimidin (T/C) ile eşleşir. A-T arasında 2, G-C arasında 3 hidrojen bağı kurulur; bu yüzden G-C bakımından zengin bölgeler daha kararlıdır.',
                    'A purine (A/G) always pairs with a pyrimidine (T/C). A–T forms 2 hydrogen bonds, G–C forms 3, so GC-rich regions are more stable.',
                    'البيورين يرتبط دائماً بالبيريميدين؛ A–T رابطان وG–C ثلاثة روابط هيدروجينية.',
                    'البيورين يرتبط دائماً بالبيريميدين؛ A–T رابطان وG–C ثلاثة روابط هيدروجينية.',
                  )}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {L(lang, 'Modelde bir baz çiftine tıkla; hangi bazların eşleştiğini ve bağ sayısını gör.', 'Click a base pair in the model to see which bases pair and how many bonds they form.', 'انقر زوجاً في النموذج لرؤية القواعد وعدد الروابط.', 'انقر زوجاً في النموذج لرؤية القواعد وعدد الروابط.')}
              </p>
            )}
          </div>

          <div className={`rounded-2xl border p-4 transition ${replicating ? 'border-violet-400/50 bg-violet-500/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}>
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-300">
              <Sparkles className="w-3 h-3" />
              {L(lang, 'Yarı korunumlu replikasyon', 'Semiconservative replication', 'التضاعف نصف المحافظ', 'التضاعف نصف المحافظ')}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {L(
                lang,
                'Her yeni DNA molekülü bir eski (kalıp) ve bir yeni zincir taşır. “Replikasyon” düğmesine basınca ikinci sarmalın kalıp zincirin yanına nasıl eklendiğini izle.',
                'Each new DNA molecule keeps one old (template) strand and one new strand. Press “Replicate” to watch a second helix assemble alongside the template.',
                'يحتفظ كل جزيء DNA جديد بخيط قديم وخيط جديد. اضغط «التضاعف» لمشاهدة ذلك.',
                'يحتفظ كل جزيء DNA جديد بخيط قديم وخيط جديد. اضغط «التضاعف» لمشاهدة ذلك.',
              )}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
