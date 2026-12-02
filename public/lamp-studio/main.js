import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { XRControllerModelFactory } from 'three/addons/webxr/XRControllerModelFactory.js';

// =============================================================================
// 1. SCENE, RENDERER & XR RIG (100% SELF-HOSTED — ZERO EXTERNAL CDN)
// =============================================================================
const host = document.getElementById('canvas-host');
const loaderEl = document.getElementById('loader');
const progressBar = document.getElementById('progress-bar');
const loaderStatus = document.getElementById('loader-status');
const hudZone = document.getElementById('hud-zone');
const btnLighting = document.getElementById('btn-lighting');
const btnExplodeAll = document.getElementById('btn-explode');
const inspectBanner = document.getElementById('inspect-banner');
const inspectTitle = document.getElementById('inspect-title');
const inspectSub = document.getElementById('inspect-sub');
const btnInspectExplode = document.getElementById('btn-inspect-explode');
const btnInspectReturn = document.getElementById('btn-inspect-return');

window.addEventListener('error', (e) => {
  loaderStatus.textContent = `Runtime error: ${e.message}`;
});

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd8d6d0);

const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.04, 48);
camera.position.set(0, 1.65, 0);

const xrRig = new THREE.Group();
xrRig.name = 'XR_Rig';
xrRig.add(camera);
scene.add(xrRig);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
host.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.style.bottom = '22px';
document.body.appendChild(vrButton);

// =============================================================================
// 2. BOOKMARKS (Blender (X, Y, Z) -> Three.js (X, Z, -Y))
// =============================================================================
const BOOKMARKS = [
  { name: 'Studio Courtyard Overview', pos: new THREE.Vector3( 0.00, 0,  2.70), yaw:  0.0 },
  { name: 'Bay 01 · Metal Anglepoise', pos: new THREE.Vector3(-2.35, 0,  0.15), yaw:  Math.PI * 0.5 },
  { name: 'Bay 02 · Timber Kumiko',    pos: new THREE.Vector3( 0.00, 0, -1.70), yaw:  0.0 },
  { name: 'Bay 03 · Foam-Core Models', pos: new THREE.Vector3( 2.35, 0,  0.15), yaw: -Math.PI * 0.5 },
];

let desktopYaw = 0.0;
let desktopPitch = -0.08;

function jumpToBookmark(idx) {
  const bm = BOOKMARKS[idx];
  if (!bm) return;
  if (desktopInspectedLamp) releaseDesktopInspect();
  if (renderer.xr.isPresenting) {
    const camLocal = camera.position;
    xrRig.position.set(bm.pos.x - camLocal.x, bm.pos.y, bm.pos.z - camLocal.z);
    xrRig.rotation.y = bm.yaw;
  } else {
    xrRig.position.copy(bm.pos);
    xrRig.rotation.y = 0;
    desktopYaw = bm.yaw;
    desktopPitch = -0.08;
  }
  document.querySelectorAll('.studio-btn[data-bm]').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.bm) === idx);
  });
  updateZoneUI();
}

// =============================================================================
// 3. STUDIO LIGHTING (DAYLIGHT <-> EVENING GALLERY, BAKED MAT POOLS SHINE!)
// =============================================================================
const hemiLight = new THREE.HemisphereLight(0xfaf8f4, 0x8f8a80, 1.32);
scene.add(hemiLight);

const sunDirLight = new THREE.DirectionalLight(0xfff6e8, 1.50);
sunDirLight.position.set(-4.5, 6.5, 2.2);
scene.add(sunDirLight);

const fillDirLight = new THREE.DirectionalLight(0xe6eefc, 0.55);
fillDirLight.position.set(4.5, 4.0, -2.5);
scene.add(fillDirLight);

const warmCenterLight = new THREE.PointLight(0xffdfb0, 0.30, 14, 1.5);
warmCenterLight.position.set(0, 2.5, 0.3);
scene.add(warmCenterLight);

let cuttingMatMaterials = [];
let isEveningMode = false;

