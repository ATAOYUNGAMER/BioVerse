import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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

interface Enzyme3DLabProps {
  lang: string;
  isDark: boolean;
}

interface Particle {
  group: THREE.Group;
  phase: 'approach' | 'bind' | 'leave' | 'retreat';
  t: number;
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
  const enzymeMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const spawnRef = useRef(false);
  const activityRef = useRef(1);
  const productsCounterRef = useRef(0);

  const [temperature, setTemperature] = useState(37);
  const [ph, setPh] = useState(7.4);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [products, setProducts] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  const activity = useMemo(() => {
    const tempFactor = gaussian(temperature, 37, 12);
    const phFactor = gaussian(ph, 7.4, 1.9);
    return clamp01(tempFactor * phFactor);
  }, [temperature, ph]);

  const denatured = temperature > 58 || ph < 4 || ph > 10;

  useEffect(() => {
    activityRef.current = activity;
  }, [activity]);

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
    controls.autoRotateSpeed = 0.7;

    scene.add(track(new THREE.AmbientLight(0xffffff, isDark ? 0.85 : 1.1)));
    const key = track(new THREE.DirectionalLight(0xffffff, 1.6));
    key.position.set(4, 7, 6);
    scene.add(key);
    const fill = track(new THREE.PointLight(0x44b9ff, 6, 24));
    fill.position.set(-5, 2, 3);
    scene.add(fill);
    const warm = track(new THREE.PointLight(0xffca5c, 4, 20));
    warm.position.set(4, -2, 2);
    scene.add(warm);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envTarget.texture;

