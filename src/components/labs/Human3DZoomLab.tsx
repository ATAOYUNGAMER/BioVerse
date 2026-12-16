import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowRight, Layers, Maximize2, Minimize2, RotateCcw, Scan, UserRound, ZoomIn } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { locText as L } from '../../i18n/translationStore';
import {
  attachWebGLContextHandlers,
  createContactShadowPlane,
  createSafeWebGLRenderer,
  createStudioEnvironment,
  setupStudioLighting,
  softenSceneMaterials,
} from '../../utils/threeRealism';
import {
  buildAnatomicalBodyShell,
  buildRealisticOrganGroup,
  createBrainSurfaceTextures,
  createVascularTissueTexture,
} from './humanAnatomyBuilders';
import { LabViewportFrame } from './LabViewportFrame';

interface Human3DZoomLabProps {
  lang: string;
  isDark: boolean;
}

type ZoomLevel = 'body' | 'organ' | 'tissue' | 'cell';

interface OrganSpec {
  id: string;
  name: { tr: string; en: string };
  color: number;
  position: [number, number, number];
  scale: [number, number, number];
  system: string;
  cellType: { tr: string; en: string };
  description: { tr: string; en: string };
  function: { tr: string; en: string };
}

const ORGANS: OrganSpec[] = [
  {
    id: 'brain',
    name: { tr: 'Beyin', en: 'Brain' },
    color: 0xc9a3a0,
    position: [0, 3.28, 0],
    scale: [0.36, 0.3, 0.34],
    system: 'nervous',
    cellType: { tr: 'Nöron', en: 'Neuron' },
    description: {
      tr: 'Kafatası içinde korunan, duyuları işleyen ve motor komut üreten merkez.',
      en: 'The protected command center processing senses and producing motor output.',
    },
    function: {
      tr: 'Sinir hücreleri elektrokimyasal sinyallerle bilgiyi taşır; beyin bunları anlamlandırır.',
      en: 'Neurons carry information electrochemically; the brain integrates it.',
    },
  },
  {
    id: 'lungs',
    name: { tr: 'Akciğerler', en: 'Lungs' },
    color: 0xb3838a,
    position: [0, 1.98, 0],
    scale: [0.5, 0.42, 0.3],
    system: 'respiratory',
    cellType: { tr: 'Alveol epiteli', en: 'Alveolar epithelium' },
    description: {
      tr: 'Göğüs boşluğunda milyonlarca alveol içeren gaz değişim organı.',
      en: 'Gas-exchange organ packed with alveoli in the chest cavity.',
    },
    function: {
      tr: 'Alveollerde O₂ kana geçer, CO₂ dışarı atılır.',
      en: 'O₂ diffuses into blood while CO₂ is exhaled at the alveoli.',
    },
  },
  {
    id: 'heart',
    name: { tr: 'Kalp', en: 'Heart' },
    color: 0x9e4a45,
    position: [-0.16, 1.72, 0.16],
    scale: [0.2, 0.24, 0.2],
    system: 'circulatory',
    cellType: { tr: 'Kalp kası hücresi', en: 'Cardiomyocyte' },
    description: {
      tr: 'Göğüs kafesinin ortasında, 4 odacıklı kaslı pompa.',
      en: 'A four-chambered muscular pump at the center of the chest.',
    },
    function: {
      tr: 'Kanı akciğerlere ve tüm vücuda pompalar; kapakçıklar akış yönünü belirler.',
      en: 'Pumps blood to lungs and body; valves enforce one-way flow.',
    },
  },
  {
    id: 'liver',
    name: { tr: 'Karaciğer', en: 'Liver' },
    color: 0x7d5340,
    position: [0.34, 1.24, 0.06],
    scale: [0.4, 0.18, 0.28],
    system: 'digestive',
    cellType: { tr: 'Hepatosit', en: 'Hepatocyte' },
    description: {
      tr: 'Karın sağ üst bölgesinde yer alan en büyük iç organ.',
      en: 'The largest internal organ, located in the upper right abdomen.',
    },
    function: {
      tr: 'Safra üretir, besinleri işler, toksinleri zehirsizleştirir.',
      en: 'Produces bile, processes nutrients, and detoxifies compounds.',
    },
  },
  {
    id: 'stomach',
    name: { tr: 'Mide', en: 'Stomach' },
    color: 0xa87d68,
    position: [-0.34, 1.1, 0.06],
    scale: [0.28, 0.22, 0.24],
    system: 'digestive',
    cellType: { tr: 'Mide epiteli', en: 'Gastric epithelium' },
    description: {
      tr: 'Besinleri asit ve enzimlerle karıştıran kaslı kese.',
      en: 'A muscular sac mixing food with acid and enzymes.',
    },
    function: {
      tr: 'pH 1,5–3,5 arasında asidik ortam yaratır ve protein sindirimini başlatır.',
      en: 'Creates a pH 1.5–3.5 environment and starts protein digestion.',
    },
  },
  {
    id: 'kidneys',
    name: { tr: 'Böbrekler', en: 'Kidneys' },
    color: 0x8b6259,
    position: [0, 0.98, -0.22],
    scale: [0.42, 0.16, 0.14],
    system: 'excretory',
    cellType: { tr: 'Nefron epiteli', en: 'Nephron epithelium' },
    description: {
      tr: 'Karın arkasında simetrik iki fasulye şeklindeki organ.',
      en: 'A symmetric pair of bean-shaped organs at the back of the abdomen.',
    },
    function: {
      tr: 'Kanı süzer, su-elektrolit dengesini ve kan basıncını düzenler.',
      en: 'Filters blood and regulates water, electrolytes, and blood pressure.',
    },
  },
  {
    id: 'intestine',
    name: { tr: 'Bağırsaklar', en: 'Intestines' },
    color: 0xb08a7c,
    position: [0, 0.66, 0.1],
    scale: [0.42, 0.26, 0.24],
    system: 'digestive',
    cellType: { tr: 'Bağırsak epiteli', en: 'Intestinal epithelium' },
    description: {
      tr: 'Karın boşluğunda kıvrımlı, uzun sindirim tüpü.',
      en: 'A long, coiled digestive tube in the abdomen.',
    },
    function: {
      tr: 'Villuslarıyla besin emilimini sağlar; mikrobiyota ile etkileşir.',
      en: 'Absorbs nutrients through villi and interacts with the microbiome.',
    },
  },
];