function setLightingMode(evening) {
  isEveningMode = evening;
  if (evening) {
    scene.background.setHex(0x16191e);
    hemiLight.intensity = 0.34;
    hemiLight.color.setHex(0x8fa2bf);
    hemiLight.groundColor.setHex(0x282622);
    sunDirLight.intensity = 0.24;
    fillDirLight.intensity = 0.16;
    warmCenterLight.intensity = 1.45;
    renderer.toneMappingExposure = 1.08;
    // Boost baked warm lamp light-pools on all 22 cutting mats in Evening mode!
    for (const m of cuttingMatMaterials) m.emissiveIntensity = 1.15;
    btnLighting.textContent = '☾ Evening';
    btnLighting.classList.add('active');
  } else {
    scene.background.setHex(0xd8d6d0);
    hemiLight.intensity = 1.32;
    hemiLight.color.setHex(0xfaf8f4);
    hemiLight.groundColor.setHex(0x8f8a80);
    sunDirLight.intensity = 1.50;
    fillDirLight.intensity = 0.55;
    warmCenterLight.intensity = 0.30;
    renderer.toneMappingExposure = 1.02;
    for (const m of cuttingMatMaterials) m.emissiveIntensity = 0.48;
    btnLighting.textContent = '☀ Daylight';
    btnLighting.classList.remove('active');
  }
  drawWristCard();
}

btnLighting.addEventListener('click', () => setLightingMode(!isEveningMode));
document.querySelectorAll('.studio-btn[data-bm]').forEach(btn => {
  btn.addEventListener('click', () => jumpToBookmark(Number(btn.dataset.bm)));
});

// =============================================================================
// 4. INTERACTIVE LAMP REGISTRY (PICK UP + RETURN + EXPLODED FLAGSHIPS)
// =============================================================================
const navMeshes = [];
const interactiveLamps = new Map(); // id -> state object
const lampHitMeshes = [];           // all meshes inside interactive lamps for raycasting
let manifestData = null;
let allFlagshipsExploded = false;

function registerInteractiveLamps(rootScene, manifest) {
  const metaById = new Map((manifest?.lamps || []).map(l => [l.id, l]));
  rootScene.updateMatrixWorld(true);

  rootScene.traverse((obj) => {
    if (obj.name.startsWith('Interact_Lamp_')) {
      const id = obj.name.replace('Interact_Lamp_', '');
      const meta = metaById.get(id) || { id, title: id, is_explodable: false, explode_offsets_yup: {} };

      // Capture exact home transform in parent (scene) space!
      const homePos = obj.position.clone();
      const homeQuat = obj.quaternion.clone();
      const homeParent = obj.parent;

      // Register explode sub-assemblies if this is an end-of-line flagship (M08, K06, F08)
      const explodeChildren = [];
      if (meta.is_explodable) {
        const offsets = meta.explode_offsets_yup || {};
        for (const ch of obj.children) {
          // Match suffix like 01_Base_Plinth .. 06_LED_Emitter
          let offArr = [0, 0, 0];
          for (const [k, vec] of Object.entries(offsets)) {
            if (ch.name.includes(k)) { offArr = vec; break; }
          }
          explodeChildren.push({
            obj: ch,
            basePos: ch.position.clone(),
            offset: new THREE.Vector3(offArr[0], offArr[1], offArr[2]),
          });
        }
      }

      const state = {
        id,
        meta,
        root: obj,
        homeParent,
        homePos,
        homeQuat,
        grabbedBy: null,        // XR controller or 'desktop'
        returning: false,
        returnProgress: 1,
        returnStartPos: new THREE.Vector3(),
        returnStartQuat: new THREE.Quaternion(),
        explodedTarget: 0,      // 0 = assembled, 1 = exploded
        explodedCurrent: 0,
        explodeChildren,
      };
      interactiveLamps.set(id, state);

      obj.traverse((child) => {
        if (child.isMesh) {
          child.userData.lampId = id;
          lampHitMeshes.push(child);
        }
      });
    }
  });
}

