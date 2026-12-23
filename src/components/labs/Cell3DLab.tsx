import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Crosshair,
  Eye,
  EyeOff,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Scissors,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  CELL_ARCHITECTURES,
  ORGANELLE_CATALOG,
  type CellModelId,
  type OrganelleLayerId,
} from '../../data/flagshipLabsData';
import { pickLocalized } from '../../i18n/translations';
import { locText as L, useTranslationStoreSnapshot } from '../../i18n/translationStore';
import {
  createContactShadowPlane,
  createStudioEnvironment,
  setupStudioLighting,
  softenSceneMaterials,
} from '../../utils/threeRealism';
import { createLab3DFrame } from '../../utils/lab3DFrame';
import { attachTapPicker } from '../../utils/labInteraction';
import { CellLabMobileIsland } from './CellLabMobileIsland';
import { LabViewportFrame } from './LabViewportFrame';

interface Cell3DLabProps {
  lang: string;
  isDark: boolean;
  initialCellId?: CellModelId;
}

interface ProjectedLabel {
  id: string;
  name: string;
  hex: string;
  x: number;
  y: number;
  visible: boolean;
}

/**
 * Hücre modelini ekrana sığdıran kamera konumu.
 * Telefon gibi dar/portre ekranlarda (en-boy oranı < 1) kamera otomatik uzaklaşır,
 * böylece hayvan/bitki hücresi ve uzantılı hücreler yatayda kesilmez.
 */
const cameraHomePosition = (cellId: CellModelId, aspect: number): [number, number, number] => {
  const baseZ = cellId === 'neuron' || cellId === 'sperm' ? 8.2 : 6.6;
  const fitBoost = aspect < 1.05 ? Math.min(1.8, 1.05 / Math.max(0.55, aspect)) : 1;
  return [0.4 * fitBoost, 3.8 * fitBoost, baseZ * fitBoost];
};

