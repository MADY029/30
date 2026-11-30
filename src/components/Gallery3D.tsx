import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { getGalleryArtworkAssets } from '../art/galleryArt';
import { DAY_PLATES } from '../data/programData';

export interface ProjectedRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Gallery3DHandle {
  step: (dir: 1 | -1) => void;
  stepBack: () => void;
  focusExhibitByIndex: (plateIndex: number) => void;
}

interface Gallery3DProps {
  isOverlayOpen: boolean;
  isSmallScreen: boolean;
  isPortrait: boolean;
  onFocusChange: (focusedPlateIndex: number | null) => void;
  onOpenPlate: (plateIndex: number, rect: ProjectedRect) => void;
  onHoverPillChange: (pill: { visible: boolean; x: number; y: number }) => void;
  onReady: () => void;
}

interface PrintEntry {
  mesh: THREE.Mesh;
  group: THREE.Group;
  plateIndex: number;
  angle: number;
  wall: 'outer' | 'inner';
}

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

const R = 18;
const RIN = 12.2;
const H = 6.2;
const PW = 1.36;
const PH = (1.36 * 762) / 560;
const PY = 1.95;
const OUTER_COUNT = 30;
const INNER_COUNT = 20;
const STEP = (Math.PI * 2) / OUTER_COUNT;

const _v3 = new THREE.Vector3();
const _target = new THREE.Vector3();
const _corners = Array.from({ length: 8 }, () => new THREE.Vector3());