function toggleLampExplode(lampState, forceVal = null) {
  if (!lampState || !lampState.meta.is_explodable) return;
  lampState.explodedTarget = forceVal !== null ? (forceVal ? 1 : 0) : (lampState.explodedTarget > 0.5 ? 0 : 1);
  if (desktopInspectedLamp === lampState) {
    btnInspectExplode.textContent = lampState.explodedTarget > 0.5 ? '✦ Assemble' : '✦ Explode';
    btnInspectExplode.classList.toggle('active', lampState.explodedTarget > 0.5);
  }
  drawWristCard();
}

function toggleAllFlagships() {
  allFlagshipsExploded = !allFlagshipsExploded;
  for (const st of interactiveLamps.values()) {
    if (st.meta.is_explodable) {
      st.explodedTarget = allFlagshipsExploded ? 1 : 0;
    }
  }
  btnExplodeAll.classList.toggle('active', allFlagshipsExploded);
  btnExplodeAll.textContent = allFlagshipsExploded ? '✦ Reassemble Flagships (E)' : '✦ Explode Flagships (E)';
  drawWristCard();
}
btnExplodeAll.addEventListener('click', toggleAllFlagships);

function startReturnHome(lampState) {
  if (!lampState) return;
  // Re-attach cleanly to homeParent preserving current world transform, then ease back to cutting mat!
  lampState.homeParent.attach(lampState.root);
  lampState.grabbedBy = null;
  lampState.returning = true;
  lampState.returnProgress = 0;
  lampState.returnStartPos.copy(lampState.root.position);
  lampState.returnStartQuat.copy(lampState.root.quaternion);
}

// =============================================================================
// 5. LOAD SELF-HOSTED DRACO + WEBP STUDIO GLB & EXHIBITION MANIFEST
// =============================================================================
const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./vendor/draco/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

async function initStudio() {
  try {
    const resp = await fetch('./assets/exhibition_manifest.json');
    if (resp.ok) manifestData = await resp.json();
  } catch (e) {
    console.warn('Manifest optional load warning:', e);
  }

  gltfLoader.load(
    './assets/lamp_design_studio_v2.glb',
    (gltf) => {
      const model = gltf.scene;
      model.traverse((obj) => {
        if (obj.name === 'NavFloor_Walkable') {
          obj.visible = false;
          navMeshes.push(obj);
          return;
        }
        if (obj.isMesh && obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m.map) {
              m.map.anisotropy = maxAniso;
              m.map.needsUpdate = true;
            }
            if (m.emissiveMap) {
              m.emissiveMap.anisotropy = maxAniso;
            }
            if (m.name && m.name.includes('CuttingMatTop')) {
              cuttingMatMaterials.push(m);
            }
            if (m.name && m.name.toLowerCase().includes('paper')) {
              m.side = THREE.DoubleSide;
            }
          }
        }
      });
      scene.add(model);
      registerInteractiveLamps(model, manifestData);
      jumpToBookmark(0);
      progressBar.style.width = '100%';
      loaderStatus.textContent = `Studio ready (${interactiveLamps.size} interactive lamps)`;
      setTimeout(() => loaderEl.classList.add('hidden'), 280);
    },
    (xhr) => {
      if (xhr.total > 0) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        progressBar.style.width = `${pct}%`;
        loaderStatus.textContent = `Loading studio (${(xhr.loaded / 1048576).toFixed(1)} / ${(xhr.total / 1048576).toFixed(1)} MB)…`;
      }
    },
    (err) => {
      console.error('GLB Load Error:', err);
      loaderStatus.textContent = 'Error loading assets/lamp_design_studio_v2.glb';
    }
  );
}
initStudio();

// =============================================================================
// 6. DIEGETIC LEFT-WRIST GUIDE PLAQUE & ZONE TRACKER
// =============================================================================
const worldPosTmp = new THREE.Vector3();
let currentZoneName = 'Studio Courtyard Overview';
let hoveredLampLabel = 'Aim at any lamp to pick up or inspect';

function detectZone(pos) {
  if (pos.x < -1.55) return 'Bay 01 · Metal Anglepoise';
  if (pos.x >  1.55) return 'Bay 03 · Foam-Core Induction';
  if (pos.z < -0.60) return 'Bay 02 · Timber Kumiko-Truss';
  return 'Studio Courtyard Overview';
}

