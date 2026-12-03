import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
  Sun,
  Sunset,
  Moon,
  Grid,
  Box,
} from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { HERO_IMAGE } from '../data/properties';

type MaterialPreset = 'limestone' | 'obsidian' | 'travertine';
type LightingPreset = 'sunset' | 'twilight' | 'daylight';
type CameraPreset = 'hero' | 'aerial' | 'poolside' | 'plan';

interface ArchitecturalVilla3DProps {
  t: TranslationDictionary;
  compact?: boolean;
  propertyTitle?: string;
}

const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') as WebGL2RenderingContext | null;
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createProceduralStoneTexture(baseHex: string, veinHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = veinHex;
    ctx.globalAlpha = 0.14;
    for (let i = 0; i < 42; i++) {
      ctx.lineWidth = (i % 3) + 0.6;
      ctx.beginPath();
      const y0 = (i / 42) * 512;
      ctx.moveTo(0, y0);
      ctx.bezierCurveTo(170, y0 + Math.sin(i) * 18, 340, y0 - Math.cos(i) * 18, 512, y0 + 6);
      ctx.stroke();
    }
    // Subtle architectural ashlar joint lines
    ctx.globalAlpha = 0.08;
    ctx.lineWidth = 1;
    for (let row = 64; row < 512; row += 64) {
      ctx.beginPath();
      ctx.moveTo(0, row);
      ctx.lineTo(512, row);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createProceduralWoodTexture(baseHex: string, grainHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 32; i++) {
      const y = (i / 32) * 512;
      ctx.fillStyle = i % 2 === 0 ? grainHex : baseHex;
      ctx.globalAlpha = 0.22;
      ctx.fillRect(0, y, 512, 3);
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = '#0B1424';
      ctx.fillRect(0, y + 14, 512, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ArchitecturalVilla3D: React.FC<ArchitecturalVilla3DProps> = ({
  t,
  compact = false,
  propertyTitle,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [materialPreset, setMaterialPreset] = useState<MaterialPreset>('limestone');
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>('sunset');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [floorplanMode, setFloorplanMode] = useState(false);

  const stateRef = useRef({
    explode: 0,
    material: 'limestone' as MaterialPreset,
    lighting: 'sunset' as LightingPreset,
    cameraPreset: 'hero' as CameraPreset,
    floorplan: false,
    cameraTransitionActive: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    stateRef.current.explode = explodeAmount / 100;
  }, [explodeAmount]);

  useEffect(() => {
    stateRef.current.material = materialPreset;
  }, [materialPreset]);

  useEffect(() => {
    stateRef.current.lighting = lightingPreset;
  }, [lightingPreset]);

  useEffect(() => {
    stateRef.current.cameraPreset = cameraPreset;
    stateRef.current.cameraTransitionActive = true;
  }, [cameraPreset]);

  useEffect(() => {
    stateRef.current.floorplan = floorplanMode;
    if (floorplanMode) {
      stateRef.current.cameraPreset = 'plan';
      setCameraPreset('plan');
    } else if (stateRef.current.cameraPreset === 'plan') {
      stateRef.current.cameraPreset = 'hero';
      setCameraPreset('hero');
    }
    stateRef.current.cameraTransitionActive = true;
  }, [floorplanMode]);

  useEffect(() => {
    if (reducedMotion || !mountRef.current) return;
    const container = mountRef.current;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const bgSunset = new THREE.Color('#0E182B');
    const bgTwilight = new THREE.Color('#070C17');
    const bgDaylight = new THREE.Color('#D9E3EE');
    scene.background = bgSunset.clone();
    scene.fog = new THREE.FogExp2('#0E182B', 0.016);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 180);
    camera.position.set(16.5, 8.2, 18.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 8;
    controls.maxDistance = 38;
    controls.target.set(0, 2.0, 0);

    controls.addEventListener('start', () => {
      stateRef.current.cameraTransitionActive = false;
    });

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight('#B8D0EB', '#1D222B', 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFD19A', 2.4);
    keyLight.position.set(18, 16, 14);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 55;
    const d = 16;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#8EB5E8', 0.85);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    const interiorLight1 = new THREE.PointLight('#FFBD6B', 4.5, 14, 1.8);
    interiorLight1.position.set(-1.5, 2.3, 0.5);
    scene.add(interiorLight1);

    const interiorLight2 = new THREE.PointLight('#FFC987', 3.5, 12, 1.8);
    interiorLight2.position.set(2.2, 5.1, -0.5);
    scene.add(interiorLight2);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const stoneTexLight = createProceduralStoneTexture('#EAE4D8', '#C9BFA9');
    stoneTexLight.anisotropy = maxAniso;
    const stoneTexDark = createProceduralStoneTexture('#2B313D', '#1A1E26');
    stoneTexDark.anisotropy = maxAniso;
    const woodTex = createProceduralWoodTexture('#7A4B2A', '#523018');
    woodTex.anisotropy = maxAniso;

    // Materials
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#EAE4D8',
      map: stoneTexLight,
      roughness: 0.72,
      metalness: 0.05,
    });
    const accentWoodMat = new THREE.MeshStandardMaterial({
      color: '#8C5835',
      map: woodTex,
      roughness: 0.58,
      metalness: 0.04,
    });
    const metalTrimMat = new THREE.MeshPhysicalMaterial({
      color: '#C9A45C',
      roughness: 0.24,
      metalness: 0.92,
      clearcoat: 0.4,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#CBE1F0',
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.9,
      ior: 1.5,
      thickness: 0.3,
      depthWrite: false,
    });
    const poolWaterMat = new THREE.MeshPhysicalMaterial({
      color: '#197D96',
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.86,
    });
    const deckMat = new THREE.MeshStandardMaterial({
      color: '#D5CDC0',
      map: stoneTexLight,
      roughness: 0.8,
      metalness: 0.02,
    });
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#1E2C24',
      roughness: 0.94,
      metalness: 0.0,
    });
    const interiorFloorMat = new THREE.MeshStandardMaterial({
      color: '#D9CFC1',
      roughness: 0.42,
      metalness: 0.05,
    });
    const furnitureMat = new THREE.MeshStandardMaterial({
      color: '#F4F1EA',
      roughness: 0.82,
      metalness: 0.02,
    });

    // Blueprint grid for Floor Plan mode
    const blueprintGrid = new THREE.GridHelper(32, 32, '#C9A45C', '#3A4E6D');
    blueprintGrid.position.y = 0.04;
    blueprintGrid.visible = false;
    scene.add(blueprintGrid);

    // Architectural Villa Hierarchy
    const villaRoot = new THREE.Group();
    scene.add(villaRoot);

    // 1. Ground Terrain & Contact Plinth
    const terrain = new THREE.Mesh(new THREE.CylinderGeometry(28, 29, 0.4, 48), groundMat);
    terrain.position.y = -0.22;
    terrain.receiveShadow = true;
    villaRoot.add(terrain);

    const plinthGroup = new THREE.Group();
    villaRoot.add(plinthGroup);

    const mainPlinth = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.45, 11.4), deckMat);
    mainPlinth.position.set(0, 0.225, 0.5);
    mainPlinth.castShadow = true;
    mainPlinth.receiveShadow = true;
    plinthGroup.add(mainPlinth);

    // Infinity Pool Basin + Water
    const poolBasin = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 0.38, 3.6),
      new THREE.MeshStandardMaterial({ color: '#0D2C3A', roughness: 0.5 })
    );
    poolBasin.position.set(-1.6, 0.26, 4.1);
    plinthGroup.add(poolBasin);

    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 3.4, 24, 12), poolWaterMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(-1.6, 0.47, 4.1);
    plinthGroup.add(poolWater);

    // Poolside stepping stones
    for (let i = 0; i < 4; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.75), deckMat);
      step.position.set(4.5, 0.46, 2.9 + i * 1.05);
      step.receiveShadow = true;
      plinthGroup.add(step);
    }

    // Poolside loungers
    for (let i = 0; i < 2; i++) {
      const lounger = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 1.9), furnitureMat);
      lounger.position.set(-4.3 + i * 1.45, 0.54, 1.55);
      lounger.castShadow = true;
      plinthGroup.add(lounger);
    }

    // 2. Ground Floor Living Pavilion (Layer 1 for exploded view)
    const groundPavilion = new THREE.Group();
    villaRoot.add(groundPavilion);

    const groundFloorSlab = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.18, 6.2), interiorFloorMat);
    groundFloorSlab.position.set(0.2, 0.54, -1.6);
    groundFloorSlab.receiveShadow = true;
    groundPavilion.add(groundFloorSlab);

    // Rear solid limestone wall + left wing
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.0, 0.35), wallMat);
    rearWall.position.set(0.2, 2.04, -4.52);
    rearWall.castShadow = true;
    rearWall.receiveShadow = true;
    groundPavilion.add(rearWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.0, 6.2), wallMat);
    leftWall.position.set(-5.68, 2.04, -1.6);
    leftWall.castShadow = true;
    groundPavilion.add(leftWall);

    // Interior Architectural Core + Furniture (visible in Floor Plan & Exploded view)
    const interiorDivider = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.95, 4.2), wallMat);
    interiorDivider.position.set(-0.6, 2.02, -2.4);
    groundPavilion.add(interiorDivider);

    const kitchenIsland = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.85, 1.1), furnitureMat);
    kitchenIsland.position.set(-3.1, 1.05, -2.1);
    kitchenIsland.castShadow = true;
    groundPavilion.add(kitchenIsland);

    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.52, 1.25), furnitureMat);
    sofaBase.position.set(2.4, 0.88, -1.3);
    sofaBase.castShadow = true;
    groundPavilion.add(sofaBase);

    const diningTable = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 1.05), accentWoodMat);
    diningTable.position.set(2.5, 0.96, -3.2);
    groundPavilion.add(diningTable);

    // Front Glass Curtain Wall & Metallic Mullions
    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(11.3, 2.9, 0.08), glassMat);
    frontGlass.position.set(0.45, 2.02, 1.38);
    frontGlass.renderOrder = 2;
    groundPavilion.add(frontGlass);

    for (let x = -5.0; x <= 6.0; x += 2.2) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.95, 0.14), metalTrimMat);
      mullion.position.set(x, 2.02, 1.38);
      mullion.castShadow = true;
      groundPavilion.add(mullion);
    }

    // Exterior Pergola
    for (let i = 0; i < 5; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 2.8), accentWoodMat);
      beam.position.set(4.1 + i * 0.55, 3.25, 2.7);
      beam.castShadow = true;
      groundPavilion.add(beam);
    }

    // 3. Cantilevered Mid-Slab & Cedar Soffit (Layer 2)
    const midDeckGroup = new THREE.Group();
    villaRoot.add(midDeckGroup);

    const midSlab = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.36, 7.8), wallMat);
    midSlab.position.set(0.7, 3.68, -0.9);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;
    midDeckGroup.add(midSlab);

    const cedarSoffit = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.08, 7.5), accentWoodMat);
    cedarSoffit.position.set(0.7, 3.47, -0.9);
    midDeckGroup.add(cedarSoffit);

    // Glass balcony railing
    const balconyRail = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.85, 0.06), glassMat);
    balconyRail.position.set(0.7, 4.28, 2.92);
    balconyRail.renderOrder = 3;
    midDeckGroup.add(balconyRail);

    const railCap = new THREE.Mesh(new THREE.BoxGeometry(13.46, 0.06, 0.12), metalTrimMat);
    railCap.position.set(0.7, 4.72, 2.92);
    midDeckGroup.add(railCap);

    // 4. Upper Master Suite Volume (Layer 3)
    const upperSuiteGroup = new THREE.Group();
    villaRoot.add(upperSuiteGroup);

    const upperRear = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.7, 0.35), wallMat);
    upperRear.position.set(1.6, 5.21, -4.1);
    upperRear.castShadow = true;
    upperSuiteGroup.add(upperRear);

    const upperSide = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.7, 5.2), accentWoodMat);
    upperSide.position.set(6.2, 5.21, -1.6);
    upperSide.castShadow = true;
    upperSuiteGroup.add(upperSide);

    const upperLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.7, 5.2), wallMat);
    upperLeftWall.position.set(-3.0, 5.21, -1.6);
    upperLeftWall.castShadow = true;
    upperSuiteGroup.add(upperLeftWall);

    const upperBedPlatform = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 2.4), furnitureMat);
    upperBedPlatform.position.set(2.4, 4.1, -2.3);
    upperSuiteGroup.add(upperBedPlatform);

    const upperFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(8.8, 2.62, 0.08), glassMat);
    upperFrontGlass.position.set(1.6, 5.21, 0.95);
    upperFrontGlass.renderOrder = 4;
    upperSuiteGroup.add(upperFrontGlass);

    // Vertical architectural louver fins on upper wing
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.7, 0.38), metalTrimMat);
      fin.position.set(-2.4 + i * 0.48, 5.21, 1.05);
      fin.castShadow = true;
      upperSuiteGroup.add(fin);
    }

    // 5. Sculptural Floating Roof Canopy (Layer 4)
    const roofGroup = new THREE.Group();
    villaRoot.add(roofGroup);

    const roofMain = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.38, 6.8), wallMat);
    roofMain.position.set(1.6, 6.75, -1.4);
    roofMain.castShadow = true;
    roofMain.receiveShadow = true;
    roofGroup.add(roofMain);

    const roofSoffit = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.08, 6.5), accentWoodMat);
    roofSoffit.position.set(1.6, 6.53, -1.4);
    roofGroup.add(roofSoffit);

    const skylightFrame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 2.0), metalTrimMat);
    skylightFrame.position.set(1.2, 7.0, -1.5);
    roofGroup.add(skylightFrame);

    // 6. Instanced Architectural Landscaping (Cypress Trees)
    const treeCount = 24;
    const trunkGeo = new THREE.CylinderGeometry(0.1, 0.15, 1.2, 8);
    const foliageGeo = new THREE.ConeGeometry(0.65, 3.2, 10);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4A3628', roughness: 0.9 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: '#2E4A36', roughness: 0.85 });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const foliageInst = new THREE.InstancedMesh(foliageGeo, foliageMat, treeCount);
    trunkInst.castShadow = !isSoftwareGl;
    foliageInst.castShadow = !isSoftwareGl;

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const treePositions: Array<[number, number]> = [
      [-9.5, -5.5], [-8.8, -2.4], [-9.2, 1.4], [-8.2, 4.6], [-7.5, -7.2],
      [9.4, -4.8], [9.8, -1.5], [8.9, 2.8], [9.5, 5.2], [7.8, -7.4],
      [-4.2, -7.8], [-1.0, -8.2], [2.4, -8.0], [5.4, -7.6], [-11.2, -0.5],
      [11.4, 0.8], [-10.8, 3.8], [10.6, -6.4], [-6.8, 7.2], [7.2, 7.6],
      [-12.4, -3.5], [12.1, 3.2], [-3.5, 8.4], [4.1, 8.2],
    ];
    treePositions.forEach(([tx, tz], idx) => {
      const sc = 0.85 + ((idx * 37) % 30) / 100;
      dummy.position.set(tx, 0.6 * sc, tz);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(tx, 2.2 * sc, tz);
      dummy.updateMatrix();
      foliageInst.setMatrixAt(idx, dummy.matrix);

      tint.setHSL(0.36, 0.25, 0.22 + (idx % 5) * 0.03);
      foliageInst.setColorAt(idx, tint);
    });
    trunkInst.computeBoundingSphere();
    foliageInst.computeBoundingSphere();
    villaRoot.add(trunkInst);
    villaRoot.add(foliageInst);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track dynamic animated values
    let currentExplode = 0;
    let frameId = 0;
    let lastTime = performance.now();
    let activeMaterial: MaterialPreset = 'limestone';
    let activeLighting: LightingPreset = 'sunset';

    const applyMaterialPreset = (preset: MaterialPreset) => {
      if (preset === 'limestone') {
        wallMat.map = stoneTexLight;
        wallMat.color.set('#EAE4D8');
        accentWoodMat.color.set('#8C5835');
        metalTrimMat.color.set('#C9A45C');
      } else if (preset === 'obsidian') {
        wallMat.map = stoneTexDark;
        wallMat.color.set('#3A414F');
        accentWoodMat.color.set('#5E3A24');
        metalTrimMat.color.set('#D4B16A');
      } else {
        wallMat.map = stoneTexLight;
        wallMat.color.set('#D7CBB8');
        accentWoodMat.color.set('#6E4C36');
        metalTrimMat.color.set('#A77B4B');
      }
      wallMat.needsUpdate = true;
    };

    const applyLightingPreset = (preset: LightingPreset) => {
      if (preset === 'sunset') {
        scene.background = bgSunset;
        (scene.fog as THREE.FogExp2).color.copy(bgSunset);
        keyLight.color.set('#FFD19A');
        keyLight.intensity = 2.4;
        keyLight.position.set(18, 13, 14);
        hemiLight.color.set('#B8D0EB');
        hemiLight.intensity = 0.65;
        interiorLight1.intensity = 4.5;
        interiorLight2.intensity = 3.5;
      } else if (preset === 'twilight') {
        scene.background = bgTwilight;
        (scene.fog as THREE.FogExp2).color.copy(bgTwilight);
        keyLight.color.set('#7A9FD1');
        keyLight.intensity = 1.1;
        keyLight.position.set(-14, 15, -10);
        hemiLight.color.set('#46628E');
        hemiLight.intensity = 0.55;
        interiorLight1.intensity = 7.5;
        interiorLight2.intensity = 6.2;
      } else {
        scene.background = bgDaylight;
        (scene.fog as THREE.FogExp2).color.copy(bgDaylight);
        keyLight.color.set('#FFF6E5');
        keyLight.intensity = 2.8;
        keyLight.position.set(14, 24, 16);
        hemiLight.color.set('#DCEBF8');
        hemiLight.intensity = 0.95;
        interiorLight1.intensity = 1.6;
        interiorLight2.intensity = 1.4;
      }
    };

    const getCameraPresetVectors = (preset: CameraPreset) => {
      if (preset === 'aerial') {
        _camTargetPos.set(22, 16, 20);
        _camTargetLook.set(0, 1.5, 0);
      } else if (preset === 'poolside') {
        _camTargetPos.set(-10.5, 3.2, 12.5);
        _camTargetLook.set(0.5, 2.4, -0.5);
      } else if (preset === 'plan') {
        _camTargetPos.set(0.2, 23.5, 0.8);
        _camTargetLook.set(0.2, 0.5, -1.0);
      } else {
        _camTargetPos.set(16.5, 8.2, 18.5);
        _camTargetLook.set(0, 2.0, 0);
      }
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (stateRef.current.material !== activeMaterial) {
        activeMaterial = stateRef.current.material;
        applyMaterialPreset(activeMaterial);
      }
      if (stateRef.current.lighting !== activeLighting) {
        activeLighting = stateRef.current.lighting;
        applyLightingPreset(activeLighting);
      }

      // Floor plan mode hides roof & upper clutter for clear top-down interior read
      const isPlan = stateRef.current.floorplan;
      blueprintGrid.visible = isPlan;
      roofGroup.visible = !isPlan;
      midSlab.material = isPlan ? glassMat : wallMat;

      // Smooth exponential exploded view damping
      currentExplode = THREE.MathUtils.damp(
        currentExplode,
        stateRef.current.explode,
        6.0,
        dt
      );
      midDeckGroup.position.y = currentExplode * 2.2;
      upperSuiteGroup.position.y = currentExplode * 4.4;
      roofGroup.position.y = currentExplode * 6.8;

      // Subtle water surface shimmer
      const tSec = now * 0.0012;
      poolWater.position.y = 0.47 + Math.sin(tSec * 2.0) * 0.008;

      // Smooth camera preset glide
      if (stateRef.current.cameraTransitionActive) {
        getCameraPresetVectors(stateRef.current.cameraPreset);
        const alpha = 1 - Math.exp(-4.5 * dt);
        camera.position.lerp(_camTargetPos, alpha);
        controls.target.lerp(_camTargetLook, alpha);
        if (camera.position.distanceTo(_camTargetPos) < 0.05) {
          stateRef.current.cameraTransitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => {
          frameId = requestAnimationFrame(animate);
        });
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      stoneTexLight.dispose();
      stoneTexDark.dispose();
      woodTex.dispose();
      wallMat.dispose();
      accentWoodMat.dispose();
      metalTrimMat.dispose();
      glassMat.dispose();
      poolWaterMat.dispose();
      deckMat.dispose();
      groundMat.dispose();
      interiorFloorMat.dispose();
      furnitureMat.dispose();
      trunkGeo.dispose();
      foliageGeo.dispose();
      trunkMat.dispose();
      foliageMat.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (webglFailed || reducedMotion) {
    return (
      <div className="relative w-full h-[440px] md:h-[540px] rounded-xl overflow-hidden border border-[#C9A45C]/30 bg-[#0B1424]">
        <img
          src={HERO_IMAGE}
          alt={propertyTitle || 'SWATI PROPERTIES Architectural Residence'}
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424] via-[#0B1424]/45 to-transparent flex flex-col justify-end p-6 md:p-8">
          <div className="max-w-xl bg-[#0B1424]/90 border border-[#C9A45C]/30 rounded-lg p-5">
            <p className="text-xs tracking-wider text-[#C9A45C] font-medium mb-1">
              {t.studio3d.fallbackTitle}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">{t.studio3d.fallbackBody}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/15 bg-[#0B1424] ${
        compact ? 'h-[460px] md:h-[520px]' : 'h-[540px] md:h-[640px]'
      }`}
    >
      {/* Isolated WebGL canvas mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={t.studio3d.sectionTitle}
      />

      {/* Top minimal overlay header - solid/rgba only (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-4 z-10">
        <div className="pointer-events-auto bg-[#0B1424]/90 border border-white/15 rounded-lg px-4 py-2 text-xs text-white/90 flex items-center gap-3">
          <Compass className="w-4 h-4 text-[#C9A45C] shrink-0" />
          <span className="truncate font-medium">
            {propertyTitle ? `${propertyTitle} · 3D Pavilion` : t.studio3d.badgeNote}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setFloorplanMode((prev) => !prev)}
          className={`pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            floorplanMode
              ? 'bg-[#C9A45C] text-[#0B1424] border-[#C9A45C]'
              : 'bg-[#0B1424]/90 text-white border-white/20 hover:border-[#C9A45C]'
          }`}
        >
          {floorplanMode ? <Box className="w-3.5 h-3.5" /> : <Grid className="w-3.5 h-3.5" />}
          <span>{floorplanMode ? t.studio3d.exteriorMode : t.studio3d.floorplanMode}</span>
        </button>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 z-10 w-[min(940px,94%)] transition-transform duration-200 ${
          dockCollapsed ? 'bottom-3 translate-y-[calc(100%-36px)]' : 'bottom-4 translate-y-0'
        }`}
      >
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0B1424]/95 border border-white/15 text-[11px] font-medium text-slate-200 hover:text-[#C9A45C] transition-colors cursor-pointer whitespace-nowrap"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>{t.studio3d.showControls}</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>{t.studio3d.hideControls}</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-[#0B1424]/95 border border-white/15 rounded-xl p-3.5 md:px-5 md:py-3.5 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            {/* Exploded View Slider */}
            <div className="md:col-span-3 flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Layers className="w-3.5 h-3.5 text-[#C9A45C]" />
                  {t.studio3d.explodedLabel}
                </span>
                <span className="tabular-nums text-[#C9A45C] font-medium">{explodeAmount}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={explodeAmount}
                onChange={(e) => setExplodeAmount(Number(e.target.value))}
                aria-label={t.studio3d.explodedLabel}
                className="w-full accent-[#C9A45C] cursor-pointer h-1.5 bg-white/15 rounded-lg"
              />
            </div>

            {/* Material Finish Swatches */}
            <div className="md:col-span-3 flex flex-col gap-1">
              <span className="text-[11px] text-slate-400 font-medium">
                {t.studio3d.materialLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'limestone', label: t.studio3d.matLimestone, swatch: '#EAE4D8' },
                    { id: 'obsidian', label: t.studio3d.matObsidian, swatch: '#3A414F' },
                    { id: 'travertine', label: t.studio3d.matTravertine, swatch: '#C9B29B' },
                  ] as const
                ).map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialPreset(mat.id)}
                    title={mat.label}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      materialPreset === mat.id
                        ? 'border-[#C9A45C] bg-white/10 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-sm border border-white/30 shrink-0"
                      style={{ backgroundColor: mat.swatch }}
                    />
                    <span className="hidden lg:inline">{mat.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Lighting Presets */}
            <div className="md:col-span-3 flex flex-col gap-1">
              <span className="text-[11px] text-slate-400 font-medium">
                {t.studio3d.lightingLabel}
              </span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'sunset', label: t.studio3d.lightSunset, Icon: Sunset },
                    { id: 'twilight', label: t.studio3d.lightTwilight, Icon: Moon },
                    { id: 'daylight', label: t.studio3d.lightDaylight, Icon: Sun },
                  ] as const
                ).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLightingPreset(id)}
                    title={label}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      lightingPreset === id
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#C9A45C]'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span className="hidden xl:inline">{label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Camera Views */}
            <div className="md:col-span-3 flex flex-col gap-1">
              <span className="text-[11px] text-slate-400 font-medium">
                {t.studio3d.cameraLabel}
              </span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'hero', label: t.studio3d.camHero },
                    { id: 'aerial', label: t.studio3d.camAerial },
                    { id: 'poolside', label: t.studio3d.camPoolside },
                    { id: 'plan', label: t.studio3d.camPlan },
                  ] as const
                ).map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => {
                      setFloorplanMode(cam.id === 'plan');
                      setCameraPreset(cam.id);
                    }}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      cameraPreset === cam.id
                        ? 'border-[#C9A45C] bg-[#C9A45C] text-[#0B1424]'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