function shortestAngleDiff(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function createVerticalGradientTexture(
  stops: Array<[number, string]>,
  width = 4,
  height = 256
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, height);
  stops.forEach(([pos, col]) => g.addColorStop(pos, col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRadialTexture(
  innerRatio: number,
  innerColor: string,
  outerColor: string,
  size = 256
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, half * innerRatio, half, half, half);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorTexture(): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const half = size / 2;
  const innerR = (half * RIN) / R;
  const g = ctx.createRadialGradient(half, half, innerR, half, half, half);
  g.addColorStop(0, '#E9D2AE');
  g.addColorStop(0.55, '#F5E5C8');
  g.addColorStop(1, '#E6CCA2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawLabelCanvas(
  canvas: HTMLCanvasElement,
  dayLabel: string,
  title: string,
  weekLabel: string
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#E85A34';
  ctx.font = '400 44px "Anton", Impact, sans-serif';
  ctx.fillText(dayLabel, 24, 78);

  ctx.fillStyle = '#2A1D24';
  ctx.font = '400 36px "Anton", Impact, sans-serif';
  ctx.fillText(title.toUpperCase(), 24, 140);

  ctx.fillStyle = 'rgba(42, 29, 36, 0.65)';
  ctx.font = '400 24px "Anton", Impact, sans-serif';
  ctx.fillText(weekLabel, 24, 198);
}

export const Gallery3D = forwardRef<Gallery3DHandle, Gallery3DProps>(
  function Gallery3D(
    {
      isOverlayOpen,
      isSmallScreen,
      isPortrait,
      onFocusChange,
      onOpenPlate,
      onHoverPillChange,
      onReady,
    },
    ref
  ) {
    const mountRef = useRef<HTMLDivElement>(null);
    const [veilVisible, setVeilVisible] = useState(true);
    const [contextLost, setContextLost] = useState(false);

    const callbacksRef = useRef({
      onFocusChange,
      onOpenPlate,
      onHoverPillChange,
      onReady,
    });
    callbacksRef.current = {
      onFocusChange,
      onOpenPlate,
      onHoverPillChange,
      onReady,
    };

    const layoutRef = useRef({ isOverlayOpen, isSmallScreen, isPortrait });
    layoutRef.current = { isOverlayOpen, isSmallScreen, isPortrait };

    const controllerRef = useRef<{
      step: (dir: 1 | -1) => void;
      stepBack: () => void;
      focusExhibitByIndex: (idx: number) => void;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      step: (dir) => controllerRef.current?.step(dir),
      stepBack: () => controllerRef.current?.stepBack(),
      focusExhibitByIndex: (idx) => controllerRef.current?.focusExhibitByIndex(idx),
    }));

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const getD = () =>
        layoutRef.current.isSmallScreen && layoutRef.current.isPortrait
          ? 0.14 + 0.9 * STEP
          : 0.14;

      const getWalkPose = (th: number): Pose => {
        if (layoutRef.current.isSmallScreen && layoutRef.current.isPortrait) {
          return { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 };
        }
        return { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
      };

      const getFocusPose = (entry: PrintEntry, fromTh: number): Pose => {
        const diff = shortestAngleDiff(fromTh, entry.angle);
        const th = fromTh + diff;
        const portraitSmall =
          layoutRef.current.isSmallScreen && layoutRef.current.isPortrait;
        if (entry.wall === 'outer') {
          return {
            th,
            r: portraitSmall ? R - 5.2 : R - 4.26,
            yaw: Math.PI / 2,
            y: portraitSmall ? PY - 1.05 : PY - 0.52,
            pitch: 0,
          };
        }
        return {
          th,
          r: portraitSmall ? RIN + 5.2 : RIN + 4.26,
          yaw: -Math.PI / 2,
          y: portraitSmall ? PY - 1.05 : PY - 0.52,
          pitch: 0,
        };
      };

      const isSoftwareGl = (() => {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      })();

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const handleContextRestored = () => setContextLost(false);
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#FBF4E7');
      scene.fog = new THREE.Fog('#FBF4E7', 10, 46);

      const camera = new THREE.PerspectiveCamera(
        window.innerWidth >= window.innerHeight ? 56 : 70,
        window.innerWidth / window.innerHeight,
        0.05,
        100
      );

      scene.add(new THREE.HemisphereLight(0xfef9f0, 0xedd5b0, 1.6));
      scene.add(new THREE.AmbientLight(0xfdf6e8, 0.55));

      const disposables: Array<{ dispose: () => void }> = [];

      const outerTex = createVerticalGradientTexture([
        [0, '#F6EAD5'],
        [0.24, '#FCF6EB'],
        [0.64, '#FBF4E7'],
        [0.86, '#F5E4C6'],
        [1, '#E6CCA2'],
      ]);
      const outerGeo = new THREE.CylinderGeometry(R, R, H, 160, 1, true);
      const outerMat = new THREE.MeshBasicMaterial({
        map: outerTex,
        side: THREE.BackSide,
      });
      const outerWall = new THREE.Mesh(outerGeo, outerMat);
      outerWall.position.y = H / 2;
      scene.add(outerWall);
      disposables.push(outerTex, outerGeo, outerMat);

      const innerTex = createVerticalGradientTexture([
        [0, '#F7ECDA'],
        [0.3, '#FCF6EB'],
        [0.8, '#F6E8CF'],
        [1, '#E8CFA7'],
      ]);
      const innerGeo = new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true);
      const innerMat = new THREE.MeshBasicMaterial({
        map: innerTex,
        side: THREE.FrontSide,
      });
      const innerPillar = new THREE.Mesh(innerGeo, innerMat);
      innerPillar.position.y = H / 2;
      scene.add(innerPillar);
      disposables.push(innerTex, innerGeo, innerMat);

      const floorTex = createFloorTexture();
      const floorGeo = new THREE.CircleGeometry(R, 160);
      const floorMat = new THREE.MeshBasicMaterial({ map: floorTex });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);
      disposables.push(floorTex, floorGeo, floorMat);

      const ceilGeo = new THREE.CircleGeometry(R, 160);
      const ceilMat = new THREE.MeshBasicMaterial({
        color: '#F7EBD7',
        side: THREE.BackSide,
      });
      const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
      ceiling.rotation.x = -Math.PI / 2;
      ceiling.position.y = H;
      scene.add(ceiling);
      disposables.push(ceilGeo, ceilMat);

      const { canvases } = getGalleryArtworkAssets();
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const artTextures = canvases.map((c) => {
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
        disposables.push(tex);
        return tex;
      });

      const haloTex = createRadialTexture(0.35, 'rgba(255,250,240,0.95)', 'rgba(255,250,240,0)');
      const shadowTex = createRadialTexture(0.25, 'rgba(42,29,36,0.22)', 'rgba(42,29,36,0)');
      const haloGeo = new THREE.PlaneGeometry(2.1 * PW, 1.75 * PH);
      const haloMat = new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      });
      const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      });
      const frameGeo = new THREE.BoxGeometry(PW + 0.06, PH + 0.06, 0.06);
      const frameMat = new THREE.MeshBasicMaterial({ color: '#C89463' });
      const printGeo = new THREE.PlaneGeometry(PW, PH);
      const labelGeo = new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640);

      disposables.push(
        haloTex,
        shadowTex,
        haloGeo,
        haloMat,
        shadowGeo,
        shadowMat,
        frameGeo,
        frameMat,
        printGeo,
        labelGeo
      );

      const labelCanvases: HTMLCanvasElement[] = [];
      const labelTextures: THREE.CanvasTexture[] = [];
      const labelMats: THREE.MeshBasicMaterial[] = [];
      const printMats: THREE.MeshBasicMaterial[] = [];

      DAY_PLATES.forEach((plate, idx) => {
        const pMat = new THREE.MeshBasicMaterial({ map: artTextures[idx] });
        printMats.push(pMat);
        disposables.push(pMat);

        const lc = document.createElement('canvas');
        lc.width = 640;
        lc.height = 260;
        drawLabelCanvas(lc, `JOUR ${plate.numberLabel}`, plate.title, plate.weekLabel);
        const lTex = new THREE.CanvasTexture(lc);
        lTex.colorSpace = THREE.SRGBColorSpace;
        lTex.anisotropy = maxAniso;
        const lMat = new THREE.MeshBasicMaterial({
          map: lTex,
          transparent: true,
          depthWrite: false,
        });
        labelCanvases.push(lc);
        labelTextures.push(lTex);
        labelMats.push(lMat);
        disposables.push(lTex, lMat);
      });

      const printEntries: PrintEntry[] = [];

      const createExhibitGroup = (
        angle: number,
        radius: number,
        wall: 'outer' | 'inner',
        plateIndex: number
      ) => {
        const group = new THREE.Group();
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);
        group.position.set(x, 0, z);
        if (wall === 'outer') {
          group.lookAt(0, 0, 0);
        } else {
          group.lookAt(x * 2, 0, z * 2);
        }

        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.set(0, PY + 0.05, 0.005);
        group.add(halo);

        const shadow = new THREE.Mesh(shadowGeo, shadowMat);
        shadow.position.set(0.05, PY - 0.06, 0.01);
        group.add(shadow);

        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.set(0, PY, 0.045);
        group.add(frame);

        const printMesh = new THREE.Mesh(printGeo, printMats[plateIndex]);
        printMesh.position.set(0, PY, 0.077);
        printMesh.layers.enable(1);
        group.add(printMesh);

        const labelMesh = new THREE.Mesh(labelGeo, labelMats[plateIndex]);
        labelMesh.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
        group.add(labelMesh);

        scene.add(group);
        const entry: PrintEntry = {
          mesh: printMesh,
          group,
          plateIndex,
          angle,
          wall,
        };
        printMesh.userData.entry = entry;
        printEntries.push(entry);
      };

      // Outer wall: Jour 01..30 sequentially in forward walking direction (-angle)
      for (let s = 0; s < OUTER_COUNT; s++) {
        createExhibitGroup(-(s * Math.PI * 2) / OUTER_COUNT, 17.98, 'outer', s);
      }
      // Inner pillar: 20 spaced plates spanning Days 1..30
      for (let k = 0; k < INNER_COUNT; k++) {
        const dayIdx = Math.floor((k * 30) / INNER_COUNT) % 30;
        createExhibitGroup(-((k + 0.5) * Math.PI * 2) / INNER_COUNT, 12.22, 'inner', dayIdx);
      }

      const initialD = getD();
      const baseWalk = getWalkPose(initialD);
      const currentPose: Pose = {
        ...baseWalk,
        th: reducedMotion ? baseWalk.th : baseWalk.th + 0.16,
        r: reducedMotion ? baseWalk.r : baseWalk.r - 0.35,
      };
      let targetTh = initialD;
      let focusedEntry: PrintEntry | null = null;

      let glide: {
        from: Pose;
        to: Pose;
        startTime: number;
        duration: number;
      } | null = null;

      let intro: {
        fromTh: number;
        fromR: number;
        toTh: number;
        toR: number;
        startTime: number;
        duration: number;
      } | null = null;

      const applyCameraPose = (p: Pose) => {
        const cx = p.r * Math.cos(p.th);
        const cz = p.r * Math.sin(p.th);
        camera.position.set(cx, p.y, cz);

        const tanX = Math.sin(p.th);
        const tanZ = -Math.cos(p.th);
        const normX = Math.cos(p.th);
        const normZ = Math.sin(p.th);

        const dirX = Math.cos(p.yaw) * tanX + Math.sin(p.yaw) * normX;
        const dirZ = Math.cos(p.yaw) * tanZ + Math.sin(p.yaw) * normZ;

        _target.set(cx + dirX, p.y + p.pitch, cz + dirZ);
        camera.lookAt(_target);
      };

      applyCameraPose(currentPose);
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const startFocus = (entry: PrintEntry) => {
        intro = null;
        focusedEntry = entry;
        callbacksRef.current.onFocusChange(entry.plateIndex);
        const to = getFocusPose(entry, currentPose.th);
        if (reducedMotion) {
          Object.assign(currentPose, to);
          targetTh = to.th;
          glide = null;
        } else {
          glide = {
            from: { ...currentPose },
            to,
            startTime: performance.now(),
            duration: 950,
          };
        }
      };

      const stepBack = () => {
        if (!focusedEntry) return;
        focusedEntry = null;
        callbacksRef.current.onFocusChange(null);
        callbacksRef.current.onHoverPillChange({ visible: false, x: 0, y: 0 });
        const d = getD();
        const walkTh = currentPose.th + d;
        targetTh = walkTh;
        const to = getWalkPose(walkTh);
        if (reducedMotion) {
          Object.assign(currentPose, to);
          glide = null;
        } else {
          glide = {
            from: { ...currentPose },
            to,
            startTime: performance.now(),
            duration: 950,
          };
        }
      };

      const stepWalk = (dir: 1 | -1) => {
        if (focusedEntry) stepBack();
        intro = null;
        const d = getD();
        targetTh = (Math.round((targetTh - d) / STEP) - dir) * STEP + d;
        if (reducedMotion) {
          currentPose.th = targetTh;
        }
      };

      const focusExhibitByIndex = (plateIndex: number) => {
        const entry = printEntries.find(
          (e) => e.wall === 'outer' && e.plateIndex === plateIndex
        );
        if (entry) startFocus(entry);
      };

      controllerRef.current = {
        step: stepWalk,
        stepBack,
        focusExhibitByIndex,
      };

      const getProjectedRect = (mesh: THREE.Mesh): ProjectedRect => {
        mesh.updateWorldMatrix(true, false);
        const hw = PW / 2;
        const hh = PH / 2;
        const pts = [
          [-hw, -hh, 0],
          [hw, -hh, 0],
          [-hw, hh, 0],
          [hw, hh, 0],
        ];
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        for (let i = 0; i < 4; i++) {
          _corners[i].set(pts[i][0], pts[i][1], pts[i][2]).applyMatrix4(mesh.matrixWorld);
          _corners[i].project(camera);
          const sx = ((_corners[i].x + 1) / 2) * window.innerWidth;
          const sy = ((-_corners[i].y + 1) / 2) * window.innerHeight;
          minX = Math.min(minX, sx);
          maxX = Math.max(maxX, sx);
          minY = Math.min(minY, sy);
          maxY = Math.max(maxY, sy);
        }
        return {
          left: minX,
          top: minY,
          width: Math.max(40, maxX - minX),
          height: Math.max(54, maxY - minY),
        };
      };

      const raycaster = new THREE.Raycaster();
      raycaster.layers.set(1);
      const pointerNDC = new THREE.Vector2();
      const clickableMeshes = printEntries.map((e) => e.mesh);

      let dragging = false;
      let movedPastThreshold = false;
      let downX = 0;
      let downY = 0;
      let downTargetTh = targetTh;
      let lastRaycast = 0;

      const updateNDC = (clientX: number, clientY: number) => {
        pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
        pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
      };

      const onPointerDown = (e: PointerEvent) => {
        if (layoutRef.current.isOverlayOpen) return;
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        dragging = true;
        movedPastThreshold = false;
        downX = e.clientX;
        downY = e.clientY;
        downTargetTh = targetTh;
        container.style.cursor = 'grabbing';
      };

      const onPointerMove = (e: PointerEvent) => {
        if (layoutRef.current.isOverlayOpen) return;
        if (dragging) {
          const dx = e.clientX - downX;
          const dy = e.clientY - downY;
          if (!movedPastThreshold && Math.hypot(dx, dy) > 6) {
            movedPastThreshold = true;
            intro = null;
            if (focusedEntry) stepBack();
          }
          if (movedPastThreshold) {
            const sens = layoutRef.current.isSmallScreen ? 0.0042 : 0.0022;
            const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
            targetTh = downTargetTh + delta * sens;
            if (reducedMotion) currentPose.th = targetTh;
            return;
          }
        }

        const now = performance.now();
        if (now - lastRaycast < 35) return;
        lastRaycast = now;

        updateNDC(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitEntry = hits[0].object.userData.entry as PrintEntry;
          container.style.cursor = 'pointer';
          if (
            focusedEntry &&
            hitEntry === focusedEntry &&
            !layoutRef.current.isSmallScreen
          ) {
            callbacksRef.current.onHoverPillChange({
              visible: true,
              x: e.clientX,
              y: e.clientY,
            });
          } else {
            callbacksRef.current.onHoverPillChange({ visible: false, x: 0, y: 0 });
          }
        } else {
          container.style.cursor = dragging ? 'grabbing' : 'grab';
          callbacksRef.current.onHoverPillChange({ visible: false, x: 0, y: 0 });
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!dragging) return;
        dragging = false;
        container.style.cursor = 'grab';

        if (!movedPastThreshold && !layoutRef.current.isOverlayOpen) {
          updateNDC(e.clientX, e.clientY);
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          if (hits.length > 0) {
            const hitEntry = hits[0].object.userData.entry as PrintEntry;
            if (focusedEntry && hitEntry === focusedEntry) {
              const rect = getProjectedRect(hitEntry.mesh);
              callbacksRef.current.onHoverPillChange({ visible: false, x: 0, y: 0 });
              callbacksRef.current.onOpenPlate(hitEntry.plateIndex, rect);
            } else {
              startFocus(hitEntry);
            }
          } else if (focusedEntry) {
            stepBack();
          }
        }
      };

      const onWheel = (e: WheelEvent) => {
        if (layoutRef.current.isOverlayOpen) return;
        e.preventDefault();
        intro = null;
        if (focusedEntry) stepBack();
        const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
        targetTh += -dy * 0.0016;
        if (reducedMotion) currentPose.th = targetTh;
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (layoutRef.current.isOverlayOpen) return;
        if (e.key === 'Escape') {
          if (focusedEntry) stepBack();
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          stepWalk(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          stepWalk(-1);
        }
      };

      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.fov = w >= h ? 56 : 70;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      };

      const el = renderer.domElement;
      el.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      el.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onResize);

      let started = false;
      const beginEntrance = () => {
        if (started) return;
        started = true;
        // Redraw all 30 numbered plates & labels once Anton font is loaded
        getGalleryArtworkAssets(true);
        artTextures.forEach((tex) => {
          tex.needsUpdate = true;
        });
        DAY_PLATES.forEach((plate, idx) => {
          drawLabelCanvas(
            labelCanvases[idx],
            `JOUR ${plate.numberLabel}`,
            plate.title,
            plate.weekLabel
          );
          labelTextures[idx].needsUpdate = true;
        });
        setVeilVisible(false);
        callbacksRef.current.onReady();
        if (!reducedMotion) {
          intro = {
            fromTh: currentPose.th,
            fromR: currentPose.r,
            toTh: baseWalk.th,
            toR: baseWalk.r,
            startTime: performance.now(),
            duration: 1400,
          };
        }
      };

      document.fonts.ready.then(beginEntrance);
      const failsafeTimer = window.setTimeout(beginEntrance, 2200);

      let frameId = 0;
      let disposed = false;
      let lastTime = performance.now();

      function afterDraw(cb: () => void) {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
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
        const now = performance.now();
        const dt = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        if (intro) {
          const t = Math.min(1, (now - intro.startTime) / intro.duration);
          const ease = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          currentPose.th = intro.fromTh + (intro.toTh - intro.fromTh) * ease;
          currentPose.r = intro.fromR + (intro.toR - intro.fromR) * ease;
          if (t >= 1) intro = null;
        } else if (glide) {
          const t = Math.min(1, (now - glide.startTime) / glide.duration);
          const eTh = 1 - Math.pow(1 - t, 4);
          const eYaw = 1 - Math.pow(1 - t, 2);
          const eOther = 1 - Math.pow(1 - t, 3);

          currentPose.th = glide.from.th + (glide.to.th - glide.from.th) * eTh;
          currentPose.yaw = glide.from.yaw + (glide.to.yaw - glide.from.yaw) * eYaw;
          currentPose.r = glide.from.r + (glide.to.r - glide.from.r) * eOther;
          currentPose.y = glide.from.y + (glide.to.y - glide.from.y) * eOther;
          currentPose.pitch =
            glide.from.pitch + (glide.to.pitch - glide.from.pitch) * eOther;

          if (t >= 1) {
            glide = null;
          }
        } else if (!focusedEntry) {
          const alpha = reducedMotion ? 1 : 1 - Math.exp(-dt / 0.36);
          currentPose.th += (targetTh - currentPose.th) * alpha;
          const targetWalk = getWalkPose(currentPose.th);
          currentPose.r += (targetWalk.r - currentPose.r) * alpha;
          currentPose.yaw += (targetWalk.yaw - currentPose.yaw) * alpha;
          currentPose.y += (targetWalk.y - currentPose.y) * alpha;
          currentPose.pitch += (targetWalk.pitch - currentPose.pitch) * alpha;
        }

        if (focusedEntry && !glide && layoutRef.current.isSmallScreen) {
          _v3.copy(focusedEntry.mesh.position);
          focusedEntry.group.localToWorld(_v3);
          _v3.project(camera);
          const sx = ((_v3.x + 1) / 2) * window.innerWidth;
          const sy = ((-_v3.y + 1) / 2) * window.innerHeight + 36;
          callbacksRef.current.onHoverPillChange({ visible: true, x: sx, y: sy });
        }

        applyCameraPose(currentPose);
        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }

      if (isSoftwareGl) {
        frameId = window.setTimeout(tick, 16);
      } else {
        frameId = requestAnimationFrame(tick);
      }

      return () => {
        disposed = true;
        clearTimeout(failsafeTimer);
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);

        el.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        el.removeEventListener('wheel', onWheel);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResize);
        el.removeEventListener('webglcontextlost', handleContextLost);
        el.removeEventListener('webglcontextrestored', handleContextRestored);

        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        if (container.contains(el)) {
          container.removeChild(el);
        }
      };
    }, []);

    return (
      <main
        id="gallery"
        className="fixed inset-0 touch-none select-none overflow-hidden"
        style={{ cursor: 'grab', background: 'var(--wall)' }}
      >
        <div ref={mountRef} className="w-full h-full" />

        {contextLost && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[var(--wall)]">
            <p className="font-display text-3xl uppercase tracking-wide mb-3">
              Programme 30 jours
            </p>
            <p className="text-sm text-[var(--ink-60)] max-w-md">
              Utilise le mode Liste ci-dessous pour découvrir les 30 jours et lancer ton diagnostic.
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 transition-opacity duration-900 ease-out"
          style={{
            background: 'var(--wall)',
            opacity: veilVisible ? 1 : 0,
            zIndex: 10,
          }}
        />
      </main>
    );
  }
);
