import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight, Layers, Maximize2, Minimize2, RotateCcw, Scan, UserRound, ZoomIn } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { locText as L } from '../../i18n/translationStore';
import { softenSceneMaterials } from '../../utils/threeRealism';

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

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglError(true);
      return;
    }
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Fiziksel tabanlı aydınlatma: PBR yansımaları için ortam haritası ve filmik ton eşlemesi.
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? 0x050b16 : 0xeef4f8);
    scene.fog = new THREE.Fog(isDark ? 0x050b16 : 0xeef4f8, 12, 22);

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

    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.55 : 0.8));
    const key = new THREE.DirectionalLight(0xffffff, isDark ? 1.6 : 1.2);
    key.position.set(4, 8, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc3d6dd, 0.65);
    rim.position.set(-5, 3, -6);
    scene.add(rim);
    const under = new THREE.PointLight(0xc0ccc0, 0.5, 20);
    under.position.set(0, -3, 4);
    scene.add(under);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envTarget.texture;

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends THREE.BufferGeometry | THREE.Material>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const human = new THREE.Group();
    scene.add(human);

    const skinMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xcdbfb4,
        transparent: true,
        opacity: 0.22,
        roughness: 0.45,
        metalness: 0.04,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    const organMatCache = new Map<number, THREE.MeshStandardMaterial>();

    const addPart = (geo: THREE.BufferGeometry, material: THREE.Material, pos: [number, number, number], rot?: [number, number, number]) => {
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.set(...pos);
      if (rot) mesh.rotation.set(...rot);
      human.add(mesh);
      return mesh;
    };

    addPart(track(new THREE.SphereGeometry(0.42, 32, 32)), skinMat, [0, 3.28, 0]);
    addPart(track(new THREE.CylinderGeometry(0.12, 0.15, 0.22, 16)), skinMat, [0, 2.9, 0]);
    addPart(track(new THREE.CapsuleGeometry(0.52, 1.05, 8, 24)), skinMat, [0, 1.95, 0]);
    addPart(track(new THREE.CapsuleGeometry(0.42, 0.9, 8, 24)), skinMat, [0, 0.98, 0]);
    addPart(track(new THREE.CapsuleGeometry(0.13, 1.1, 8, 16)), skinMat, [-0.78, 1.95, 0], [0, 0, 0.22]);
    addPart(track(new THREE.CapsuleGeometry(0.13, 1.1, 8, 16)), skinMat, [0.78, 1.95, 0], [0, 0, -0.22]);
    addPart(track(new THREE.CapsuleGeometry(0.17, 1.25, 8, 16)), skinMat, [-0.24, -0.45, 0]);
    addPart(track(new THREE.CapsuleGeometry(0.17, 1.25, 8, 16)), skinMat, [0.24, -0.45, 0]);

    // Organs — assembled from a few primitives so each reads as an anatomical
    // shape instead of a single coloured sphere.
    organMeshesRef.current = [];
    organGroupsRef.current = [];
    const buildOrgan = (organ: OrganSpec, material: THREE.MeshStandardMaterial) => {
      const group = new THREE.Group();
      group.position.set(...organ.position);
      group.scale.set(...organ.scale);
      group.userData.organId = organ.id;

      const add = (
        geometry: THREE.BufferGeometry,
        position: [number, number, number],
        scale: [number, number, number] = [1, 1, 1],
        rotation: [number, number, number] = [0, 0, 0],
      ) => {
        const mesh = new THREE.Mesh(track(geometry), material);
        mesh.position.set(...position);
        mesh.scale.set(...scale);
        mesh.rotation.set(...rotation);
        mesh.userData.organId = organ.id;
        group.add(mesh);
        organMeshesRef.current.push(mesh);
      };

      if (organ.id === 'brain') {
        add(track(new THREE.SphereGeometry(0.62, 26, 22)), [-0.36, 0.08, 0], [1.05, 0.98, 0.92]);
        add(track(new THREE.SphereGeometry(0.62, 26, 22)), [0.36, 0.08, 0], [1.05, 0.98, 0.92]);
        add(track(new THREE.SphereGeometry(0.34, 20, 18)), [0, -0.38, 0.22], [1.1, 0.8, 1]);
        add(track(new THREE.CapsuleGeometry(0.13, 0.34, 6, 14)), [0, -0.66, 0.02]);
      } else if (organ.id === 'lungs') {
        add(track(new THREE.SphereGeometry(0.78, 24, 20)), [-0.44, 0.02, 0], [0.52, 1.02, 0.46]);
        add(track(new THREE.SphereGeometry(0.78, 24, 20)), [0.44, 0.02, 0], [0.52, 1.02, 0.46]);
        add(track(new THREE.CylinderGeometry(0.1, 0.12, 0.6, 14)), [0, 0.82, 0]);
        add(track(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 12)), [-0.2, 0.52, 0], [1, 1, 1], [0, 0, 0.5]);
        add(track(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 12)), [0.2, 0.52, 0], [1, 1, 1], [0, 0, -0.5]);
      } else if (organ.id === 'heart') {
        add(track(new THREE.SphereGeometry(0.72, 26, 22)), [0, 0.08, 0], [1, 0.98, 0.86]);
        add(track(new THREE.ConeGeometry(0.5, 0.7, 22)), [0.08, -0.56, 0], [1, 1, 0.9], [0, 0, Math.PI]);
        add(track(new THREE.TorusGeometry(0.3, 0.08, 10, 24)), [-0.18, 0.6, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
        add(track(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 12)), [0.28, 0.48, 0], [1, 1, 1], [0, 0, -0.35]);
      } else if (organ.id === 'liver') {
        add(track(new THREE.SphereGeometry(0.82, 24, 20)), [-0.34, 0, 0], [1.02, 0.52, 0.82]);
        add(track(new THREE.SphereGeometry(0.66, 24, 20)), [0.42, 0.04, 0.02], [0.92, 0.46, 0.78]);
      } else if (organ.id === 'stomach') {
        add(track(new THREE.SphereGeometry(0.7, 24, 20)), [-0.1, -0.04, 0], [1.05, 0.82, 0.8]);
        add(track(new THREE.CapsuleGeometry(0.2, 0.62, 8, 16)), [0.44, 0.28, 0], [1, 1, 1], [0, 0, -0.7]);
        add(track(new THREE.CapsuleGeometry(0.13, 0.4, 8, 14)), [-0.44, 0.32, 0], [1, 1, 1], [0, 0, 0.85]);
      } else if (organ.id === 'kidneys') {
        add(track(new THREE.SphereGeometry(0.66, 22, 18)), [-0.52, 0, 0], [0.4, 0.9, 0.5]);
        add(track(new THREE.SphereGeometry(0.66, 22, 18)), [0.52, 0, 0], [0.4, 0.9, 0.5]);
        add(track(new THREE.CapsuleGeometry(0.05, 0.5, 6, 10)), [-0.34, -0.7, 0.05], [1, 1, 1], [0, 0, 0.12]);
        add(track(new THREE.CapsuleGeometry(0.05, 0.5, 6, 10)), [0.34, -0.7, 0.05], [1, 1, 1], [0, 0, -0.12]);
      } else {
        // Intestines: coiled tubular loops.
        for (let i = 0; i < 4; i += 1) {
          add(
            track(new THREE.TorusGeometry(0.52 + i * 0.07, 0.09, 10, 32)),
            [0, 0.25 - i * 0.22, 0],
            [1.15, 0.82, 1],
            [Math.PI / 2, 0.18 * i, 0],
          );
        }
        add(track(new THREE.CapsuleGeometry(0.1, 0.5, 6, 12)), [0.58, 0.2, 0], [1, 1, 1], [0, 0, -0.25]);
      }

      human.add(group);
      organGroupsRef.current.push(group);
    };

    for (const organ of ORGANS) {
      let material = organMatCache.get(organ.color);
      if (!material) {
        material = track(
          new THREE.MeshStandardMaterial({
            color: organ.color,
            roughness: 0.38,
            metalness: 0.08,
            emissive: organ.color,
            emissiveIntensity: 0.12,
          }),
        );
        organMatCache.set(organ.color, material);
      }
      buildOrgan(organ, material);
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
    const handlePointerDown = (event: PointerEvent) => {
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

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const organ = organRef.current;
      const level = levelRef.current;
      for (const group of organGroupsRef.current) {
        const isSelected = group.userData.organId === organ.id;
        const pulse = isSelected ? 1 + Math.sin(t * 2.2) * 0.05 : 1;
        const spec = ORGANS.find((o) => o.id === group.userData.organId);
        if (spec) {
          group.scale.set(
            spec.scale[0] * pulse,
            spec.scale[1] * pulse,
            spec.scale[2] * pulse,
          );
        }
      }
      tissue.position.copy(new THREE.Vector3(...organ.position));
      cell.position.copy(new THREE.Vector3(...organ.position));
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
    // Realistic vibrant BioDigital material pass with organic bump variation.
    const disposeMaterialPass = softenSceneMaterials(
      scene,
      isDark
        ? { saturationFactor: 0.92, maxLightness: 0.66, addOrganicBump: true, minRoughness: 0.3 }
        : { saturationFactor: 0.96, maxLightness: 0.62, addOrganicBump: true, minRoughness: 0.3 },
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
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      controls.dispose();
      for (const item of disposables) item.dispose();
      disposeMaterialPass();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      mount.innerHTML = '';
    };
  }, [isDark]);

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
    body: L(lang, 'Vücut', 'Body', 'بدن', 'الجسم'),
    organ: L(lang, 'Organ', 'Organ', 'اندام', 'عضو'),
    tissue: L(lang, 'Doku', 'Tissue', 'بافت', 'نسيج'),
    cell: L(lang, 'Hücre', 'Cell', 'سلول', 'خلية'),
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserRound className="w-4 h-4 text-emerald-600" />
            {L(lang, 'İnsan 3D Yakınlaştırma Laboratuvarı', 'Human 3D Zoom Laboratory', 'آزمایشگاه بزرگ‌نمایی سه‌بعدی انسان', 'مختبر التكبير ثلاثي الأبعاد للإنسان')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {L(lang, 'Vücuttan organa, dokudan hücreye - döndür, yakınlaştır, organ seç.', 'From body to organ to tissue to cell - rotate, zoom, pick an organ.', 'از بدن تا اندام، بافت و سلول - بچرخان و بزرگ‌نما.', 'من الجسم إلى العضو فالنسيج فالخلية - دوّر وكبّر واختر عضواً.')}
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
            className="relative w-full h-[420px] sm:h-[520px] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-950"
          >
            <div ref={mountRef} className="absolute inset-0" />
            {webglError ? (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-slate-500">
                {L(lang, 'Bu cihazda WebGL başlatılamadı. Cihaz 3D görünümü desteklemiyor olabilir.', 'WebGL could not start on this device; it may not support 3D.', 'تعذر تشغيل WebGL على هذا الجهاز.', 'تعذّر تشغيل WebGL على هذا الجهاز.')}
              </div>
            ) : (
              <>
                <div className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-slate-950/70 bio-glass text-[10px] font-mono text-emerald-300 border border-white/10">
                  {L(lang, 'Eğitim amaçlı stilize 3D model', 'Stylized educational 3D model', 'نموذج تعليمي مبسّط', 'نموذج تعليمي مبسّط')}
                </div>
                <div className="absolute bottom-3 start-3 end-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-300">
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10">
                    {L(lang, 'Sürükle: döndür · Tekerlek: yakınlaştır · Organa tıkla', 'Drag: rotate · Wheel: zoom · Click an organ', 'اسحب للتدوير · عجلة للتكبير · انقر عضواً', 'اسحب للتدوير · عجلة للتكبير · انقر عضواً')}
                  </span>
                  <span className="px-2 py-1 rounded-md bg-slate-950/70 bio-glass border border-white/10 inline-flex items-center gap-1">
                    <ZoomIn className="w-3 h-3" /> {LEVEL_LABEL[zoomLevel]}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <aside className="xl:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Scan className="w-3 h-3" /> {L(lang, 'Seçili Organ', 'Selected Organ', 'العضو المحدد', 'العضو المحدد')}
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">{lang === 'tr' ? selectedOrgan.name.tr : selectedOrgan.name.en}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
              {lang === 'tr' ? selectedOrgan.description.tr : selectedOrgan.description.en}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
              {L(lang, 'İşlevi', 'Function', 'الوظيفة', 'الوظيفة')}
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
              {L(lang, 'Organ Seç', 'Pick an Organ', 'اختر عضواً', 'اختر عضواً')}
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
            {L(lang, 'İlgili Vücut Sistemini Aç', 'Open Related Body System', 'افتح الجهاز المرتبط', 'افتح الجهاز المرتبط')}
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>

          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {L(lang, 'Not: Bu model gerçek anatomik ölçülerde değildir; kavramları göstermek için stilize edilmiştir. Tıbbi tanı amacı taşımaz.', 'Note: This model is not anatomically to scale; it is stylized to show concepts and is not for medical use.', 'ملاحظة: هذا النموذج تعليمي مبسّط وليس بمقاسات تشريحية حقيقية.', 'ملاحظة: هذا النموذج تعليمي مبسّط وليس بمقاسات تشريحية حقيقية.')}
          </p>
        </aside>
      </div>
    </div>
  );
};