const wristCanvas = document.createElement('canvas');
wristCanvas.width = 512;
wristCanvas.height = 280;
const wristCtx = wristCanvas.getContext('2d');
const wristTex = new THREE.CanvasTexture(wristCanvas);
wristTex.colorSpace = THREE.SRGBColorSpace;
wristTex.anisotropy = maxAniso;

function drawWristCard() {
  const c = wristCtx;
  c.fillStyle = '#111518';
  c.fillRect(0, 0, 512, 280);
  c.fillStyle = '#1a3d38';
  c.fillRect(0, 0, 512, 46);
  c.fillStyle = '#5eead4';
  c.font = 'bold 19px -apple-system, sans-serif';
  c.fillText('OPEN-VIS LAMP STUDIO V2 · QUEST 3', 18, 30);

  c.fillStyle = '#ffffff';
  c.font = 'bold 24px -apple-system, sans-serif';
  c.fillText(currentZoneName, 18, 84);

  c.fillStyle = '#fbbf24';
  c.font = 'bold 17px -apple-system, sans-serif';
  c.fillText(hoveredLampLabel.slice(0, 44), 18, 114);

  c.fillStyle = '#cbd5e1';
  c.font = '17px -apple-system, sans-serif';
  c.fillText('Grip: Pick Up Lamp (Release -> Auto Return)', 18, 152);
  c.fillText('Trigger: Teleport  |  On M08/K06/F08: Explode', 18, 182);
  c.fillText('L-Stick: Walk   ·   R-Stick: 30° Snap Turn', 18, 212);
  c.fillText(`A/X: ${isEveningMode ? 'Evening' : 'Daylight'}   ·   B/Y: Explode All 3`, 18, 246);

  c.strokeStyle = 'rgba(255,255,255,0.22)';
  c.lineWidth = 4;
  c.strokeRect(2, 2, 508, 276);
  wristTex.needsUpdate = true;
}
drawWristCard();

const wristCardMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(0.19, 0.104),
  new THREE.MeshBasicMaterial({ map: wristTex })
);
wristCardMesh.position.set(0.0, 0.06, -0.02);
wristCardMesh.rotation.set(-0.52, 0.15, 0);

function updateZoneUI() {
  camera.getWorldPosition(worldPosTmp);
  const z = detectZone(worldPosTmp);
  if (z !== currentZoneName) {
    currentZoneName = z;
    hudZone.textContent = `Location: ${z}`;
    drawWristCard();
  }
}

// =============================================================================
// 7. QUEST 3 CONTROLLERS: LASER AIM, GRIP PICK-UP/RETURN, EXPLODE, TELEPORT
// =============================================================================
const controllerModelFactory = new XRControllerModelFactory();
const controllers = [];
let teleportController = null;
let teleportHitPoint = null;

const ARC_STEPS = 24;
const arcPositions = new Float32Array((ARC_STEPS + 1) * 3);
const arcGeo = new THREE.BufferGeometry();
arcGeo.setAttribute('position', new THREE.BufferAttribute(arcPositions, 3));
const arcLine = new THREE.Line(arcGeo, new THREE.LineBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.92 }));
arcLine.visible = false;
arcLine.frustumCulled = false;
scene.add(arcLine);

