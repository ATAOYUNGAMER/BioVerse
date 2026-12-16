import * as THREE from 'three';

type TrackFn = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(item: T) => T;

/**
 * Generates a procedural cerebral cortex bump/albedo texture with realistic
 * gyri (ridges) and sulci (grooves) so the brain looks organic rather than smooth.
 */
export function createBrainSurfaceTextures(track: TrackFn): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    cCtx.fillStyle = '#d4a39e';
    cCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#b0b0b0';
    bCtx.fillRect(0, 0, size, size);

    // Draw winding sulci grooves
    let s = 1337;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    for (let i = 0; i < 42; i += 1) {
      let x = rand() * size;
      let y = rand() * size;
      let angle = rand() * Math.PI * 2;
      cCtx.beginPath();
      bCtx.beginPath();
      cCtx.moveTo(x, y);
      bCtx.moveTo(x, y);
      for (let step = 0; step < 8; step += 1) {
        angle += (rand() - 0.5) * 1.4;
        x += Math.cos(angle) * 14;
        y += Math.sin(angle) * 14;
        cCtx.lineTo(x, y);
        bCtx.lineTo(x, y);
      }
      cCtx.strokeStyle = 'rgba(138, 72, 74, 0.55)';
      cCtx.lineWidth = 4.2;
      cCtx.lineCap = 'round';
      cCtx.lineJoin = 'round';
      cCtx.stroke();

      bCtx.strokeStyle = 'rgba(32, 32, 32, 0.78)';
      bCtx.lineWidth = 5.0;
      bCtx.lineCap = 'round';
      bCtx.lineJoin = 'round';
      bCtx.stroke();
    }
  }

  const map = track(new THREE.CanvasTexture(colorCanvas));
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.repeat.set(2, 2);

  const bumpMap = track(new THREE.CanvasTexture(bumpCanvas));
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

/**
 * Generates subtle striated muscle / vascular tissue texture for heart and organs.
 */
export function createVascularTissueTexture(track: TrackFn): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    let s = 7919;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    // Fine muscle fiber striations
    for (let y = 0; y < size; y += 3) {
      const v = Math.round(118 + rand() * 32);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.33, y + (rand() - 0.5) * 4, size * 0.66, y + (rand() - 0.5) * 4, size, y);
      ctx.stroke();
    }
  }
  const tex = track(new THREE.CanvasTexture(canvas));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Sculpted anatomical human body shell (translucent BioDigital-style silhouette)
 * with internal ribcage, sternum, spine, and pelvic girdle for anatomical grounding.
 */
