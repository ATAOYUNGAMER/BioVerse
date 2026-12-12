import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { locText, useTranslationStoreSnapshot } from '../i18n/translationStore';
import type { Atom3D, MoleculeEntry } from '../types/bioverse';

const ELEMENT_STYLE: Record<
  Atom3D['element'],
  { color: number; hex: string; radius: number; atomicNumber: number; nameTr: string; nameEn: string; nameFa: string; nameAr: string }
> = {
  H: { color: 0xf1f5f9, hex: '#f1f5f9', radius: 0.24, atomicNumber: 1, nameTr: 'Hidrojen (H)', nameEn: 'Hydrogen (H)', nameFa: 'هیدروژن (H)', nameAr: 'هيدروجين (H)' },
  C: { color: 0x334155, hex: '#334155', radius: 0.38, atomicNumber: 6, nameTr: 'Karbon (C)', nameEn: 'Carbon (C)', nameFa: 'کربن (C)', nameAr: 'كربون (C)' },
  N: { color: 0x2563eb, hex: '#2563eb', radius: 0.36, atomicNumber: 7, nameTr: 'Azot (N)', nameEn: 'Nitrogen (N)', nameFa: 'نیتروژن (N)', nameAr: 'نيتروجين (N)' },
  O: { color: 0xdc2626, hex: '#dc2626', radius: 0.36, atomicNumber: 8, nameTr: 'Oksijen (O)', nameEn: 'Oxygen (O)', nameFa: 'اکسیژن (O)', nameAr: 'أكسجين (O)' },
  P: { color: 0xea580c, hex: '#ea580c', radius: 0.43, atomicNumber: 15, nameTr: 'Fosfor (P)', nameEn: 'Phosphorus (P)', nameFa: 'فسفر (P)', nameAr: 'فسفور (P)' },
  S: { color: 0xeab308, hex: '#eab308', radius: 0.42, atomicNumber: 16, nameTr: 'Kükürt (S)', nameEn: 'Sulfur (S)', nameFa: 'گوگرد (S)', nameAr: 'كبريت (S)' },
  Na: { color: 0x7c3aed, hex: '#7c3aed', radius: 0.44, atomicNumber: 11, nameTr: 'Sodyum (Na⁺)', nameEn: 'Sodium (Na⁺)', nameFa: 'سدیم (Na⁺)', nameAr: 'صوديوم (Na⁺)' },
  Cl: { color: 0x16a34a, hex: '#16a34a', radius: 0.48, atomicNumber: 17, nameTr: 'Klor (Cl⁻)', nameEn: 'Chlorine (Cl⁻)', nameFa: 'کلر (Cl⁻)', nameAr: 'كلور (Cl⁻)' },
  Mg: { color: 0x059669, hex: '#059669', radius: 0.44, atomicNumber: 12, nameTr: 'Magnezyum (Mg²⁺)', nameEn: 'Magnesium (Mg²⁺)', nameFa: 'منیزیم (Mg²⁺)', nameAr: 'مغنيسيوم (Mg²⁺)' },
  Fe: { color: 0xb91c1c, hex: '#b91c1c', radius: 0.46, atomicNumber: 26, nameTr: 'Demir (Fe²⁺)', nameEn: 'Iron (Fe²⁺)', nameFa: 'آهن (Fe²⁺)', nameAr: 'حديد (Fe²⁺)' },
};

interface Molecule3DViewerProps {
  molecule: MoleculeEntry;
  lang: string;
  isDark: boolean;
  rotateHint: string;
  clickHint: string;
}