const ringMesh = new THREE.Mesh(
  new THREE.RingGeometry(0.14, 0.21, 32),
  new THREE.MeshBasicMaterial({ color: 0x5eead4, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
);
ringMesh.rotation.x = -Math.PI / 2;
ringMesh.visible = false;
scene.add(ringMesh);

const raycaster = new THREE.Raycaster();
const downDir = new THREE.Vector3(0, -1, 0);
const tmpMat4 = new THREE.Matrix4();

function raycastLampFromController(ctrl, maxDist = 2.8) {
  if (lampHitMeshes.length === 0) return null;
  tmpMat4.identity().extractRotation(ctrl.matrixWorld);
  raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
  raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tmpMat4);
  raycaster.far = maxDist;
  const hits = raycaster.intersectObjects(lampHitMeshes, false);
  if (hits.length === 0) return null;
  const id = hits[0].object.userData.lampId;
  return interactiveLamps.get(id) || null;
}

for (let i = 0; i < 2; i++) {
  const ctrl = renderer.xr.getController(i);

  // Subtle aim laser ray on each controller
  const laserGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -1.8),
  ]);
  const laserMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });
  const laser = new THREE.Line(laserGeo, laserMat);
  ctrl.add(laser);
  ctrl.userData.laser = laser;
  ctrl.userData.grabbedLamp = null;

  // GRIP (squeeze): Pick up any lamp & inspect freely -> auto-returns to mat on release!
  ctrl.addEventListener('squeezestart', () => {
    const hitLamp = raycastLampFromController(ctrl, 2.4);
    if (hitLamp && hitLamp.grabbedBy === null) {
      hitLamp.returning = false;
      hitLamp.grabbedBy = ctrl;
      ctrl.userData.grabbedLamp = hitLamp;
      ctrl.attach(hitLamp.root);
      // Bring gently into comfortable hand-inspect distance (~0.32 m in front of controller if grabbed from afar)
      if (hitLamp.root.position.length() > 0.48) {
        hitLamp.root.position.set(0, -0.06, -0.32);
      }
      hoveredLampLabel = `Holding: ${hitLamp.meta.title}`;
      drawWristCard();
    }
  });
  ctrl.addEventListener('squeezeend', () => {
    const held = ctrl.userData.grabbedLamp;
    if (held) {
      ctrl.userData.grabbedLamp = null;
      startReturnHome(held);
      hoveredLampLabel = `Returning ${held.meta.id} to cutting mat`;
      drawWristCard();
    }
  });

  // TRIGGER (select): Explode flagship if pointing at M08/K06/F08, else parabolic teleport!
  ctrl.addEventListener('selectstart', () => {
    const hitLamp = raycastLampFromController(ctrl, 3.2);
    if (hitLamp && hitLamp.meta.is_explodable) {
      toggleLampExplode(hitLamp);
      return;
    }
    teleportController = ctrl;
  });
  ctrl.addEventListener('selectend', () => {
    if (teleportController === ctrl) {
      if (teleportHitPoint) {
        const camLocal = camera.position;
        xrRig.position.set(
          teleportHitPoint.x - camLocal.x,
          teleportHitPoint.y,
          teleportHitPoint.z - camLocal.z
        );
        updateZoneUI();
      }
      teleportController = null;
      teleportHitPoint = null;
      arcLine.visible = false;
      ringMesh.visible = false;
    }
  });

  ctrl.addEventListener('connected', (e) => {
    ctrl.userData.handedness = e.data.handedness;
    if (e.data.handedness === 'left') ctrl.add(wristCardMesh);
  });

  xrRig.add(ctrl);
  controllers.push(ctrl);

  const grip = renderer.xr.getControllerGrip(i);
  grip.add(controllerModelFactory.createControllerModel(grip));
  xrRig.add(grip);
}

renderer.xr.addEventListener('sessionstart', () => {
  document.body.classList.add('in-xr');
  if (desktopInspectedLamp) releaseDesktopInspect();
  camera.position.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
});
renderer.xr.addEventListener('sessionend', () => {
  document.body.classList.remove('in-xr');
  // Return any held VR lamps gracefully on exit
  for (const ctrl of controllers) {
    if (ctrl.userData.grabbedLamp) {
      startReturnHome(ctrl.userData.grabbedLamp);
      ctrl.userData.grabbedLamp = null;
    }
  }
  camera.position.set(0, 1.65, 0);
  xrRig.rotation.y = 0;
});

