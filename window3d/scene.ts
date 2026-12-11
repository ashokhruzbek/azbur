import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildMaterials } from './materials';
import { buildWindowGeometry } from './geometry';
import type { ProfileColor, CameraPreset, SceneAPI } from './types';

const CAMERA_PRESETS: Record<CameraPreset, THREE.Vector3> = {
  front:  new THREE.Vector3(0,  0,  2.2),
  back:   new THREE.Vector3(0,  0, -2.2),
  top:    new THREE.Vector3(0,  2.5,  0.001),
  bottom: new THREE.Vector3(0, -2.5,  0.001),
  side:   new THREE.Vector3(2.2,  0,  0),
  cut:    new THREE.Vector3(0.4, 0.4, 1.5),
};

export function createScene(): SceneAPI {
  let container: HTMLElement | null = null;
  let renderer: THREE.WebGLRenderer | null = null;
  let camera: THREE.PerspectiveCamera | null = null;
  let controls: OrbitControls | null = null;
  let animId = 0;
  let autoRotate = true;
  let cutProgress = 0;      // 0 = closed, 1 = fully open
  let explodeT = 0;
  let xRay = false;
  let isVisible = true;
  let observer: IntersectionObserver | null = null;
  let resizeObs: ResizeObserver | null = null;
  let userInteracted = false;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf4f4f5);

  let mat = buildMaterials('silver');
  let { group, parts } = buildWindowGeometry(mat);
  scene.add(group);

  // Soft directional light
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
  dirLight.position.set(3, 5, 4);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  // Ground shadow plane
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 4),
    new THREE.ShadowMaterial({ opacity: 0.12 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // Store base positions for explode
  const basePositions = new Map<THREE.Object3D, THREE.Vector3>();
  const explodeOffsets = new Map<THREE.Object3D, number>(); // mm
  const EXPLODE_SCALE = 0.01; // mm → THREE units

  const explodeMap: Record<string, number> = {
    frame_alu: -70, sash_alu: -70,
    seal: -47,
    glass: 0, thermal: 0, foam: 0, sealant: -12, spacer: -12,
    argon: 0, bead: 90,
  };

  function captureBasePositions() {
    for (const [id, obj] of Object.entries(parts)) {
      basePositions.set(obj, obj.position.clone());
      explodeOffsets.set(obj, (explodeMap[id] ?? 0) * EXPLODE_SCALE);
    }
  }
  captureBasePositions();

  function applyExplode(t: number) {
    for (const [obj, base] of basePositions) {
      const offset = explodeOffsets.get(obj) ?? 0;
      obj.position.copy(base).addScaledVector(new THREE.Vector3(offset, 0, 0), t);
    }
  }

  // Cut plane (clipping): cuts along z axis
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  scene.traverse(obj => {
    if (obj instanceof THREE.Mesh) {
      (obj.material as THREE.Material | THREE.Material[]) instanceof Array
        ? (obj.material as THREE.Material[]).forEach(m => { m.clippingPlanes = [cutPlane]; m.clipShadows = true; })
        : ((obj.material as THREE.Material).clippingPlanes = [cutPlane]);
    }
  });

  function applyCut(progress: number) {
    // progress 0 = no cut (plane far above), 1 = cut at y=0
    const maxY = 1.0; // half height in world units
    cutPlane.constant = THREE.MathUtils.lerp(maxY, 0, progress);
  }

  function animate() {
    if (!renderer || !camera || !controls) return;
    animId = requestAnimationFrame(animate);
    if (!isVisible) return;
    if (autoRotate && !userInteracted) {
      group.rotation.y += prefersReduced ? 0 : 0.003;
    }
    controls.update();
    renderer.render(scene, camera);
  }

  return {
    mount(el: HTMLElement) {
      container = el;
      const isMobile = window.innerWidth < 768;
      const pixelRatio = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);

      const w = el.clientWidth || 800;
      const h = el.clientHeight || 480;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      el.appendChild(renderer.domElement);

      // Environment
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment()).texture;
      scene.environment = envTex;
      pmrem.dispose();

      camera = new THREE.PerspectiveCamera(45, w / h, 0.01, 50);
      camera.position.set(1.2, 0.6, 2.0);
      camera.lookAt(0, 0, 0);
      renderer.localClippingEnabled = true;

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 0.3;
      controls.maxDistance = 6;

      controls.addEventListener('start', () => { userInteracted = true; autoRotate = false; });

      // Intro animation: open cut after 1s
      if (!prefersReduced) {
        setTimeout(() => {
          let t = 0;
          const step = () => {
            t += 0.012;
            if (t >= 1) { t = 1; }
            cutProgress = t;
            applyCut(t);
            if (t < 1) requestAnimationFrame(step);
          };
          step();
        }, 1000);
      }

      // IntersectionObserver — stop render when off-screen
      observer = new IntersectionObserver(entries => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !animId) animate();
      }, { threshold: 0.05 });
      observer.observe(el);

      // ResizeObserver
      const handleResize = () => {
        if (!renderer || !camera || !container) return;
        renderer.setSize(container.clientWidth, container.clientHeight);
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
      };
      resizeObs = new ResizeObserver(handleResize);
      resizeObs.observe(el);

      animate();

      // Initial cut
      applyCut(0);
    },

    unmount() {
      cancelAnimationFrame(animId);
      animId = 0;
      observer?.disconnect();
      resizeObs?.disconnect();
      controls?.dispose();
      scene.traverse(obj => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => m.dispose());
        }
      });
      mat.dispose();
      renderer?.dispose();
      if (renderer && container) container.removeChild(renderer.domElement);
      renderer = null;
    },

    onResize() {
      if (!renderer || !camera || !container) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
    },

    setCutProgress(v: number) {
      cutProgress = v;
      applyCut(v);
    },

    setExplode(v: number) {
      explodeT = v;
      applyExplode(v);
    },

    setXRay(on: boolean) {
      xRay = on;
      mat.setXRay(on);
    },

    setAutoRotate(on: boolean) {
      autoRotate = on;
      userInteracted = !on;
    },

    setProfileColor(c: ProfileColor) {
      mat.updateColor(c);
    },

    setCamera(preset: CameraPreset) {
      if (!camera || !controls) return;
      const target = CAMERA_PRESETS[preset];
      const duration = prefersReduced ? 0 : 900;
      const start = camera.position.clone();
      const t0 = performance.now();
      const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
      const step = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        camera!.position.lerpVectors(start, target, easeOut(p));
        camera!.lookAt(0, 0, 0);
        controls!.target.set(0, 0, 0);
        if (p < 1) requestAnimationFrame(step);
      };
      if (duration > 0) requestAnimationFrame(step);
      else { camera.position.copy(target); camera.lookAt(0, 0, 0); }

      if (preset === 'cut') {
        setTimeout(() => { cutProgress = 1; applyCut(1); }, 300);
      }
    },

    highlightPart(id: string | null) {
      for (const [partId, obj] of Object.entries(parts)) {
        obj.traverse(child => {
          if (child instanceof THREE.Mesh) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach(m => {
              (m as THREE.MeshStandardMaterial).emissive?.setHex(
                id && partId === id ? 0xaa2200 : 0x000000
              );
            });
          }
        });
      }
    },
  };
}