const ZOOM_LEVELS: ZoomLevel[] = ['body', 'organ', 'tissue', 'cell'];

export const Human3DZoomLab: React.FC<Human3DZoomLabProps> = ({ lang, isDark }) => {
  const { navigate } = useBioverse();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const cameraTargetRef = useRef<{ pos: THREE.Vector3; look: THREE.Vector3 } | null>(null);
  const organMeshesRef = useRef<THREE.Mesh[]>([]);
  const organGroupsRef = useRef<THREE.Group[]>([]);
  const groupsRef = useRef<{ tissue?: THREE.Group; cell?: THREE.Group }>({});

  const [selectedOrganId, setSelectedOrganId] = useState<string>('heart');
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('body');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const selectedOrgan = useMemo(
    () => ORGANS.find((o) => o.id === selectedOrganId) ?? ORGANS[0],
    [selectedOrganId],
  );

  const levelRef = useRef<ZoomLevel>('body');
  levelRef.current = zoomLevel;
  const organRef = useRef<OrganSpec>(selectedOrgan);
  organRef.current = selectedOrgan;

  useEffect(() => {
    const mount = mountRef.current;
    const container = containerRef.current;
    if (!mount || !container) return;

    const renderer = createSafeWebGLRenderer({ isDark, enableShadows: true, exposure: 1.06 });
    if (!renderer) {
      setWebglError(true);
      return;
    }
    setWebglError(false);
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.setClearAlpha(0);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const detachContextHandlers = attachWebGLContextHandlers(
      renderer.domElement,
      () => setWebglError(true),
      () => setWebglError(false),
    );

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.05, 100);
    camera.position.set(0, 1.6, 8.5);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.4;
    controls.maxDistance = 14;
    controls.target.set(0, 1.5, 0);
    controlsRef.current = controls;

    const studioEnv = createStudioEnvironment(renderer, scene);
    const studioLights = setupStudioLighting(scene, isDark, { enableShadows: true, keyPosition: [4, 8, 6] });
    const contactShadow = createContactShadowPlane(3.0, -1.28, isDark);
    scene.add(contactShadow.mesh);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const human = new THREE.Group();
    scene.add(human);

    buildAnatomicalBodyShell(human, isDark, track);

    const brainTextures = createBrainSurfaceTextures(track);
    const vascularBump = createVascularTissueTexture(track);
    const organMatCache = new Map<number, THREE.MeshPhysicalMaterial>();

    // Organs — sculpted multi-part anatomical meshes with vascular & surface textures.
    organMeshesRef.current = [];
    organGroupsRef.current = [];

    for (const organ of ORGANS) {
      let material = organMatCache.get(organ.color);
      if (!material) {
        material = track(
          new THREE.MeshPhysicalMaterial({
            color: organ.color,
            roughness: 0.36,
            metalness: 0.06,
            clearcoat: 0.24,
            clearcoatRoughness: 0.26,
            emissive: organ.color,
            emissiveIntensity: 0.08,
          }),
        );
        organMatCache.set(organ.color, material);
      }
      const group = buildRealisticOrganGroup(
        organ.id,
        organ.position,
        organ.scale,
        material,
        brainTextures,
        vascularBump,
        track,
        organMeshesRef.current,
      );
      human.add(group);
      organGroupsRef.current.push(group);
    }

    // Tissue view: a grid of stylized cells around the selected organ.
    const tissue = new THREE.Group();
    tissue.visible = false;
    human.add(tissue);
    const cellGeo = track(new THREE.SphereGeometry(0.16, 20, 20));
    const cellMat = track(
      new THREE.MeshStandardMaterial({ color: 0xa9b4a1, roughness: 0.45, transparent: true, opacity: 0.5, depthWrite: false }),
    );
    const nucleusGeo = track(new THREE.SphereGeometry(0.06, 16, 16));
    const nucleusMat = track(new THREE.MeshStandardMaterial({ color: 0x8c82a4, roughness: 0.4 }));
    for (let gx = -1; gx <= 1; gx += 1) {
      for (let gy = -1; gy <= 1; gy += 1) {
        for (let gz = -1; gz <= 1; gz += 1) {
          const cell = new THREE.Mesh(cellGeo, cellMat);
          cell.position.set(gx * 0.36, gy * 0.36, gz * 0.36);
          const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
          cell.add(nucleus);
          tissue.add(cell);
        }
      }
    }

    // Cell view: one detailed eukaryotic cell.
    const cell = new THREE.Group();
    cell.visible = false;
    human.add(cell);
    const membraneMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb3838a,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        roughness: 0.25,
        depthWrite: false,
      }),
    );
    const membrane = new THREE.Mesh(track(new THREE.SphereGeometry(0.55, 40, 40)), membraneMat);
    cell.add(membrane);
    const nucleus = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.18, 28, 28)),
      track(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.3 })),
    );
    cell.add(nucleus);
    const mitoGeo = track(new THREE.CapsuleGeometry(0.035, 0.12, 6, 12));
    const mitoMat = track(new THREE.MeshStandardMaterial({ color: 0x9e4a45, roughness: 0.35 }));
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      const mito = new THREE.Mesh(mitoGeo, mitoMat);
      mito.position.set(Math.cos(angle) * 0.36, Math.sin(angle) * 0.28, Math.sin(angle * 2) * 0.2);
      mito.rotation.set(angle, angle * 1.4, 0);
      cell.add(mito);
    }
    const erMat = track(new THREE.MeshStandardMaterial({ color: 0xa87d68, roughness: 0.4 }));
    for (let i = 0; i < 5; i += 1) {
      const er = new THREE.Mesh(track(new THREE.TorusGeometry(0.24 + i * 0.035, 0.012, 8, 40)), erMat);
      er.rotation.set(Math.PI / 2 + i * 0.2, i * 0.4, 0);
      cell.add(er);
    }
    groupsRef.current = { tissue, cell };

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
      if (levelRef.current !== 'body' && levelRef.current !== 'organ') return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(organMeshesRef.current, false);
      const organId = hits[0]?.object.userData.organId as string | undefined;
      if (organId) setSelectedOrganId(organId);
    };
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const organ = organRef.current;
      const level = levelRef.current;
      for (const group of organGroupsRef.current) {
        const id = group.userData.organId as string;
        const isSelected = id === organ.id;
        let pulse = 1;
        if (id === 'heart') {
          const lub = Math.pow(Math.max(0, Math.sin(t * 3.6)), 6) * 0.045;
          const dub = Math.pow(Math.max(0, Math.sin(t * 3.6 - 0.55)), 8) * 0.028;
          pulse = 1 + lub + dub + (isSelected ? 0.03 : 0);
        } else if (isSelected) {
          pulse = 1 + Math.sin(t * 2.4) * 0.045;
        }
        const spec = ORGANS.find((o) => o.id === id);
        if (spec) {
          group.scale.set(
            spec.scale[0] * pulse,
            spec.scale[1] * pulse,
            spec.scale[2] * pulse,
          );
        }
      }
      tissue.position.set(organ.position[0], organ.position[1], organ.position[2]);
      cell.position.set(organ.position[0], organ.position[1], organ.position[2]);
      tissue.rotation.y = t * 0.35;
      cell.rotation.y = t * 0.4;
      tissue.visible = level === 'tissue';
      cell.visible = level === 'cell';
      human.children.forEach((child) => {
        if (child === tissue || child === cell) return;
        child.visible = level === 'body' || level === 'organ';
      });

      const target = cameraTargetRef.current;
      if (target) {
        camera.position.lerp(target.pos, 0.08);
        controls.target.lerp(target.look, 0.08);
        if (camera.position.distanceTo(target.pos) < 0.02) cameraTargetRef.current = null;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    // Realistic vibrant BioDigital material pass with organic bump, roughness variation & clearcoat.
    const disposeMaterialPass = softenSceneMaterials(
      scene,
      isDark
        ? { saturationFactor: 0.92, maxLightness: 0.66, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.22 }
        : { saturationFactor: 0.96, maxLightness: 0.62, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.22 },
    );
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || 640;
      const h = containerRef.current.clientHeight || 520;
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
      for (const item of disposables) item.dispose();
      disposeMaterialPass();
      contactShadow.dispose();
      studioLights.dispose();
      studioEnv.dispose();
      renderer.dispose();
      mount.innerHTML = '';
    };
  }, [isDark, retryKey]);

  // Camera choreography follows the chosen zoom level and organ.
  const applyZoom = (level: ZoomLevel, organ: OrganSpec) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const organPos = new THREE.Vector3(...organ.position);
    if (level === 'body') {
      cameraTargetRef.current = { pos: new THREE.Vector3(0, 1.6, 8.5), look: new THREE.Vector3(0, 1.5, 0) };
    } else if (level === 'organ') {
      cameraTargetRef.current = {
        pos: organPos.clone().add(new THREE.Vector3(0, 0.25, 2.1)),
        look: organPos,
      };
    } else if (level === 'tissue') {
      cameraTargetRef.current = {
        pos: organPos.clone().add(new THREE.Vector3(0.7, 0.4, 1.2)),
        look: organPos,
      };
    } else {
      cameraTargetRef.current = {
        pos: organPos.clone().add(new THREE.Vector3(0.55, 0.25, 1.1)),
        look: organPos,
      };
    }
  };

  const handleLevel = (level: ZoomLevel) => {
    setZoomLevel(level);
    applyZoom(level, selectedOrgan);
  };

  const handleSelectOrgan = (organId: string) => {
    const organ = ORGANS.find((o) => o.id === organId) ?? ORGANS[0];
    setSelectedOrganId(organId);
    if (zoomLevel !== 'body') applyZoom(zoomLevel, organ);
  };

  const LEVEL_LABEL: Record<ZoomLevel, string> = {
    body: L(lang, 'Vücut', 'Body'),
    organ: L(lang, 'Organ', 'Organ'),
    tissue: L(lang, 'Doku', 'Tissue'),
    cell: L(lang, 'Hücre', 'Cell'),
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserRound className="w-4 h-4 text-emerald-600" />
            {L(lang, 'İnsan 3D Yakınlaştırma Laboratuvarı', 'Human 3D Zoom Laboratory')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(lang, 'Vücuttan organa, dokudan hücreye - döndür, yakınlaştır, organ seç.', 'From body to organ to tissue to cell - rotate, zoom, pick an organ.')}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {ZOOM_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => handleLevel(level)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                zoomLevel === level
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
              }`}
            >
              {LEVEL_LABEL[level]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              handleLevel('body');
              controlsRef.current?.target.set(0, 1.5, 0);
            }}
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

      <div className={`grid grid-cols-1 xl:grid-cols-12 gap-4 ${isFullscreen ? 'fixed inset-3 z-50 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl overflow-auto' : ''}`}>
        <div className="xl:col-span-8">
          <div ref={containerRef}>
            <LabViewportFrame
              isDark={isDark}
              error={webglError}
              onRetry={() => {
                setWebglError(false);
                setRetryKey((k) => k + 1);
              }}
              className="h-[420px] sm:h-[520px]"
              topLeft={
                <span className="inline-flex items-center rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 shadow-sm backdrop-blur-sm">
                  {L(lang, 'Eğitim amaçlı stilize 3D model', 'Stylized educational 3D model')}
                </span>
              }
              topRight={
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-slate-900/85 px-2.5 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100 shadow-sm backdrop-blur-sm">
                  <ZoomIn className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> {LEVEL_LABEL[zoomLevel]}
                </span>
              }
              hint={L(lang, 'Sürükle: döndür · Kaydır: yakınlaştır · Organa tıkla', 'Drag: rotate · Scroll: zoom · Click an organ')}
            >
              <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            </LabViewportFrame>
          </div>
        </div>

        <aside className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Scan className="w-3 h-3" /> {L(lang, 'Seçili Organ', 'Selected Organ')}
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">{lang === 'tr' ? selectedOrgan.name.tr : selectedOrgan.name.en}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
              {lang === 'tr' ? selectedOrgan.description.tr : selectedOrgan.description.en}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
              {L(lang, 'İşlevi', 'Function')}
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {lang === 'tr' ? selectedOrgan.function.tr : selectedOrgan.function.en}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              <Layers className="w-3 h-3" />
              {lang === 'tr' ? selectedOrgan.cellType.tr : selectedOrgan.cellType.en}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5">
              {L(lang, 'Organ Seç', 'Pick an Organ')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ORGANS.map((organ) => (
                <button
                  key={organ.id}
                  type="button"
                  onClick={() => handleSelectOrgan(organ.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                    selectedOrganId === organ.id
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white border-transparent'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {lang === 'tr' ? organ.name.tr : organ.name.en}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('human-biology', selectedOrgan.system)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
          >
            {L(lang, 'İlgili Vücut Sistemini Aç', 'Open Related Body System')}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>

          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {L(lang, 'Not: Bu model gerçek anatomik ölçülerde değildir; kavramları göstermek için stilize edilmiştir. Tıbbi tanı amacı taşımaz.', 'Note: This model is not anatomically to scale; it is stylized to show concepts and is not for medical use.')}
          </p>
        </aside>
      </div>
    </div>
  );
};