export function buildAnatomicalBodyShell(
  parent: THREE.Group,
  isDark: boolean,
  track: TrackFn,
): void {
  const shellMat = track(
    new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x64748b : 0x94a3b8,
      transparent: true,
      opacity: isDark ? 0.14 : 0.16,
      roughness: 0.35,
      metalness: 0.02,
      clearcoat: 0.25,
      side: THREE.FrontSide,
      depthWrite: false,
    }),
  );

  // Sculpted torso profile (pelvis -> waist -> ribcage -> shoulders -> neck)
  const torsoProfile: Array<[number, number, number]> = [
    // [y, rx, rz]
    [0.32, 0.44, 0.28], // Pelvis base
    [0.65, 0.49, 0.30], // Hip
    [1.05, 0.42, 0.26], // Waist
    [1.45, 0.47, 0.29], // Lower ribs
    [1.90, 0.56, 0.33], // Chest
    [2.32, 0.60, 0.31], // Upper chest
    [2.56, 0.56, 0.25], // Shoulders taper
    [2.72, 0.21, 0.18], // Neck base
    [2.96, 0.16, 0.15], // Upper neck
  ];

  const radialSegs = 32;
  const rings = torsoProfile.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r < rings; r += 1) {
    const [y, rx, rz] = torsoProfile[r];
    const v = r / (rings - 1);
    for (let s = 0; s <= radialSegs; s += 1) {
      const u = s / radialSegs;
      const theta = u * Math.PI * 2;
      // Slight pectoral / spinal contour modulation
      const frontBulge = Math.sin(theta) > 0 && r >= 4 && r <= 6 ? 1.06 : 1.0;
      const x = Math.cos(theta) * rx;
      const z = Math.sin(theta) * rz * frontBulge;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = radialSegs + 1;
  for (let r = 0; r < rings - 1; r += 1) {
    for (let s = 0; s < radialSegs; s += 1) {
      const a = r * stride + s;
      const b = a + stride;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const torsoGeo = track(new THREE.BufferGeometry());
  torsoGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  torsoGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  torsoGeo.setIndex(indices);
  torsoGeo.computeVertexNormals();
  const torsoMesh = new THREE.Mesh(torsoGeo, shellMat);
  torsoMesh.renderOrder = 5;
  parent.add(torsoMesh);

  // Sculpted Cranium + Jawline
  const craniumGeo = track(new THREE.SphereGeometry(0.38, 32, 28));
  craniumGeo.scale(0.86, 1.06, 0.98);
  const cranium = new THREE.Mesh(craniumGeo, shellMat);
  cranium.position.set(0, 3.30, 0.02);
  cranium.renderOrder = 5;
  parent.add(cranium);

  const jawGeo = track(new THREE.SphereGeometry(0.24, 24, 20));
  jawGeo.scale(0.82, 0.95, 0.9);
  const jaw = new THREE.Mesh(jawGeo, shellMat);
  jaw.position.set(0, 3.04, 0.08);
  jaw.renderOrder = 5;
  parent.add(jaw);

  // Tapered Upper & Lower Limbs (Shoulder -> Elbow -> Forearm; Hip -> Thigh -> Shin)
  const addLimbSegment = (
    rTop: number,
    rBot: number,
    len: number,
    pos: [number, number, number],
    rotZ: number,
    rotX = 0,
  ) => {
    const geo = track(new THREE.CylinderGeometry(rTop, rBot, len, 18));
    const m = new THREE.Mesh(geo, shellMat);
    m.position.set(...pos);
    m.rotation.set(rotX, 0, rotZ);
    m.renderOrder = 5;
    parent.add(m);
  };

  // Arms (left & right upper arm + forearm)
  [-1, 1].forEach((side) => {
    addLimbSegment(0.14, 0.11, 0.88, [side * 0.68, 2.10, -0.02], side * -0.18);
    addLimbSegment(0.105, 0.075, 0.82, [side * 0.81, 1.32, 0.06], side * -0.08, -0.15);
    // Thighs & Shins
    addLimbSegment(0.21, 0.15, 1.10, [side * 0.24, -0.16, 0], side * 0.04);
    addLimbSegment(0.145, 0.095, 1.05, [side * 0.22, -1.16, -0.02], 0);
  });

  // Subtle internal skeleton reference (Spine, Ribcage, Pelvis) so organs sit in real anatomical context
  const boneMat = track(
    new THREE.MeshStandardMaterial({
      color: isDark ? 0xcbd5e1 : 0x94a3b8,
      transparent: true,
      opacity: isDark ? 0.24 : 0.28,
      roughness: 0.6,
      depthWrite: false,
    }),
  );

  // Vertebral column (cervical to lumbar)
  const vertebraGeo = track(new THREE.CylinderGeometry(0.065, 0.075, 0.085, 12));
  for (let i = 0; i < 18; i += 1) {
    const y = 0.72 + i * 0.125;
    const zCurve = Math.sin((i / 17) * Math.PI * 1.4) * 0.05 - 0.16;
    const v = new THREE.Mesh(vertebraGeo, boneMat);
    v.position.set(0, y, zCurve);
    parent.add(v);
  }

  // Sternum (breastbone)
  const sternumGeo = track(new THREE.CapsuleGeometry(0.038, 0.56, 6, 12));
  const sternum = new THREE.Mesh(sternumGeo, boneMat);
  sternum.position.set(0, 2.02, 0.27);
  parent.add(sternum);

  // Ribcage arches (8 pairs of curved ribs wrapping from spine toward sternum)
  for (let i = 0; i < 8; i += 1) {
    const t = i / 7;
    const y = 1.56 + t * 0.84;
    const width = 0.42 + Math.sin(t * Math.PI * 0.88) * 0.12;
    const depth = 0.22 + Math.sin(t * Math.PI * 0.85) * 0.07;
    [-1, 1].forEach((side) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.05, y + 0.04, -0.15),
        new THREE.Vector3(side * width * 0.85, y + 0.01, -0.05),
        new THREE.Vector3(side * width, y - 0.04, 0.10),
        new THREE.Vector3(side * (i < 6 ? 0.06 : 0.22), y - 0.08, depth),
      ]);
      const ribGeo = track(new THREE.TubeGeometry(curve, 16, 0.018, 6, false));
      const rib = new THREE.Mesh(ribGeo, boneMat);
      parent.add(rib);
    });
  }
}