function updateTeleportArc() {
  if (!teleportController || navMeshes.length === 0) {
    arcLine.visible = false; ringMesh.visible = false; return;
  }
  const p0 = new THREE.Vector3();
  const dir = new THREE.Vector3(0, 0, -1);
  const q = new THREE.Quaternion();
  teleportController.getWorldPosition(p0);
  teleportController.getWorldQuaternion(q);
  dir.applyQuaternion(q).normalize();

  const v0 = dir.multiplyScalar(7.4);
  const g = -9.8;
  let prev = p0.clone(), hit = null, hitIdx = ARC_STEPS;
  arcPositions[0] = prev.x; arcPositions[1] = prev.y; arcPositions[2] = prev.z;

  for (let i = 1; i <= ARC_STEPS; i++) {
    const t = i * 0.065;
    const curr = new THREE.Vector3(p0.x + v0.x * t, p0.y + v0.y * t + 0.5 * g * t * t, p0.z + v0.z * t);
    if (!hit) {
      const seg = curr.clone().sub(prev);
      const len = seg.length();
      if (len > 0.001) {
        raycaster.set(prev, seg.normalize());
        raycaster.far = len + 0.02;
        const hits = raycaster.intersectObjects(navMeshes, false);
        if (hits.length > 0) { hit = hits[0].point.clone(); hitIdx = i; }
      }
    }
    const wp = hit || curr;
    arcPositions[i * 3] = wp.x; arcPositions[i * 3 + 1] = wp.y; arcPositions[i * 3 + 2] = wp.z;
    prev = curr;
  }
  arcGeo.attributes.position.needsUpdate = true;
  arcGeo.setDrawRange(0, hitIdx + 1);
  arcLine.visible = true;
  arcLine.material.color.setHex(hit ? 0x5eead4 : 0xf87171);
  teleportHitPoint = hit;
  if (hit) { ringMesh.position.set(hit.x, hit.y + 0.012, hit.z); ringMesh.visible = true; }
  else { ringMesh.visible = false; }
}

function isWalkableXZ(wx, wz) {
  if (navMeshes.length === 0) return true;
  raycaster.set(new THREE.Vector3(wx, 2.0, wz), downDir);
  raycaster.far = 3.0;
  return raycaster.intersectObjects(navMeshes, false).length > 0;
}

function tryMoveRig(dx, dz) {
  camera.getWorldPosition(worldPosTmp);
  const nx = worldPosTmp.x + dx, nz = worldPosTmp.z + dz;
  if (isWalkableXZ(nx, nz)) { xrRig.position.x += dx; xrRig.position.z += dz; }
  else if (isWalkableXZ(nx, worldPosTmp.z)) { xrRig.position.x += dx; }
  else if (isWalkableXZ(worldPosTmp.x, nz)) { xrRig.position.z += dz; }
}

let snapReady = true, aBtnPrev = false, bBtnPrev = false;

function pollXRGamepads(dt) {
  const session = renderer.xr.getSession();
  if (!session) return;
  let aDown = false, bDown = false;

  for (const src of session.inputSources) {
    const gp = src.gamepad;
    if (!gp) continue;
    if (gp.buttons.length > 4 && gp.buttons[4].pressed) aDown = true;
    if (gp.buttons.length > 5 && gp.buttons[5].pressed) bDown = true;

    const axX = gp.axes.length >= 4 ? gp.axes[2] : (gp.axes[0] || 0);
    const axY = gp.axes.length >= 4 ? gp.axes[3] : (gp.axes[1] || 0);
    if (src.handedness === 'left') {
      if (Math.hypot(axX, axY) > 0.16) {
        const fwd = new THREE.Vector3();
        camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
        const right = new THREE.Vector3().crossVectors(fwd, THREE.Object3D.DEFAULT_UP).normalize();
        const move = new THREE.Vector3().addScaledVector(fwd, -axY * 2.1 * dt).addScaledVector(right, axX * 2.1 * dt);
        tryMoveRig(move.x, move.z);
      }
    } else if (src.handedness === 'right') {
      if (Math.abs(axX) > 0.65 && snapReady) {
        xrRig.rotation.y += THREE.MathUtils.degToRad(30) * (axX > 0 ? -1 : 1);
        snapReady = false;
      } else if (Math.abs(axX) < 0.25) {
        snapReady = true;
      }
    }
  }
  if (aDown && !aBtnPrev) setLightingMode(!isEveningMode);
  if (bDown && !bBtnPrev) toggleAllFlagships();
  aBtnPrev = aDown; bBtnPrev = bDown;
}

