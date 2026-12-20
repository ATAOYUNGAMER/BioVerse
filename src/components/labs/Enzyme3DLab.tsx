import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Activity,
  FlaskConical,
  Maximize2,
  Minimize2,
  RotateCcw,
  Thermometer,
  TrendingUp,
  Zap,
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

interface Enzyme3DLabProps {
  lang: string;
  isDark: boolean;
}

type EnzymeProfileId = 'catalase' | 'pepsin' | 'trypsin';

interface EnzymeProfile {
  id: EnzymeProfileId;
  name: { tr: string; en: string };
  optTemp: number;
  optPh: number;
  phSpread: number;
  phMin: number;
  phMax: number;
}

const ENZYME_PROFILES: Record<EnzymeProfileId, EnzymeProfile> = {
  catalase: {
    id: 'catalase',
    name: { tr: 'Katalaz / Amilaz (Nötr)', en: 'Catalase / Amylase (Neutral)' },
    optTemp: 37,
    optPh: 7.4,
    phSpread: 1.9,
    phMin: 4.0,
    phMax: 10.0,
  },
  pepsin: {
    id: 'pepsin',
    name: { tr: 'Pepsin (Mide · Asidik)', en: 'Pepsin (Stomach · Acidic)' },
    optTemp: 37,
    optPh: 2.0,
    phSpread: 1.4,
    phMin: 0.8,
    phMax: 5.5,
  },
  trypsin: {
    id: 'trypsin',
    name: { tr: 'Tripsin (Bağırsak · Bazik)', en: 'Trypsin (Intestine · Basic)' },
    optTemp: 37,
    optPh: 8.5,
    phSpread: 1.6,
    phMin: 5.0,
    phMax: 11.2,
  },
};

