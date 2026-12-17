import * as THREE from 'three';
import pecas from '../data/pecas.json';
import { DESTAQUES } from '../data/casos.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function createTunnelScene(canvas, { reducedMotion = false } = {}) {
  const BG_COLOR = 0xf7f3ec;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  let width = canvas.clientWidth || window.innerWidth;
  let height = canvas.clientHeight || window.innerHeight;
  const isMobileDevice = isCoarsePointer || width <= 768;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobileDevice,
    alpha: false,
    stencil: false,
    depth: false,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG_COLOR);
  scene.fog = new THREE.Fog(
    BG_COLOR,
    isMobileDevice ? 7 : 9,
    isMobileDevice ? 34 : 44
  );

  let viewportAspect = width / Math.max(1, height);
  let isPortrait = viewportAspect < 0.85;
  let fov = isPortrait ? 62 : 50;

  const getMaxDpr = () => (isMobileDevice ? 1.15 : 2);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getMaxDpr()));

  const camera = new THREE.PerspectiveCamera(fov, viewportAspect, 0.1, 120);
  camera.position.set(0, 0, 6);
  camera.lookAt(0, 0, -6);

  renderer.setSize(width, height, false);

  const textureLoader = new THREE.TextureLoader();
  const textureCache = new Map();
  const pendingInitQueue = [];
  let uploadScheduled = false;
  let inViewport = true;
  let needsRender = true;
  let rafId = 0;
  let destroyed = false;

  const scheduleTick = () => {
    needsRender = true;
    if (!rafId && !destroyed && inViewport) {
      rafId = requestAnimationFrame(tick);
    }
  };

  // Subir como máximo 1 textura por cuadro para evitar trabones en móviles
  function processTextureQueue() {
    uploadScheduled = false;
    if (destroyed || pendingInitQueue.length === 0) return;

    const next = pendingInitQueue.shift();
    if (next) {
      renderer.initTexture(next.tex);
      next.ready = true;
      scheduleTick();
    }

    if (pendingInitQueue.length > 0 && !uploadScheduled) {
      uploadScheduled = true;
      requestAnimationFrame(processTextureQueue);
    }
  }

  function enqueueTextureUpload(record, highPriority) {
    if (highPriority) {
      pendingInitQueue.unshift(record);
    } else {
      pendingInitQueue.push(record);
    }
    if (!uploadScheduled) {
      uploadScheduled = true;
      requestAnimationFrame(processTextureQueue);
    }
  }

  function getSharedTexture(url, priority = false) {
    if (textureCache.has(url)) return textureCache.get(url);

    const record = { tex: null, ready: false };
    const tex = textureLoader.load(url, () => {
      tex.needsUpdate = true;
      enqueueTextureUpload(record, priority);
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = !isMobileDevice;
    tex.minFilter = isMobileDevice
      ? THREE.LinearFilter
      : THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    record.tex = tex;
    textureCache.set(url, record);
    return record;
  }

  function createWallMaterial(texture, initialOpacity = 1) {
    const mipBiasUniform = { value: 0 };
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: initialOpacity,
      depthWrite: false,
      depthTest: false
    });
    // En móviles evitamos el shader personalizado con texture2D(..., bias)
    if (!isMobileDevice) {
      mat.customProgramCacheKey = () => 'variedades-dof-bias';
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uMipBias = mipBiasUniform;
        shader.fragmentShader =
          'uniform float uMipBias;\n' +
          shader.fragmentShader.replace(
            'vec4 sampledDiffuseColor = texture2D( map, vMapUv );',
            'vec4 sampledDiffuseColor = texture2D( map, vMapUv, uMipBias );'
          );
      };
    }
    return { mat, mipBiasUniform };
  }

  const unitPlane = new THREE.PlaneGeometry(1, 1);

  const rand = mulberry32(202604);
  const wallPlanes = [];
  const TOTAL_WALL_PLANES = isMobileDevice ? 46 : 78;

  function angleDiff(a, b) {
    let d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return Math.abs(d);
  }

  function hasDirectOverlap(angle, radius, z) {
    for (const d of DESTAQUES) {
      if (
        Math.abs(z - d.z) < 5.5 &&
        angleDiff(angle, d.angle) < 0.36 &&
        Math.abs(radius - d.radius) < 1.1
      ) {
        return true;
      }
    }
    for (const p of wallPlanes) {
      if (
        Math.abs(z - p.z) < 4.5 &&
        angleDiff(angle, p.angle) < 0.3 &&
        Math.abs(radius - p.radius) < 1.0
      ) {
        return true;
      }
    }
    return false;
  }

  function addWallPlane(piece, angle, radius, z, planeH, priority) {
    const planeW = planeH * piece.aspect;
    const texRecord = getSharedTexture(piece.file, priority);
    const { mat, mipBiasUniform } = createWallMaterial(texRecord.tex, 0);
    const mesh = new THREE.Mesh(unitPlane, mat);

    mesh.scale.set(planeW, planeH, 1);
    mesh.rotation.x = Math.sin(angle) * 0.28;
    mesh.rotation.y = -Math.cos(angle) * 0.32;
    mesh.renderOrder = Math.round(1000 + z * 10);

    scene.add(mesh);

    wallPlanes.push({
      mesh,
      mat,
      texRecord,
      mipBiasUniform,
      angle,
      radius,
      z
    });
  }

  for (let i = 0; i < TOTAL_WALL_PLANES; i++) {
    const piece = pecas[i % pecas.length];
    let angle = i * 2.39996 + (rand() - 0.5) * 0.5;
    if (i < 10 && Math.cos(angle) < 0 && Math.sin(angle) < 0) {
      angle = -angle;
    }

    const radius = 3.5 + rand() * 2.1;
    const z = 3.5 - (i / (TOTAL_WALL_PLANES - 1)) * 99.5 + (rand() - 0.5) * 1.4;
    const planeH = 1.05 + rand() * 1.15;

    for (let attempt = 0; attempt < 6; attempt++) {
      if (!hasDirectOverlap(angle, radius, z)) break;
      angle += 0.48;
      if (i < 10 && Math.cos(angle) < 0 && Math.sin(angle) < 0) {
        angle = -angle;
      }
    }

    addWallPlane(piece, angle, radius, z, planeH, i < 12);
  }

  const leftSideExtras = isMobileDevice
    ? [
        { angle: 2.42, radius: 3.6, z: -4.2, h: 1.5, pieceIdx: 0 },
        { angle: 2.84, radius: 4.1, z: -9.5, h: 1.45, pieceIdx: 2 },
        { angle: 2.22, radius: 4.3, z: -15.0, h: 1.55, pieceIdx: 3 }
      ]
    : [
        { angle: 2.38, radius: 3.65, z: -3.6, h: 1.55, pieceIdx: 0 },
        { angle: 2.86, radius: 4.15, z: -6.8, h: 1.4, pieceIdx: 2 },
        { angle: 2.12, radius: 4.45, z: -10.4, h: 1.65, pieceIdx: 3 },
        { angle: 2.68, radius: 3.75, z: -13.8, h: 1.35, pieceIdx: 5 },
        { angle: 3.04, radius: 4.5, z: -17.2, h: 1.5, pieceIdx: 6 }
      ];

  for (const extra of leftSideExtras) {
    let a = extra.angle;
    for (let attempt = 0; attempt < 6; attempt++) {
      if (!hasDirectOverlap(a, extra.radius, extra.z)) break;
      a += 0.35;
    }
    addWallPlane(
      pecas[extra.pieceIdx % pecas.length],
      a,
      extra.radius,
      extra.z,
      extra.h,
      true
    );
  }

  function applyWallEllipse() {
    const rx = isPortrait ? 0.72 : 1.45;
    const ry = isPortrait ? 1.55 : 1.0;
    for (const p of wallPlanes) {
      p.mesh.position.set(
        Math.cos(p.angle) * p.radius * rx,
        Math.sin(p.angle) * p.radius * ry,
        p.z
      );
    }
  }
  applyWallEllipse();

  const featuredItems = DESTAQUES.map((d, idx) => {
    const isLandscape = d.aspect >= 1;
    const w = isLandscape ? 6 : 4.35;
    const h = w / d.aspect;

    const texRecord = getSharedTexture(d.image, true);
    const mat = new THREE.MeshBasicMaterial({
      map: texRecord.tex,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false
    });
    const mesh = new THREE.Mesh(unitPlane, mat);
    mesh.renderOrder = Math.round(1000 + d.z * 10);
    scene.add(mesh);

    return {
      idx,
      data: d,
      w,
      h,
      mesh,
      mat,
      texRecord,
      puxar: 0,
      fadeOut: 1
    };
  });

  function getCoverDistance(index) {
    const item = featuredItems[index];
    if (!item) return 4;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    if (isPortrait) {
      const distW = item.w / (0.88 * 2 * tanHalf * viewportAspect);
      const distH = item.h / (0.46 * 2 * tanHalf);
      return Math.max(distW, distH);
    }
    const distH = item.h / (2 * tanHalf);
    const distW = item.w / (2 * tanHalf * viewportAspect);
    return 0.94 * Math.min(distH, distW);
  }

  function getPortraitTargetY(index) {
    if (!isPortrait) return 0;
    const dist = getCoverDistance(index);
    const visibleHalfH = dist * Math.tan(THREE.MathUtils.degToRad(fov / 2));
    return visibleHalfH * 0.24;
  }

  function positionFeatured(item) {
    const rx = isPortrait ? 0.72 : 1.45;
    const ry = isPortrait ? 1.55 : 1.0;
    const wallX = Math.cos(item.data.angle) * item.data.radius * rx;
    const wallY = Math.sin(item.data.angle) * item.data.radius * ry;
    const wallRotX = Math.sin(item.data.angle) * 0.28;
    const wallRotY = -Math.cos(item.data.angle) * 0.32;

    const t = smoothstep(0, 1, item.puxar);
    const targetY = getPortraitTargetY(item.idx);

    item.mesh.position.set(
      THREE.MathUtils.lerp(wallX, 0, t),
      THREE.MathUtils.lerp(wallY, targetY, t),
      item.data.z
    );

    const scale = THREE.MathUtils.lerp(0.36, 1, t);
    item.mesh.scale.set(item.w * scale, item.h * scale, 1);
    item.mesh.rotation.x = THREE.MathUtils.lerp(wallRotX, 0, t);
    item.mesh.rotation.y = THREE.MathUtils.lerp(wallRotY, 0, t);
  }

  featuredItems.forEach(positionFeatured);

  renderer.compile(scene, camera);

  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            inViewport = entries[0]?.isIntersecting ?? true;
            if (inViewport) scheduleTick();
          },
          { threshold: 0 }
        )
      : null;
  if (io && canvas.parentElement) {
    io.observe(canvas.parentElement);
  }

  const state = {
    targetZ: 6,
    currentZ: 6,
    pointerTargetX: 0,
    pointerTargetY: 0,
    pointerX: 0,
    pointerY: 0
  };

  const hasFinePointer =
    !reducedMotion &&
    !isCoarsePointer &&
    window.matchMedia('(pointer: fine)').matches;

  const onPointerMove = (e) => {
    if (!hasFinePointer || !inViewport) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    state.pointerTargetX = nx * 0.55;
    state.pointerTargetY = ny * 0.35;
    scheduleTick();
  };

  if (hasFinePointer) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
  }

  function resize() {
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    viewportAspect = width / Math.max(1, height);
    isPortrait = viewportAspect < 0.85;
    fov = isPortrait ? 62 : 50;

    camera.fov = fov;
    camera.aspect = viewportAspect;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, getMaxDpr()));
    renderer.setSize(width, height, false);

    applyWallEllipse();
    featuredItems.forEach(positionFeatured);
    scheduleTick();
  }

  const maxCullZ = isMobileDevice ? 36 : 46;

  function tick() {
    rafId = 0;
    if (destroyed || !inViewport) return;

    let maxPuxar = 0;
    let activeIdx = -1;
    for (let i = 0; i < featuredItems.length; i++) {
      if (featuredItems[i].puxar > maxPuxar) {
        maxPuxar = featuredItems[i].puxar;
        activeIdx = i;
      }
    }

    const zLerp = reducedMotion ? 1 : isMobileDevice ? 0.48 : 0.22;
    const pLerp = reducedMotion ? 1 : 0.08;

    const dz = state.targetZ - state.currentZ;
    const pointerFactor = hasFinePointer ? 1 - maxPuxar * 0.92 : 0;
    const targetPX = state.pointerTargetX * pointerFactor;
    const targetPY = state.pointerTargetY * pointerFactor;
    const dpx = targetPX - state.pointerX;
    const dpy = targetPY - state.pointerY;

    const isSettled =
      Math.abs(dz) < 0.002 &&
      Math.abs(dpx) < 0.001 &&
      Math.abs(dpy) < 0.001;

    if (!needsRender && isSettled) return;

    state.currentZ += dz * zLerp;
    state.pointerX += dpx * pLerp;
    state.pointerY += dpy * pLerp;

    if (Math.abs(dz) < 0.002) state.currentZ = state.targetZ;
    if (Math.abs(dpx) < 0.001) state.pointerX = targetPX;
    if (Math.abs(dpy) < 0.001) state.pointerY = targetPY;

    camera.position.set(state.pointerX, state.pointerY, state.currentZ);
    camera.lookAt(
      state.pointerX * 0.3,
      state.pointerY * 0.3,
      state.currentZ - 12
    );

    const backgroundFade = 1 - smoothstep(0.05, 0.85, maxPuxar);

    for (const p of wallPlanes) {
      const d = state.currentZ - p.z;
      if (!p.texRecord.ready || d < -1 || d > maxCullZ || backgroundFade <= 0.004) {
        p.mesh.visible = false;
        continue;
      }
      const distAlpha = smoothstep(0.4, 2.2, d);
      const opacity = distAlpha * backgroundFade;
      if (opacity <= 0.004) {
        p.mesh.visible = false;
        continue;
      }
      p.mesh.visible = true;
      p.mat.opacity = opacity;
      p.mesh.renderOrder = Math.round(1000 + p.z * 10);

      if (!isMobileDevice) {
        if (d < 6) {
          p.mipBiasUniform.value = Math.max(0, (6 - d) * 0.45);
        } else if (d > 22) {
          p.mipBiasUniform.value = Math.min(3, (d - 22) * 0.12);
        } else {
          p.mipBiasUniform.value = 0;
        }
      }
    }

    for (const item of featuredItems) {
      const d = state.currentZ - item.data.z;
      const isPulled = item.idx === activeIdx && maxPuxar > 0.02;
      const otherFade = isPulled ? 1 : backgroundFade;

      if (
        !item.texRecord.ready ||
        d < -0.8 ||
        d > maxCullZ ||
        otherFade <= 0.004 ||
        item.fadeOut <= 0.004
      ) {
        item.mesh.visible = false;
        continue;
      }

      positionFeatured(item);
      const passThroughFade = d < 0.85 ? smoothstep(-0.35, 0.85, d) : 1;
      const opacity = passThroughFade * item.fadeOut * otherFade;

      if (opacity <= 0.004) {
        item.mesh.visible = false;
        continue;
      }

      item.mesh.visible = true;
      item.mat.opacity = opacity;
      item.mesh.renderOrder = isPulled
        ? 2000
        : Math.round(1000 + item.data.z * 10);
    }

    renderer.render(scene, camera);
    needsRender = !isSettled;
    if (needsRender) {
      rafId = requestAnimationFrame(tick);
    }
  }

  scheduleTick();

  return {
    setTargetZ(z) {
      state.targetZ = z;
      scheduleTick();
    },
    setFeaturedPuxar(index, val) {
      const item = featuredItems[index];
      if (!item) return;
      item.puxar = val;
      scheduleTick();
    },
    setFeaturedFade(index, val) {
      const item = featuredItems[index];
      if (!item) return;
      item.fadeOut = val;
      scheduleTick();
    },
    getCoverDistance,
    requestRender: scheduleTick,
    resize,
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (io) io.disconnect();
      if (hasFinePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      unitPlane.dispose();
      for (const rec of textureCache.values()) {
        if (rec.tex) rec.tex.dispose();
      }
      renderer.dispose();
    }
  };
}