export const Cell3DLab: React.FC<Cell3DLabProps> = ({ lang, isDark, initialCellId = 'animal' }) => {
  const translationSnap = useTranslationStoreSnapshot();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const containerOuterRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const organelleGroupsRef = useRef<Map<string, THREE.Group>>(new Map());
  const organelleCentersRef = useRef<Map<string, THREE.Vector3>>(new Map());
  const baseOffsetsRef = useRef<Map<string, THREE.Vector3>>(new Map());

  const [cellId, setCellId] = useState<CellModelId>(initialCellId);
  const [selectedOrgId, setSelectedOrgId] = useState<string>('nucleus');
  const [activeLayer, setActiveLayer] = useState<OrganelleLayerId>('all');
  const [hiddenMap, setHiddenMap] = useState<Record<string, boolean>>({});
  const [isolateSelected, setIsolateSelected] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [cutawayPct, setCutawayPct] = useState(65);
  const [labelMode, setLabelMode] = useState<'selected' | 'all' | 'off'>('selected');
  const [autoRotate, setAutoRotate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [projectedLabels, setProjectedLabels] = useState<ProjectedLabel[]>([]);
  const [specializedOpen, setSpecializedOpen] = useState(false);
  const specializedMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!specializedOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (specializedMenuRef.current && !specializedMenuRef.current.contains(event.target as Node)) {
        setSpecializedOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSpecializedOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [specializedOpen]);

  const activeCell = useMemo(
    () => CELL_ARCHITECTURES.find((c) => c.id === cellId) ?? CELL_ARCHITECTURES[0],
    [cellId],
  );

  const cellOrganelles = useMemo(
    () => activeCell.organelleIds.map((id) => ORGANELLE_CATALOG[id]).filter(Boolean),
    [activeCell],
  );

  const filteredOrganelles = useMemo(() => {
    if (activeLayer === 'all') return cellOrganelles;
    return cellOrganelles.filter((o) => o.layer === activeLayer);
  }, [cellOrganelles, activeLayer]);

  useEffect(() => {
    if (!activeCell.organelleIds.includes(selectedOrgId)) {
      const preferred = activeCell.hasNucleus ? 'nucleus' : activeCell.organelleIds[0];
      setSelectedOrgId(preferred);
    }
    setHiddenMap({});
    setIsolateSelected(false);
  }, [activeCell, selectedOrgId]);

  const activeOrganelle =
    cellOrganelles.find((o) => o.id === selectedOrgId) ?? cellOrganelles[0];

  const selectedRef = useRef(selectedOrgId);
  selectedRef.current = selectedOrgId;
  const hiddenRef = useRef(hiddenMap);
  hiddenRef.current = hiddenMap;
  const isolateRef = useRef(isolateSelected);
  isolateRef.current = isolateSelected;
  const layerRef = useRef(activeLayer);
  layerRef.current = activeLayer;
  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;
  const labelModeRef = useRef(labelMode);
  labelModeRef.current = labelMode;
  const showLabelsRef = useRef(labelMode !== 'off');
  showLabelsRef.current = labelMode !== 'off';
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const cutawayPctRef = useRef(cutawayPct);
  cutawayPctRef.current = cutawayPct;
  const cutawayUpdaterRef = useRef<((pct: number) => void) | null>(null);
  const autoRotateStarterRef = useRef<(() => void) | null>(null);
  const langRef = useRef(lang);
  langRef.current = lang;

  // Build Three.js Procedural Multi-Part Cell Scene whenever cellId, isDark, or retryKey changes
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 440;
    let resizeHandler: ((w: number, h: number) => void) | null = null;
    const frame = createLab3DFrame({
      container,
      mount: container,
      isDark,
      enableShadows: true,
      exposure: 1.12,
      alpha: true,
      camera: {
        fov: 42,
        near: 0.1,
        far: 120,
        position: cameraHomePosition(cellId, width / height),
      },
      controls: {
        enableDamping: true,
        dampingFactor: 0.08,
        minDistance: 2.6,
        maxDistance: 15,
      },
      fallbackWidth: 680,
      fallbackHeight: 440,
      onContextLost: () => setWebglError(true),
      onContextRestored: () => setWebglError(false),
      onResize: (w, h) => resizeHandler?.(w, h),
    });
    if (!frame) {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    const { renderer, scene, camera } = frame;
    const controls = frame.controls!;
    const isSoftwareGl = frame.isSoftwareGl;
    renderer.setClearAlpha(0);
    cameraRef.current = camera;
    controls.enableDamping = !isSoftwareGl;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 0.6;
    controlsRef.current = controls;
    let wasPortrait = camera.aspect < 1.05;
    resizeHandler = (_w, h) => {
      const nextAspect = camera.aspect;
      // Yön değişimi (portre ↔ yatay) gibi büyük oran farklarında kadrajı yeniden sığdır.
      if (wasPortrait !== (nextAspect < 1.05)) {
        camera.position.set(...cameraHomePosition(cellId, nextAspect));
        controls.update();
      }
      wasPortrait = nextAspect < 1.05;
      void h;
    };

    const studioEnv = createStudioEnvironment(renderer, scene);
    const studioLights = setupStudioLighting(scene, isDark, { enableShadows: !isSoftwareGl });
    const contactShadow = createContactShadowPlane(4.4, cellId === 'plant' ? -2.45 : -2.6, isDark);
    scene.add(contactShadow.mesh);

    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const groupsMap = new Map<string, THREE.Group>();
    const centersMap = new Map<string, THREE.Vector3>();
    const offsetsMap = new Map<string, THREE.Vector3>();
    const seg = isSoftwareGl ? 18 : 30;
    const calcCutAngle = (pct: number) => Math.PI * (0.04 + (pct / 100) * 0.44);
    const cutAngle = calcCutAngle(cutawayPctRef.current);
    const cutawayUpdaters: Array<(pct: number) => void> = [];

    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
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
    const registerMat = <T extends THREE.Material>(m: T): T => {
      mats.push(m);
      return m;
    };

    const getGroup = (orgId: string, center: [number, number, number], explodeOffset: [number, number, number]) => {
      let grp = groupsMap.get(orgId);
      if (!grp) {
        grp = new THREE.Group();
        grp.userData = { orgId };
        scene.add(grp);
        groupsMap.set(orgId, grp);
        centersMap.set(orgId, new THREE.Vector3(...center));
        offsetsMap.set(orgId, new THREE.Vector3(...explodeOffset));
      }
      return grp;
    };

    const tagMesh = <T extends THREE.Object3D>(mesh: T, orgId: string): T => {
      mesh.userData = { orgId };
      clickableMeshes.push(mesh);
      return mesh;
    };

    // Helper: Composite Nucleus with double envelope cutaway, nuclear pores, chromatin coils, nucleolus
    const addNucleus = (pos: [number, number, number], radius = 0.85, lobes = 1) => {
      const grp = getGroup('nucleus', pos, [0, 0.9, 0]);
      if (lobes > 1) {
        const lobeMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.28, metalness: 0.1 }));
        const bridgeGeo = registerGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 10));
        [
          [-0.45, 0.1, 0.1, 0.36],
          [0.05, 0.32, -0.1, 0.34],
          [0.48, 0.02, 0.18, 0.35],
        ].forEach(([lx, ly, lz, lr]) => {
          const lg = registerGeo(new THREE.SphereGeometry(lr, seg, seg));
          const lm = tagMesh(new THREE.Mesh(lg, lobeMat), 'nucleus');
          lm.position.set(pos[0] + lx, pos[1] + ly, pos[2] + lz);
          grp.add(lm);
        });
        const br = tagMesh(new THREE.Mesh(bridgeGeo, lobeMat), 'nucleus');
        br.position.set(pos[0], pos[1] + 0.15, pos[2]);
        br.rotation.z = Math.PI / 2;
        grp.add(br);
        return;
      }

      const outerGeo = registerGeo(new THREE.SphereGeometry(radius, seg, seg, 0, Math.PI * 1.48, 0, Math.PI));
      // Group the cutaway envelope and its pores together so rotation & clipping always match
      const envelopeGroup = new THREE.Group();
      envelopeGroup.position.set(...pos);
      envelopeGroup.rotation.y = -0.35;

      // Glossy outer membrane: clearcoat fakes the phospholipid bilayer sheen
      const outerMat = registerMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x6366f1,
          emissive: 0x312e81,
          emissiveIntensity: 0.2,
          roughness: 0.52,
          metalness: 0,
          clearcoat: 0.18,
          clearcoatRoughness: 0.35,
          envMapIntensity: 0.35,
          side: THREE.FrontSide,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
        }),
      );
      const outerMesh = tagMesh(new THREE.Mesh(outerGeo, outerMat), 'nucleus');
      outerMesh.renderOrder = 4;
      envelopeGroup.add(outerMesh);

      // Inner membrane sits just inside the outer one, slightly translucent
      const innerGeo = registerGeo(new THREE.SphereGeometry(radius * 0.9, seg, seg, 0, Math.PI * 1.48, 0, Math.PI));
      const innerMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0x818cf8,
          emissive: 0x312e81,
          emissiveIntensity: 0.24,
          roughness: 0.48,
          envMapIntensity: 0.3,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.26,
          depthWrite: false,
        }),
      );
      const innerMesh = tagMesh(new THREE.Mesh(innerGeo, innerMat), 'nucleus');
      innerMesh.renderOrder = 2;
      envelopeGroup.add(innerMesh);

      // Nucleoplasm haze: the nucleus reads as gel-filled volume, not empty space
      const nucleoplasmGeo = registerGeo(new THREE.SphereGeometry(radius * 0.86, seg, seg));
      const nucleoplasmMat = registerMat(
        new THREE.MeshBasicMaterial({
          color: 0xa5b4fc,
          transparent: true,
          opacity: 0.06,
          side: THREE.BackSide,
          depthWrite: false,
        }),
      );
      const nucleoplasm = tagMesh(new THREE.Mesh(nucleoplasmGeo, nucleoplasmMat), 'nucleus');
      nucleoplasm.renderOrder = 1;
      envelopeGroup.add(nucleoplasm);

      // Nuclear lamina: filament web right under the envelope
      const laminaGeo = registerGeo(new THREE.IcosahedronGeometry(radius * 0.93, 2));
      const laminaMat = registerMat(
        new THREE.MeshBasicMaterial({
          color: 0xc7d2fe,
          wireframe: true,
          transparent: true,
          opacity: 0.1,
          depthWrite: false,
        }),
      );
      const lamina = tagMesh(new THREE.Mesh(laminaGeo, laminaMat), 'nucleus');
      lamina.renderOrder = 3;
      envelopeGroup.add(lamina);

      // Nucleolus: dense irregular body (two fused lobes) that builds ribosome subunits
      const nucleolusGeo = registerGeo(new THREE.SphereGeometry(radius * 0.38, seg, seg));
      const nucleolusMat = registerMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x9333ea,
          emissive: 0x6b21a8,
          emissiveIntensity: 0.85,
          roughness: 0.24,
          clearcoat: 0.45,
          clearcoatRoughness: 0.28,
        }),
      );
      const nucleolus = tagMesh(new THREE.Mesh(nucleolusGeo, nucleolusMat), 'nucleus');
      nucleolus.position.set(pos[0], pos[1], pos[2]);
      grp.add(nucleolus);

      const nucleolusLobeGeo = registerGeo(
        new THREE.SphereGeometry(radius * 0.2, Math.max(14, seg - 10), Math.max(14, seg - 10)),
      );
      const nucleolusLobe = tagMesh(new THREE.Mesh(nucleolusLobeGeo, nucleolusMat), 'nucleus');
      nucleolusLobe.position.set(pos[0] + radius * 0.23, pos[1] - radius * 0.16, pos[2] + radius * 0.12);
      grp.add(nucleolusLobe);

      // Granules clinging to the nucleolus surface (pre-ribosome particles)
      const granuleGeo = registerGeo(new THREE.SphereGeometry(radius * 0.03, 8, 8));
      const granuleMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xf5d0fe, roughness: 0.45 }));
      const granuleCount = 20;
      const granules = new THREE.InstancedMesh(granuleGeo, granuleMat, granuleCount);
      const gDummy = new THREE.Object3D();
      for (let i = 0; i < granuleCount; i++) {
        const ga = i * 2.399963;
        const gb = Math.acos(1 - (2 * (i + 0.5)) / granuleCount);
        const gr = radius * 0.41;
        gDummy.position.set(
          pos[0] + Math.sin(gb) * Math.cos(ga) * gr,
          pos[1] + Math.cos(gb) * gr,
          pos[2] + Math.sin(gb) * Math.sin(ga) * gr,
        );
        gDummy.updateMatrix();
        granules.setMatrixAt(i, gDummy.matrix);
      }
      granules.instanceMatrix.needsUpdate = true;
      grp.add(tagMesh(granules, 'nucleus'));

      // Chromatin: loose euchromatin and dense heterochromatin fibres
      const makeChromatinFiber = (seed: number, tubeR: number, color: number, radialK: number) => {
        const pts: THREE.Vector3[] = [];
        const turns = 3.4;
        for (let i = 0; i < 34; i++) {
          const t = i / 33;
          const a = t * Math.PI * 2 * turns + seed;
          const r = radius * (radialK + 0.14 * Math.sin(t * Math.PI * 4 + seed));
          pts.push(
            new THREE.Vector3(
              pos[0] + Math.cos(a) * r,
              pos[1] + Math.sin(t * Math.PI * 2 + seed) * radius * 0.5,
              pos[2] + Math.sin(a) * r,
            ),
          );
        }
        const geo = registerGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, tubeR, 8, false));
        const mat = registerMat(
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.08, roughness: 0.34 }),
        );
        grp.add(tagMesh(new THREE.Mesh(geo, mat), 'nucleus'));
        return pts;
      };

      const euchromatinPts = makeChromatinFiber(0, radius * 0.045, 0xf472b6, 0.52);
      makeChromatinFiber(1.9, radius * 0.052, 0xbe185d, 0.4);

      // Nucleosomes: the "beads on a string" that DNA wraps around
      const nucleosomeGeo = registerGeo(new THREE.SphereGeometry(radius * 0.058, 10, 10));
      const nucleosomeMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0xf9a8d4, emissive: 0x831843, emissiveIntensity: 0.16, roughness: 0.3 }),
      );
      const nucleosomeCount = 22;
      const nucleosomes = new THREE.InstancedMesh(nucleosomeGeo, nucleosomeMat, nucleosomeCount);
      const nDummy = new THREE.Object3D();
      for (let i = 0; i < nucleosomeCount; i++) {
        const idx = Math.round((i / (nucleosomeCount - 1)) * (euchromatinPts.length - 1));
        nDummy.position.copy(euchromatinPts[idx]);
        nDummy.updateMatrix();
        nucleosomes.setMatrixAt(i, nDummy.matrix);
      }
      nucleosomes.instanceMatrix.needsUpdate = true;
      grp.add(tagMesh(nucleosomes, 'nucleus'));

      // Nuclear Pore Complexes (InstancedMesh) placed strictly on the solid envelope arc
      // using Three.js SphereGeometry coordinates: x = -r*cos(phi)*sin(theta), y = r*cos(theta), z = r*sin(phi)*sin(theta)
      const poreGeo = registerGeo(new THREE.TorusGeometry(0.056, 0.019, 8, 14));
      const poreMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0c4a6e, emissiveIntensity: 0.35, roughness: 0.28 }),
      );
      const poreCount = 30;
      const pores = new THREE.InstancedMesh(poreGeo, poreMat, poreCount);
      const dummy = new THREE.Object3D();
      const phiMin = 0.2;
      const phiMax = Math.PI * 1.48 - 0.2;
      const thetaMin = 0.44;
      const thetaMax = Math.PI - 0.44;
      for (let i = 0; i < poreCount; i++) {
        const u = (i + 0.5) / poreCount;
        const phi = phiMin + u * (phiMax - phiMin);
        const v = ((i * 5) % 9) / 8;
        const theta = thetaMin + v * (thetaMax - thetaMin);
        const nx = -Math.sin(theta) * Math.cos(phi);
        const ny = Math.cos(theta);
        const nz = Math.sin(theta) * Math.sin(phi);
        dummy.position.set(nx * radius * 1.008, ny * radius * 1.008, nz * radius * 1.008);
        dummy.lookAt(nx * 3, ny * 3, nz * 3);
        dummy.updateMatrix();
        pores.setMatrixAt(i, dummy.matrix);
      }
      pores.instanceMatrix.needsUpdate = true;
      pores.renderOrder = 5;
      envelopeGroup.add(tagMesh(pores, 'nucleus'));
      grp.add(envelopeGroup);
    };

    // Helper: Composite Mitochondrion with outer cutaway capsule & folded cristae
    const addMitochondria = (instances: Array<{ pos: [number, number, number]; rot: [number, number, number]; scale?: number }>) => {
      const grp = getGroup('mitochondria', instances[0].pos, [0.95, 0.35, 0.45]);
      const outerGeo = registerGeo(new THREE.CapsuleGeometry(0.24, 0.58, 8, 18));
      const outerMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0xea580c,
          roughness: 0.28,
          side: THREE.FrontSide,
          transparent: true,
          opacity: 0.68,
          depthWrite: false,
        }),
      );
      const cristaePts = [
        new THREE.Vector3(-0.34, 0, 0.04),
        new THREE.Vector3(-0.22, 0.11, -0.05),
        new THREE.Vector3(-0.1, -0.11, 0.06),
        new THREE.Vector3(0.02, 0.11, -0.05),
        new THREE.Vector3(0.14, -0.11, 0.05),
        new THREE.Vector3(0.26, 0.09, -0.04),
        new THREE.Vector3(0.35, 0, 0.02),
      ];
      const cristaeGeo = registerGeo(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cristaePts), 36, 0.055, 8, false),
      );
      const cristaeMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0x9a3412, emissiveIntensity: 0.35, roughness: 0.3 }),
      );
      instances.forEach((inst) => {
        const unit = new THREE.Group();
        unit.position.set(...inst.pos);
        unit.rotation.set(...inst.rot);
        if (inst.scale) unit.scale.setScalar(inst.scale);
        const shell = tagMesh(new THREE.Mesh(outerGeo, outerMat), 'mitochondria');
        shell.rotation.z = Math.PI / 2;
        shell.renderOrder = 5;
        const inner = tagMesh(new THREE.Mesh(cristaeGeo, cristaeMat), 'mitochondria');
        inner.renderOrder = 3;
        unit.add(shell, inner);
        grp.add(unit);
      });
    };

    // Helper: Rough ER stacked arcs + Smooth ER tubules + 80S Ribosomes
    const addEndoplasmicReticulum = (center: [number, number, number], includeRibosomes: boolean) => {
      const rerGrp = getGroup('rough-er', [center[0] + 0.9, center[1] - 0.15, center[2] + 0.3], [0.85, 0.2, 0.65]);
      const rerMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, side: THREE.DoubleSide }),
      );
      const riboCoords: THREE.Vector3[] = [];
      for (let i = 0; i < 4; i++) {
        const r = 1.08 + i * 0.19;
        const arcGeo = registerGeo(new THREE.TorusGeometry(r, 0.065, 10, 28, Math.PI * 1.15));
        arcGeo.rotateX(Math.PI / 2);
        const mesh = tagMesh(new THREE.Mesh(arcGeo, rerMat), 'rough-er');
        mesh.position.set(center[0], center[1] - 0.14 + (i % 2) * 0.08, center[2]);
        mesh.rotation.y = 0.35;
        rerGrp.add(mesh);

        for (let k = 0; k < 10; k++) {
          const ang = -0.35 + (k / 9) * Math.PI * 1.15;
          riboCoords.push(
            new THREE.Vector3(
              center[0] + Math.cos(ang) * (r + 0.065),
              center[1] - 0.11 + (i % 2) * 0.08,
              center[2] + Math.sin(ang) * (r + 0.065),
            ),
          );
        }
      }

      if (includeRibosomes && riboCoords.length > 0) {
        const rGrp = getGroup('ribosomes', [center[0] + 0.7, center[1] + 0.1, center[2] + 0.7], [0.4, 0.7, 0.4]);
        // A ribosome is two subunits: large 60S body plus small 40S cap
        const ribLargeGeo = registerGeo(new THREE.SphereGeometry(0.042, 10, 10));
        const ribLargeMat = registerMat(
          new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0x831843, emissiveIntensity: 0.2, roughness: 0.32 }),
        );
        const ribSmallGeo = registerGeo(new THREE.SphereGeometry(0.027, 8, 8));
        const ribSmallMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.35 }));
        // Add cytosolic polysomes too
        for (let f = 0; f < 18; f++) {
          const a = f * 0.85;
          riboCoords.push(new THREE.Vector3(Math.cos(a) * 1.55, -0.35 + (f % 3) * 0.16, Math.sin(a) * 1.35));
        }
        const largeInst = new THREE.InstancedMesh(ribLargeGeo, ribLargeMat, riboCoords.length);
        const smallInst = new THREE.InstancedMesh(ribSmallGeo, ribSmallMat, riboCoords.length);
        const dummy = new THREE.Object3D();
        riboCoords.forEach((pt, idx) => {
          dummy.position.copy(pt);
          dummy.updateMatrix();
          largeInst.setMatrixAt(idx, dummy.matrix);
          dummy.position.set(pt.x + 0.022, pt.y + 0.034, pt.z + 0.012);
          dummy.updateMatrix();
          smallInst.setMatrixAt(idx, dummy.matrix);
        });
        largeInst.instanceMatrix.needsUpdate = true;
        smallInst.instanceMatrix.needsUpdate = true;
        rGrp.add(tagMesh(largeInst, 'ribosomes'));
        rGrp.add(tagMesh(smallInst, 'ribosomes'));
      }

      if (activeCell.organelleIds.includes('smooth-er')) {
        const serGrp = getGroup('smooth-er', [-1.25, -0.15, -0.65], [-0.95, 0.25, -0.65]);
        const serMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28 }));
        const tube1 = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.9, -0.25, -0.5),
          new THREE.Vector3(-1.2, -0.05, -0.85),
          new THREE.Vector3(-1.5, -0.3, -0.55),
          new THREE.Vector3(-1.25, -0.45, -0.2),
        ]);
        const tube2 = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.05, -0.35, -0.9),
          new THREE.Vector3(-1.45, -0.2, -0.95),
          new THREE.Vector3(-1.55, -0.4, -0.4),
        ]);
        [tube1, tube2].forEach((curve) => {
          const tg = registerGeo(new THREE.TubeGeometry(curve, 24, 0.055, 8, false));
          serGrp.add(tagMesh(new THREE.Mesh(tg, serMat), 'smooth-er'));
        });
      }
    };

    // Helper: Curved Golgi cisternae stack + secretory vesicles
    const addGolgi = (pos: [number, number, number]) => {
      const grp = getGroup('golgi', pos, [-0.85, 0.35, 0.85]);
      const gMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.28 }));
      for (let i = 0; i < 5; i++) {
        const arc = registerGeo(new THREE.TorusGeometry(0.45 + i * 0.08, 0.048, 8, 22, Math.PI * 0.72));
        const m = tagMesh(new THREE.Mesh(arc, gMat), 'golgi');
        m.position.set(pos[0], pos[1] + (i - 2) * 0.1, pos[2]);
        m.rotation.x = Math.PI / 2;
        m.rotation.z = 0.7;
        grp.add(m);
      }
      const vesGeo = registerGeo(new THREE.SphereGeometry(0.065, 10, 10));
      [
        [0.42, 0.15, 0.2],
        [-0.36, -0.08, 0.34],
        [0.24, -0.18, -0.28],
      ].forEach(([dx, dy, dz]) => {
        const vm = tagMesh(new THREE.Mesh(vesGeo, gMat), 'golgi');
        vm.position.set(pos[0] + dx, pos[1] + dy, pos[2] + dz);
        grp.add(vm);
      });
    };

    // Helper: Chloroplast composite with internal stacked grana
    const addChloroplasts = (positions: Array<[number, number, number]>) => {
      const grp = getGroup('chloroplast', positions[0], [0.9, 0.45, -0.8]);
      const outerMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0x16a34a,
          roughness: 0.28,
          side: THREE.FrontSide,
          transparent: true,
          opacity: 0.72,
          depthWrite: false,
        }),
      );
      const granaMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.25 }));
      const shellGeo = registerGeo(new THREE.SphereGeometry(0.42, seg, seg));
      shellGeo.scale(1.38, 0.62, 0.92);
      const discGeo = registerGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.032, 12));

      positions.forEach((p, idx) => {
        const unit = new THREE.Group();
        unit.position.set(...p);
        unit.rotation.y = idx * 0.8;
        const shellMesh = tagMesh(new THREE.Mesh(shellGeo, outerMat), 'chloroplast');
        shellMesh.renderOrder = 5;
        unit.add(shellMesh);
        // 3 internal grana stacks
        [
          [-0.2, 0],
          [0.02, 0.08],
          [0.22, -0.04],
        ].forEach(([gx, gz]) => {
          for (let d = -2; d <= 2; d++) {
            const disc = tagMesh(new THREE.Mesh(discGeo, granaMat), 'chloroplast');
            disc.position.set(gx, d * 0.038, gz);
            unit.add(disc);
          }
        });
        grp.add(unit);
      });
    };

    // Helper: Centrosome (orthogonal 9-triplet centrioles + radiating microtubules)
    const addCentrosome = (pos: [number, number, number]) => {
      const grp = getGroup('centrosome', pos, [0.45, 0.95, -0.5]);
      const cMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 }));
      const cylGeo = registerGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 9, 1, true));
      const c1 = tagMesh(new THREE.Mesh(cylGeo, cMat), 'centrosome');
      c1.position.set(pos[0], pos[1], pos[2]);
      const c2 = tagMesh(new THREE.Mesh(cylGeo, cMat), 'centrosome');
      c2.position.set(pos[0] + 0.16, pos[1] - 0.06, pos[2] + 0.08);
      c2.rotation.z = Math.PI / 2;
      grp.add(c1, c2);

      // Aster microtubule rays
      const rayMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.4 }));
      const rayGeo = registerGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.85, 6));
      for (let i = 0; i < 8; i++) {
        const ray = tagMesh(new THREE.Mesh(rayGeo, rayMat), 'centrosome');
        ray.position.set(pos[0], pos[1], pos[2]);
        ray.rotation.set(i * 0.75, i * 0.55, i * 0.9);
        grp.add(ray);
      }
    };

    // Helper: Lysosomes & Peroxisomes
    const addLysosomesAndPeroxisomes = () => {
      if (activeCell.organelleIds.includes('lysosome')) {
        const grp = getGroup('lysosome', [-1.4, -0.25, 0.15], [-0.9, 0.5, 0.1]);
        const lyMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.25 }));
        const lyGeo = registerGeo(new THREE.SphereGeometry(0.18, 16, 16));
        [
          [-1.4, -0.25, 0.15],
          [0.95, -0.45, -0.95],
        ].forEach((p) => {
          const m = tagMesh(new THREE.Mesh(lyGeo, lyMat), 'lysosome');
          m.position.set(p[0], p[1], p[2]);
          grp.add(m);
        });
      }
      if (activeCell.organelleIds.includes('peroxisome')) {
        const grp = getGroup('peroxisome', [1.45, -0.35, -0.45], [0.95, 0.5, -0.35]);
        const pMat = registerMat(
          new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.28, transparent: true, opacity: 0.78, depthWrite: false }),
        );
        const coreMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xd1fae5, roughness: 0.2 }));
        const pGeo = registerGeo(new THREE.SphereGeometry(0.16, 16, 16));
        const coreGeo = registerGeo(new THREE.BoxGeometry(0.12, 0.12, 0.12));
        const p1 = tagMesh(new THREE.Mesh(pGeo, pMat), 'peroxisome');
        p1.position.set(1.45, -0.35, -0.45);
        const c1 = tagMesh(new THREE.Mesh(coreGeo, coreMat), 'peroxisome');
        c1.position.set(1.45, -0.35, -0.45);
        grp.add(p1, c1);
      }
    };

    // Build cell-specific architecture
    if (cellId === 'bacteria' || cellId === 'archaea') {
      const isArchaea = cellId === 'archaea';
      // Prokaryotic rod/capsule cutaway shell (strictly NO nucleus!)
      const wallId = isArchaea ? 'ether-membrane' : 'peptidoglycan-wall';
      const wallColor = isArchaea ? 0xa855f7 : 0x14b8a6;

      // Outer capsule (bacteria)
      if (!isArchaea) {
        const capGrp = getGroup('capsule', [0, -0.5, 0], [0, -0.75, 0]);
        const capGeo = registerGeo(
          new THREE.CapsuleGeometry(1.18, 2.5, 12, seg).rotateZ(Math.PI / 2),
        );
        const capMat = registerMat(
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.22,
            roughness: 0.5,
            depthWrite: false,
          }),
        );
        capGrp.add(tagMesh(new THREE.Mesh(capGeo, capMat), 'capsule'));
      }

      // Cell wall / archaeal ether S-layer cutaway trough
      const wallGrp = getGroup(wallId, [0, -0.65, 0], [0, -0.55, 0]);
      const wallHalfGeo = registerGeo(
        new THREE.CylinderGeometry(1.06, 1.06, 2.6, seg, 1, false, Math.PI * 0.15, Math.PI * 1.7).rotateZ(Math.PI / 2),
      );
      const wallMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: wallColor,
          roughness: 0.35,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isArchaea ? 0.65 : 0.55,
          depthWrite: false,
        }),
      );
      const wallCyl = tagMesh(new THREE.Mesh(wallHalfGeo, wallMat), wallId);
      wallCyl.rotation.x = Math.PI * 0.52;
      wallCyl.renderOrder = 1;
      wallGrp.add(wallCyl);

      // End caps
      let currentEndGeo = registerGeo(new THREE.SphereGeometry(1.06, seg, seg, 0, Math.PI * 2, cutAngle, Math.PI - cutAngle));
      const endMeshes: THREE.Mesh[] = [];
      [-1.3, 1.3].forEach((ex) => {
        const em = tagMesh(new THREE.Mesh(currentEndGeo, wallMat), wallId);
        em.position.set(ex, 0, 0);
        em.renderOrder = 1;
        wallGrp.add(em);
        endMeshes.push(em);
      });
      cutawayUpdaters.push((pct) => {
        const ang = calcCutAngle(pct);
        const nextGeo = registerGeo(new THREE.SphereGeometry(1.06, seg, seg, 0, Math.PI * 2, ang, Math.PI - ang));
        endMeshes.forEach((em) => {
          em.geometry = nextGeo;
        });
        const idx = geos.indexOf(currentEndGeo);
        if (idx !== -1) geos.splice(idx, 1);
        currentEndGeo.dispose();
        currentEndGeo = nextGeo;
      });

      if (!isArchaea) {
        const pmGrp = getGroup('plasma-membrane', [0, -0.35, 0.45], [0, -0.35, 0.3]);
        const pmGeo = registerGeo(
          new THREE.CylinderGeometry(0.95, 0.95, 2.4, seg, 1, true, Math.PI * 0.2, Math.PI * 1.6).rotateZ(Math.PI / 2),
        );
        const pmMat = registerMat(
          new THREE.MeshStandardMaterial({
            color: 0x0d9488,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.62,
            depthWrite: false,
          }),
        );
        const pm = tagMesh(new THREE.Mesh(pmGeo, pmMat), 'plasma-membrane');
        pm.rotation.x = Math.PI * 0.52;
        pm.renderOrder = 2;
        pmGrp.add(pm);
      } else {
        // Purple bacteriorhodopsin membrane patches on Archaea
        const brGeo = registerGeo(new THREE.BoxGeometry(0.28, 0.08, 0.28));
        const brMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xc026d3, emissive: 0x701a75, emissiveIntensity: 0.4 }));
        [
          [-0.7, -0.5, 0.72],
          [0.5, -0.52, 0.74],
          [0.0, -0.68, -0.65],
        ].forEach((p) => {
          const b = tagMesh(new THREE.Mesh(brGeo, brMat), wallId);
          b.position.set(p[0], p[1], p[2]);
          wallGrp.add(b);
        });
      }

      // Supercoiled Nucleoid circular DNA (UNENCLOSED!)
      const nucGrp = getGroup('nucleoid', [0, 0.05, 0], [0, 0.85, 0]);
      const nucleoidGeo = registerGeo(new THREE.TorusKnotGeometry(0.45, 0.055, 84, 10, 3, 5));
      nucleoidGeo.scale(1.55, 0.65, 0.85);
      const nucleoidMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.25, roughness: 0.28 }),
      );
      nucGrp.add(tagMesh(new THREE.Mesh(nucleoidGeo, nucleoidMat), 'nucleoid'));

      // Circular Plasmids
      const plasGrp = getGroup('plasmids', [1.15, 0.05, 0.3], [0.75, 0.65, 0.35]);
      const plasGeo = registerGeo(new THREE.TorusGeometry(0.16, 0.028, 10, 24));
      const plasMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x92400e, emissiveIntensity: 0.3 }));
      [
        [1.15, 0.05, 0.3],
        [-1.05, -0.05, -0.28],
      ].forEach((p, idx) => {
        const pm = tagMesh(new THREE.Mesh(plasGeo, plasMat), 'plasmids');
        pm.position.set(p[0], p[1], p[2]);
        pm.rotation.set(0.6 + idx, 0.4, 0.2);
        plasGrp.add(pm);
      });

      // 70S Ribosomes InstancedMesh
      const ribGrp = getGroup('ribosomes', [-0.65, 0.0, 0.5], [0, 0.55, 0.5]);
      const ribGeo = registerGeo(new THREE.SphereGeometry(0.042, 8, 8));
      const ribMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.3 }));
      const ribCount = 42;
      const ribs = new THREE.InstancedMesh(ribGeo, ribMat, ribCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < ribCount; i++) {
        const x = ((i * 37) % 24) / 10 - 1.2;
        const a = i * 1.7;
        const r = 0.28 + (i % 4) * 0.14;
        dummy.position.set(x, Math.sin(a) * r * 0.5 - 0.15, Math.cos(a) * r);
        dummy.updateMatrix();
        ribs.setMatrixAt(i, dummy.matrix);
      }
      ribs.instanceMatrix.needsUpdate = true;
      ribGrp.add(tagMesh(ribs, 'ribosomes'));

      // Rotary Flagellum / Archaellum + Pili
      const flagGrp = getGroup('flagellum', [2.65, 0.05, 0], [0.95, 0.15, 0]);
      const flagPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        flagPts.push(new THREE.Vector3(2.28 + t * 2.1, Math.sin(t * Math.PI * 3.2) * 0.35, Math.cos(t * Math.PI * 3.2) * 0.28));
      }
      const flagGeo = registerGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(flagPts), 40, 0.045, 8, false));
      const flagMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.25 }));
      flagGrp.add(tagMesh(new THREE.Mesh(flagGeo, flagMat), 'flagellum'));

      // Basal motor rings
      const motorGeo = registerGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16).rotateZ(Math.PI / 2));
      const motor = tagMesh(new THREE.Mesh(motorGeo, flagMat), 'flagellum');
      motor.position.set(2.26, 0, 0);
      flagGrp.add(motor);

      // Pili hairs
      const piliGeo = registerGeo(new THREE.CylinderGeometry(0.014, 0.008, 0.42, 6));
      for (let p = 0; p < 10; p++) {
        const ang = (p / 10) * Math.PI * 2;
        const pm = tagMesh(new THREE.Mesh(piliGeo, flagMat), 'flagellum');
        pm.position.set(-1.1 + (p % 5) * 0.55, Math.sin(ang) * 1.12, Math.cos(ang) * 1.12);
        pm.rotation.x = ang;
        flagGrp.add(pm);
      }
    } else if (cellId === 'plant' || cellId === 'fungus' || cellId === 'algae') {
      const isPlant = cellId === 'plant';
      const isFungus = cellId === 'fungus';
      const wallId = isFungus ? 'chitin-wall' : 'cellulose-wall';
      const wallColor = isFungus ? 0xd97706 : 0x15803d;

      // Rigid hexagonal/rounded prism cutaway wall
      const wGrp = getGroup(wallId, [0, -0.75, 1.4], [0, -0.65, 0]);
      const wallGeo = registerGeo(
        new THREE.CylinderGeometry(2.55, 2.55, 1.35 * (1 - cutawayPctRef.current / 220), isPlant ? 6 : 24, 1, false),
      );
      const wallMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: wallColor,
          roughness: 0.45,
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const wallMesh = tagMesh(new THREE.Mesh(wallGeo, wallMat), wallId);
      wallMesh.position.y = -0.35;
      wallMesh.renderOrder = 1;
      wGrp.add(wallMesh);

      const pmGrp = getGroup('plasma-membrane', [0, -0.55, 1.2], [0, -0.4, 0]);
      const pmGeo = registerGeo(
        new THREE.CylinderGeometry(2.35, 2.35, 1.2 * (1 - cutawayPctRef.current / 220), isPlant ? 6 : 24, 1, false),
      );
      const pmMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0x0d9488,
          roughness: 0.35,
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const pmMesh = tagMesh(new THREE.Mesh(pmGeo, pmMat), 'plasma-membrane');
      pmMesh.position.y = -0.32;
      pmMesh.renderOrder = 2;
      pmGrp.add(pmMesh);

      cutawayUpdaters.push((pct) => {
        replaceGeo(
          wallMesh,
          new THREE.CylinderGeometry(2.55, 2.55, 1.35 * (1 - pct / 220), isPlant ? 6 : 24, 1, false),
        );
        replaceGeo(
          pmMesh,
          new THREE.CylinderGeometry(2.35, 2.35, 1.2 * (1 - pct / 220), isPlant ? 6 : 24, 1, false),
        );
      });

      // Large Central Vacuole
      const vacGrp = getGroup('vacuole', [-0.65, 0.0, 0.1], [-0.55, 0.85, 0]);
      const vacGeo = registerGeo(new THREE.SphereGeometry(isPlant ? 0.92 : 0.72, seg, seg));
      vacGeo.scale(1.15, 0.75, 1.05);
      const vacMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0x06b6d4,
          roughness: 0.15,
          transparent: true,
          opacity: 0.56,
          depthWrite: false,
        }),
      );
      const vac = tagMesh(new THREE.Mesh(vacGeo, vacMat), 'vacuole');
      vac.position.set(-0.65, -0.05, 0.05);
      vac.renderOrder = 3;
      vacGrp.add(vac);

      // Nucleus displaced slightly laterally by vacuole
      addNucleus([0.78, 0.18, -0.25], 0.68);
      addEndoplasmicReticulum([0.78, 0.12, -0.25], activeCell.organelleIds.includes('ribosomes'));
      addGolgi([0.2, -0.25, 1.25]);
      addMitochondria([
        { pos: [-1.45, -0.2, -0.9], rot: [0.3, 0.7, 0.4], scale: 0.85 },
        { pos: [1.35, -0.3, 0.85], rot: [-0.2, -0.5, 0.8], scale: 0.82 },
      ]);

      if (activeCell.organelleIds.includes('chloroplast')) {
        addChloroplasts([
          [-1.3, -0.05, 1.05],
          [1.45, 0.02, -1.0],
          [0.05, -0.35, -1.45],
        ]);
      }
      if (cellId === 'algae') {
        // Twin Chlamydomonas flagella
        const fGrp = getGroup('flagellum', [0, 0.65, 2.35], [0, 0.55, 0.8]);
        const fMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.25 }));
        [-1, 1].forEach((dir) => {
          const pts = [
            new THREE.Vector3(dir * 0.25, 0.2, 2.2),
            new THREE.Vector3(dir * 0.85, 0.55, 2.9),
            new THREE.Vector3(dir * 1.45, 0.35, 3.6),
          ];
          const fg = registerGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.045, 8, false));
          fGrp.add(tagMesh(new THREE.Mesh(fg, fMat), 'flagellum'));
        });
      }
      addLysosomesAndPeroxisomes();
    } else if (cellId === 'neuron') {
      // Polarized Soma + Dendrites + Myelinated Axon
      const pmGrp = getGroup('plasma-membrane', [0, 0, 0], [0, -0.6, 0]);
      const somaGeo = registerGeo(new THREE.SphereGeometry(1.5, seg, seg, 0, Math.PI * 2, cutAngle, Math.PI - cutAngle));
      const somaMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x0d9488, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
      );
      const somaMesh = tagMesh(new THREE.Mesh(somaGeo, somaMat), 'plasma-membrane');
      pmGrp.add(somaMesh);
      cutawayUpdaters.push((pct) => {
        const ang = calcCutAngle(pct);
        replaceGeo(somaMesh, new THREE.SphereGeometry(1.5, seg, seg, 0, Math.PI * 2, ang, Math.PI - ang));
      });

      // Branching Dendrites
      [
        [-1.3, 0.25, -0.4],
        [-1.6, 0.6, 0.5],
        [-1.1, -0.2, 1.1],
        [-0.7, 0.75, -1.1],
      ].forEach(([dx, dy, dz]) => {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(dx * 0.6, dy * 0.4, dz * 0.6),
          new THREE.Vector3(dx * 1.25, dy * 0.9, dz * 1.25),
          new THREE.Vector3(dx * 1.65, dy * 1.25, dz * 1.65),
        ]);
        const dg = registerGeo(new THREE.TubeGeometry(c, 16, 0.08, 8, false));
        pmGrp.add(tagMesh(new THREE.Mesh(dg, somaMat), 'plasma-membrane'));
      });

      addNucleus([-0.15, 0.1, 0], 0.72);
      addEndoplasmicReticulum([-0.15, 0.05, 0], true);
      addGolgi([-0.55, -0.22, 0.82]);
      addMitochondria([
        { pos: [0.55, -0.3, -0.75], rot: [0.2, 0.5, 0.9], scale: 0.75 },
        { pos: [-0.8, -0.35, -0.6], rot: [0.8, 0.2, 0.4], scale: 0.75 },
      ]);

      // Myelinated Axon + Nodes of Ranvier + Terminal Bouton
      const axGrp = getGroup('myelin-axon', [2.8, 0, 0], [0.9, 0.2, 0]);
      const axGeo = registerGeo(new THREE.CylinderGeometry(0.11, 0.11, 3.8, 12).rotateZ(Math.PI / 2));
      const axMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }));
      const axon = tagMesh(new THREE.Mesh(axGeo, axMat), 'myelin-axon');
      axon.position.set(3.1, 0, 0);
      axGrp.add(axon);

      const myelinGeo = registerGeo(new THREE.CapsuleGeometry(0.24, 0.62, 6, 16).rotateZ(Math.PI / 2));
      const myelinMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.28 }));
      [1.85, 2.95, 4.05].forEach((mx) => {
        const mm = tagMesh(new THREE.Mesh(myelinGeo, myelinMat), 'myelin-axon');
        mm.position.set(mx, 0, 0);
        axGrp.add(mm);
      });
      const boutonGeo = registerGeo(new THREE.SphereGeometry(0.28, 16, 16));
      const bouton = tagMesh(new THREE.Mesh(boutonGeo, axMat), 'myelin-axon');
      bouton.position.set(5.05, 0, 0);
      axGrp.add(bouton);
    } else if (cellId === 'muscle') {
      // Cylindrical elongated skeletal myofiber + Striated Myofibrils + peripheral nuclei
      const pmGrp = getGroup('plasma-membrane', [0, -0.85, 0], [0, -0.65, 0]);
      const sarcGeo = registerGeo(
        new THREE.CylinderGeometry(1.45, 1.45, 3.6, seg, 1, false, Math.PI * 0.15, Math.PI * 1.7).rotateZ(Math.PI / 2),
      );
      const sarcMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x0d9488, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false }),
      );
      const sarc = tagMesh(new THREE.Mesh(sarcGeo, sarcMat), 'plasma-membrane');
      sarc.rotation.x = Math.PI * 0.5;
      pmGrp.add(sarc);

      const myofGrp = getGroup('myofibril', [0, 0.05, 0], [0, 0.75, 0]);
      const rodMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.32 }));
      const bandMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xfca5a5, roughness: 0.28 }));
      const rodGeo = registerGeo(new THREE.CylinderGeometry(0.22, 0.22, 3.3, 14).rotateZ(Math.PI / 2));
      const bandGeo = registerGeo(new THREE.CylinderGeometry(0.23, 0.23, 0.14, 14).rotateZ(Math.PI / 2));
      [
        [0, -0.1, 0.42],
        [0, 0.35, -0.35],
        [0, -0.38, -0.35],
      ].forEach(([rx, ry, rz]) => {
        const rod = tagMesh(new THREE.Mesh(rodGeo, rodMat), 'myofibril');
        rod.position.set(rx, ry, rz);
        myofGrp.add(rod);
        for (let b = -1.2; b <= 1.25; b += 0.42) {
          const band = tagMesh(new THREE.Mesh(bandGeo, bandMat), 'myofibril');
          band.position.set(b, ry, rz);
          myofGrp.add(band);
        }
      });

      addNucleus([-1.1, 0.72, 0.65], 0.42);
      addMitochondria([
        { pos: [0.6, 0.65, 0.55], rot: [0, 0, 0], scale: 0.75 },
        { pos: [-0.2, -0.55, 0.8], rot: [0.3, 0.2, 0], scale: 0.75 },
      ]);
      addGolgi([1.15, 0.4, -0.5]);
      addEndoplasmicReticulum([0, 0.2, 0], true);
    } else if (cellId === 'erythrocyte') {
      // Biconcave disc (ANUCLEATE!) packed with Hemoglobin tetramers
      const pmGrp = getGroup('plasma-membrane', [0, -0.35, 0], [0, -0.45, 0]);
      const pts: THREE.Vector2[] = [];
      for (let i = 0; i <= 20; i++) {
        const r = (i / 20) * 2.25;
        const norm = r / 2.25;
        const h = 0.26 + 0.52 * Math.sin(norm * Math.PI);
        pts.push(new THREE.Vector2(r, h));
      }
      for (let i = 20; i >= 0; i--) {
        const r = (i / 20) * 2.25;
        const norm = r / 2.25;
        const h = -(0.26 + 0.52 * Math.sin(norm * Math.PI));
        pts.push(new THREE.Vector2(r, h));
      }
      const rbcGeo = registerGeo(new THREE.LatheGeometry(pts, seg, 0, Math.PI * (2 - (cutawayPctRef.current / 100) * 0.75)));
      const rbcMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: 0xdc2626,
          roughness: 0.3,
          transparent: true,
          opacity: 0.66,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      const rbcMesh = tagMesh(new THREE.Mesh(rbcGeo, rbcMat), 'plasma-membrane');
      pmGrp.add(rbcMesh);
      cutawayUpdaters.push((pct) => {
        replaceGeo(rbcMesh, new THREE.LatheGeometry(pts, seg, 0, Math.PI * (2 - (pct / 100) * 0.75)));
      });

      // Hemoglobin α2β2 complexes inside cutaway
      const hbGrp = getGroup('hemoglobin', [0, 0.05, 0.3], [0, 0.65, 0]);
      const hbGeo = registerGeo(new THREE.SphereGeometry(0.14, 12, 12));
      const hbMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0x7f1d1d, emissiveIntensity: 0.35 }));
      const hbCount = 34;
      const hbInst = new THREE.InstancedMesh(hbGeo, hbMat, hbCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < hbCount; i++) {
        const ang = i * 0.92;
        const rad = 0.35 + ((i * 5) % 14) * 0.11;
        dummy.position.set(Math.cos(ang) * rad, ((i % 3) - 1) * 0.18, Math.sin(ang) * rad);
        dummy.updateMatrix();
        hbInst.setMatrixAt(i, dummy.matrix);
      }
      hbInst.instanceMatrix.needsUpdate = true;
      hbGrp.add(tagMesh(hbInst, 'hemoglobin'));
    } else if (cellId === 'sperm') {
      // Acrosome + Haploid Head + Mitochondrial Midpiece Spiral + 9+2 Flagellum
      const pmGrp = getGroup('plasma-membrane', [-1.4, 0, 0], [0, -0.5, 0]);
      const headGeo = registerGeo(new THREE.SphereGeometry(0.95, seg, seg, 0, Math.PI * 1.65, 0, Math.PI));
      headGeo.scale(1.35, 0.85, 0.85);
      const headMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x0d9488, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }),
      );
      const head = tagMesh(new THREE.Mesh(headGeo, headMat), 'plasma-membrane');
      head.position.set(-1.5, 0, 0);
      pmGrp.add(head);

      // Acrosome cap (modified lysosome)
      const acroGrp = getGroup('lysosome', [-2.45, 0.15, 0], [-0.9, 0.4, 0]);
      const acroGeo = registerGeo(new THREE.SphereGeometry(0.55, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.55).rotateZ(Math.PI / 2));
      const acroMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.25 }));
      const acro = tagMesh(new THREE.Mesh(acroGeo, acroMat), 'lysosome');
      acro.position.set(-2.22, 0, 0);
      acroGrp.add(acro);

      addNucleus([-1.4, 0.0, 0], 0.58);
      addCentrosome([-0.38, 0, 0]);

      // Mitochondrial spiral midpiece
      const mitoGrp = getGroup('mitochondria', [0.45, 0, 0], [0, 0.8, 0]);
      const spiralPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        spiralPts.push(new THREE.Vector3(-0.15 + t * 1.35, Math.sin(t * Math.PI * 7) * 0.24, Math.cos(t * Math.PI * 7) * 0.24));
      }
      const spGeo = registerGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 48, 0.085, 8, false));
      const spMat = registerMat(new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.25 }));
      mitoGrp.add(tagMesh(new THREE.Mesh(spGeo, spMat), 'mitochondria'));

      // 9+2 Flagellum tail
      const flGrp = getGroup('flagellum', [2.55, 0, 0], [0.9, 0, 0]);
      const tailPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        tailPts.push(new THREE.Vector3(1.15 + t * 2.8, Math.sin(t * Math.PI * 2.6) * 0.42, Math.cos(t * Math.PI * 2.6) * 0.25));
      }
      const tailGeo = registerGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts), 40, 0.055, 8, false));
      const tailMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.25 }));
      flGrp.add(tagMesh(new THREE.Mesh(tailGeo, tailMat), 'flagellum'));
    } else if (cellId === 'epithelial') {
      // Columnar absorptive epithelial cell + Apical Microvilli brush border
      const pmGrp = getGroup('plasma-membrane', [0, -0.5, 0], [0, -0.6, 0]);
      const colGeo = registerGeo(new THREE.BoxGeometry(2.3, 2.6, 2.0));
      const colMat = registerMat(
        new THREE.MeshStandardMaterial({ color: 0x0d9488, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }),
      );
      const col = tagMesh(new THREE.Mesh(colGeo, colMat), 'plasma-membrane');
      col.position.y = -0.1;
      pmGrp.add(col);

      // Apical Microvilli InstancedMesh
      const mvGrp = getGroup('microvilli', [0, 1.45, 0], [0, 0.95, 0]);
      const mvGeo = registerGeo(new THREE.CapsuleGeometry(0.085, 0.45, 6, 10));
      const mvMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.28 }));
      const mvInst = new THREE.InstancedMesh(mvGeo, mvMat, 25);
      const dummy = new THREE.Object3D();
      let idx = 0;
      for (let ix = -2; ix <= 2; ix++) {
        for (let iz = -2; iz <= 2; iz++) {
          dummy.position.set(ix * 0.42, 1.38, iz * 0.38);
          dummy.updateMatrix();
          mvInst.setMatrixAt(idx++, dummy.matrix);
        }
      }
      mvInst.instanceMatrix.needsUpdate = true;
      mvGrp.add(tagMesh(mvInst, 'microvilli'));

      addNucleus([0, -0.7, 0], 0.62);
      addEndoplasmicReticulum([0, -0.45, 0], false);
      addGolgi([0, 0.45, 0.25]);
      addMitochondria([
        { pos: [-0.72, 0.25, -0.4], rot: [0.3, 0.5, 0.9], scale: 0.72 },
        { pos: [0.72, 0.25, 0.4], rot: [0.2, -0.4, 0.9], scale: 0.72 },
      ]);
      addLysosomesAndPeroxisomes();
    } else {
      // ANIMAL CELL (default flagship), LEUKOCYTE (multi-lobed nucleus), or OVUM (large oocyte)
      const scaleMul = cellId === 'ovum' ? 1.12 : 1.0;
      const pmGrp = getGroup('plasma-membrane', [0, -1.35, 1.45], [0, -0.75, 0]);
      const memGeo = registerGeo(
        new THREE.SphereGeometry(2.45 * scaleMul, seg, seg, 0, Math.PI * 2, cutAngle, Math.PI - cutAngle),
      );
      const memMat = registerMat(
        new THREE.MeshStandardMaterial({
          color: cellId === 'ovum' ? 0xec4899 : 0x0d9488,
          roughness: 0.38,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.44,
          depthWrite: false,
        }),
      );
      const memMesh = tagMesh(new THREE.Mesh(memGeo, memMat), 'plasma-membrane');
      memMesh.renderOrder = 2;
      pmGrp.add(memMesh);

      // Phospholipid rim equator ring
      const rimRadius = 2.45 * scaleMul * Math.sin(cutAngle);
      const rimY = 2.45 * scaleMul * Math.cos(cutAngle);
      const rimGeo = registerGeo(new THREE.TorusGeometry(Math.max(0.2, rimRadius), 0.05, 8, 48));
      const rimMat = registerMat(new THREE.MeshStandardMaterial({ color: 0x2dd4bf, roughness: 0.3 }));
      const rim = tagMesh(new THREE.Mesh(rimGeo, rimMat), 'plasma-membrane');
      rim.rotation.x = Math.PI / 2;
      rim.position.y = rimY;
      rim.visible = rimRadius > 0.2;
      pmGrp.add(rim);

      cutawayUpdaters.push((pct) => {
        const ang = calcCutAngle(pct);
        replaceGeo(memMesh, new THREE.SphereGeometry(2.45 * scaleMul, seg, seg, 0, Math.PI * 2, ang, Math.PI - ang));
        const nextRimRadius = 2.45 * scaleMul * Math.sin(ang);
        const nextRimY = 2.45 * scaleMul * Math.cos(ang);
        rim.visible = nextRimRadius > 0.2;
        if (nextRimRadius > 0.2) {
          replaceGeo(rim, new THREE.TorusGeometry(nextRimRadius, 0.05, 8, 48));
          rim.position.y = nextRimY;
        }
      });

      addNucleus([0, 0.12, 0], 0.84, cellId === 'leukocyte' ? 3 : 1);
      addEndoplasmicReticulum([0, 0.04, 0], activeCell.organelleIds.includes('ribosomes'));
      addGolgi([-1.05, -0.35, 1.0]);
      addMitochondria([
        { pos: [1.38, -0.25, 0.85], rot: [0.35, 0.6, 1.0] },
        { pos: [-1.25, -0.45, -0.82], rot: [0.9, 0.25, -0.6] },
        { pos: [0.35, -0.62, -1.35], rot: [0.2, 1.1, 0.3] },
      ]);
      if (activeCell.organelleIds.includes('centrosome')) {
        addCentrosome([0.65, 0.65, -0.75]);
      }
      addLysosomesAndPeroxisomes();
    }

    organelleGroupsRef.current = groupsMap;
    organelleCentersRef.current = centersMap;
    baseOffsetsRef.current = offsetsMap;

    const projectAllLabels = () => {
      if (!showLabelsRef.current) {
        setProjectedLabels([]);
        return;
      }
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 440;
      const list: ProjectedLabel[] = [];
      organelleGroupsRef.current.forEach((grp, id) => {
        if (!grp.visible) return;
        const spec = ORGANELLE_CATALOG[id];
        const base = organelleCentersRef.current.get(id);
        if (!spec || !base) return;
        const pos = base.clone().add(grp.position);
        const v = pos.project(camera);
        if (v.z > 1) return;
        list.push({
          id,
          name: pickLocalized(spec.name, langRef.current),
          hex: spec.colorHex,
          x: Math.max(70, Math.min(w - 70, ((v.x + 1) / 2) * w)),
          y: Math.max(22, Math.min(h - 22, ((-v.y + 1) / 2) * h)),
          visible: true,
        });
      });

      // Gentle 2D collision repulsion so adjacent 3D organelle labels stay legible
      for (let iter = 0; iter < 6; iter++) {
        for (let i = 0; i < list.length; i++) {
          for (let j = i + 1; j < list.length; j++) {
            const a = list[i];
            const b = list[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minX = 132;
            const minY = 30;
            if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
              const pushY = (minY - Math.abs(dy)) * 0.55;
              const dirY = dy === 0 ? (i % 2 === 0 ? -1 : 1) : Math.sign(dy);
              a.y = Math.max(22, Math.min(h - 22, a.y - dirY * pushY));
              b.y = Math.max(22, Math.min(h - 22, b.y + dirY * pushY));
              if (Math.abs(dx) < 55) {
                const dirX = dx === 0 ? (i % 2 === 0 ? -1 : 1) : Math.sign(dx);
                a.x = Math.max(72, Math.min(w - 72, a.x - dirX * 14));
                b.x = Math.max(72, Math.min(w - 72, b.x + dirX * 14));
              }
            }
          }
        }
      }
      setProjectedLabels(list);
    };

    // Sleek, crisp target ring (amber halo + white center dot) on the exact organelle unit
    const markerGroup = new THREE.Group();
    markerGroup.visible = false;
    markerGroup.renderOrder = 99;
    const markerRingGeo = registerGeo(new THREE.TorusGeometry(0.15, 0.018, 10, 32));
    const markerDotGeo = registerGeo(new THREE.SphereGeometry(0.042, 16, 16));
    const markerRingMat = registerMat(
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        depthTest: false,
        transparent: true,
        opacity: 0.96,
      }),
    );
    const markerDotMat = registerMat(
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
    const markerTmpMat = new THREE.Matrix4();
    const markerTmpVec = new THREE.Vector3();

    const HOLLOW_SHELL_IDS = new Set([
      'plasma-membrane',
      'cell-wall',
      'cellulose-wall',
      'chitin-wall',
      'cell-wall-peptidoglycan',
      'cell-wall-chitin',
      's-layer',
      'capsule',
    ]);

    const CURVED_SURFACE_IDS = new Set([
      'rough-er',
      'smooth-er',
      'golgi',
      'flagellum',
      'myelin-axon',
      'microvilli',
    ]);

    const resolveOrganelleMarkerPoint = (grp: THREE.Group, id: string, out: THREE.Vector3): boolean => {
      grp.updateMatrixWorld(true);

      if (HOLLOW_SHELL_IDS.has(id) || CURVED_SURFACE_IDS.has(id)) {
        let bestMesh: THREE.Mesh | null = null;
        grp.traverse((obj) => {
          if (!bestMesh && (obj as THREE.Mesh).isMesh && !(obj as THREE.InstancedMesh).isInstancedMesh) {
            bestMesh = obj as THREE.Mesh;
          }
        });
        if (bestMesh) {
          const mesh = bestMesh as THREE.Mesh;
          const posAttr = mesh.geometry?.getAttribute('position');
          if (posAttr && posAttr.count > 0) {
            if (CURVED_SURFACE_IDS.has(id)) {
              const midIdx = Math.floor(posAttr.count / 2);
              out.fromBufferAttribute(posAttr, midIdx).applyMatrix4(mesh.matrixWorld);
              return true;
            }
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

      if ((target as THREE.InstancedMesh).isInstancedMesh) {
        const inst = target as THREE.InstancedMesh;
        if (inst.count > 0) {
          inst.getMatrixAt(0, markerTmpMat);
          out.setFromMatrixPosition(markerTmpMat).applyMatrix4(inst.matrixWorld);
          return true;
        }
      }

      if (id === 'ribosomes') {
        let foundInst: THREE.InstancedMesh | null = null;
        grp.traverse((obj) => {
          if (!foundInst && (obj as THREE.InstancedMesh).isInstancedMesh) {
            foundInst = obj as THREE.InstancedMesh;
          }
        });
        if (foundInst) {
          const inst = foundInst as THREE.InstancedMesh;
          if (inst.count > 0) {
            inst.getMatrixAt(0, markerTmpMat);
            out.setFromMatrixPosition(markerTmpMat).applyMatrix4(inst.matrixWorld);
            return true;
          }
        }
      }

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

    // Sync visibility, high-contrast selection highlight, and exact target ring.
    const syncVisibilityAndHighlights = () => {
      const sel = selectedRef.current;
      const iso = isolateRef.current;
      const hid = hiddenRef.current;
      const lyr = layerRef.current;
      const exp = explodedRef.current;

      let markerPlaced = false;

      organelleGroupsRef.current.forEach((grp, id) => {
        const spec = ORGANELLE_CATALOG[id];
        const layerMatch = lyr === 'all' || spec?.layer === lyr;
        const isVisible = !hid[id] && layerMatch && (!iso || id === sel);
        grp.visible = isVisible;

        const targetOffset = exp ? baseOffsetsRef.current.get(id) ?? new THREE.Vector3() : new THREE.Vector3();
        grp.position.copy(targetOffset);

        const isSelected = id === sel;
        const hasDimmedSiblings =
          !iso &&
          !HOLLOW_SHELL_IDS.has(sel);

        grp.traverse((obj) => {
          const m = obj as THREE.Mesh;
          if (!m.material) return;
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          for (const rawMat of mats) {
            if (!('emissive' in rawMat)) continue;
            const std = rawMat as THREE.MeshStandardMaterial;
            if (!std.userData.__origSaved) {
              std.userData.__origSaved = true;
              std.userData.__origEmissive = std.emissive.getHex();
              std.userData.__origEmissiveIntensity = std.emissiveIntensity;
              std.userData.__origOpacity = std.opacity;
              std.userData.__origColor = std.color.getHex();
            }
            if (isSelected) {
              // Soft warm rim glow: marks the target without bleaching its tissue colours
              std.emissive.setHex(0xfbbf24);
              std.emissiveIntensity = 0.26;
              if (std.transparent) {
                std.opacity = Math.min(0.95, Number(std.userData.__origOpacity) + 0.08);
              }
            } else {
              std.emissive.setHex(std.userData.__origEmissive as number);
              std.emissiveIntensity = hasDimmedSiblings
                ? Number(std.userData.__origEmissiveIntensity) * 0.5
                : Number(std.userData.__origEmissiveIntensity);
              if (std.transparent) {
                std.opacity = Number(std.userData.__origOpacity);
              }
            }
          }
        });

        if (isSelected && isVisible) {
          if (resolveOrganelleMarkerPoint(grp, id, markerCenter)) {
            markerGroup.position.copy(markerCenter);
            markerGroup.quaternion.copy(camera.quaternion);
            markerGroup.visible = true;
            markerPlaced = true;
          }
        }
      });

      if (!markerPlaced) {
        markerGroup.visible = false;
      }
    };

    const renderFrame = () => {
      syncVisibilityAndHighlights();
      controls.update();
      renderer.render(scene, camera);
      projectAllLabels();
    };
    frame.setDraw(renderFrame);
    const requestRender = () => frame.requestRender();
    requestRenderRef.current = requestRender;

    // Rich, realistic microscopy/BioDigital material pass with organic bump & roughness variation.
    const disposeMaterialPass = softenSceneMaterials(
      scene,
      isDark
        ? { saturationFactor: 0.9, maxLightness: 0.65, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.14 }
        : { saturationFactor: 0.95, maxLightness: 0.62, addOrganicBump: true, addRoughnessMap: true, minRoughness: 0.28, clearcoat: 0.14 },
    );

    cutawayUpdaterRef.current = (pct: number) => {
      cutawayUpdaters.forEach((fn) => fn(pct));
    };

    // Initial render
    frame.requestRender();

    const onControlChange = () => requestRender();
    controls.addEventListener('change', onControlChange);

    // Click/tap picking via Raycaster (mouse, touch and pen/stylus)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const detachTapPicker = attachTapPicker(renderer.domElement, (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false).filter((h) => {
        const orgId = h.object.userData?.orgId as string | undefined;
        return orgId && organelleGroupsRef.current.get(orgId)?.visible;
      });
      if (hits.length > 0 && hits[0].object.userData?.orgId) {
        setSelectedOrgId(hits[0].object.userData.orgId as string);
      }
    });

    // Optional auto-rotate loop ONLY when enabled AND not SwiftShader
    let alive = true;
    const startAutoRotate = () => {
      if (!alive || isSoftwareGl) return;
      if (autoRotateRef.current) {
        controls.autoRotate = true;
        frame.start();
      } else {
        controls.autoRotate = false;
        frame.stop();
        frame.requestRender();
      }
    };
    autoRotateStarterRef.current = startAutoRotate;
    if (autoRotateRef.current && !isSoftwareGl) {
      controls.autoRotate = true;
      frame.start();
    }

    return () => {
      alive = false;
      controls.removeEventListener('change', onControlChange);
      detachTapPicker();
      disposeMaterialPass();
      contactShadow.dispose();
      studioLights.dispose();
      studioEnv.dispose();
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      frame.dispose();
      requestRenderRef.current = null;
      cutawayUpdaterRef.current = null;
      autoRotateStarterRef.current = null;
    };
  }, [cellId, isDark, isFullscreen, retryKey]);

  // Update cutaway geometry in-place without destroying WebGLRenderer or camera
  useEffect(() => {
    cutawayUpdaterRef.current?.(cutawayPct);
    requestRenderRef.current?.();
  }, [cutawayPct]);

  // Start/stop auto-rotate loop cleanly when toggled
  useEffect(() => {
    autoRotateStarterRef.current?.();
  }, [autoRotate]);

  // Trigger re-render when UI state, language, or translation cache updates without rebuilding scene
  useEffect(() => {
    requestRenderRef.current?.();
  }, [selectedOrgId, hiddenMap, isolateSelected, activeLayer, exploded, labelMode, lang, translationSnap.version]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const toggleHideOrganelle = (id: string) => {
    setHiddenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      const el = mountRef.current;
      const aspect = el && el.clientHeight > 0 ? el.clientWidth / el.clientHeight : 1;
      controlsRef.current.target.set(0, 0, 0);
      cameraRef.current.position.set(...cameraHomePosition(cellId, aspect));
      controlsRef.current.update();
      requestRenderRef.current?.();
    }
  };

  const coreCells = CELL_ARCHITECTURES.filter((c) => c.category === 'core');
  const specializedCells = CELL_ARCHITECTURES.filter((c) => c.category === 'specialized');

  const layerTabs: Array<{ id: OrganelleLayerId; label: string }> = [
    { id: 'all', label: L(lang, 'Tüm Katmanlar', 'All Layers') },
    { id: 'membrane-wall', label: L(lang, 'Zar & Duvar', 'Membrane & Wall') },
    { id: 'genetic', label: L(lang, 'Genetik & Ribozom', 'Genetic & Ribosome') },
    { id: 'bioenergetics', label: L(lang, 'Biyoenerjetik', 'Bioenergetics') },
    { id: 'endomembrane', label: L(lang, 'Endomembran', 'Endomembrane') },
    { id: 'cytoskeleton', label: L(lang, 'İskelet & Hareket', 'Cytoskeleton & Motility') },
  ];

  const content = (
    <div
      ref={containerOuterRef}
      className={`${
        isFullscreen
          ? 'fixed inset-3 z-50 overflow-y-auto shadow-2xl'
          : 'relative w-full'
      } min-w-0 max-w-full rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm`}
    >
      {/* Top Header & Core 4 + Specialized Cell Selector */}
      <div className="px-3.5 sm:px-5 py-3 sm:py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-2.5 sm:space-y-3">
        {/* Telefona özel Dinamik Ada: hücreler, katmanlar, etiket ve görünüm kontrolleri */}
        <CellLabMobileIsland
          lang={lang}
          cellId={cellId}
          onSelectCell={setCellId}
          labelMode={labelMode}
          onCycleLabelMode={() =>
            setLabelMode((prev) => (prev === 'selected' ? 'all' : prev === 'all' ? 'off' : 'selected'))
          }
          exploded={exploded}
          onToggleExploded={() => setExploded((v) => !v)}
          autoRotate={autoRotate}
          onToggleAutoRotate={() => setAutoRotate((v) => !v)}
          cutawayPct={cutawayPct}
          onCutawayChange={setCutawayPct}
          onResetCamera={resetCamera}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((f) => !f)}
        />

        <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
              <span className="truncate">{L(lang, '3D HÜCRE MİMARİSİ LABORATUVARI', '3D CELL ARCHITECTURE LABORATORY')}</span>
              <span>·</span>
              <span className="shrink-0">{activeCell.domainLabel}</span>
            </div>
            <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {pickLocalized(activeCell.title, lang)}
              <span className="ms-2 text-xs font-mono font-normal text-slate-500">({activeCell.sizeRange})</span>
            </h3>
            <p className="hidden sm:block text-xs text-slate-600 dark:text-slate-300 mt-0.5 max-w-3xl">
              {pickLocalized(activeCell.subtitle, lang)}
            </p>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                exploded
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {L(lang, 'Katmanları Ayır', 'Explode Layers')}
            </button>

            <button
              type="button"
              onClick={() =>
                setLabelMode((prev) => (prev === 'selected' ? 'all' : prev === 'all' ? 'off' : 'selected'))
              }
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                labelMode !== 'off'
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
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
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                autoRotate
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {L(lang, 'Otomatik Dönüş', 'Orbit Spin')}
            </button>

            <button
              type="button"
              onClick={resetCamera}
              aria-label="Reset camera"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              aria-label="Toggle fullscreen"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Core 4 Domains + Specialized Cell Types (masaüstü) */}
        <div className="hidden sm:flex sm:flex-wrap sm:items-center gap-2">
          {/* Telefonda Dinamik Ada tarzı, yatay kaydırılabilir hücre seçici */}
          <div className="relative min-w-0 w-full sm:w-auto">
            <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5 overflow-x-auto sm:overflow-visible rounded-full sm:rounded-none bg-gradient-to-b from-slate-900/95 to-slate-950/95 sm:bg-none border border-white/15 sm:border-0 p-1 sm:p-0 shadow-[0_10px_28px_rgba(2,6,23,0.35)] sm:shadow-none backdrop-blur-xl sm:backdrop-blur-none snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {coreCells.map((c) => {
                const active = c.id === cellId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCellId(c.id)}
                    className={`snap-start shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full sm:rounded-xl text-[11px] sm:text-xs font-semibold border transition ${
                      active
                        ? 'border-white bg-white text-slate-950 shadow-xs sm:border-slate-900 sm:bg-slate-900 sm:text-white dark:sm:border-emerald-600 dark:sm:bg-emerald-600'
                        : 'border-transparent text-slate-300 hover:bg-white/10 sm:border-slate-200 sm:bg-white sm:text-slate-700 dark:sm:border-slate-800 dark:sm:bg-slate-900 dark:sm:text-slate-200 sm:hover:border-emerald-500/60 sm:hover:bg-white dark:sm:hover:bg-slate-900'
                    }`}
                  >
                    {pickLocalized(c.title, lang)}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 end-0 w-8 rounded-e-full bg-gradient-to-l from-slate-950/95 to-transparent sm:hidden"
            />
          </div>

          <div ref={specializedMenuRef} className="relative w-full sm:w-auto">
            {(() => {
              const selectedSpec = specializedCells.find((c) => c.id === cellId) ?? null;
              return (
                <>
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={specializedOpen}
                    onClick={() => setSpecializedOpen((prev) => !prev)}
                    className={`w-full sm:w-auto inline-flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-[11px] sm:text-xs font-semibold transition ${
                      selectedSpec
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-emerald-500/60'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <Sparkles className={`w-3.5 h-3.5 shrink-0 ${selectedSpec ? 'text-emerald-100' : 'text-emerald-600 dark:text-emerald-400'}`} />
                      <span className="truncate">
                        {selectedSpec
                          ? pickLocalized(selectedSpec.title, lang)
                          : L(lang, 'Özelleşmiş Hücreler', 'Specialized Cells')}
                      </span>
                      {!selectedSpec && (
                        <span className="rounded-full bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-300">
                          +{specializedCells.length}
                        </span>
                      )}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${specializedOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {specializedOpen && (
                      <motion.div
                        role="listbox"
                        aria-label={L(lang, 'Özelleşmiş Hücre Türleri', 'Specialized Cell Types')}
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute start-0 sm:end-0 sm:start-auto top-full mt-2 w-full sm:w-80 rounded-2xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl p-1.5 z-40 max-h-72 overflow-y-auto"
                      >
                        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {L(lang, 'Özelleşmiş Hücre Modelleri', 'Specialized Cell Models')}
                        </div>
                        <div className="space-y-1">
                          {specializedCells.map((c) => {
                            const active = c.id === cellId;
                            return (
                              <button
                                key={c.id}
                                type="button"
                                role="option"
                                aria-selected={active}
                                onClick={() => {
                                  setCellId(c.id);
                                  setSpecializedOpen(false);
                                }}
                                className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-start transition ${
                                  active
                                    ? 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40'
                                    : 'hover:bg-slate-100 dark:hover:bg-white/8 text-slate-700 dark:text-slate-200 border border-transparent'
                                }`}
                              >
                                <span className="min-w-0">
                                  <span className="block text-xs font-semibold truncate">
                                    {pickLocalized(c.title, lang)}
                                  </span>
                                  <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                                    {c.domainLabel} · {c.sizeRange}
                                  </span>
                                </span>
                                {active && <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              );
            })()}
          </div>
        </div>

        {/* Prokaryote Biological Fact Callout */}
        {activeCell.isProkaryote && (
          <div className="rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-950 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>{L(lang, 'Prokaryot Kuralı:', 'Prokaryote Rule:')}</strong>{' '}
              {L(
                lang,
                'Zarlı çekirdek, mitokondri ve ER yoktur. Genetik materyal sitoplazmada nükleoit bölgesindedir.',
                'Strictly NO membrane-bound nucleus, mitochondria, or ER. DNA resides in an unenclosed nucleoid.')}
            </span>
          </div>
        )}
      </div>

      {/* Main Split Workspace: Left 3D Stage, Right 6-Field Inspector + Organelle Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-w-0">
        <div className="lg:col-span-7 min-w-0 flex flex-col border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-slate-800">
          {/* Layer Tabs + Cutaway Control */}
          <div className="flex px-3 sm:px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex-wrap items-center justify-between gap-2">
            <div className="flex flex-nowrap sm:flex-wrap gap-1 overflow-x-auto max-w-full pb-0.5 sm:pb-0">
              {layerTabs.map((lt) => (
                <button
                  key={lt.id}
                  type="button"
                  onClick={() => setActiveLayer(lt.id)}
                  className={`shrink-0 whitespace-nowrap px-2 py-1 rounded-lg text-[11px] font-medium transition ${
                    activeLayer === lt.id
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {lt.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <Scissors className="w-3.5 h-3.5 text-emerald-600" />
              <span>{L(lang, 'Kesit', 'Cutaway')} {cutawayPct}%</span>
              <input
                type="range"
                min={10}
                max={95}
                value={cutawayPct}
                onChange={(e) => setCutawayPct(Number(e.target.value))}
                className="w-20 accent-emerald-600"
              />
            </label>
          </div>

          {/* WebGL Viewport + Fixed Non-Drifting Selected Organelle Badge */}
          <div className="p-2.5 bg-slate-50/40 dark:bg-[#0e1317]/40">
            <LabViewportFrame
              isDark={isDark}
              error={webglError}
              onRetry={() => {
                setWebglError(false);
                setRetryKey((k) => k + 1);
              }}
              className={isFullscreen ? 'h-[calc(100dvh-19rem)] min-h-[220px]' : 'h-[clamp(260px,46dvh,430px)] sm:h-[clamp(260px,64dvh,430px)]'}
              topLeft={
                labelMode === 'selected' && activeOrganelle ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-white shadow-sm backdrop-blur-sm">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeOrganelle.colorHex }}
                    />
                    <span className="truncate max-w-[200px] sm:max-w-[280px]">
                      {pickLocalized(activeOrganelle.name, lang).split('(')[0].trim()}
                    </span>
                  </div>
                ) : undefined
              }
              hint={L(lang, 'Sürükle: Döndür · Kaydır: Yakınlaştır', 'Drag: Orbit · Scroll: Zoom')}
              touchHint={L(lang, 'Sürükle: Döndür · İki parmak: Yakınlaştır · Dokun: Seç', 'Drag: Orbit · Pinch: Zoom · Tap: Select')}
            >
              <div
                ref={mountRef}
                className="w-full h-full cursor-grab active:cursor-grabbing"
              />
              {labelMode === 'all' && projectedLabels.length > 0 && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {projectedLabels.map((lbl) => {
                    const isSel = lbl.id === selectedOrgId;
                    return (
                      <div
                        key={lbl.id}
                        style={{ left: `${lbl.x}px`, top: `${lbl.y}px` }}
                        className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap border shadow-sm backdrop-blur-sm ${
                          isSel
                            ? 'bg-slate-900/90 text-white border-white/25 z-10'
                            : isDark
                              ? 'bg-slate-900/80 text-slate-200 border-slate-700'
                              : 'bg-white/90 text-slate-800 border-slate-300'
                        }`}
                      >
                        <span
                          className="inline-block w-2 h-2 rounded-full me-1.5"
                          style={{ backgroundColor: lbl.hex }}
                        />
                        {lbl.name.split('(')[0].split('+')[0].trim().slice(0, 26)}
                      </div>
                    );
                  })}
                </div>
              )}
            </LabViewportFrame>
          </div>

          {/* Cell Key Highlights Footer */}
          <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-300">
            {activeCell.keyHighlights.map((h, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {pickLocalized(h, lang)}
              </span>
            ))}
          </div>
        </div>

        {/* Right Panel: Organelle List w/ Hide/Isolate + 6-Field Inspector */}
        <div className="lg:col-span-5 min-w-0 p-3.5 sm:p-5 space-y-4 bg-white dark:bg-slate-950">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              {L(lang, 'Hücredeki Yapılar', 'Structures in Cell')} ({filteredOrganelles.length})
            </span>
            <button
              type="button"
              onClick={() => setIsolateSelected((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                isolateSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Crosshair className="w-3 h-3" />
              {L(lang, 'Seçiliyi İzole Et', 'Isolate Selected')}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filteredOrganelles.map((org) => {
              const active = org.id === activeOrganelle?.id;
              const isHidden = Boolean(hiddenMap[org.id]);
              return (
                <div
                  key={org.id}
                  className={`inline-flex items-center rounded-lg border text-xs transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                  } ${isHidden ? 'opacity-45' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedOrgId(org.id)}
                    className="px-2.5 py-1.5 inline-flex items-center gap-1.5"
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: org.colorHex }} />
                    <span>{pickLocalized(org.name, lang).split('(')[0].trim()}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleHideOrganelle(org.id)}
                    aria-label={isHidden ? 'Show organelle' : 'Hide organelle'}
                    className="pe-2 ps-1 py-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-white"
                  >
                    {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </button>
                </div>
              );
            })}
          </div>

          {activeOrganelle && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 p-4 space-y-3">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: activeOrganelle.colorHex }} />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {pickLocalized(activeOrganelle.name, lang)}
                  </h4>
                </div>
                <div className="text-xs font-mono italic text-slate-500 mt-0.5">{activeOrganelle.latinName}</div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                    {L(lang, 'Yapısal Özellikler', 'Structure')}
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-0.5">
                    {pickLocalized(activeOrganelle.structure, lang)}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-sky-700 dark:text-sky-400 font-semibold">
                    {L(lang, 'Biyolojik Görev', 'Primary Function')}
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-0.5">
                    {pickLocalized(activeOrganelle.function, lang)}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400 font-semibold">
                    {L(lang, 'Bulunduğu Hücre Tipleri', 'Distribution Across Life')}
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed mt-0.5">
                    {pickLocalized(activeOrganelle.presentIn, lang)}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="font-mono text-[10px] uppercase text-slate-500">
                      {L(lang, 'Mikroskopi & Boyut', 'Microscopy & Scale')}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">
                      {pickLocalized(activeOrganelle.microscopy, lang)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5">
                    <div className="font-mono text-[10px] uppercase text-slate-500">
                      {L(lang, 'Diğer Organellerle İlişki', 'Organelle Interactions')}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-snug">
                      {pickLocalized(activeOrganelle.relationships, lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return isFullscreen && typeof document !== 'undefined'
    ? createPortal(content, document.body)
    : content;
};
