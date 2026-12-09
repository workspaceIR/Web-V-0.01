import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';

export interface EyeTrackerSceneCopy {
  badge: string;
  hint: string;
  hideControls: string;
  showControls: string;
  modeLabel: string;
  modeTracking: string;
  modeExploded: string;
  finishLabel: string;
  finishWave: string;
  finishAsh: string;
  resetView: string;
  fallbackTitle: string;
  fallbackBody: string;
}

interface EyeTrackerSceneProps {
  copy: EyeTrackerSceneCopy;
}

// Reusable module-scope math objects (zero per-frame GC allocation)
const _targetPos = new THREE.Vector3();
const _leftOrigin = new THREE.Vector3(-0.78, 0.36, 0.22);
const _rightOrigin = new THREE.Vector3(0.78, 0.36, 0.22);
const _camGoalPos = new THREE.Vector3(0, 1.38, 3.65);
const _camGoalTarget = new THREE.Vector3(0, 0.36, 0.15);
const _lookTarget = new THREE.Vector3();

function createCalibrationDialTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#edf1f5';
    ctx.fillRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;

    // Outer subtle measurement ring
    ctx.strokeStyle = 'rgba(29, 91, 140, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(17, 28, 40, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 168, 0, Math.PI * 2);
    ctx.stroke();

    // Precision degree ticks
    for (let i = 0; i < 72; i++) {
      const angle = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const rInner = major ? 202 : 212;
      const rOuter = 222;
      ctx.strokeStyle = major
        ? 'rgba(29, 91, 140, 0.55)'
        : 'rgba(85, 102, 119, 0.3)';
      ctx.lineWidth = major ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
      ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
      ctx.stroke();
    }

    // Crosshair hairlines
    ctx.strokeStyle = 'rgba(29, 91, 140, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 140, cy);
    ctx.lineTo(cx + 140, cy);
    ctx.moveTo(cx, cy - 140);
    ctx.lineTo(cx, cy + 140);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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
      10,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(17, 28, 40, 0.36)');
    grad.addColorStop(0.5, 'rgba(17, 28, 40, 0.14)');
    grad.addColorStop(1, 'rgba(17, 28, 40, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const EyeTrackerScene: React.FC<EyeTrackerSceneProps> = ({ copy }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [mode, setMode] = useState<'tracking' | 'exploded'>('tracking');
  const [finish, setFinish] = useState<'wave' | 'ash'>('wave');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const modeRef = useRef(mode);
  const finishRef = useRef(finish);
  const resetTriggerRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  const handleResetView = () => {
    resetTriggerRef.current = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL strictly via GPU renderer string
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0xedf1f5; // Soft Dawn Ash mist
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.042);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.copy(_camGoalPos);

    // Studio Environment Reflections (PMREM + RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xeef4fa, 0xcad3dc, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ec, 1.55);
    keyLight.position.set(3.4, 4.6, 3.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 15;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ec4e4, 0.75);
    rimLight.position.set(-3.2, 2.4, -3.0);
    scene.add(rimLight);

    // Procedural Textures
    const dialTex = createCalibrationDialTexture();
    dialTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const shadowTex = createContactShadowTexture();

    // Materials (varied roughness/metalness for industrial clarity)
    const housingMat = new THREE.MeshStandardMaterial({
      color: 0x1d5b8c, // Wave Blue anodized aluminum
      roughness: 0.42,
      metalness: 0.65,
    });

    const chassisBaseMat = new THREE.MeshStandardMaterial({
      color: 0xd8e0e8, // Brushed light silver-ash aluminum
      roughness: 0.28,
      metalness: 0.82,
    });

    const darkCavityMat = new THREE.MeshStandardMaterial({
      color: 0x111c28, // Deep harbor optical baffle
      roughness: 0.75,
      metalness: 0.18,
    });

    const lensBarrelMat = new THREE.MeshStandardMaterial({
      color: 0x263849,
      roughness: 0.24,
      metalness: 0.88,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeaf7,
      roughness: 0.06,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1,
      ior: 1.52,
      thickness: 0.35,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0xf7f9fb, // Dawn Ash ceramic plinth
      roughness: 0.68,
      metalness: 0.04,
      map: dialTex,
    });

    const irisCoreMat = new THREE.MeshStandardMaterial({
      color: 0x1d5b8c,
      roughness: 0.22,
      metalness: 0.35,
      emissive: 0x10324f,
      emissiveIntensity: 0.22,
    });

    const beamMat = new THREE.LineBasicMaterial({
      color: 0x1d5b8c,
      transparent: true,
      opacity: 0.55,
    });

    // Grounded Pedestal Plinth (y = 0 sits flush)
    const plinthGeo = new THREE.CylinderGeometry(2.05, 2.15, 0.08, 64);
    const plinth = new THREE.Mesh(plinthGeo, pedestalMat);
    plinth.position.y = 0.04;
    plinth.receiveShadow = !isSoftwareGl;
    scene.add(plinth);

    // Contact shadow plane directly under plinth
    const contactPlaneGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const contactPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    const contactPlane = new THREE.Mesh(contactPlaneGeo, contactPlaneMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.005;
    scene.add(contactPlane);

    // Composite Eye-Tracking Hardware Group (8+ distinct procedural parts)
    const trackerGroup = new THREE.Group();
    trackerGroup.position.set(0, 0.08, -0.32);
    scene.add(trackerGroup);

    // 1. Angled Aluminum Cradle Stand (bottom-center grounded on plinth)
    const standFootGeo = new THREE.BoxGeometry(1.15, 0.04, 0.52);
    const standFoot = new THREE.Mesh(standFootGeo, chassisBaseMat);
    standFoot.position.set(0, 0.02, 0);
    standFoot.castShadow = !isSoftwareGl;
    standFoot.receiveShadow = !isSoftwareGl;
    trackerGroup.add(standFoot);

    const standNeckGeo = new THREE.BoxGeometry(0.46, 0.24, 0.14);
    const standNeck = new THREE.Mesh(standNeckGeo, chassisBaseMat);
    standNeck.position.set(0, 0.14, -0.05);
    standNeck.rotation.x = -0.22;
    standNeck.castShadow = !isSoftwareGl;
    trackerGroup.add(standNeck);

    // 2. Extruded Beveled Main Optical Bar Shell (Primary Silhouette)
    const barShape = new THREE.Shape();
    const bw = 1.15;
    const bh = 0.16;
    const br = 0.06;
    barShape.moveTo(-bw + br, -bh);
    barShape.lineTo(bw - br, -bh);
    barShape.quadraticCurveTo(bw, -bh, bw, -bh + br);
    barShape.lineTo(bw, bh - br);
    barShape.quadraticCurveTo(bw, bh, bw - br, bh);
    barShape.lineTo(-bw + br, bh);
    barShape.quadraticCurveTo(-bw, bh, -bw, bh - br);
    barShape.lineTo(-bw, -bh + br);
    barShape.quadraticCurveTo(-bw, -bh, -bw + br, -bh);

    const barGeo = new THREE.ExtrudeGeometry(barShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 4,
    });
    barGeo.center();

    const mainHousing = new THREE.Mesh(barGeo, housingMat);
    mainHousing.position.set(0, 0.32, 0.02);
    mainHousing.rotation.x = -0.14;
    mainHousing.castShadow = !isSoftwareGl;
    mainHousing.receiveShadow = !isSoftwareGl;
    trackerGroup.add(mainHousing);

    // 3. Recessed Optical Cavity Plate (Secondary Read)
    const cavityGeo = new THREE.BoxGeometry(2.08, 0.22, 0.08);
    const cavityPlate = new THREE.Mesh(cavityGeo, darkCavityMat);
    cavityPlate.position.set(0, 0.32, 0.17);
    cavityPlate.rotation.x = -0.14;
    trackerGroup.add(cavityPlate);

    // 4. Dual Gimbaled IR Camera Assemblies (Left & Right)
    const createOpticalModule = (xPos: number) => {
      const moduleGroup = new THREE.Group();
      moduleGroup.position.set(xPos, 0.32, 0.19);

      // Machined lathe barrel
      const points = [
        new THREE.Vector2(0.065, -0.04),
        new THREE.Vector2(0.095, -0.04),
        new THREE.Vector2(0.095, 0.03),
        new THREE.Vector2(0.082, 0.05),
        new THREE.Vector2(0.068, 0.05),
      ];
      const barrelGeo = new THREE.LatheGeometry(points, 32);
      barrelGeo.rotateX(Math.PI / 2);
      const barrel = new THREE.Mesh(barrelGeo, lensBarrelMat);
      moduleGroup.add(barrel);

      // Sapphire lens dome
      const lensGeo = new THREE.SphereGeometry(0.064, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45);
      lensGeo.rotateX(Math.PI / 2);
      const lens = new THREE.Mesh(lensGeo, opticalGlassMat);
      lens.position.z = 0.02;
      lens.renderOrder = 2;
      moduleGroup.add(lens);

      // Accent brushed bezel ring
      const ringGeo = new THREE.TorusGeometry(0.088, 0.008, 12, 36);
      const ring = new THREE.Mesh(ringGeo, chassisBaseMat);
      ring.position.z = 0.045;
      moduleGroup.add(ring);

      return moduleGroup;
    };

    const leftOptic = createOpticalModule(-0.78);
    const rightOptic = createOpticalModule(0.78);
    trackerGroup.add(leftOptic);
    trackerGroup.add(rightOptic);

    // 5. Central Illuminator Array (Instanced micro-emitters)
    const emitterGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.015, 16);
    emitterGeo.rotateX(Math.PI / 2);
    const emitterMat = new THREE.MeshStandardMaterial({
      color: 0xc8dae8,
      roughness: 0.2,
      metalness: 0.7,
    });
    const emitterCount = 24;
    const emitters = new THREE.InstancedMesh(emitterGeo, emitterMat, emitterCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < emitterCount; i++) {
      const col = i % 12;
      const row = Math.floor(i / 12);
      dummy.position.set(-0.33 + col * 0.06, 0.30 + (row === 0 ? 0.032 : -0.032), 0.215);
      dummy.updateMatrix();
      emitters.setMatrixAt(i, dummy.matrix);
    }
    emitters.computeBoundingSphere();
    trackerGroup.add(emitters);

    // 6. Front Optical Glass Shield (Separates forward in Exploded mode)
    const shieldGeo = new THREE.BoxGeometry(2.14, 0.24, 0.018);
    const frontShield = new THREE.Mesh(shieldGeo, opticalGlassMat);
    frontShield.position.set(0, 0.32, 0.24);
    frontShield.rotation.x = -0.14;
    frontShield.renderOrder = 3;
    trackerGroup.add(frontShield);

    // 7. Interactive Tracked Gaze Focal Reticle & Optical Eye Target (in front of bar)
    const gazeTargetGroup = new THREE.Group();
    gazeTargetGroup.position.set(0, 0.56, 0.86);
    scene.add(gazeTargetGroup);

    const targetHaloGeo = new THREE.TorusGeometry(0.18, 0.012, 16, 48);
    const targetHalo = new THREE.Mesh(targetHaloGeo, chassisBaseMat);
    gazeTargetGroup.add(targetHalo);

    const targetInnerRingGeo = new THREE.TorusGeometry(0.11, 0.008, 12, 40);
    const targetInnerRing = new THREE.Mesh(targetInnerRingGeo, housingMat);
    gazeTargetGroup.add(targetInnerRing);

    const irisCoreGeo = new THREE.SphereGeometry(0.065, 32, 24);
    const irisCore = new THREE.Mesh(irisCoreGeo, irisCoreMat);
    irisCore.castShadow = !isSoftwareGl;
    gazeTargetGroup.add(irisCore);

    const corneaGlassGeo = new THREE.SphereGeometry(0.082, 28, 20);
    const corneaGlass = new THREE.Mesh(corneaGlassGeo, opticalGlassMat);
    corneaGlass.renderOrder = 4;
    gazeTargetGroup.add(corneaGlass);

    // Dual Gaze Convergence Vector Lines (Left & Right Sensor -> Gaze Target)
    const leftLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.78, 0.40, -0.08),
      new THREE.Vector3(0, 0.56, 0.86),
    ]);
    const rightLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0.78, 0.40, -0.08),
      new THREE.Vector3(0, 0.56, 0.86),
    ]);
    const leftBeam = new THREE.Line(leftLineGeo, beamMat);
    const rightBeam = new THREE.Line(rightLineGeo, beamMat);
    scene.add(leftBeam);
    scene.add(rightBeam);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(_camGoalTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI * 0.47;

    controls.addEventListener('start', () => {
      resetTriggerRef.current = false;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking inside canvas (maps cleanly to gaze focal area)
    const pointerNdc = { x: 0, y: 0, active: false };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerNdc.active = true;
    };
    const handlePointerLeave = () => {
      pointerNdc.active = false;
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation & Paced Loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let explodeFactor = 0;
    const waveColor = new THREE.Color(0x1d5b8c);
    const ashColor = new THREE.Color(0xd7dee6);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Smoothly interpolate housing finish color (Wave Blue <-> Dawn Ash)
      const targetColor = finishRef.current === 'wave' ? waveColor : ashColor;
      housingMat.color.lerp(targetColor, 1 - Math.exp(-8 * delta));
      housingMat.metalness = THREE.MathUtils.damp(
        housingMat.metalness,
        finishRef.current === 'wave' ? 0.65 : 0.25,
        8,
        delta
      );
      housingMat.roughness = THREE.MathUtils.damp(
        housingMat.roughness,
        finishRef.current === 'wave' ? 0.42 : 0.58,
        8,
        delta
      );

      // Exploded view damping
      const targetExplode = modeRef.current === 'exploded' ? 1 : 0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 7, delta);

      frontShield.position.z = 0.24 + explodeFactor * 0.42;
      cavityPlate.position.z = 0.17 + explodeFactor * 0.16;
      leftOptic.position.z = 0.19 + explodeFactor * 0.28;
      rightOptic.position.z = 0.19 + explodeFactor * 0.28;
      emitters.position.z = explodeFactor * 0.22;
      mainHousing.position.y = 0.32 + explodeFactor * 0.12;

      // Gaze target motion (cursor tracking or serene calibration sweep)
      if (pointerNdc.active && modeRef.current === 'tracking') {
        _targetPos.set(
          THREE.MathUtils.clamp(pointerNdc.x * 1.1, -1.15, 1.15),
          THREE.MathUtils.clamp(0.56 + pointerNdc.y * 0.34, 0.24, 1.05),
          0.86
        );
      } else {
        _targetPos.set(
          Math.sin(elapsed * 0.85) * 0.72,
          0.56 + Math.sin(elapsed * 1.7) * 0.12,
          0.86 + Math.cos(elapsed * 0.85) * 0.14
        );
      }

      gazeTargetGroup.position.x = THREE.MathUtils.damp(
        gazeTargetGroup.position.x,
        _targetPos.x,
        7.5,
        delta
      );
      gazeTargetGroup.position.y = THREE.MathUtils.damp(
        gazeTargetGroup.position.y,
        _targetPos.y,
        7.5,
        delta
      );
      gazeTargetGroup.position.z = THREE.MathUtils.damp(
        gazeTargetGroup.position.z,
        _targetPos.z,
        7.5,
        delta
      );

      // Orient optical sensor modules & reticle gently toward each other
      leftOptic.lookAt(gazeTargetGroup.position);
      rightOptic.lookAt(gazeTargetGroup.position);
      _lookTarget.set(0, 0.4, -0.32);
      gazeTargetGroup.lookAt(_lookTarget);
      targetHalo.rotation.z = elapsed * 0.35;

      // Update gaze convergence beam coordinates
      const showBeams = modeRef.current === 'tracking';
      leftBeam.visible = showBeams;
      rightBeam.visible = showBeams;
      if (showBeams) {
        _leftOrigin.set(-0.78, 0.40, -0.10);
        _rightOrigin.set(0.78, 0.40, -0.10);

        const lPos = leftLineGeo.attributes.position as THREE.BufferAttribute;
        lPos.setXYZ(0, _leftOrigin.x, _leftOrigin.y, _leftOrigin.z);
        lPos.setXYZ(
          1,
          gazeTargetGroup.position.x,
          gazeTargetGroup.position.y,
          gazeTargetGroup.position.z
        );
        lPos.needsUpdate = true;

        const rPos = rightLineGeo.attributes.position as THREE.BufferAttribute;
        rPos.setXYZ(0, _rightOrigin.x, _rightOrigin.y, _rightOrigin.z);
        rPos.setXYZ(
          1,
          gazeTargetGroup.position.x,
          gazeTargetGroup.position.y,
          gazeTargetGroup.position.z
        );
        rPos.needsUpdate = true;
      }

      // Smooth camera reset
      if (resetTriggerRef.current) {
        camera.position.lerp(_camGoalPos, 1 - Math.exp(-6 * delta));
        controls.target.lerp(_camGoalTarget, 1 - Math.exp(-6 * delta));
        if (camera.position.distanceTo(_camGoalPos) < 0.015) {
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          resetTriggerRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.Line).isLine) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      dialTex.dispose();
      shadowTex.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] rounded-xl border border-dawn-300 bg-dawn-200 overflow-hidden select-none">
      {/* Isolated WebGL mount container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* WebGL unavailable fallback */}
      {webglUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-dawn-200 text-dawn-800">
          <p className="font-display text-lg font-semibold">{copy.fallbackTitle}</p>
          <p className="text-sm text-dawn-600 mt-1 max-w-sm">{copy.fallbackBody}</p>
        </div>
      )}

      {/* Minimal Top-Left Viewport Label (unobtrusive, no backdrop-filter) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-4">
        <div className="rounded-lg bg-dawn-50/92 border border-dawn-300 px-3 py-1.5">
          <span className="text-xs font-medium text-dawn-900">{copy.badge}</span>
        </div>
        <span className="hidden sm:inline-block rounded-lg bg-dawn-50/88 border border-dawn-300 px-3 py-1.5 text-xs text-dawn-600">
          {copy.hint}
        </span>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion, no backdrop-filter) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[94%] flex flex-col items-center z-10">
        <button
          type="button"
          onClick={() => setControlsCollapsed((prev) => !prev)}
          className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-dawn-50/95 border border-dawn-300 text-xs font-medium text-dawn-700 hover:text-wave-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
        >
          {controlsCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.showControls}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.hideControls}</span>
            </>
          )}
        </button>

        {!controlsCollapsed && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-xl bg-dawn-50/96 border border-dawn-300 px-3 py-2 shadow-sm">
            {/* Mode Switch */}
            <div className="inline-flex items-center p-0.5 rounded-lg bg-dawn-200 border border-dawn-300">
              <button
                type="button"
                onClick={() => setMode('tracking')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'tracking'
                    ? 'bg-dawn-50 text-wave-800 shadow-xs'
                    : 'text-dawn-600 hover:text-dawn-900'
                }`}
              >
                {copy.modeTracking}
              </button>
              <button
                type="button"
                onClick={() => setMode('exploded')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'exploded'
                    ? 'bg-dawn-50 text-wave-800 shadow-xs'
                    : 'text-dawn-600 hover:text-dawn-900'
                }`}
              >
                {copy.modeExploded}
              </button>
            </div>

            <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-dawn-300" />

            {/* Finish Switch */}
            <div className="inline-flex items-center p-0.5 rounded-lg bg-dawn-200 border border-dawn-300">
              <button
                type="button"
                onClick={() => setFinish('wave')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  finish === 'wave'
                    ? 'bg-dawn-50 text-wave-800 shadow-xs'
                    : 'text-dawn-600 hover:text-dawn-900'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-sm bg-wave-700 shrink-0"
                />
                <span>{copy.finishWave}</span>
              </button>
              <button
                type="button"
                onClick={() => setFinish('ash')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  finish === 'ash'
                    ? 'bg-dawn-50 text-wave-800 shadow-xs'
                    : 'text-dawn-600 hover:text-dawn-900'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-sm bg-dawn-300 border border-dawn-400 shrink-0"
                />
                <span>{copy.finishAsh}</span>
              </button>
            </div>

            <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-dawn-300" />

            {/* Reset Camera */}
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-dawn-700 hover:bg-dawn-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.resetView}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