// =============================================================================
// 8. DESKTOP INTERACTION: CLICK TO PICK UP & ROTATE LAMP, RETURN TO MAT, WASD
// =============================================================================
let desktopInspectedLamp = null;

function pickUpDesktopInspect(lampState) {
  if (desktopInspectedLamp === lampState) return;
  if (desktopInspectedLamp) releaseDesktopInspect();

  desktopInspectedLamp = lampState;
  lampState.returning = false;
  lampState.grabbedBy = 'desktop';
  camera.attach(lampState.root);
  // Position comfortably centered 0.62 m in front of desktop camera!
  const dropY = -(lampState.meta.height_m || 0.35) * 0.48;
  lampState.root.position.set(0, dropY, -0.66);

  inspectTitle.textContent = `${lampState.meta.id} · ${lampState.meta.title}`;
  inspectSub.textContent = `${lampState.meta.materials} — Drag to spin 360°`;
  if (lampState.meta.is_explodable) {
    btnInspectExplode.style.display = 'inline-block';
    btnInspectExplode.textContent = lampState.explodedTarget > 0.5 ? '✦ Assemble' : '✦ Explode';
    btnInspectExplode.classList.toggle('active', lampState.explodedTarget > 0.5);
  } else {
    btnInspectExplode.style.display = 'none';
  }
  inspectBanner.classList.add('visible');
}

function releaseDesktopInspect() {
  if (!desktopInspectedLamp) return;
  const st = desktopInspectedLamp;
  desktopInspectedLamp = null;
  startReturnHome(st);
  inspectBanner.classList.remove('visible');
}

btnInspectReturn.addEventListener('click', releaseDesktopInspect);
btnInspectExplode.addEventListener('click', () => {
  if (desktopInspectedLamp) toggleLampExplode(desktopInspectedLamp);
});

const keys = new Set();
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  keys.add(k);
  if (k === '0') jumpToBookmark(0);
  if (k === '1') jumpToBookmark(1);
  if (k === '2') jumpToBookmark(2);
  if (k === '3') jumpToBookmark(3);
  if (k === 'l') setLightingMode(!isEveningMode);
  if (k === 'e') toggleAllFlagships();
  if (k === 'escape' && desktopInspectedLamp) releaseDesktopInspect();
});
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

let dragging = false, pointerMoved = 0, lastX = 0, lastY = 0;
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (renderer.xr.isPresenting) return;
  dragging = true; pointerMoved = 0; lastX = e.clientX; lastY = e.clientY;
});
window.addEventListener('pointerup', (e) => {
  if (!dragging) return;
  dragging = false;
  if (renderer.xr.isPresenting || pointerMoved > 6) return;

  // Clean click (not drag): check if clicking a lamp to pick up / inspect!
  const ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  raycaster.far = 12;
  const hits = raycaster.intersectObjects(lampHitMeshes, false);
  if (hits.length > 0) {
    const st = interactiveLamps.get(hits[0].object.userData.lampId);
    if (st) {
      if (desktopInspectedLamp === st && st.meta.is_explodable) {
        toggleLampExplode(st);
      } else {
        pickUpDesktopInspect(st);
      }
    }
  } else if (desktopInspectedLamp) {
    releaseDesktopInspect();
  }
});
window.addEventListener('pointermove', (e) => {
  if (!dragging || renderer.xr.isPresenting) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  pointerMoved += Math.hypot(dx, dy);
  lastX = e.clientX; lastY = e.clientY;

  if (desktopInspectedLamp) {
    desktopInspectedLamp.root.rotation.y += dx * 0.011;
    desktopInspectedLamp.root.rotation.x += dy * 0.008;
  } else {
    desktopYaw   -= dx * 0.0042;
    desktopPitch -= dy * 0.0036;
    desktopPitch = Math.max(-1.25, Math.min(1.10, desktopPitch));
  }
});

