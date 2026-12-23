import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { createLab3DFrame } from '../../utils/lab3DFrame';

export type MembraneModeId =
  | 'simple-diffusion'
  | 'facilitated-diffusion'
  | 'osmosis'
  | 'active-transport'
  | 'vesicle';

interface Grade9Membrane3DCanvasProps {
  mode: MembraneModeId;
  tonicity: 'hypotonic' | 'isotonic' | 'hypertonic';
  isDark: boolean;
}

export const Grade9Membrane3DCanvas: React.FC<Grade9Membrane3DCanvasProps> = ({
  mode,
  tonicity,
  isDark,
}) => {
  const { loc } = useBioverse();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<MembraneModeId>(mode);
  modeRef.current = mode;
  const tonicityRef = useRef(tonicity);
  tonicityRef.current = tonicity;

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const frame = createLab3DFrame({
      container,
      mount: container,
      isDark,
      alpha: false,
      enableShadows: false,
      exposure: 1.05,
      background: isDark ? 0x0b1220 : 0xf1f5f9,
      camera: { fov: 42, near: 0.1, far: 100, position: [0, 3.2, 9.4] },
      controls: {
        enableDamping: true,
        dampingFactor: 0.08,
        minDistance: 4.5,
        maxDistance: 16,
      },
      fallbackWidth: 640,
      fallbackHeight: 360,
      onContextLost: () => setWebglError(true),
      onContextRestored: () => setWebglError(false),
    });
    if (!frame) {
      setWebglError(true);
      return;
    }

    setWebglError(false);
    const { renderer, scene, camera, isSoftwareGl } = frame;
    const controls = frame.controls!;
    cameraRef.current = camera;
    controlsRef.current = controls;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    // Build Phospholipid Bilayer
    const membraneGroup = new THREE.Group();
    const headGeo = new THREE.SphereGeometry(0.18, isSoftwareGl ? 10 : 16, isSoftwareGl ? 8 : 12);
    const tailGeo = new THREE.CylinderGeometry(0.032, 0.028, 0.72, isSoftwareGl ? 6 : 10);
    const headMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.08 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.65 });

    for (let xi = -4.2; xi <= 4.2; xi += 0.48) {
      for (let zi = -1.6; zi <= 1.6; zi += 0.52) {
        // Leave gap around x ≈ 0 for transmembrane protein channel
        if (Math.abs(xi) < 0.75 && Math.abs(zi) < 0.75) continue;
        // Top leaflet
        const topHead = new THREE.Mesh(headGeo, headMat);
        topHead.position.set(xi, 1.05, zi);
        membraneGroup.add(topHead);
        const topTailL = new THREE.Mesh(tailGeo, tailMat);
        topTailL.position.set(xi - 0.06, 0.56, zi);
        topTailL.rotation.z = 0.06;
        membraneGroup.add(topTailL);
        const topTailR = new THREE.Mesh(tailGeo, tailMat);
        topTailR.position.set(xi + 0.06, 0.56, zi);
        topTailR.rotation.z = -0.06;
        membraneGroup.add(topTailR);

        // Bottom leaflet
        const botHead = new THREE.Mesh(headGeo, headMat);
        botHead.position.set(xi, -1.05, zi);
        membraneGroup.add(botHead);
        const botTailL = new THREE.Mesh(tailGeo, tailMat);
        botTailL.position.set(xi - 0.06, -0.56, zi);
        botTailL.rotation.z = -0.06;
        membraneGroup.add(botTailL);
        const botTailR = new THREE.Mesh(tailGeo, tailMat);
        botTailR.position.set(xi + 0.06, -0.56, zi);
        botTailR.rotation.z = 0.06;
        membraneGroup.add(botTailR);
      }
    }

    // Integral Channel / Carrier Protein at center
    const proteinMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4, metalness: 0.1 });
    const leftLobe = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.85, 6, 12), proteinMat);
    leftLobe.position.set(-0.34, 0, 0);
    membraneGroup.add(leftLobe);
    const rightLobe = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.85, 6, 12), proteinMat);
    rightLobe.position.set(0.34, 0, 0);
    membraneGroup.add(rightLobe);

    // Glycoprotein carbohydrate antenna on outer face
    const glycoMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.35 });
    for (let g = 0; g < 4; g++) {
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), glycoMat);
      bead.position.set(0.34 + g * 0.14, 1.4 + g * 0.22, 0.15);
      membraneGroup.add(bead);
    }

    scene.add(membraneGroup);

    // Animated Transport Particles
    const particleGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const particles: Array<{ mesh: THREE.Mesh; phase: number; laneX: number }> = [];
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.25 });
      const mesh = new THREE.Mesh(particleGeo, mat);
      scene.add(mesh);
      particles.push({ mesh, phase: i / 6, laneX: (i - 2.5) * 1.1 });
    }

    const animate = (_dt: number, _elapsed: number, now: number) => {
      const t = now * 0.00055;
      const curMode = modeRef.current;
      const curTonicity = tonicityRef.current;

      particles.forEach((p, idx) => {
        const mat = p.mesh.material as THREE.MeshStandardMaterial;
        const progress = (t + p.phase) % 1;

        if (curMode === 'simple-diffusion') {
          mat.color.setHex(0xf97316); // O2/CO2 orange
          p.mesh.scale.setScalar(0.95);
          p.mesh.position.set(p.laneX === 0 ? 1.8 : p.laneX, 2.2 - progress * 4.4, (idx % 2 === 0 ? 0.5 : -0.5));
        } else if (curMode === 'facilitated-diffusion') {
          mat.color.setHex(0x3b82f6); // Glucose blue through channel
          p.mesh.scale.setScalar(1.1);
          p.mesh.position.set(Math.sin(progress * Math.PI * 2) * 0.06, 2.2 - progress * 4.4, 0);
        } else if (curMode === 'osmosis') {
          mat.color.setHex(0x38bdf8); // H2O sky blue
          p.mesh.scale.setScalar(0.85);
          const dir = curTonicity === 'hypertonic' ? -1 : 1; // +1 into cell, -1 out of cell
          const yPos = curTonicity === 'isotonic'
            ? (idx % 2 === 0 ? 2.1 - progress * 4.2 : -2.1 + progress * 4.2)
            : dir * (2.2 - progress * 4.4);
          p.mesh.position.set(idx % 2 === 0 ? 0.04 : -0.04, yPos, 0.12);
        } else if (curMode === 'active-transport') {
          mat.color.setHex(0xeab308); // K+ / Na+ ATP powered upward/inward
          p.mesh.scale.setScalar(1.15);
          p.mesh.position.set(0, -2.1 + progress * 4.2, 0);
        } else {
          // Vesicle endo/exocytosis cluster
          mat.color.setHex(0xec4899);
          p.mesh.scale.setScalar(1.45);
          const angle = (idx / particles.length) * Math.PI * 2;
          p.mesh.position.set(
            2.1 + Math.cos(angle) * 0.35,
            2.1 - progress * 4.2 + Math.sin(angle) * 0.25,
            0.35,
          );
        }
      });

      controls.update();
    };
    frame.start(animate);

    return () => {
      envTarget.dispose();
      pmrem.dispose();
      headGeo.dispose();
      tailGeo.dispose();
      particleGeo.dispose();
      headMat.dispose();
      tailMat.dispose();
      proteinMat.dispose();
      glycoMat.dispose();
      particles.forEach((p) => (p.mesh.material as THREE.Material).dispose());
      frame.dispose();
    };
  }, [isDark]);

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 3.2, 9.4);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  if (webglError) {
    return (
      <div className="h-72 rounded-[1.5rem] border border-slate-900/[0.06] dark:border-white/10 bg-slate-900 text-slate-200 flex flex-col items-center justify-center gap-2 p-5 text-center text-xs leading-relaxed">
        <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
          {loc({ tr: '3D görünüm kullanılamıyor', en: '3D view unavailable' })}
        </span>
        {loc({
          tr: '3D WebGL ortamı bu cihazda başlatılamadı. Aşağıdaki etkileşimli ozmoz beherini kullanabilirsiniz.',
          en: 'The 3D WebGL view could not start on this device. You can use the interactive osmosis beaker below.',
        })}
      </div>
    );
  }

  return (
    <div className="relative rounded-[1.5rem] border border-slate-900/[0.06] dark:border-white/10 overflow-hidden bg-slate-950">
      <div ref={mountRef} data-testid="membrane-3d-canvas" className="w-full h-72 sm:h-80 cursor-grab active:cursor-grabbing" />
      <div className="absolute top-3 start-3 end-20 sm:end-auto pointer-events-none rounded-[1rem] bg-slate-900/85 border border-slate-700 px-3 py-1.5 text-[11px] leading-snug text-slate-100">
        <div><strong>Üst:</strong> Hücre Dışı · <strong>Orta:</strong> Fosfolipit Çift Tabaka & Kanal Protein</div>
        <div><strong>Alt:</strong> Sitoplazma (Glikoprotein antene dikkat et)</div>
      </div>
      <button
        type="button"
        onClick={resetCamera}
        aria-label="Kamerayı Sıfırla"
        className="absolute top-3 end-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900/85 border border-slate-700 text-[11px] font-semibold text-white hover:bg-slate-800"
      >
        <RotateCcw className="w-3.5 h-3.5" /> Sıfırla
      </button>
    </div>
  );
};