interface Particle {
  group: THREE.Group;
  phase: 'approach' | 'bind' | 'retreat';
  t: number;
  velocity?: THREE.Vector3;
  products?: THREE.Group[];
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const gaussian = (value: number, optimum: number, spread: number) =>
  Math.exp(-Math.pow((value - optimum) / spread, 2));

export const Enzyme3DLab: React.FC<Enzyme3DLabProps> = ({ lang, isDark }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const enzymeRef = useRef<THREE.Group | null>(null);
  const enzymeMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const spawnRef = useRef(false);
  const activityRef = useRef(1);
  const denaturedRef = useRef(false);
  const coldRef = useRef(false);
  const productsCounterRef = useRef(0);

  const [profileId, setProfileId] = useState<EnzymeProfileId>('catalase');
  const [temperature, setTemperature] = useState(37);
  const [ph, setPh] = useState(7.4);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [products, setProducts] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  const profile = ENZYME_PROFILES[profileId];

  const tempDenatured = temperature > 55;
  const phDenatured = ph < profile.phMin || ph > profile.phMax;
  const denatured = tempDenatured || phDenatured;
  const coldInhibited = !denatured && temperature < 12;

  const activity = useMemo(() => {
    if (denatured || temperature <= 0) return 0;
    const tempFactor =
      temperature <= profile.optTemp
        ? gaussian(temperature, profile.optTemp, 13.5)
        : gaussian(temperature, profile.optTemp, 9.5);
    const phFactor = gaussian(ph, profile.optPh, profile.phSpread);
    return clamp01(tempFactor * phFactor);
  }, [temperature, ph, profile, denatured]);

  useEffect(() => {
    activityRef.current = activity;
    denaturedRef.current = denatured;
    coldRef.current = coldInhibited;
  }, [activity, denatured, coldInhibited]);

  const handleSelectProfile = (nextId: EnzymeProfileId) => {
    setProfileId(nextId);
    setPh(ENZYME_PROFILES[nextId].optPh);
    setTemperature(ENZYME_PROFILES[nextId].optTemp);
  };

  const handleAddSubstrate = () => {
    spawnRef.current = true;
  };

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const renderer = createSafeWebGLRenderer({ isDark, enableShadows: true, exposure: 1.04 });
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
    camera.position.set(0, 2.6, 7.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4;
    controls.maxDistance = 14;
    controls.target.set(0, 0.8, 0);
    controlsRef.current = controls;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.65;

    const studioEnv = createStudioEnvironment(renderer, scene);
    const studioLights = setupStudioLighting(scene, isDark, { enableShadows: true, keyPosition: [4, 7, 6] });
    const contactShadow = createContactShadowPlane(3.1, -1.85, isDark);
    scene.add(contactShadow.mesh);

    // Enzyme body with an organic, protein-like surface and a visible active-site cleft.
    const bodyMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x3b82a6,
        emissive: 0x0f2942,
        emissiveIntensity: 0.08,
        roughness: 0.52,
        metalness: 0.04,
        clearcoat: 0.24,
        clearcoatRoughness: 0.28,
      }),
    );
    enzymeMatRef.current = bodyMat;
    const bodyGeo = track(new THREE.IcosahedronGeometry(1.6, 4));
    {
      const pos = bodyGeo.attributes.position as THREE.BufferAttribute;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i += 1) {
        v.fromBufferAttribute(pos, i);
        const n = v.clone().normalize();
        const w =
          Math.sin(n.x * 6.2 + n.y * 3.1) * 0.06 +
          Math.sin(n.y * 8.4 - n.z * 5.3) * 0.05 +
          Math.sin(n.z * 7.7 + n.x * 4.4) * 0.04;
        v.multiplyScalar(1 + w);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      pos.needsUpdate = true;
      bodyGeo.computeVertexNormals();
    }
    const enzymeGroup = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.scale.set(1.15, 0.92, 1.05);
    body.castShadow = true;
    body.receiveShadow = true;
    enzymeGroup.add(body);

    // Smaller lobes that make the enzyme read as a folded protein rather than a plain sphere.
    const lobeSpecs = [
      { p: [-1.05, 0.35, 0.5], r: 0.62 },
      { p: [1.0, 0.15, -0.35], r: 0.7 },
      { p: [0.2, -0.75, 0.6], r: 0.55 },
      { p: [-0.35, 0.9, -0.7], r: 0.5 },
    ];
    for (const spec of lobeSpecs) {
      const lobe = new THREE.Mesh(track(new THREE.SphereGeometry(spec.r, 28, 28)), bodyMat);
      lobe.position.set(spec.p[0], spec.p[1], spec.p[2]);
      lobe.scale.set(1.05, 0.9, 1);
      lobe.castShadow = true;
      lobe.receiveShadow = true;
      enzymeGroup.add(lobe);
    }
    scene.add(enzymeGroup);
    enzymeRef.current = enzymeGroup;

    const cleftMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x1e293b,
        emissiveIntensity: 0.04,
        roughness: 0.78,
      }),
    );
    const cleft = new THREE.Mesh(track(new THREE.CylinderGeometry(0.62, 0.72, 0.42, 32)), cleftMat);
    cleft.position.set(0, 1.32, 0);
    enzymeGroup.add(cleft);

    const rimMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc9a24f,
        emissive: 0xc9a24f,
        emissiveIntensity: 0.1,
        roughness: 0.42,
        clearcoat: 0.25,
      }),
    );
    const rim = new THREE.Mesh(track(new THREE.TorusGeometry(0.66, 0.1, 14, 40)), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 1.5, 0);
    enzymeGroup.add(rim);

    const disposeMaterialPass = softenSceneMaterials(scene, {
      saturationFactor: 0.92,
      maxLightness: 0.64,
      addOrganicBump: true,
      addRoughnessMap: true,
      minRoughness: 0.34,
      clearcoat: 0.2,
    });

    const substrateGeo = track(new THREE.SphereGeometry(0.26, 20, 20));
    const productGeo = track(new THREE.SphereGeometry(0.22, 18, 18));

    const makeSubstrate = (): THREE.Group => {
      const group = new THREE.Group();
      const mat = track(
        new THREE.MeshPhysicalMaterial({
          color: 0xb45d6b,
          emissive: 0xb45d6b,
          emissiveIntensity: 0.08,
          roughness: 0.4,
          clearcoat: 0.22,
        }),
      );
      const a = new THREE.Mesh(substrateGeo, mat);
      a.position.x = -0.2;
      const b = new THREE.Mesh(substrateGeo, mat);
      b.position.x = 0.2;
      group.add(a, b);
      const angle = Math.random() * Math.PI * 2;
      group.position.set(Math.cos(angle) * 3.4, 1.9 + Math.random() * 1.4, Math.sin(angle) * 3.4);
      return group;
    };

    let frameId = 0;
    const clock = new THREE.Clock();
    const spawnPoint = new THREE.Vector3(0, 1.75, 0);
    const normalColor = new THREE.Color(0x3b82a6);
    const coldColor = new THREE.Color(0x60a5fa);
    const denatColor = new THREE.Color(0x64748b);
    const awayVec = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      const act = activityRef.current;
      const isDenat = denaturedRef.current;
      const isCold = coldRef.current;

      if (spawnRef.current) {
        spawnRef.current = false;
        const sub = makeSubstrate();
        scene.add(sub);
        particlesRef.current.push({ group: sub, phase: 'approach', t: 0 });
      }

      if (enzymeRef.current && enzymeMatRef.current) {
        // Only thermally/pH denatured enzymes distort and wobble; cold enzymes stay intact!
        const wobble = isDenat ? Math.sin(t * 20) * 0.055 : 0;
        enzymeRef.current.scale.set(1.15 + wobble, 0.92 - wobble * 0.5, 1.05 + wobble * 0.6);
        enzymeRef.current.rotation.z = isDenat ? Math.sin(t * 16) * 0.05 : 0;
        const target = isDenat ? denatColor : isCold ? coldColor : normalColor;
        enzymeMatRef.current.color.lerp(target, 0.08);
        enzymeMatRef.current.emissiveIntensity = isDenat ? 0.02 : isCold ? 0.04 : 0.08 + act * 0.04;
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const p = particlesRef.current[i];
        p.t += dt;

        if (p.phase === 'approach') {
          const speedScale = isCold ? 0.45 : 1;
          p.group.position.lerp(spawnPoint, 1 - Math.pow(0.001, dt * speedScale));
          p.group.rotation.y += dt * (isCold ? 0.6 : 2);
          if (p.group.position.distanceTo(spawnPoint) < 0.22) {
            if (!isDenat && act > 0.28) {
              p.phase = 'bind';
              p.t = 0;
              scene.remove(p.group);
              const productsGroup = new THREE.Group();
              const pmat = track(
                new THREE.MeshPhysicalMaterial({
                  color: 0x3b82f6,
                  emissive: 0x1d4ed8,
                  emissiveIntensity: 0.08,
                  roughness: 0.38,
                  clearcoat: 0.25,
                }),
              );
              const a = new THREE.Mesh(productGeo, pmat);
              a.position.x = -0.22;
              const b = new THREE.Mesh(productGeo, pmat);
              b.position.x = 0.22;
              productsGroup.add(a, b);
              productsGroup.position.copy(spawnPoint);
              scene.add(productsGroup);
              p.products = [productsGroup];
              p.velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 1.4,
                2.2 + Math.random() * 0.8,
                (Math.random() - 0.5) * 1.2,
              );
              productsCounterRef.current += 1;
              setProducts(productsCounterRef.current);
            } else {
              p.phase = 'retreat';
              p.t = 0;
            }
          }
        } else if (p.phase === 'bind') {
          const prod = p.products?.[0];
          if (prod && p.velocity) {
            prod.position.addScaledVector(p.velocity, dt * 1.4);
            prod.rotation.x += dt * 3;
            prod.rotation.y += dt * 2;
          }
          if (p.t > 1.4) {
            if (p.products?.[0]) scene.remove(p.products[0]);
            particlesRef.current.splice(i, 1);
          }
        } else if (p.phase === 'retreat') {
          awayVec.copy(p.group.position).sub(spawnPoint).normalize().multiplyScalar(2.4);
          p.group.position.addScaledVector(awayVec, dt);
          p.group.rotation.y += dt * 2;
          if (p.t > 1.2) {
            scene.remove(p.group);
            particlesRef.current.splice(i, 1);
          }
        }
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
      controls.dispose();
      disposeMaterialPass();
      contactShadow.dispose();
      studioLights.dispose();
      studioEnv.dispose();
      for (const item of disposables) item.dispose();
      renderer.dispose();
      mount.innerHTML = '';
      particlesRef.current = [];
      rendererRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      enzymeMatRef.current = null;
    };
  }, [isDark, retryKey]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const resetCamera = () => {
    cameraRef.current?.position.set(0, 2.6, 7.4);
    controlsRef.current?.target.set(0, 0.8, 0);
    controlsRef.current?.update();
  };

  const rate = Math.round(activity * 100);
  const rateLabel = denatured
    ? L(lang, 'Denatüre', 'Denatured')
    : coldInhibited
      ? L(lang, 'Soğuk İnaktif', 'Cold Inactive')
      : rate > 75
        ? L(lang, 'Optimum', 'Optimal')
        : rate > 35
          ? L(lang, 'Orta', 'Moderate')
          : L(lang, 'Düşük', 'Low');

  const statusBadgeText = denatured
    ? L(lang, 'Enzim denatüre — 3B aktif bölge bozuldu', 'Enzyme denatured — active site distorted')
    : coldInhibited
      ? L(lang, 'Düşük sıcaklık — kinetik enerji düşük (yapı sağlam)', 'Low temperature — low kinetic energy (structure intact)')
      : L(lang, 'Aktif bölge substratı bekliyor', 'Active site awaiting substrate');

  const explanationTitle = denatured
    ? L(lang, 'Denatürasyon (Geri Dönüşümsüz)', 'Denaturation (Irreversible)')
    : coldInhibited
      ? L(lang, 'Soğuk İnaktivasyon (Geri Dönüşlü)', 'Cold Inactivation (Reversible)')
      : L(lang, 'Kataliz Döngüsü', 'Catalytic Cycle');

  const explanationBody = denatured
    ? tempDenatured && phDenatured
      ? L(
          lang,
          'Yüksek sıcaklık (>55 °C) ve aşırı pH, enzimin üç boyutlu yapısını bozar. Aktif bölge substratı tanıyamaz; reaksiyon durur.',
          'High temperature (>55 °C) and extreme pH disrupt the enzyme’s 3D structure so the active site can no longer bind substrate.',
        )
      : tempDenatured
        ? L(
            lang,
            'Yüksek sıcaklık (>55 °C) hidrojen ve iyonik bağları kopararak enzimin üç boyutlu yapısını bozar. Aktif bölge bozulduğu için reaksiyon durur (denatürasyon).',
            'High temperature (>55 °C) breaks stabilizing bonds and distorts the 3D active site, halting catalysis (denaturation).',
          )
        : L(
            lang,
            `Seçili enzim (${profile.name.tr}, optimum pH ${profile.optPh}) için pH ${ph.toFixed(1)} aşırı değerdir; aktif bölgedeki iyonik yükleri bozarak yapıyı denatüre eder.${profileId !== 'pepsin' && ph < 4 ? ' Asidik ortamda çalışan Pepsin’i üstten seçerek pH 1–2’de aktiviteyi gözlemleyebilirsiniz.' : ''}`,
            `pH ${ph.toFixed(1)} is extreme for ${profile.name.en} (optimal pH ${profile.optPh}) and disrupts active-site ionic charges.${profileId !== 'pepsin' && ph < 4 ? ' Select Pepsin above to observe catalysis at pH 1–2.' : ''}`,
          )
    : coldInhibited
      ? L(
          lang,
          '0–12 °C arası düşük sıcaklıkta enzim DENATÜRE OLMAZ. Sadece moleküllerin kinetik enerjisi ve çarpışma hızı azaldığı için reaksiyon yavaşlar/durur; sıcaklık 37 °C’ye dönünce tekrar çalışır.',
          'At low temperatures (0–12 °C) the enzyme does NOT denature. Lower kinetic energy slows collisions; warming back to 37 °C restores full activity.',
        )
      : L(
          lang,
          'Enzim substratı aktif bölgede tanır, enzim-substrat kompleksi kurulur ve ürünler serbest kalır. Enzim reaksiyondan değişmeden çıkar.',
          'The enzyme recognises the substrate at its active site, forms an enzyme–substrate complex, and releases products unchanged.',
        );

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
            <FlaskConical className="w-4 h-4 text-amber-500" />
            {L(lang, 'Enzim Kinetiği 3D Laboratuvarı', 'Enzyme Kinetics 3D Lab')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(
              lang,
              'Enzim türünü, sıcaklığı ve pH’ı değiştir; denatürasyon ile soğuk inaktivasyon farkını gözlemle.',
              'Adjust enzyme type, temperature, and pH; compare denaturation with reversible cold inactivation.',
            )}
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
            <Activity className="w-3 h-3" />
            {L(lang, 'Döndür', 'Spin')}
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

      {/* Enzyme Profile Selector */}
      <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
        {(Object.values(ENZYME_PROFILES) as EnzymeProfile[]).map((item) => {
          const active = profileId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectProfile(item.id)}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                active
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
              }`}
            >
              {lang === 'en' ? item.name.en : item.name.tr}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start min-w-0">
        <div className="xl:col-span-8 min-w-0">
          <div ref={containerRef}>
            <LabViewportFrame
              isDark={isDark}
              error={webglError}
              onRetry={() => {
                setWebglError(false);
                setRetryKey((k) => k + 1);
              }}
              className={isFullscreen ? 'h-[calc(100dvh-14rem)] min-h-[460px]' : 'h-[clamp(260px,48vh,420px)] sm:h-[520px]'}
              topLeft={
                <span
                  className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur-sm ${
                    denatured
                      ? 'border-rose-300/60 bg-rose-950/80 text-rose-200'
                      : coldInhibited
                        ? 'border-sky-300/60 bg-sky-950/80 text-sky-200'
                        : 'border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {statusBadgeText}
                </span>
              }
              bottomBar={
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <Zap className="w-3 h-3 text-amber-300" /> {L(lang, 'Ürün', 'Products')}: {products}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <TrendingUp className="w-3 h-3 text-sky-300" /> {L(lang, 'Hız', 'Rate')}: {rate}%
                  </span>
                </div>
              }
              hint={L(lang, 'Sürükle: Döndür · Kaydır: Yakınlaştır', 'Drag: Orbit · Scroll: Zoom')}
              touchHint={L(lang, 'Sürükle: Döndür · İki parmak: Yakınlaştır', 'Drag: Orbit · Pinch: Zoom')}
            >
              <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            </LabViewportFrame>
          </div>
        </div>

        <aside className="xl:col-span-4 min-w-0 space-y-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5" /> {L(lang, 'Sıcaklık', 'Temperature')}
              </span>
              <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{temperature} °C</span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-blue-600"
              aria-label={L(lang, 'Sıcaklık', 'Temperature')}
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">pH</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{ph.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              step={0.1}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full accent-sky-600"
              aria-label="pH"
            />
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>{L(lang, 'Reaksiyon hızı', 'Reaction rate')}</span>
                <span
                  className={`font-bold ${
                    denatured
                      ? 'text-rose-600 dark:text-rose-400'
                      : coldInhibited
                        ? 'text-sky-600 dark:text-sky-400'
                        : rate > 45
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {rate}% · {rateLabel}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    denatured
                      ? 'bg-rose-500'
                      : coldInhibited
                        ? 'bg-sky-500'
                        : rate > 45
                          ? 'bg-blue-600'
                          : 'bg-amber-500'
                  }`}
                  style={{ width: `${rate}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddSubstrate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              {L(lang, 'Substrat ekle', 'Add substrate')}
            </button>
          </div>

          <div
            className={`rounded-xl border p-4 transition ${
              denatured
                ? 'border-rose-400/50 bg-rose-500/10'
                : coldInhibited
                  ? 'border-sky-400/50 bg-sky-500/10'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              {explanationTitle}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {explanationBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {L(lang, 'İpucu', 'Hint')}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {L(
                lang,
                'Mide enzimi pepsin pH 2,0’da en hızlı çalışırken; katalaz pH 7,4’te optimumdur. Düşük sıcaklık (0 °C) enzimi bozmaz, yalnızca yavaşlatır.',
                'Stomach pepsin peaks at pH 2.0 while catalase peaks at pH 7.4. Freezing (0 °C) slows catalysis without denaturing the enzyme.',
              )}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