export const Molecule3DViewer: React.FC<Molecule3DViewerProps> = ({
  molecule,
  lang,
  isDark,
  rotateHint,
  clickHint,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);

  const [selectedAtom, setSelectedAtom] = useState<Atom3D | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    setSelectedAtom(null);
  }, [molecule.id]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    const gl = renderer.getContext();
    const rendererInfo = gl ? String(gl.getParameter(gl.RENDERER) || '') : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererInfo);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 380);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? 0x0b1220 : 0xf1f5f9);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 640) / (container.clientHeight || 380),
      0.1,
      100
    );
    camera.position.set(0, 1.4, molecule.model3D.mode === 'dna-helix' ? 10 : 6.2);
    cameraRef.current = camera;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.7);
    fillLight.position.set(-5, -3, 4);
    scene.add(fillLight);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x334155, 0.65));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.4;
    controls.maxDistance = 18;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controlsRef.current = controls;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const clickableMeshes: THREE.Mesh[] = [];
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    const sphereSegments = isSoftwareGl ? 16 : 28;
    const cylSegments = isSoftwareGl ? 10 : 16;

    const addCylinderBond = (p1: THREE.Vector3, p2: THREE.Vector3, radius: number, color: number) => {
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const len = dir.length();
      if (len < 0.001) return;
      const geo = new THREE.CylinderGeometry(radius, radius, len, cylSegments);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15 });
      disposableGeometries.push(geo);
      disposableMaterials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      rootGroup.add(mesh);
    };

    if (molecule.model3D.mode === 'dna-helix') {
      const pairs = 14;
      const helixRadius = 1.45;
      const rise = 0.42;
      const twist = 0.48;
      const pairColors = [
        {
          a: 0x2563eb,
          b: 0xea580c,
          la: locText(lang, 'Adenin (A)', 'Adenine (A)', 'آدنین (A)', 'أدينين (A)'),
          lb: locText(lang, 'Timin (T)', 'Thymine (T)', 'تیمین (T)', 'ثايمين (T)'),
        },
        {
          a: 0x16a34a,
          b: 0xdc2626,
          la: locText(lang, 'Guanin (G)', 'Guanine (G)', 'گوانین (G)', 'غوانين (G)'),
          lb: locText(lang, 'Sitozin (C)', 'Cytosine (C)', 'سیتوزین (C)', 'سايتوسين (C)'),
        },
      ];

      let prevP1: THREE.Vector3 | null = null;
      let prevP2: THREE.Vector3 | null = null;
      const phosphateLabel = locText(lang, 'Fosfat Grubu', 'Phosphate Group', 'گروه فسفات', 'مجموعة فوسفات');

      for (let i = 0; i < pairs; i++) {
        const angle = i * twist;
        const y = (i - (pairs - 1) / 2) * rise;
        const p1 = new THREE.Vector3(Math.cos(angle) * helixRadius, y, Math.sin(angle) * helixRadius);
        const p2 = new THREE.Vector3(
          Math.cos(angle + Math.PI) * helixRadius,
          y,
          Math.sin(angle + Math.PI) * helixRadius
        );

        const geo = new THREE.SphereGeometry(0.18, sphereSegments, sphereSegments);
        const phosMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.25, metalness: 0.2 });
        disposableGeometries.push(geo);
        disposableMaterials.push(phosMat);

        const m1 = new THREE.Mesh(geo, phosMat);
        m1.position.copy(p1);
        m1.userData = {
          atom: { id: `dna-p1-${i}`, element: 'P', x: p1.x, y: p1.y, z: p1.z, label: `${phosphateLabel} (5'→3') #${i + 1}` } as Atom3D,
        };
        const m2 = new THREE.Mesh(geo, phosMat);
        m2.position.copy(p2);
        m2.userData = {
          atom: { id: `dna-p2-${i}`, element: 'P', x: p2.x, y: p2.y, z: p2.z, label: `${phosphateLabel} (3'→5') #${i + 1}` } as Atom3D,
        };
        rootGroup.add(m1, m2);
        clickableMeshes.push(m1, m2);

        if (prevP1) addCylinderBond(prevP1, p1, 0.06, 0x94a3b8);
        if (prevP2) addCylinderBond(prevP2, p2, 0.06, 0x94a3b8);
        prevP1 = p1;
        prevP2 = p2;

        const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const pairInfo = pairColors[i % 2];
        addCylinderBond(p1, mid, 0.055, pairInfo.a);
        addCylinderBond(mid, p2, 0.055, pairInfo.b);

        const baseGeo = new THREE.SphereGeometry(0.14, sphereSegments, sphereSegments);
        const matA = new THREE.MeshStandardMaterial({ color: pairInfo.a, roughness: 0.3 });
        const matB = new THREE.MeshStandardMaterial({ color: pairInfo.b, roughness: 0.3 });
        disposableGeometries.push(baseGeo);
        disposableMaterials.push(matA, matB);

        const bA = new THREE.Mesh(baseGeo, matA);
        bA.position.lerpVectors(p1, mid, 0.58);
        bA.userData = {
          atom: { id: `dna-ba-${i}`, element: 'N', x: bA.position.x, y: bA.position.y, z: bA.position.z, label: pairInfo.la } as Atom3D,
        };
        const bB = new THREE.Mesh(baseGeo, matB);
        bB.position.lerpVectors(mid, p2, 0.42);
        bB.userData = {
          atom: { id: `dna-bb-${i}`, element: 'N', x: bB.position.x, y: bB.position.y, z: bB.position.z, label: pairInfo.lb } as Atom3D,
        };
        rootGroup.add(bA, bB);
        clickableMeshes.push(bA, bB);
      }
    } else {
      const atomMap = new Map<string, THREE.Vector3>();
      const center = new THREE.Vector3();
      molecule.model3D.atoms.forEach((a) => {
        const v = new THREE.Vector3(a.x, a.y, a.z);
        atomMap.set(a.id, v);
        center.add(v);
      });
      if (molecule.model3D.atoms.length > 0) {
        center.divideScalar(molecule.model3D.atoms.length);
      }

      for (const atom of molecule.model3D.atoms) {
        const style = ELEMENT_STYLE[atom.element] ?? ELEMENT_STYLE.C;
        const pos = atomMap.get(atom.id)!.clone().sub(center);
        atomMap.set(atom.id, pos);

        const geo = new THREE.SphereGeometry(style.radius, sphereSegments, sphereSegments);
        const mat = new THREE.MeshStandardMaterial({
          color: style.color,
          roughness: 0.25,
          metalness: 0.12,
        });
        disposableGeometries.push(geo);
        disposableMaterials.push(mat);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(pos);
        mesh.userData = { atom };
        rootGroup.add(mesh);
        clickableMeshes.push(mesh);
      }

      for (const bond of molecule.model3D.bonds) {
        const p1 = atomMap.get(bond.from);
        const p2 = atomMap.get(bond.to);
        if (!p1 || !p2) continue;

        if (bond.order === 2) {
          const offset = new THREE.Vector3(0, 0.08, 0.08);
          addCylinderBond(p1.clone().add(offset), p2.clone().add(offset), 0.055, 0x94a3b8);
          addCylinderBond(p1.clone().sub(offset), p2.clone().sub(offset), 0.055, 0x94a3b8);
        } else {
          addCylinderBond(p1, p2, 0.075, 0x94a3b8);
        }
      }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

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
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const atom = hits[0].object.userData?.atom as Atom3D | undefined;
        if (atom) {
          setSelectedAtom(atom);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let animId = 0;
    let running = true;
    const renderFrame = () => {
      if (!running) return;
      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
      if (autoRotateRef.current || controls.enableDamping) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    requestRenderRef.current = () => {
      renderer.render(scene, camera);
    };

    controls.addEventListener('change', () => {
      renderer.render(scene, camera);
    });

    renderFrame();

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    ro.observe(container);

    return () => {
      running = false;
      cancelAnimationFrame(animId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      requestRenderRef.current = null;
    };
  }, [molecule, isDark, lang]);

  const handleZoom = (factor: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const dir = cam.position.clone().sub(ctrl.target).multiplyScalar(factor);
    cam.position.copy(ctrl.target).add(dir);
    ctrl.update();
    requestRenderRef.current?.();
  };

  const handleReset = () => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    ctrl.target.set(0, 0, 0);
    cam.position.set(0, 1.4, molecule.model3D.mode === 'dna-helix' ? 10 : 6.2);
    ctrl.update();
    setSelectedAtom(null);
    requestRenderRef.current?.();
  };

  useTranslationStoreSnapshot();

  const getElementName = (el: Atom3D['element']) => {
    const info = ELEMENT_STYLE[el] ?? ELEMENT_STYLE.C;
    return locText(lang, info.nameTr, info.nameEn, info.nameFa, info.nameAr);
  };

  const manualLabel = locText(lang, 'Manuel', 'Manual', 'دستی', 'يدوي');
  const zoomInLabel = locText(lang, 'Yakınlaştır', 'Zoom in', 'بزرگ‌نمایی', 'تكبير');
  const zoomOutLabel = locText(lang, 'Uzaklaştır', 'Zoom out', 'کوچک‌نمایی', 'تصغير');
  const resetCamLabel = locText(lang, 'Kamerayı sıfırla', 'Reset camera', 'بازنشانی دوربین', 'إعادة ضبط الكاميرا');

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            3D WebGL · {molecule.formula}
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{rotateHint}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            {autoRotate ? '360°' : manualLabel}
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.8)}
            aria-label={zoomInLabel}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.25)}
            aria-label={zoomOutLabel}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={resetCamLabel}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {webglError ? (
        <div className="h-[360px] flex flex-col items-center justify-center p-6 text-center bg-slate-100 dark:bg-slate-900">
          <p className="text-lg font-mono font-semibold text-slate-800 dark:text-slate-100">{molecule.formula}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md">{molecule.atomComposition}</p>
        </div>
      ) : (
        <div ref={mountRef} className="w-full h-[360px] cursor-grab active:cursor-grabbing" />
      )}

      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-wrap items-center justify-between gap-3">
        {selectedAtom ? (
          <div className="flex items-center gap-3 text-sm">
            <span
              className="inline-block w-3.5 h-3.5 rounded-full border border-slate-400"
              style={{ backgroundColor: (ELEMENT_STYLE[selectedAtom.element] ?? ELEMENT_STYLE.C).hex }}
            />
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {getElementName(selectedAtom.element)}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Z = {(ELEMENT_STYLE[selectedAtom.element] ?? ELEMENT_STYLE.C).atomicNumber}
            </span>
            {selectedAtom.label && (
              <span className="text-xs text-sky-700 dark:text-sky-300 font-medium">· {selectedAtom.label}</span>
            )}
          </div>
        ) : (
          <span className="text-xs text-slate-500 dark:text-slate-400">{clickHint}</span>
        )}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          {Array.from(new Set(molecule.model3D.atoms.map((a) => a.element))).map((el) => {
            const st = ELEMENT_STYLE[el] ?? ELEMENT_STYLE.C;
            return (
              <span key={el} className="inline-flex items-center gap-1.5 font-mono">
                <span className="w-2.5 h-2.5 rounded-full border border-slate-400/60" style={{ backgroundColor: st.hex }} />
                {el}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
