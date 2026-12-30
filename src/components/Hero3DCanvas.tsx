import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Hero3DCanvasProps {
  exploded: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createUiSlabTexture(variant: 'web' | 'automation' | 'ledger'): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  ctx.clearRect(0, 0, size, size);

  // Base subtle frosted blue tint
  const grad = ctx.createLinearGradient(0, 0, size, size);
  if (variant === 'web') {
    grad.addColorStop(0, 'rgba(30, 58, 138, 0.28)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.14)');
  } else if (variant === 'automation') {
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
    grad.addColorStop(1, 'rgba(37, 99, 235, 0.22)');
  } else {
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.5)');
    grad.addColorStop(1, 'rgba(79, 70, 229, 0.22)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine architectural grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 32; i < size; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Border frame
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.58)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  if (variant === 'web') {
    // Minimal dashboard header + chart silhouette
    ctx.fillStyle = 'rgba(191, 219, 254, 0.42)';
    ctx.fillRect(46, 52, 160, 14);
    ctx.fillStyle = 'rgba(96, 165, 250, 0.72)';
    ctx.fillRect(408, 50, 56, 18);

    // Three clean KPI bars
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(46 + i * 144, 96, 128, 72);
      ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
      ctx.fillRect(62 + i * 144, 118, 62, 10);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.36)';
      ctx.fillRect(62 + i * 144, 138, 86, 7);
    }

    // Smooth rising trend line
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.92)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(48, 392);
    ctx.bezierCurveTo(150, 360, 210, 260, 310, 272);
    ctx.bezierCurveTo(375, 278, 412, 212, 464, 198);
    ctx.stroke();

    // Accent bar chart beneath
    const heights = [62, 86, 72, 110, 96, 134, 122, 154];
    heights.forEach((h, idx) => {
      ctx.fillStyle =
        idx === heights.length - 1
          ? 'rgba(59, 130, 246, 0.85)'
          : 'rgba(148, 163, 184, 0.3)';
      ctx.fillRect(52 + idx * 52, 446 - h, 34, h);
    });
  } else if (variant === 'automation') {
    // Node pipeline diagram
    const nodes = [
      { x: 96, y: 150 },
      { x: 256, y: 150 },
      { x: 416, y: 150 },
      { x: 176, y: 342 },
      { x: 336, y: 342 },
    ];
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.moveTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[3].x, nodes[3].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.stroke();

    nodes.forEach((node, idx) => {
      ctx.fillStyle = idx === 1 ? 'rgba(59, 130, 246, 0.85)' : 'rgba(226, 232, 240, 0.25)';
      ctx.fillRect(node.x - 42, node.y - 28, 84, 56);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.88)';
      ctx.lineWidth = 2;
      ctx.strokeRect(node.x - 42, node.y - 28, 84, 56);
    });
  } else {
    // Structured ledger rows
    for (let row = 0; row < 7; row++) {
      const y = 78 + row * 54;
      ctx.fillStyle = row === 0 ? 'rgba(59, 130, 246, 0.45)' : 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(46, y, size - 92, 34);
      ctx.fillStyle = 'rgba(191, 219, 254, 0.55)';
      ctx.fillRect(62, y + 12, 84, 10);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.42)';
      ctx.fillRect(184, y + 12, 130, 10);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.fillRect(388, y + 12, 58, 10);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      8,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.42)');
    grad.addColorStop(0.42, 'rgba(15, 23, 42, 0.55)');
    grad.addColorStop(1, 'rgba(6, 11, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function roundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export function Hero3DCanvas({ exploded, scrollProgressRef }: Hero3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const explodedRef = useRef(exploded);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b16, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 8.2);
    camera.lookAt(0, 0.1, 0);

    // Balanced studio 3-point lighting rig (warm key + cool hemisphere + cobalt rim)
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.6);
    keyLight.position.set(5.5, 7.5, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 2.4);
    rimLight.position.set(-5.2, 2.8, -4.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x38bdf8, 8, 12, 2);
    accentPoint.position.set(0, 0.4, 2.2);
    scene.add(accentPoint);

    // Root hero composite assembly
    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0.18, 0);
    scene.add(rootGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Shared geometries/materials tracker for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // 1. Contact shadow grounding disc beneath sculpture
    const shadowTex = createContactShadowTexture();
    shadowTex.anisotropy = maxAniso;
    textures.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.95;
    scene.add(shadowPlane);
    geometries.push(shadowGeo);
    materials.push(shadowMat);

    // 2. Central machined obsidian core monolith with brushed titanium chamfered collar
    const coreShape = roundedRectShape(1.55, 1.55, 0.24);
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 3,
    });
    coreGeo.center();
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.rotation.x = Math.PI / 2;
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.receiveShadow = !isSoftwareGl;
    rootGroup.add(coreMesh);
    geometries.push(coreGeo);
    materials.push(coreMat);

    // Glowing precision cobalt core ring inset
    const glowRingGeo = new THREE.TorusGeometry(0.46, 0.032, 16, 48);
    const glowRingMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x2563eb,
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.3,
    });
    const glowRing = new THREE.Mesh(glowRingGeo, glowRingMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.26;
    rootGroup.add(glowRing);
    geometries.push(glowRingGeo);
    materials.push(glowRingMat);

    // Vertical connecting architectural pillars
    const pillarGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.55, 16);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.22,
    });
    const pillarOffsets = [
      [-1.08, -1.08],
      [1.08, -1.08],
      [-1.08, 1.08],
      [1.08, 1.08],
    ];
    const pillars: THREE.Mesh[] = [];
    pillarOffsets.forEach(([px, pz]) => {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(px, 0, pz);
      rootGroup.add(pillar);
      pillars.push(pillar);
    });
    geometries.push(pillarGeo);
    materials.push(pillarMat);

    // 3. Three composite floating glass application slabs with procedural UI textures
    const slabConfigs: {
      variant: 'web' | 'automation' | 'ledger';
      baseY: number;
      explodedY: number;
      scale: number;
      tilt: number;
    }[] = [
      { variant: 'ledger', baseY: -0.68, explodedY: -1.42, scale: 1.04, tilt: 0 },
      { variant: 'automation', baseY: 0.0, explodedY: 0.0, scale: 0.98, tilt: 0 },
      { variant: 'web', baseY: 0.68, explodedY: 1.44, scale: 0.92, tilt: 0 },
    ];

    const slabShape = roundedRectShape(2.65, 2.65, 0.28);
    const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    slabGeo.center();
    geometries.push(slabGeo);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.9,
      roughness: 0.26,
    });
    materials.push(frameMat);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      metalness: 0.06,
      roughness: 0.14,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.84,
      ior: 1.48,
      thickness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      depthWrite: false,
    });
    materials.push(glassMat);

    const uiPlaneGeo = new THREE.PlaneGeometry(2.38, 2.38);
    geometries.push(uiPlaneGeo);

    const rimBorderGeo = new THREE.EdgesGeometry(slabGeo);
    const rimBorderMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
    });
    geometries.push(rimBorderGeo);
    materials.push(rimBorderMat);

    const slabGroups: {
      group: THREE.Group;
      baseY: number;
      explodedY: number;
    }[] = [];

    slabConfigs.forEach((cfg, index) => {
      const group = new THREE.Group();
      group.position.y = cfg.baseY;
      group.scale.setScalar(cfg.scale);

      const glassMesh = new THREE.Mesh(slabGeo, glassMat);
      glassMesh.rotation.x = Math.PI / 2;
      glassMesh.renderOrder = index + 1;
      group.add(glassMesh);

      const edgeLines = new THREE.LineSegments(rimBorderGeo, rimBorderMat);
      edgeLines.rotation.x = Math.PI / 2;
      group.add(edgeLines);

      const uiTex = createUiSlabTexture(cfg.variant);
      uiTex.anisotropy = maxAniso;
      textures.push(uiTex);

      const uiMat = new THREE.MeshBasicMaterial({
        map: uiTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.92,
      });
      materials.push(uiMat);

      const uiMesh = new THREE.Mesh(uiPlaneGeo, uiMat);
      uiMesh.rotation.x = -Math.PI / 2;
      uiMesh.position.y = 0.064;
      uiMesh.renderOrder = index + 2;
      group.add(uiMesh);

      // Four metallic corner fasteners for mechanical silhouette detail
      const studGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 12);
      geometries.push(studGeo);
      const corners = [
        [-1.08, -1.08],
        [1.08, -1.08],
        [-1.08, 1.08],
        [1.08, 1.08],
      ];
      corners.forEach(([cx, cz]) => {
        const stud = new THREE.Mesh(studGeo, frameMat);
        stud.position.set(cx, 0, cz);
        group.add(stud);
      });

      rootGroup.add(group);
      slabGroups.push({
        group,
        baseY: cfg.baseY,
        explodedY: cfg.explodedY,
      });
    });

    // 4. Two counter-rotating precision orbital rings
    const outerRingGroup = new THREE.Group();
    outerRingGroup.rotation.set(0.32, 0.1, -0.18);
    const outerRingGeo = new THREE.TorusGeometry(2.58, 0.018, 12, 96);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.88,
      roughness: 0.25,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    });
    outerRingGroup.add(new THREE.Mesh(outerRingGeo, outerRingMat));
    rootGroup.add(outerRingGroup);
    geometries.push(outerRingGeo);
    materials.push(outerRingMat);

    // Tick marks along outer orbital ring via InstancedMesh
    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.03, 0.03, 0.11);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.85,
      roughness: 0.3,
    });
    const tickInst = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(angle) * 2.58, Math.sin(angle) * 2.58, 0);
      _dummy.rotation.set(0, 0, angle);
      _dummy.scale.set(1, i % 3 === 0 ? 1.8 : 1, 1);
      _dummy.updateMatrix();
      tickInst.setMatrixAt(i, _dummy.matrix);
    }
    tickInst.instanceMatrix.needsUpdate = true;
    tickInst.computeBoundingSphere();
    outerRingGroup.add(tickInst);
    geometries.push(tickGeo);
    materials.push(tickMat);

    const innerRingGroup = new THREE.Group();
    innerRingGroup.rotation.set(-0.48, 0.24, 0.26);
    const innerRingGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 96);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.24,
    });
    innerRingGroup.add(new THREE.Mesh(innerRingGeo, innerRingMat));
    rootGroup.add(innerRingGroup);
    geometries.push(innerRingGeo);
    materials.push(innerRingMat);

    // 5. Orbiting instanced data nodes
    const nodeCount = 44;
    const nodeGeo = new THREE.BoxGeometry(0.095, 0.095, 0.095);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.25,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.4,
    });
    const nodeInst = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeSeeds = Array.from({ length: nodeCount }, (_, i) => ({
      radius: 2.35 + (i % 5) * 0.24 + ((i * 17) % 10) * 0.03,
      angle: (i / nodeCount) * Math.PI * 2,
      speed: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 4) * 0.035),
      yBase: ((i % 7) - 3) * 0.44,
      scale: 0.65 + (i % 5) * 0.14,
      phase: i * 0.8,
    }));

    const palette = [0x60a5fa, 0x38bdf8, 0x93c5fd, 0xe0f2fe, 0x818cf8];
    nodeSeeds.forEach((seed, i) => {
      _color.setHex(palette[i % palette.length]);
      nodeInst.setColorAt(i, _color);
      _dummy.position.set(
        Math.cos(seed.angle) * seed.radius,
        seed.yBase,
        Math.sin(seed.angle) * seed.radius
      );
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      nodeInst.setMatrixAt(i, _dummy.matrix);
    });
    if (nodeInst.instanceColor) nodeInst.instanceColor.needsUpdate = true;
    nodeInst.instanceMatrix.needsUpdate = true;
    nodeInst.frustumCulled = false;
    rootGroup.add(nodeInst);
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    // Pre-warm shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const handleResize = () => {
      const nextWidth = Math.max(container.clientWidth, 1);
      const nextHeight = Math.max(container.clientHeight, 1);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;
    let curRotX = 0.24;
    let curRotY = -0.58;
    let curExplode = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        gl && typeof gl.fenceSync === 'function'
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (gl && typeof gl.flush === 'function') gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync && gl) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!prefersReduced) {
        elapsed += delta;
      }

      const targetExplode = explodedRef.current ? 1 : 0;
      curExplode = THREE.MathUtils.damp(curExplode, targetExplode, 5.2, delta);

      const scrollShift = scrollProgressRef.current * 0.9;
      const targetRotY = -0.58 + elapsed * 0.16 + pointerRef.current.x * 0.28 + scrollShift;
      const targetRotX = 0.22 + pointerRef.current.y * 0.16 + Math.sin(elapsed * 0.45) * 0.04;

      curRotY = THREE.MathUtils.damp(curRotY, targetRotY, 4.5, delta);
      curRotX = THREE.MathUtils.damp(curRotX, targetRotX, 4.5, delta);

      rootGroup.rotation.y = curRotY;
      rootGroup.rotation.x = curRotX;
      rootGroup.position.y = 0.16 + Math.sin(elapsed * 0.9) * 0.11;

      slabGroups.forEach((slab) => {
        slab.group.position.y = THREE.MathUtils.lerp(
          slab.baseY,
          slab.explodedY,
          curExplode
        );
      });

      const pillarScaleY = 1 + curExplode * 0.34;
      pillars.forEach((pillar) => {
        pillar.scale.y = pillarScaleY;
      });

      outerRingGroup.rotation.z = -0.18 + elapsed * 0.18;
      innerRingGroup.rotation.z = 0.26 - elapsed * 0.24;

      // Update orbiting instanced data nodes
      for (let i = 0; i < nodeCount; i++) {
        const seed = nodeSeeds[i];
        const a = seed.angle + elapsed * seed.speed;
        const r = seed.radius + curExplode * 0.38;
        const y = seed.yBase + Math.sin(elapsed * 1.1 + seed.phase) * 0.12;
        _dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        _dummy.rotation.set(elapsed * 0.5 + seed.phase, elapsed * 0.4, 0);
        _dummy.scale.setScalar(seed.scale);
        _dummy.updateMatrix();
        nodeInst.setMatrixAt(i, _dummy.matrix);
      }
      nodeInst.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full touch-pan-y select-none"
      aria-label="Interactive 3D architectural model of interconnected custom software modules"
    />
  );
}