/**
 * Variable-radius tube geometry helper for J-shaped stomach, aorta, and GI tract.
 */
function createVariableTube(
  curve: THREE.Curve<THREE.Vector3>,
  segments: number,
  radialSegments: number,
  radiusFn: (t: number) => number,
  track: TrackFn,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = radiusFn(t);

    for (let j = 0; j <= radialSegments; j += 1) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);
      const vx = p.x + r * (cos * N.x + sin * B.x);
      const vy = p.y + r * (cos * N.y + sin * B.y);
      const vz = p.z + r * (cos * N.z + sin * B.z);
      positions.push(vx, vy, vz);
      uvs.push(t, j / radialSegments);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < segments; i += 1) {
    for (let j = 0; j < radialSegments; j += 1) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = track(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds high-detail, multi-part anatomical organ groups with vascular details,
 * lobes, fissures, and sculpted organic curvature.
 */
export function buildRealisticOrganGroup(
  organId: string,
  organPosition: [number, number, number],
  organScale: [number, number, number],
  primaryMat: THREE.MeshPhysicalMaterial,
  brainTextures: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture },
  vascularBump: THREE.CanvasTexture,
  track: TrackFn,
  organMeshesOut: THREE.Mesh[],
): THREE.Group {
  const group = new THREE.Group();
  group.position.set(...organPosition);
  group.scale.set(...organScale);
  group.userData.organId = organId;

  const addMesh = (
    geometry: THREE.BufferGeometry,
    mat: THREE.Material,
    position: [number, number, number] = [0, 0, 0],
    scale: [number, number, number] = [1, 1, 1],
    rotation: [number, number, number] = [0, 0, 0],
  ) => {
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.organId = organId;
    group.add(mesh);
    organMeshesOut.push(mesh);
    return mesh;
  };

  const arteryMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xb91c1c,
      roughness: 0.34,
      clearcoat: 0.28,
      bumpMap: vascularBump,
      bumpScale: 0.015,
    }),
  );
  const veinMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      roughness: 0.36,
      clearcoat: 0.25,
    }),
  );
  const airwayMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xd6d3d1,
      roughness: 0.45,
      clearcoat: 0.15,
    }),
  );

  if (organId === 'brain') {
    const cortexMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe2b4ae,
        map: brainTextures.map,
        bumpMap: brainTextures.bumpMap,
        bumpScale: 0.065,
        roughness: 0.42,
        clearcoat: 0.32,
        clearcoatRoughness: 0.24,
      }),
    );

    // Sculpted left & right cerebral hemispheres with gyri vertex displacement
    [-1, 1].forEach((side) => {
      const hemiGeo = track(new THREE.SphereGeometry(0.56, 36, 28));
      const pos = hemiGeo.getAttribute('position');
      for (let i = 0; i < pos.count; i += 1) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        // Flatten medial longitudinal fissure
        if (side < 0 && x > 0.08) x *= 0.25;
        if (side > 0 && x < -0.08) x *= 0.25;
        // Temporal lobe bulge & frontal taper
        if (y < 0 && z > -0.1) y *= 0.78;
        const ripple = Math.sin(x * 16 + y * 14) * Math.cos(z * 16) * 0.022;
        pos.setXYZ(i, x * 0.92 + ripple, y * 0.88 + ripple, z * 1.15 + ripple);
      }
      hemiGeo.computeVertexNormals();
      addMesh(hemiGeo, cortexMat, [side * 0.31, 0.10, 0]);
    });

    // Cerebellum (bilobed posterior inferior)
    const cerebMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc58e8b,
        bumpMap: vascularBump,
        bumpScale: 0.04,
        roughness: 0.48,
        clearcoat: 0.22,
      }),
    );
    [-1, 1].forEach((side) => {
      addMesh(track(new THREE.SphereGeometry(0.24, 24, 20)), cerebMat, [side * 0.22, -0.36, -0.26], [1.1, 0.72, 0.88]);
    });
    // Pons & Brainstem
    addMesh(track(new THREE.SphereGeometry(0.16, 18, 16)), airwayMat, [0, -0.34, 0.02], [1, 0.85, 0.95]);
    addMesh(track(new THREE.CapsuleGeometry(0.10, 0.36, 8, 16)), airwayMat, [0, -0.62, -0.02], [1, 1, 1], [0.15, 0, 0]);
  } else if (organId === 'lungs') {
    const lungMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc98891,
        bumpMap: vascularBump,
        bumpScale: 0.028,
        roughness: 0.42,
        clearcoat: 0.28,
        clearcoatRoughness: 0.28,
      }),
    );

    // Sculpted conical lungs (right = slightly wider 3 lobes, left = cardiac notch)
    [-1, 1].forEach((side) => {
      const lungGeo = track(new THREE.SphereGeometry(0.68, 32, 26));
      const pos = lungGeo.getAttribute('position');
      for (let i = 0; i < pos.count; i += 1) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        // Taper toward apex (top), widen & flatten at diaphragmatic base (bottom)
        const apexFactor = 1 - (y + 0.68) * 0.28;
        x *= 0.62 * Math.max(0.45, apexFactor);
        z *= 0.65 * Math.max(0.5, apexFactor);
        if (y < -0.42) y = -0.42 + (y + 0.42) * 0.25;
        // Medial flattening + cardiac notch on left lung (side === 1 in viewer's right / anatomical left)
        if (side < 0 && x > 0.08) x *= 0.45;
        if (side > 0 && x < -0.08) {
          x *= 0.45;
          if (y < 0.05 && y > -0.4) x -= 0.14;
        }
        pos.setXYZ(i, x, y * 1.15, z);
      }
      lungGeo.computeVertexNormals();
      addMesh(lungGeo, lungMat, [side * 0.46, -0.04, 0]);
    });

    // Trachea with cartilaginous C-rings + primary bronchi
    addMesh(track(new THREE.CylinderGeometry(0.095, 0.105, 0.72, 16)), airwayMat, [0, 0.86, 0.02]);
    for (let r = 0; r < 7; r += 1) {
      addMesh(
        track(new THREE.TorusGeometry(0.102, 0.016, 8, 20)),
        airwayMat,
        [0, 0.56 + r * 0.09, 0.02],
        [1, 1, 1],
        [Math.PI / 2, 0, 0],
      );
    }
    [-1, 1].forEach((side) => {
      const bronchus = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.52, 0.02),
        new THREE.Vector3(side * 0.24, 0.36, 0.0),
        new THREE.Vector3(side * 0.42, 0.22, -0.02),
      ]);
      addMesh(track(new THREE.TubeGeometry(bronchus, 14, 0.055, 10, false)), airwayMat);
    });
  } else if (organId === 'heart') {
    const myocardiumMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xa62c2b,
        bumpMap: vascularBump,
        bumpScale: 0.032,
        roughness: 0.32,
        clearcoat: 0.38,
        clearcoatRoughness: 0.2,
      }),
    );

    // Sculpted asymmetric ventricles tilted toward left apex
    const heartGeo = track(new THREE.SphereGeometry(0.68, 36, 28));
    const pos = heartGeo.getAttribute('position');
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      // Taper downward into cardiac apex pointing left-anterior
      const t = (0.68 - y) / 1.36;
      const taper = 1 - Math.pow(t, 1.5) * 0.58;
      x = x * taper + t * 0.22;
      z = z * 0.82 * taper + t * 0.08;
      pos.setXYZ(i, x, y * 1.05, z);
    }
    heartGeo.computeVertexNormals();
    addMesh(heartGeo, myocardiumMat, [0, -0.05, 0]);

    // Right & Left Atria
    addMesh(track(new THREE.SphereGeometry(0.30, 20, 18)), myocardiumMat, [-0.34, 0.42, 0.04], [0.9, 0.85, 0.85]);
    addMesh(track(new THREE.SphereGeometry(0.28, 20, 18)), myocardiumMat, [0.24, 0.44, -0.08], [0.95, 0.82, 0.85]);

    // Aortic Arch + Ascending/Descending branches
    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.26, 0.06),
      new THREE.Vector3(-0.08, 0.66, 0.08),
      new THREE.Vector3(0.06, 0.86, -0.02),
      new THREE.Vector3(0.22, 0.68, -0.18),
      new THREE.Vector3(0.22, 0.15, -0.26),
    ]);
    addMesh(track(new THREE.TubeGeometry(aortaCurve, 28, 0.125, 14, false)), arteryMat);

    // Superior Vena Cava & Pulmonary Artery
    addMesh(track(new THREE.CylinderGeometry(0.095, 0.105, 0.56, 14)), veinMat, [-0.32, 0.72, -0.04]);
    const pulmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.06, 0.22, 0.18),
      new THREE.Vector3(0.06, 0.54, 0.14),
      new THREE.Vector3(0.32, 0.58, 0.0),
    ]);
    addMesh(track(new THREE.TubeGeometry(pulmCurve, 18, 0.09, 12, false)), veinMat);

    // Anterior Interventricular Coronary Artery (signature realistic heart detail)
    const ladCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.04, 0.34, 0.42),
      new THREE.Vector3(0.10, 0.10, 0.52),
      new THREE.Vector3(0.18, -0.20, 0.44),
      new THREE.Vector3(0.22, -0.48, 0.28),
    ]);
    addMesh(track(new THREE.TubeGeometry(ladCurve, 20, 0.024, 8, false)), arteryMat);
  } else if (organId === 'liver') {
    const liverMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x7a342e,
        bumpMap: vascularBump,
        bumpScale: 0.025,
        roughness: 0.32,
        clearcoat: 0.36,
        clearcoatRoughness: 0.22,
      }),
    );

    // Sculpted wedge-shaped liver (large right lobe + tapering left lobe)
    const liverGeo = track(new THREE.SphereGeometry(0.86, 36, 26));
    const pos = liverGeo.getAttribute('position');
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      // Wedge taper toward left side (positive x) and inferior margin
      const leftRatio = (x + 0.86) / 1.72;
      const yScale = 0.68 * (1 - leftRatio * 0.55);
      if (y < 0) y *= 0.55;
      pos.setXYZ(i, x * 1.18, y * yScale + 0.08 * (1 - leftRatio), z * 0.72);
    }
    liverGeo.computeVertexNormals();
    addMesh(liverGeo, liverMat);

    // Gallbladder tucked under right lobe
    const gallMat = track(
      new THREE.MeshPhysicalMaterial({ color: 0x3f7d47, roughness: 0.3, clearcoat: 0.35 }),
    );
    addMesh(track(new THREE.CapsuleGeometry(0.10, 0.22, 8, 14)), gallMat, [-0.36, -0.26, 0.26], [1, 1, 1], [0.4, 0, -0.3]);
  } else if (organId === 'stomach') {
    const stomachMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xc27c72,
        bumpMap: vascularBump,
        bumpScale: 0.03,
        roughness: 0.38,
        clearcoat: 0.28,
      }),
    );

    // J-shaped stomach body using variable-radius tube
    const jCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, 0.78, -0.04), // Esophagus entry
      new THREE.Vector3(-0.20, 0.42, 0.02),  // Cardia / Fundus
      new THREE.Vector3(-0.32, 0.02, 0.08),  // Greater curvature body
      new THREE.Vector3(-0.08, -0.34, 0.12), // Antrum
      new THREE.Vector3(0.32, -0.24, 0.06),  // Pylorus
      new THREE.Vector3(0.56, -0.02, -0.04), // Duodenum start
    ]);
    const jGeo = createVariableTube(
      jCurve,
      44,
      20,
      (t) => {
        if (t < 0.15) return 0.11;
        if (t < 0.58) return 0.14 + Math.sin(((t - 0.15) / 0.43) * Math.PI) * 0.28;
        return 0.16 * (1 - (t - 0.58) * 0.45);
      },
      track,
    );
    addMesh(jGeo, stomachMat);
  } else if (organId === 'kidneys') {
    const kidneyMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x8b3a3a,
        bumpMap: vascularBump,
        bumpScale: 0.025,
        roughness: 0.34,
        clearcoat: 0.32,
      }),
    );
    const adrenalMat = track(
      new THREE.MeshPhysicalMaterial({ color: 0xd9a05b, roughness: 0.42, clearcoat: 0.2 }),
    );

    // Bean-shaped kidneys with medial hilum indentation + adrenal caps + ureters + renal vessels
    [-1, 1].forEach((side) => {
      const kGeo = track(new THREE.SphereGeometry(0.42, 28, 22));
      const pos = kGeo.getAttribute('position');
      for (let i = 0; i < pos.count; i += 1) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        // Indent medial side (hilum)
        const medial = side < 0 ? x > 0 : x < 0;
        if (medial && Math.abs(y) < 0.22) {
          x -= side * 0.12 * (1 - Math.abs(y) / 0.22);
        }
        pos.setXYZ(i, x * 0.68, y * 1.15, z * 0.58);
      }
      kGeo.computeVertexNormals();
      addMesh(kGeo, kidneyMat, [side * 0.52, side < 0 ? 0.04 : -0.04, 0], [1, 1, 1], [0, 0, side * -0.12]);

      // Adrenal gland cap
      addMesh(track(new THREE.ConeGeometry(0.14, 0.18, 16)), adrenalMat, [side * 0.48, 0.50, 0]);

      // Ureter descending
      const ureterCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.36, -0.06, 0.02),
        new THREE.Vector3(side * 0.30, -0.50, 0.04),
        new THREE.Vector3(side * 0.22, -0.95, 0.06),
      ]);
      addMesh(track(new THREE.TubeGeometry(ureterCurve, 16, 0.032, 8, false)), airwayMat);

      // Renal artery & vein
      const vesselCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.04, -0.04),
        new THREE.Vector3(side * 0.22, 0.02, 0),
        new THREE.Vector3(side * 0.38, 0, 0),
      ]);
      addMesh(track(new THREE.TubeGeometry(vesselCurve, 10, 0.038, 8, false)), arteryMat);
      addMesh(track(new THREE.TubeGeometry(vesselCurve, 10, 0.036, 8, false)), veinMat, [0, -0.07, 0.04]);
    });
  } else {
    // Intestines: Haustrated Large Intestine (Colon frame) + Coiled Small Intestine
    const colonMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xb67b74,
        bumpMap: vascularBump,
        bumpScale: 0.035,
        roughness: 0.4,
        clearcoat: 0.26,
      }),
    );
    const smallMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xcf938b,
        bumpMap: vascularBump,
        bumpScale: 0.028,
        roughness: 0.38,
        clearcoat: 0.28,
      }),
    );

    const colonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, -0.45, 0.04), // Cecum
      new THREE.Vector3(-0.66, 0.28, 0.02),  // Ascending colon
      new THREE.Vector3(-0.35, 0.44, 0.14),  // Hepatic flexure
      new THREE.Vector3(0.02, 0.38, 0.22),   // Transverse colon
      new THREE.Vector3(0.56, 0.46, 0.08),   // Splenic flexure
      new THREE.Vector3(0.64, -0.28, 0.0),   // Descending colon
      new THREE.Vector3(0.28, -0.58, -0.04), // Sigmoid colon
      new THREE.Vector3(0.0, -0.78, -0.10),  // Rectum
    ]);
    // Haustra (segmented pouches along the colon)
    const colonGeo = createVariableTube(
      colonCurve,
      72,
      16,
      (t) => 0.115 + Math.sin(t * Math.PI * 26) * 0.024,
      track,
    );
    addMesh(colonGeo, colonMat);

    // Coiled small intestine loops inside the colon frame
    const smallPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i += 1) {
      const t = i / 36;
      const x = Math.sin(t * Math.PI * 7) * 0.42 * (1 - t * 0.15);
      const y = 0.20 - t * 0.62 + Math.cos(t * Math.PI * 14) * 0.05;
      const z = 0.08 + Math.cos(t * Math.PI * 7) * 0.14;
      smallPoints.push(new THREE.Vector3(x, y, z));
    }
    const smallCurve = new THREE.CatmullRomCurve3(smallPoints);
    addMesh(track(new THREE.TubeGeometry(smallCurve, 80, 0.068, 12, false)), smallMat);
  }

  return group;
}