renderer.domElement.addEventListener('dblclick', (e) => {
  if (renderer.xr.isPresenting || navMeshes.length === 0 || desktopInspectedLamp) return;
  const ndc = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  raycaster.far = 20;
  const hits = raycaster.intersectObjects(navMeshes, false);
  if (hits.length > 0) {
    xrRig.position.set(hits[0].point.x, hits[0].point.y, hits[0].point.z);
    updateZoneUI();
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// =============================================================================
// 9. ANIMATION LOOP (SMOOTH RETURN-TO-MAT + EXPLODED VIEW EASING + HOVER RAY)
// =============================================================================
const clock = new THREE.Clock();
let uiTick = 0;

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);

  // Smoothly animate returning lamps & flagship explosions!
  for (const st of interactiveLamps.values()) {
    if (st.returning) {
      st.returnProgress = Math.min(1, st.returnProgress + dt / 0.45);
      const e = easeOutCubic(st.returnProgress);
      st.root.position.lerpVectors(st.returnStartPos, st.homePos, e);
      st.root.quaternion.slerpQuaternions(st.returnStartQuat, st.homeQuat, e);
      if (st.returnProgress >= 1) {
        st.returning = false;
        st.root.position.copy(st.homePos);
        st.root.quaternion.copy(st.homeQuat);
      }
    }
    if (st.explodeChildren.length > 0 && Math.abs(st.explodedCurrent - st.explodedTarget) > 0.0005) {
      const step = dt / 0.60;
      st.explodedCurrent += Math.sign(st.explodedTarget - st.explodedCurrent) * Math.min(step, Math.abs(st.explodedTarget - st.explodedCurrent));
      const e = easeInOutCubic(st.explodedCurrent);
      for (const part of st.explodeChildren) {
        part.obj.position.copy(part.basePos).addScaledVector(part.offset, e);
      }
    }
  }

  if (renderer.xr.isPresenting) {
    pollXRGamepads(dt);
    updateTeleportArc();

    // Update controller laser highlight colors when pointing at any lamp!
    let newHover = null;
    for (const ctrl of controllers) {
      if (ctrl.userData.grabbedLamp) {
        ctrl.userData.laser.visible = false;
      } else {
        ctrl.userData.laser.visible = true;
        const h = raycastLampFromController(ctrl, 2.8);
        if (h) {
          ctrl.userData.laser.material.color.setHex(h.meta.is_explodable ? 0xfbbf24 : 0x5eead4);
          ctrl.userData.laser.material.opacity = 0.92;
          newHover = h;
        } else {
          ctrl.userData.laser.material.color.setHex(0x94a3b8);
          ctrl.userData.laser.material.opacity = 0.35;
        }
      }
    }
    if (newHover) {
      const nextLbl = newHover.meta.is_explodable
        ? `${newHover.meta.id} · Trigger=Explode · Grip=Pick Up`
        : `${newHover.meta.id} · ${newHover.meta.title}`;
      if (nextLbl !== hoveredLampLabel) { hoveredLampLabel = nextLbl; drawWristCard(); }
    }
  } else {
    camera.rotation.order = 'YXZ';
    camera.rotation.y = desktopYaw;
    camera.rotation.x = desktopPitch;

    if (!desktopInspectedLamp) {
      const spd = keys.has('shift') ? 3.8 : 2.2;
      const fwd = new THREE.Vector3(-Math.sin(desktopYaw), 0, -Math.cos(desktopYaw));
      const right = new THREE.Vector3(Math.cos(desktopYaw), 0, -Math.sin(desktopYaw));
      let dx = 0, dz = 0;
      if (keys.has('w') || keys.has('arrowup'))    { dx += fwd.x;   dz += fwd.z; }
      if (keys.has('s') || keys.has('arrowdown'))  { dx -= fwd.x;   dz -= fwd.z; }
      if (keys.has('d') || keys.has('arrowright')) { dx += right.x; dz += right.z; }
      if (keys.has('a') || keys.has('arrowleft'))  { dx -= right.x; dz -= right.z; }
      const len = Math.hypot(dx, dz);
      if (len > 0.001) tryMoveRig((dx / len) * spd * dt, (dz / len) * spd * dt);
    }
  }

  uiTick += dt;
  if (uiTick > 0.25) { uiTick = 0; updateZoneUI(); }
  renderer.render(scene, camera);
});