    // Enzyme body with an organic, protein-like surface and a visible active-site cleft.
    const bodyMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3f8f86,
        emissive: 0x0b3f3c,
        emissiveIntensity: 0.08,
        roughness: 0.62,
        metalness: 0.05,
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
    body.position.y = 0;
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
      enzymeGroup.add(lobe);
    }
    scene.add(enzymeGroup);
    enzymeRef.current = enzymeGroup;

    const cleftMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0a2422,
        emissive: 0x0b3f3c,
        emissiveIntensity: 0.04,
        roughness: 0.8,
      }),
    );
    const cleft = new THREE.Mesh(track(new THREE.CylinderGeometry(0.62, 0.72, 0.42, 32)), cleftMat);
    cleft.position.set(0, 1.32, 0);
    enzymeGroup.add(cleft);

    const rimMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xc9a24f,
        emissive: 0xc9a24f,
        emissiveIntensity: 0.1,
        roughness: 0.5,
      }),
    );
    const rim = new THREE.Mesh(track(new THREE.TorusGeometry(0.66, 0.1, 14, 40)), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 1.5, 0);
    enzymeGroup.add(rim);

    // Soft ground halo.
    const halo = new THREE.Mesh(
      track(new THREE.CircleGeometry(3.1, 64)),
      track(
        new THREE.MeshBasicMaterial({
          color: isDark ? 0x64748b : 0x475569,
          transparent: true,
          opacity: isDark ? 0.14 : 0.12,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      ),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -1.85;
    scene.add(halo);

    const substrateGeo = track(new THREE.SphereGeometry(0.26, 20, 20));
    const productGeo = track(new THREE.SphereGeometry(0.22, 18, 18));

    const makeSubstrate = (): THREE.Group => {
      const group = new THREE.Group();
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: 0xb45d6b,
          emissive: 0xb45d6b,
          emissiveIntensity: 0.1,
          roughness: 0.45,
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

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();
      const act = activityRef.current;

      // Spawn on demand.
      if (spawnRef.current) {
        spawnRef.current = false;
        const sub = makeSubstrate();
        scene.add(sub);
        particlesRef.current.push({ group: sub, phase: 'approach', t: 0 });
      }

      if (enzymeRef.current && enzymeMatRef.current) {
        const denat = act < 0.18;
        const wobble = denat ? Math.sin(t * 22) * 0.06 : 0;
        enzymeRef.current.scale.set(1.15 + wobble, 0.92 - wobble * 0.5, 1.05 + wobble * 0.6);
        enzymeRef.current.rotation.z = denat ? Math.sin(t * 18) * 0.05 : 0;
        const target = new THREE.Color(denat ? 0x64748b : 0x3f8f86);
        enzymeMatRef.current.color.lerp(target, 0.08);
        enzymeMatRef.current.emissiveIntensity = denat ? 0.02 : 0.08 + act * 0.04;
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const p = particlesRef.current[i];
        p.t += dt;

        if (p.phase === 'approach') {
          p.group.position.lerp(spawnPoint, 1 - Math.pow(0.001, dt));
          p.group.rotation.y += dt * 2;
          if (p.group.position.distanceTo(spawnPoint) < 0.22) {
            if (act > 0.35) {
              p.phase = 'bind';
              p.t = 0;
              // Split into two products that will leave the active site.
              scene.remove(p.group);
              const productsGroup = new THREE.Group();
              const pmat = track(
                new THREE.MeshStandardMaterial({
                  color: 0x9bab5f,
                  emissive: 0x9bab5f,
                  emissiveIntensity: 0.08,
                  roughness: 0.45,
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
              productsCounterRef.current += 1;
              setProducts(productsCounterRef.current);
            } else {
              p.phase = 'retreat';
              p.t = 0;
            }
          }
        } else if (p.phase === 'bind') {
          const prod = p.products?.[0];
          if (prod) {
            const dir = new THREE.Vector3(0.9 + Math.random() * 0.4, 2.6 + Math.random(), 0.6);
            prod.position.addScaledVector(dir, dt * 1.7);
            prod.rotation.x += dt * 3;
            prod.rotation.y += dt * 2;
            (prod.children[0] as THREE.Mesh).scale.setScalar(1 + Math.sin(p.t * 10) * 0.1);
          }
          if (p.t > 1.4) {
            if (p.products?.[0]) scene.remove(p.products[0]);
            particlesRef.current.splice(i, 1);
          }
        } else if (p.phase === 'retreat') {
          const away = p.group.position.clone().sub(spawnPoint).normalize().multiplyScalar(2.6);
          p.group.position.addScaledVector(away, dt);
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
      controls.dispose();
      for (const item of disposables) item.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      mount.innerHTML = '';
      particlesRef.current = [];
      rendererRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      enzymeMatRef.current = null;
    };
  }, [isDark]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  const resetCamera = () => {
    cameraRef.current?.position.set(0, 2.6, 7.4);
    controlsRef.current?.target.set(0, 0.8, 0);
    controlsRef.current?.update();
  };

  const rate = Math.round(activity * 100);
  const rateLabel =
    rate > 80
      ? L(lang, 'Optimum', 'Optimal', 'مثالي', 'مثالي')
      : rate > 45
        ? L(lang, 'Orta', 'Moderate', 'متوسط', 'متوسط')
        : rate > 15
          ? L(lang, 'Düşük', 'Low', 'منخفض', 'منخفض')
          : L(lang, 'Denatüre', 'Denatured', 'متفسخ', 'متفسخ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-amber-500" />
            {L(lang, 'Enzim Kinetiği 3D Laboratuvarı', 'Enzyme Kinetics 3D Lab', 'مختبر حركية الإنزيم', 'مختبر حركية الإنزيم')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(lang, 'Sıcaklık ve pH’ı değiştir; enzimin substratı tanıyıp ürüne çevirmesini izle.', 'Change temperature and pH; watch the enzyme recognise and convert its substrate.', 'غيّر الحرارة وpH وراقب تحويل الركيزة.', 'غيّر الحرارة وpH وراقب تحويل الركيزة.')}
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
            <Activity className="w-3 h-3" />
            {L(lang, 'Döndür', 'Spin', 'تدوير', 'تدوير')}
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
            className="relative w-full h-[420px] sm:h-[540px] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-[#0a0f14]"
          >
            <div ref={mountRef} className="absolute inset-0" />
            {webglError ? (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-slate-500">
                {L(lang, 'Bu cihazda WebGL başlatılamadı.', 'WebGL could not start on this device.', 'تعذر تشغيل WebGL.', 'تعذّر تشغيل WebGL.')}
              </div>
            ) : (
              <>
                <div className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-slate-950/70 bio-glass text-[10px] font-mono text-amber-300 border border-white/10">
                  {denatured
                    ? L(lang, 'Enzim denatüre — aktif bölge bozuldu', 'Enzyme denatured — active site distorted', 'الإنزيم متفسخ', 'الإنزيم متفسخ')
                    : L(lang, 'Aktif bölge substratı bekliyor', 'Active site awaiting substrate', 'الموقع النشط بانتظار الركيزة', 'الموقع النشط بانتظار الركيزة')}
                </div>
                <div className="absolute bottom-3 start-3 end-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-300">
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10 inline-flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {L(lang, 'Ürün', 'Products', 'النواتج', 'النواتج')}: {products}
                  </span>
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10 inline-flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {L(lang, 'Hız', 'Rate', 'السرعة', 'السرعة')}: {rate}%
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <aside className="xl:col-span-4 space-y-3">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                <Thermometer className="w-3 h-3" /> {L(lang, 'Sıcaklık', 'Temperature', 'الحرارة', 'الحرارة')}
              </span>
              <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{temperature} °C</span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-emerald-500"
              aria-label={L(lang, 'Sıcaklık', 'Temperature', 'الحرارة', 'الحرارة')}
            />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">pH</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white tabular-nums">{ph.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              step={0.1}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full accent-sky-500"
              aria-label="pH"
            />
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                <span>{L(lang, 'Reaksiyon hızı', 'Reaction rate', 'سرعة التفاعل', 'سرعة التفاعل')}</span>
                <span className={`font-bold ${rate > 45 ? 'text-emerald-500' : rate > 15 ? 'text-amber-500' : 'text-rose-500'}`}>
                  {rate}% · {rateLabel}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    rate > 45 ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : rate > 15 ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${rate}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddSubstrate}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-semibold hover:bg-teal-600 transition"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              {L(lang, 'Substrat ekle', 'Add substrate', 'أضف ركيزة', 'أضف ركيزة')}
            </button>
          </div>

          <div className={`rounded-2xl border p-4 transition ${denatured ? 'border-rose-400/50 bg-rose-500/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Activity className="w-3 h-3" />
              {L(lang, 'Ne oluyor?', 'What is happening?', 'ماذا يحدث؟', 'ماذا يحدث؟')}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {denatured
                ? L(
                    lang,
                    'Yüksek sıcaklık veya aşırı pH, enzimin üç boyutlu yapısını bozar. Aktif bölge substratı tanıyamaz; reaksiyon durur. Bu olaya denatürasyon denir ve genellikle geri dönüşü yoktur.',
                    'High temperature or extreme pH disrupts the enzyme’s 3D shape. The active site can no longer recognise the substrate, so the reaction stops. This is denaturation and is usually irreversible.',
                    'الحرارة العالية أو pH المتطرف يفسخ بنية الإنزيم فلا يتعرف على الركيزة.',
                    'الحرارة العالية أو pH المتطرف يفسخ بنية الإنزيم فلا يتعرف على الركيزة.',
                  )
                : L(
                    lang,
                    'Enzim substratı aktif bölgede tanır, enzim-substrat kompleksi kurulur ve ürünler serbest kalır. Enzim reaksiyondan değişmeden çıkar, yani tekrar kullanılabilir.',
                    'The enzyme recognises the substrate at its active site, forms an enzyme–substrate complex, then releases the products unchanged and ready to catalyse again.',
                    'يتعرف الإنزيم على الركيزة في موقعه النشط ويكوّن معقداً ثم يحرر النواتج دون تغيّر.',
                    'يتعرف الإنزيم على الركيزة في موقعه النشط ويكوّن معقداً ثم يحرر النواتج دون تغيّر.',
                  )}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {L(lang, 'İpucu', 'Hint', 'تلميح', 'تلميح')}
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {L(
                lang,
                'İnsan vücudundaki çoğu enzim yaklaşık 37 °C ve pH 7,4 civarında en hızlı çalışır. Mide enzimi pepsin ise asidik ortamı (pH ≈ 2) sever.',
                'Most human enzymes work fastest near 37 °C and pH 7.4, while stomach pepsin prefers an acidic pH of about 2.',
                'معظم إنزيمات الإنسان تعمل عند 37°C وpH 7.4، أما الببسين فيفضل الحموضة.',
                'معظم إنزيمات الإنسان تعمل عند 37°C وpH 7.4، أما الببسين فيفضل الحموضة.',
              )}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
