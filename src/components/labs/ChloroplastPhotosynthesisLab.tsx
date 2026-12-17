import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Scissors,
  Sparkles,
  Sun,
  Tag,
} from 'lucide-react';
import {
  CHLOROPLAST_PARTS,
  PHOTOSYNTHESIS_STEPS,
} from '../../data/flagshipLabsData';
import { pickLocalized } from '../../i18n/translations';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';
import {
  attachWebGLContextHandlers,
  createContactShadowPlane,
  createSafeWebGLRenderer,
  createStudioEnvironment,
  setupStudioLighting,
  softenSceneMaterials,
} from '../../utils/threeRealism';
import { LabViewportFrame } from './LabViewportFrame';

interface ChloroplastPhotosynthesisLabProps {
  lang: string;
  isDark: boolean;
}

interface ProjectedChloroLabel {
  id: string;
  name: string;
  hex: string;
  x: number;
  y: number;
  visible: boolean;
}

export const ChloroplastPhotosynthesisLab: React.FC<ChloroplastPhotosynthesisLabProps> = ({
  lang,
  isDark,
}) => {
  const translationSnap = useTranslationStoreSnapshot();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const partGroupsRef = useRef<Map<string, THREE.Group>>(new Map());
  const partCentersRef = useRef<Map<string, THREE.Vector3>>(new Map());
  const baseOffsetsRef = useRef<Map<string, THREE.Vector3>>(new Map());

  const [selectedPartId, setSelectedPartId] = useState<string>('thylakoid-grana');
  const [stageTab, setStageTab] = useState<'overview' | 'light' | 'calvin'>('overview');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [cutawayPct, setCutawayPct] = useState(65);
  const [exploded, setExploded] = useState(false);
  const [labelMode, setLabelMode] = useState<'selected' | 'all' | 'off'>('selected');
  const [autoRotate, setAutoRotate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [labels, setLabels] = useState<ProjectedChloroLabel[]>([]);

  const visibleSteps = useMemo(() => {
    if (stageTab === 'light') return PHOTOSYNTHESIS_STEPS.filter((s) => s.phaseGroup === 'light');
    if (stageTab === 'calvin') return PHOTOSYNTHESIS_STEPS.filter((s) => s.phaseGroup === 'calvin');
    return PHOTOSYNTHESIS_STEPS;
  }, [stageTab]);

  useEffect(() => {
    setStepIdx(0);
  }, [stageTab]);

  const activeStep = visibleSteps[stepIdx] ?? visibleSteps[0];
  const activePart =
    CHLOROPLAST_PARTS.find((p) => p.id === selectedPartId) ?? CHLOROPLAST_PARTS[0];

  // Auto-sync 3D chloroplast highlight when stepping through photosynthesis simulation
  useEffect(() => {
    if (activeStep?.highlightPartId) {
      setSelectedPartId(activeStep.highlightPartId);
    }
  }, [activeStep]);

  // Step playback timer
  useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.round(2400 / speed);
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 < visibleSteps.length) return prev + 1;
        if (looping) return 0;
        setPlaying(false);
        return prev;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, speed, looping, visibleSteps.length]);

  const selectedPartRef = useRef(selectedPartId);
  selectedPartRef.current = selectedPartId;
  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;
  const labelModeRef = useRef(labelMode);
  labelModeRef.current = labelMode;
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const cutawayPctRef = useRef(cutawayPct);
  cutawayPctRef.current = cutawayPct;
  const cutawayUpdaterRef = useRef<((pct: number) => void) | null>(null);
  const autoRotateStarterRef = useRef<(() => void) | null>(null);
  const langRef = useRef(lang);
  langRef.current = lang;

  // Build 3D Procedural Chloroplast Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = createSafeWebGLRenderer({ isDark, enableShadows: true, exposure: 1.06 });
    if (!renderer) {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    const gl = renderer.getContext();
    const rendererInfo = gl ? String(gl.getParameter(gl.RENDERER) || '') : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererInfo);
    if (isSoftwareGl) {
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
    }
    renderer.setClearAlpha(0);
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const detachContextHandlers = attachWebGLContextHandlers(
      renderer.domElement,
      () => setWebglError(true),
      () => setWebglError(false),
    );

    const scene = new THREE.Scene();
    scene.background = null;
    const studioEnv = createStudioEnvironment(renderer, scene);
    const studioLights = setupStudioLighting(scene, isDark, { enableShadows: !isSoftwareGl, keyPosition: [5, 7, 5] });
    const contactShadow = createContactShadowPlane(3.6, -1.65, isDark);
    scene.add(contactShadow.mesh);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.3, 3.2, 5.9);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 0.65;
    controls.minDistance = 3.0;
    controls.maxDistance = 12.0;
    controlsRef.current = controls;

    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const clickable: THREE.Mesh[] = [];
    const groups = new Map<string, THREE.Group>();
    const centers = new Map<string, THREE.Vector3>();
    const offsets = new Map<string, THREE.Vector3>();

    const seg = isSoftwareGl ? 18 : 32;
    const calcCutParams = (pct: number) => {
      const cutNorm = pct / 100;
      return {
        phiLen: Math.PI * (2 - cutNorm * 0.85),
        thetaStart: Math.PI * (0.04 + cutNorm * 0.25),
      };
    };
    const { phiLen, thetaStart } = calcCutParams(cutawayPctRef.current);
    const cutawayUpdaters: Array<(pct: number) => void> = [];

    const addPartGroup = (
      id: string,
      anchor: [number, number, number],
      explodeVec: [number, number, number],
      builder: (group: THREE.Group) => void,
    ) => {
      const g = new THREE.Group();
      g.userData = { partId: id };
      builder(g);
      g.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          obj.userData = { ...(obj.userData || {}), partId: id };
          clickable.push(obj as THREE.Mesh);
        }
      });
      scene.add(g);
      groups.set(id, g);
      centers.set(id, new THREE.Vector3(...anchor));
      offsets.set(id, new THREE.Vector3(...explodeVec));
    };

    const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const replaceGeo = (mesh: THREE.Mesh, nextGeo: THREE.BufferGeometry) => {
      const prev = mesh.geometry;
      const idx = geos.indexOf(prev);
      if (idx !== -1) geos.splice(idx, 1);
      prev.dispose();
      geos.push(nextGeo);
      mesh.geometry = nextGeo;
    };
    const regMat = <T extends THREE.Material>(m: T): T => {
      mats.push(m);
      return m;
    };

    // 1. Outer Membrane
    addPartGroup('outer-membrane', [-1.8, 0.7, 0.2], [0, -0.55, 0], (g) => {
      const geo = regGeo(new THREE.SphereGeometry(2.35, seg, seg, 0, phiLen, thetaStart, Math.PI - thetaStart));
      geo.scale(1.25, 0.56, 0.82);
      const mat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0x15803d,
          roughness: 0.38,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.54,
          depthWrite: false,
        }),
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 1;
      g.add(mesh);
      cutawayUpdaters.push((pct) => {
        const p = calcCutParams(pct);
        const next = new THREE.SphereGeometry(2.35, seg, seg, 0, p.phiLen, p.thetaStart, Math.PI - p.thetaStart);
        next.scale(1.25, 0.56, 0.82);
        replaceGeo(mesh, next);
      });
    });

    // 2. Inner Membrane & Intermembrane space
    addPartGroup('inner-membrane', [1.5, 0.55, -0.4], [0, -0.22, 0], (g) => {
      const geo = regGeo(new THREE.SphereGeometry(2.16, seg, seg, 0, phiLen, thetaStart + 0.03, Math.PI - (thetaStart + 0.03)));
      geo.scale(1.23, 0.53, 0.80);
      const mat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0x22c55e,
          roughness: 0.34,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.42,
          depthWrite: false,
        }),
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 2;
      g.add(mesh);
      cutawayUpdaters.push((pct) => {
        const p = calcCutParams(pct);
        const next = new THREE.SphereGeometry(2.16, seg, seg, 0, p.phiLen, p.thetaStart + 0.03, Math.PI - (p.thetaStart + 0.03));
        next.scale(1.23, 0.53, 0.80);
        replaceGeo(mesh, next);
      });
    });

    // 3. Stroma translucent matrix floor
    addPartGroup('stroma', [-0.95, -0.25, 1.05], [0, 0.05, 0], (g) => {
      const geo = regGeo(new THREE.CylinderGeometry(2.2, 2.0, 0.28, seg));
      geo.scale(1.12, 1, 0.74);
      const mat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0x84cc16,
          roughness: 0.55,
          transparent: true,
          opacity: 0.26,
          depthWrite: false,
        }),
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = -0.35;
      mesh.renderOrder = 3;
      g.add(mesh);
    });

    // 4. Thylakoid Grana Stacks & Stroma Lamellae
    const granaCoords: Array<[number, number, number, number]> = [
      [-1.35, -0.05, 0.2, 6],
      [-0.45, -0.02, -0.45, 7],
      [0.35, -0.02, 0.35, 6],
      [1.25, -0.06, -0.15, 5],
      [0.05, -0.08, -0.95, 5],
    ];

    addPartGroup('thylakoid-grana', [-0.45, 0.52, -0.45], [0, 0.35, 0], (g) => {
      const discGeo = regGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.09, seg));
      const discMat = regMat(new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.26 }));
      granaCoords.forEach(([x, y, z, count]) => {
        for (let i = 0; i < count; i++) {
          const d = new THREE.Mesh(discGeo, discMat);
          d.position.set(x, y + i * 0.115 - 0.2, z);
          g.add(d);
        }
      });

      // Stroma lamellae bridges
      const bridgeMat = regMat(new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 }));
      const bridges: Array<[[number, number, number], [number, number, number]]> = [
        [[-1.35, 0.05, 0.2], [-0.45, 0.12, -0.45]],
        [[-0.45, 0.05, -0.45], [0.35, 0.1, 0.35]],
        [[0.35, 0.05, 0.35], [1.25, 0.02, -0.15]],
        [[-0.45, 0.15, -0.45], [0.05, 0.08, -0.95]],
      ];
      bridges.forEach(([a, b]) => {
        const va = new THREE.Vector3(...a);
        const vb = new THREE.Vector3(...b);
        const len = va.distanceTo(vb);
        const cylGeo = regGeo(new THREE.CylinderGeometry(0.055, 0.055, len, 12));
        const mesh = new THREE.Mesh(cylGeo, bridgeMat);
        mesh.position.copy(va).add(vb).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
        g.add(mesh);
      });
    });

    // 5. Thylakoid Lumen (glowing H+ reservoir inside cut-front grana discs)
    addPartGroup('thylakoid-lumen', [0.35, 0.42, 0.35], [0, 0.62, 0.2], (g) => {
      const lumGeo = regGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.045, seg));
      const lumMat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.42,
          roughness: 0.2,
        }),
      );
      [
        [0.35, 0.45, 0.35],
        [-0.45, 0.56, -0.45],
        [-1.35, 0.45, 0.2],
      ].forEach(([x, y, z]) => {
        const lm = new THREE.Mesh(lumGeo, lumMat);
        lm.position.set(x, y, z);
        g.add(lm);
      });
    });

    // 6. Chlorophyll Antenna Complexes (golden-amber clusters on thylakoid rims)
    addPartGroup('chlorophyll-complex', [1.25, 0.45, -0.15], [0.35, 0.45, 0], (g) => {
      const chGeo = regGeo(new THREE.SphereGeometry(0.068, 12, 12));
      const chMat = regMat(
        new THREE.MeshStandardMaterial({
          color: 0xeab308,
          emissive: 0x854d0e,
          emissiveIntensity: 0.28,
          roughness: 0.25,
        }),
      );
      granaCoords.forEach(([x, y, z, count], gi) => {
        for (let k = 0; k < 4; k++) {
          const ang = (k / 4) * Math.PI * 2 + gi * 0.5;
          const m = new THREE.Mesh(chGeo, chMat);
          m.position.set(x + Math.cos(ang) * 0.37, y + ((k % count) * 0.11 - 0.1), z + Math.sin(ang) * 0.37);
          g.add(m);
        }
      });
    });

    // 7. Starch Granules & Circular cpDNA
    addPartGroup('starch-cpdna', [-0.95, 0.1, -0.85], [-0.45, 0.25, -0.3], (g) => {
      const starchGeo = regGeo(new THREE.SphereGeometry(0.24, 16, 16));
      starchGeo.scale(1.4, 0.72, 0.9);
      const starchMat = regMat(new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 }));
      const s1 = new THREE.Mesh(starchGeo, starchMat);
      s1.position.set(-0.95, -0.12, -0.85);
      s1.rotation.y = 0.5;
      const s2 = new THREE.Mesh(starchGeo, starchMat);
      s2.position.set(1.35, -0.16, 0.72);
      s2.scale.set(0.85, 0.85, 0.85);
      g.add(s1, s2);

      // Circular cpDNA ring
      const cpGeo = regGeo(new THREE.TorusGeometry(0.23, 0.032, 10, 28));
      const cpMat = regMat(new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28 }));
      const cp = new THREE.Mesh(cpGeo, cpMat);
      cp.rotation.x = Math.PI / 2.2;
      cp.position.set(0.82, -0.1, 0.95);
      g.add(cp);
    });

    partGroupsRef.current = groups;
    partCentersRef.current = centers;
    baseOffsetsRef.current = offsets;

    // Vibrant, realistic chloroplast material pass with organic bump, roughness variation & clearcoat.
    const disposeMaterialPass = softenSceneMaterials(
      scene,
      isDark
        ? { saturationFactor: 0.92, maxLightness: 0.66, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.16 }
        : { saturationFactor: 0.96, maxLightness: 0.62, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.16 },
    );

    cutawayUpdaterRef.current = (pct: number) => {
      cutawayUpdaters.forEach((fn) => fn(pct));
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    // Sleek, crisp target ring (amber halo + white center dot) on the exact chloroplast part
    const markerGroup = new THREE.Group();
    markerGroup.visible = false;
    markerGroup.renderOrder = 99;
    const markerRingGeo = regGeo(new THREE.TorusGeometry(0.15, 0.018, 10, 32));
    const markerDotGeo = regGeo(new THREE.SphereGeometry(0.042, 16, 16));
    const markerRingMat = regMat(
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        depthTest: false,
        transparent: true,
        opacity: 0.96,
      }),
    );
    const markerDotMat = regMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        depthTest: false,
        transparent: true,
        opacity: 0.98,
      }),
    );
    const markerRing = new THREE.Mesh(markerRingGeo, markerRingMat);
    markerRing.renderOrder = 99;
    const markerDot = new THREE.Mesh(markerDotGeo, markerDotMat);
    markerDot.renderOrder = 100;
    markerGroup.add(markerRing, markerDot);
    scene.add(markerGroup);

    const markerBox = new THREE.Box3();
    const markerCenter = new THREE.Vector3();
    const markerTmpVec = new THREE.Vector3();
    const SHELL_PART_IDS = new Set(['outer-membrane', 'inner-membrane', 'stroma']);

    const resolvePartMarkerPoint = (grp: THREE.Group, id: string, out: THREE.Vector3): boolean => {
      grp.updateMatrixWorld(true);
      if (SHELL_PART_IDS.has(id)) {
        let bestMesh: THREE.Mesh | null = null;
        grp.traverse((obj) => {
          if (!bestMesh && (obj as THREE.Mesh).isMesh) {
            bestMesh = obj as THREE.Mesh;
          }
        });
        if (bestMesh) {
          const mesh = bestMesh as THREE.Mesh;
          const posAttr = mesh.geometry?.getAttribute('position');
          if (posAttr && posAttr.count > 0) {
            let bestScore = -Infinity;
            const bestLocal = new THREE.Vector3();
            const step = Math.max(1, Math.floor(posAttr.count / 120));
            for (let i = 0; i < posAttr.count; i += step) {
              markerTmpVec.fromBufferAttribute(posAttr, i).applyMatrix4(mesh.matrixWorld);
              const score = markerTmpVec.z * 1.4 - markerTmpVec.y * 0.4;
              if (score > bestScore) {
                bestScore = score;
                bestLocal.copy(markerTmpVec);
              }
            }
            out.copy(bestLocal);
            return true;
          }
        }
      }

      const target: THREE.Object3D = grp.children.length > 0 ? grp.children[0] : grp;
      markerBox.setFromObject(target);
      if (!markerBox.isEmpty()) {
        markerBox.getCenter(out);
        return true;
      }
      markerBox.setFromObject(grp);
      if (!markerBox.isEmpty()) {
        markerBox.getCenter(out);
        return true;
      }
      return false;
    };

    const syncGroupMaterialsAndRender = () => {
      const sel = selectedPartRef.current;
      const isExp = explodedRef.current;
      let markerPlaced = false;

      groups.forEach((grp, id) => {
        const off = offsets.get(id);
        if (off) {
          grp.position.set(isExp ? off.x : 0, isExp ? off.y : 0, isExp ? off.z : 0);
        }
        const isSel = id === sel;
        grp.traverse((child) => {
          const m = (child as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (m && 'emissive' in m) {
            if (isSel) {
              m.emissive.setHex(0xf59e0b);
              m.emissiveIntensity = 0.36;
            } else if (id === 'thylakoid-lumen') {
              m.emissive.setHex(0x6f95a2);
              m.emissiveIntensity = 0.22;
            } else {
              m.emissive.setHex(0x000000);
              m.emissiveIntensity = 0;
            }
          }
        });

        if (isSel && resolvePartMarkerPoint(grp, id, markerCenter)) {
          markerGroup.position.copy(markerCenter);
          markerGroup.quaternion.copy(camera.quaternion);
          markerGroup.visible = true;
          markerPlaced = true;
        }
      });

      if (!markerPlaced) {
        markerGroup.visible = false;
      }

      renderer.render(scene, camera);

      if (labelModeRef.current === 'all') {
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 420;
        const nextLabels: ProjectedChloroLabel[] = [];
        CHLOROPLAST_PARTS.forEach((part) => {
          const anchor = centers.get(part.id);
          const off = offsets.get(part.id);
          if (!anchor) return;
          const v = anchor.clone();
          if (isExp && off) v.add(off);
          v.project(camera);
          const inFront = v.z < 1 && v.z > -1;
          if (!inFront) return;
          nextLabels.push({
            id: part.id,
            name: pickLocalized(part.name, langRef.current).split(' (')[0],
            hex: part.colorHex,
            x: Math.max(66, Math.min(w - 66, (v.x * 0.5 + 0.5) * w)),
            y: Math.max(22, Math.min(h - 22, (-v.y * 0.5 + 0.5) * h)),
            visible: true,
          });
        });
        // Gentle 2D collision repulsion so adjacent labels never overlap
        for (let iter = 0; iter < 6; iter += 1) {
          for (let i = 0; i < nextLabels.length; i += 1) {
            for (let j = i + 1; j < nextLabels.length; j += 1) {
              const a = nextLabels[i];
              const b = nextLabels[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              if (Math.abs(dx) < 108 && Math.abs(dy) < 26) {
                const pushY = dy >= 0 ? 13 : -13;
                a.y = Math.max(22, Math.min(h - 22, a.y - pushY));
                b.y = Math.max(22, Math.min(h - 22, b.y + pushY));
              }
            }
          }
        }
        setLabels(nextLabels);
      } else {
        setLabels([]);
      }
    };

    requestRenderRef.current = syncGroupMaterialsAndRender;
    syncGroupMaterialsAndRender();

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickable, false);
      if (hits.length > 0 && hits[0].object.userData?.partId) {
        setSelectedPartId(String(hits[0].object.userData.partId));
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    let alive = true;
    const onControlsChange = () => {
      if (alive) syncGroupMaterialsAndRender();
    };
    controls.addEventListener('change', onControlsChange);

    const spinLoop = () => {
      if (!alive) return;
      if (autoRotateRef.current && !isSoftwareGl) {
        controls.autoRotate = true;
        controls.update();
        syncGroupMaterialsAndRender();
        rafId = requestAnimationFrame(spinLoop);
      } else {
        controls.autoRotate = false;
        rafId = 0;
      }
    };
    const startAutoRotate = () => {
      if (!alive || isSoftwareGl) return;
      if (autoRotateRef.current && !rafId) {
        rafId = requestAnimationFrame(spinLoop);
      } else if (!autoRotateRef.current) {
        controls.autoRotate = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };
    autoRotateStarterRef.current = startAutoRotate;
    if (!isSoftwareGl && autoRotateRef.current) {
      rafId = requestAnimationFrame(spinLoop);
    }

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      syncGroupMaterialsAndRender();
    });
    ro.observe(container);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      detachContextHandlers();
      controls.removeEventListener('change', onControlsChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      disposeMaterialPass();
      contactShadow.dispose();
      studioLights.dispose();
      studioEnv.dispose();
      renderer.dispose();
      requestRenderRef.current = null;
      cutawayUpdaterRef.current = null;
      autoRotateStarterRef.current = null;
    };
  }, [isDark, retryKey]);

  useEffect(() => {
    cutawayUpdaterRef.current?.(cutawayPct);
    requestRenderRef.current?.();
  }, [cutawayPct]);

  useEffect(() => {
    autoRotateStarterRef.current?.();
    requestRenderRef.current?.();
  }, [autoRotate]);

  useEffect(() => {
    requestRenderRef.current?.();
  }, [selectedPartId, exploded, labelMode, lang, translationSnap.version]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    const el = outerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div
      ref={outerRef}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm"
    >
      {/* Top Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-emerald-50/50 dark:bg-emerald-950/20 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Sun className="w-3.5 h-3.5" />
            {L(
              lang,
              '3D Kloroplast & Fotosentez Laboratuvarı',
              '3D Chloroplast & Photosynthesis Laboratory')}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            6 CO₂ + 6 H₂O + hν → C₆H₁₂O₆ + 6 O₂
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs">
            <Scissors className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-slate-600 dark:text-slate-300">
              {L(lang, 'Kesit', 'Cutaway')}
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={cutawayPct}
              onChange={(e) => setCutawayPct(Number(e.target.value))}
              aria-label="Chloroplast Cutaway Percentage"
              className="w-20 accent-emerald-600"
            />
            <span className="font-mono text-[11px] w-8 text-end">{cutawayPct}%</span>
          </div>

          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 border transition ${
              exploded
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {L(lang, 'Katmanları Ayır', 'Explode')}
          </button>

          <button
            type="button"
            onClick={() =>
              setLabelMode((prev) => (prev === 'selected' ? 'all' : prev === 'all' ? 'off' : 'selected'))
            }
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 border transition ${
              labelMode !== 'off'
                ? 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white text-white dark:text-slate-900'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            {labelMode === 'selected'
              ? L(lang, 'Etiket: Seçili', 'Label: Selected')
              : labelMode === 'all'
                ? L(lang, 'Etiket: Tümü', 'Label: All')
                : L(lang, 'Etiket: Kapalı', 'Label: Off')}
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1 border transition ${
              autoRotate
                ? 'bg-amber-500 border-amber-500 text-white'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {L(lang, 'Döndür', 'Spin')}
          </button>

          <button
            type="button"
            onClick={() => {
              if (cameraRef.current && controlsRef.current) {
                controlsRef.current.target.set(0, 0, 0);
                cameraRef.current.position.set(0.3, 3.2, 5.9);
                controlsRef.current.update();
                requestRenderRef.current?.();
              }
            }}
            aria-label="Reset 3D Chloroplast Camera"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle Chloroplast Fullscreen"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Split Workspace: 3D Chloroplast (Left) + Photosynthesis Reaction Simulation (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* Left: Interactive 3D Chloroplast Stage + Part Picker */}
        <div className="xl:col-span-6 border-b xl:border-b-0 xl:border-e border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="p-2.5 bg-slate-50/40 dark:bg-[#0e1317]/40">
            <LabViewportFrame
              isDark={isDark}
              error={webglError}
              onRetry={() => {
                setWebglError(false);
                setRetryKey((k) => k + 1);
              }}
              className={isFullscreen ? 'h-[calc(100vh-16rem)] min-h-[440px]' : 'h-[360px] sm:h-[400px]'}
              topLeft={
                labelMode === 'selected' && activePart ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-white shadow-sm backdrop-blur-sm">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: activePart.colorHex }}
                    />
                    <span className="truncate max-w-[200px] sm:max-w-[260px]">
                      {pickLocalized(activePart.name, lang).split(' (')[0]}
                    </span>
                  </div>
                ) : undefined
              }
              hint={L(lang, 'Sürükle: Döndür · Kaydır: Yakınlaştır', 'Drag: Orbit · Scroll: Zoom')}
            >
              <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

              {/* Projected 3D labels (only when labelMode === 'all') */}
              {labelMode === 'all' && labels.length > 0 && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {labels.map((lbl) => (
                    <button
                      key={lbl.id}
                      type="button"
                      onClick={() => setSelectedPartId(lbl.id)}
                      style={{ left: `${lbl.x}px`, top: `${lbl.y}px` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shadow-sm border transition pointer-events-auto backdrop-blur-sm ${
                        selectedPartId === lbl.id
                          ? 'bg-slate-900/90 text-white border-white/25 z-20'
                          : 'bg-white/90 dark:bg-slate-900/85 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700 z-10'
                      }`}
                    >
                      <span
                        className="inline-block w-2 h-2 rounded-full me-1.5"
                        style={{ backgroundColor: lbl.hex }}
                      />
                      {lbl.name}
                    </button>
                  ))}
                </div>
              )}
            </LabViewportFrame>
          </div>

          {/* 3D Structure Part Selector + Inspector */}
          <div className="p-4 space-y-3 bg-white dark:bg-slate-950">
            <div className="flex flex-wrap gap-1.5">
              {CHLOROPLAST_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition ${
                    activePart.id === part.id
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: part.colorHex }} />
                  {pickLocalized(part.name, lang).split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activePart.colorHex }} />
                  {pickLocalized(activePart.name, lang)}
                </h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  {activePart.stageLink === 'light'
                    ? L(lang, 'Işığa Bağımlı Evre', 'Light Stage')
                    : activePart.stageLink === 'calvin'
                      ? L(lang, 'Calvin Döngüsü', 'Calvin Cycle')
                      : L(lang, 'Kılıf / Yapı', 'Envelope')}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-800 dark:text-slate-100">
                  {L(lang, 'Yapı: ', 'Structure: ')}
                </strong>
                {pickLocalized(activePart.structure, lang)}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-800 dark:text-slate-100">
                  {L(lang, 'Görev: ', 'Role: ')}
                </strong>
                {pickLocalized(activePart.role, lang)}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Coupled 2-Stage Photosynthesis Reaction Simulator */}
        <div className="xl:col-span-6 p-4 flex flex-col justify-between gap-4 bg-white dark:bg-slate-950">
          {/* Reaction Stage Tabs & Playback Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['overview', L(lang, 'Genel Akış (1–8)', 'Overview (1–8)')],
                  ['light', L(lang, '1. Işığa Bağımlı (Tilakoit)', '1. Light Reactions')],
                  ['calvin', L(lang, '2. Calvin Döngüsü (Stroma)', '2. Calvin Cycle')],
                ] as const
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setStageTab(tabId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    stageTab === tabId
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i > 0 ? i - 1 : visibleSteps.length - 1))}
                aria-label="Previous Photosynthesis Step"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? L(lang, 'Durdur', 'Pause') : L(lang, 'Oynat', 'Play')}
              </button>
              <button
                type="button"
                onClick={() => setStepIdx((i) => (i + 1) % visibleSteps.length)}
                aria-label="Next Photosynthesis Step"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSpeed((s) => (s === 0.5 ? 1 : s === 1 ? 2 : 0.5))}
                className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-700 dark:text-slate-200"
              >
                {speed}x
              </button>
              <button
                type="button"
                onClick={() => setLooping((v) => !v)}
                aria-label="Toggle Loop"
                className={`p-1.5 rounded-lg border transition ${
                  looping
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive SVG Diagram synchronized to activeStep */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3">
            {activeStep.phaseGroup === 'light' ? (
              <svg
                viewBox="0 0 640 245"
                className="w-full h-56 sm:h-60"
                role="img"
                aria-label="Light-dependent reactions thylakoid membrane diagram"
              >
                {/* Stroma (Top) and Lumen (Bottom) */}
                <rect x="8" y="8" width="624" height="72" rx="10" fill={isDark ? '#14532d33' : '#dcfce7'} />
                <text x="20" y="26" fontSize="11" fontWeight="700" fill={isDark ? '#86efac' : '#166534'}>
                  STROMA (pH ~8.0) — ATP + NADPH → Calvin Cycle
                </text>

                {/* Thylakoid Phospholipid Bilayer Band */}
                <rect x="8" y="82" width="624" height="74" rx="8" fill={isDark ? '#065f46' : '#a7f3d0'} opacity="0.55" />
                <text x="485" y="97" fontSize="10" fontWeight="600" fill={isDark ? '#a7f3d0' : '#065f46'}>
                  Thylakoid Membrane
                </text>

                {/* Thylakoid Lumen */}
                <rect x="8" y="158" width="624" height="78" rx="10" fill={isDark ? '#0c4a6e55' : '#e0f2fe'} />
                <text x="20" y="226" fontSize="11" fontWeight="700" fill={isDark ? '#7dd3fc' : '#0369a1'}>
                  THYLAKOID LUMEN (pH ~5.5) — H⁺ Proton Pool
                </text>

                {/* Photon 1 into PSII */}
                <path
                  d="M42 28 L66 56 L58 60 L82 86"
                  stroke="#eab308"
                  strokeWidth={activeStep.order === 1 ? 3.5 : 2}
                  fill="none"
                />
                <text x="24" y="48" fontSize="10" fontWeight="700" fill="#ca8a04">hν 680nm</text>

                {/* PSII (P680) */}
                <g onClick={() => setStepIdx(0)} className="cursor-pointer">
                  <rect
                    x="74"
                    y="72"
                    width="64"
                    height="94"
                    rx="16"
                    fill={activeStep.order <= 2 ? '#16a34a' : '#15803d'}
                    stroke={activeStep.order <= 2 ? '#fde047' : '#ffffff44'}
                    strokeWidth={activeStep.order <= 2 ? 3 : 1}
                  />
                  <text x="106" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">PS II</text>
                  <text x="106" y="130" textAnchor="middle" fontSize="10" fill="#dcfce7">P680</text>
                </g>

                {/* Water Photolysis */}
                <g onClick={() => setStepIdx(Math.min(1, visibleSteps.length - 1))} className="cursor-pointer">
                  <rect
                    x="48"
                    y="174"
                    width="138"
                    height="36"
                    rx="8"
                    fill={activeStep.order === 2 ? '#0284c7' : isDark ? '#075985' : '#bae6fd'}
                  />
                  <text x="117" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill={activeStep.order === 2 || isDark ? '#ffffff' : '#0c4a6e'}>
                    2 H₂O → O₂↑ + 4H⁺ + 4e⁻
                  </text>
                </g>

                {/* Electron Chain: PQ -> Cyt b6f -> PC */}
                <path
                  d="M138 106 Q190 92 232 106 Q285 118 336 106"
                  stroke={activeStep.order === 3 ? '#facc15' : '#f59e0b'}
                  strokeWidth={activeStep.order === 3 ? 3.5 : 2}
                  strokeDasharray="5 3"
                  fill="none"
                />
                <circle cx="176" cy="96" r="15" fill="#d97706" />
                <text x="176" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">PQ</text>

                {/* Cytochrome b6f */}
                <rect
                  x="220"
                  y="74"
                  width="68"
                  height="90"
                  rx="14"
                  fill={activeStep.order === 3 ? '#0d9488' : '#0f766e'}
                  stroke={activeStep.order === 3 ? '#fde047' : 'none'}
                  strokeWidth="3"
                />
                <text x="254" y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">Cyt b6f</text>
                <text x="254" y="130" textAnchor="middle" fontSize="9.5" fill="#ccfbf1">H⁺ Pump ↓</text>
                <path d="M254 58 L254 176" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrow)" />

                <circle cx="318" cy="144" r="14" fill="#0284c7" />
                <text x="318" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">PC</text>

                {/* PSI (P700) + Photon 2 + NADPH */}
                <path d="M350 28 L372 68" stroke="#eab308" strokeWidth={activeStep.order === 5 ? 3.5 : 2} fill="none" />
                <text x="328" y="45" fontSize="10" fontWeight="700" fill="#ca8a04">hν 700nm</text>
                <rect
                  x="356"
                  y="72"
                  width="64"
                  height="94"
                  rx="16"
                  fill={activeStep.order === 5 ? '#16a34a' : '#15803d'}
                  stroke={activeStep.order === 5 ? '#fde047' : 'none'}
                  strokeWidth="3"
                />
                <text x="388" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">PS I</text>
                <text x="388" y="130" textAnchor="middle" fontSize="10" fill="#dcfce7">P700</text>

                {/* Fd -> FNR -> NADPH */}
                <path d="M402 72 Q430 48 456 54" stroke="#facc15" strokeWidth="2.2" fill="none" />
                <rect
                  x="436"
                  y="32"
                  width="124"
                  height="38"
                  rx="9"
                  fill={activeStep.order === 5 ? '#7c3aed' : '#4c1d95'}
                />
                <text x="498" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                  NADP⁺ → NADPH
                </text>

                {/* CF0CF1 ATP Synthase */}
                <g>
                  <rect
                    x="530"
                    y="70"
                    width="58"
                    height="98"
                    rx="18"
                    fill={activeStep.order === 4 ? '#ea580c' : '#c2410c'}
                    stroke={activeStep.order === 4 ? '#fde047' : 'none'}
                    strokeWidth="3"
                  />
                  <text x="559" y="114" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">ATP</text>
                  <text x="559" y="128" textAnchor="middle" fontSize="10" fill="#ffedd5">Synthase</text>
                  <path d="M559 188 L559 56" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 2" />
                  <rect x="502" y="18" width="114" height="30" rx="8" fill="#ea580c" />
                  <text x="559" y="37" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">
                    ADP + Pᵢ → ATP
                  </text>
                </g>
              </svg>
            ) : (
              /* Calvin-Benson Cycle Diagram */
              <svg
                viewBox="0 0 640 245"
                className="w-full h-56 sm:h-60"
                role="img"
                aria-label="Calvin-Benson Cycle in Chloroplast Stroma"
              >
                <rect x="8" y="8" width="624" height="229" rx="12" fill={isDark ? '#14532d22' : '#ecfdf5'} />
                <text x="20" y="28" fontSize="11" fontWeight="700" fill={isDark ? '#86efac' : '#166534'}>
                  CALVIN–BENSON CYCLE (STROMA)
                </text>

                {/* Main Cycle Ring */}
                <circle
                  cx="320"
                  cy="128"
                  r="76"
                  fill="none"
                  stroke={isDark ? '#34d39955' : '#10b98166'}
                  strokeWidth="12"
                />

                {/* Phase 1: Fixation (Top) */}
                <rect
                  x="212"
                  y="24"
                  width="216"
                  height="46"
                  rx="10"
                  fill={activeStep.order === 6 ? '#059669' : isDark ? '#064e3b' : '#bbf7d0'}
                  stroke={activeStep.order === 6 ? '#fde047' : 'none'}
                  strokeWidth="2.5"
                />
                <text x="320" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep.order === 6 || isDark ? '#fff' : '#065f46'}>
                  1. Carbon Fixation (RuBisCO)
                </text>
                <text x="320" y="60" textAnchor="middle" fontSize="10" fill={activeStep.order === 6 || isDark ? '#d1fae5' : '#166534'}>
                  3 CO₂ + 3 RuBP (5C) → 6 × 3-PGA (3C)
                </text>

                {/* Phase 2: Reduction (Right/Bottom-Right) */}
                <rect
                  x="412"
                  y="112"
                  width="206"
                  height="54"
                  rx="10"
                  fill={activeStep.order === 7 ? '#7c3aed' : isDark ? '#3b0764' : '#ede9fe'}
                  stroke={activeStep.order === 7 ? '#fde047' : 'none'}
                  strokeWidth="2.5"
                />
                <text x="515" y="133" textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep.order === 7 || isDark ? '#fff' : '#4c1d95'}>
                  2. Reduction (+6 ATP, +6 NADPH)
                </text>
                <text x="515" y="151" textAnchor="middle" fontSize="10" fill={activeStep.order === 7 || isDark ? '#e9d5ff' : '#5b21b6'}>
                  6 × 3-PGA → 6 × G3P (Sugar Phosphate)
                </text>

                {/* Phase 3: Export + Regeneration (Bottom/Left) */}
                <rect
                  x="24"
                  y="112"
                  width="206"
                  height="54"
                  rx="10"
                  fill={activeStep.order === 8 ? '#d97706' : isDark ? '#451a03' : '#fef3c7'}
                  stroke={activeStep.order === 8 ? '#fde047' : 'none'}
                  strokeWidth="2.5"
                />
                <text x="127" y="133" textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep.order === 8 || isDark ? '#fff' : '#78350f'}>
                  3. Regeneration (+3 ATP)
                </text>
                <text x="127" y="151" textAnchor="middle" fontSize="10" fill={activeStep.order === 8 || isDark ? '#fde68a' : '#92400e'}>
                  5 G3P → 3 RuBP (5C) Restart
                </text>

                {/* Export Box Bottom */}
                <rect x="232" y="190" width="176" height="38" rx="9" fill="#0284c7" />
                <text x="320" y="213" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                  Net Output: 1 G3P → Glucose / Starch
                </text>
              </svg>
            )}
          </div>

          {/* Step Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {visibleSteps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  idx === stepIdx
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
                }`}
              >
                {step.order}. {pickLocalized(step.title, lang).replace(/^\d+\.\s*/, '').split(' (')[0]}
              </button>
            ))}
          </div>

          {/* Active Step Detail Card */}
          <div className="rounded-xl p-4 bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/80 dark:border-emerald-900 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                {pickLocalized(activeStep.title, lang)}
              </h4>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                {activeStep.equation}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {pickLocalized(activeStep.description, lang)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
