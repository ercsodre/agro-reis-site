/* Bombonas 3D da calculadora (Three.js).
   Uma bombona por produto, no tamanho da embalagem sugerida,
   com o líquido na cor do produto subindo conforme o consumo do mês. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const wrap = document.getElementById("stage3d");
const canvas = document.getElementById("cans");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
} catch (e) {
  wrap.classList.add("no-3d");
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

scene.add(new THREE.HemisphereLight(0xffffff, 0x1a2060, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 2.6);
key.position.set(3.5, 7, 5);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -6; key.shadow.camera.right = 6;
key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
key.shadow.radius = 6;
scene.add(key);
const rim = new THREE.DirectionalLight(0x9fc4ff, 1.4);
rim.position.set(-4, 3, -5);
scene.add(rim);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.32 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const group = new THREE.Group();
scene.add(group);

// tamanho (largura, altura, profundidade) por embalagem em litros
const DIMS = { 5: [0.62, 0.82, 0.38], 20: [0.86, 1.12, 0.56], 50: [1.08, 1.42, 0.72] };
const GAP = 0.32;

let cans = [];          // { root, liquid, maxH, target, label, ctx, tex, item }
let signature = "";
let pointerX = 0, rotTarget = 0;
let running = false, lastActive = 0;

/* ---------- etiqueta ---------- */
function drawLabel(c, item) {
  const ctx = c.ctx, W = 512, H = 360;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, 0, 0, W, H, 28); ctx.fill();
  ctx.fillStyle = item.color;
  roundRect(ctx, 0, 0, W, 54, { tl: 28, tr: 28, bl: 0, br: 0 }); ctx.fill();
  ctx.fillStyle = "#17683A";
  ctx.font = "600 26px Switzer, Arial, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(0,0,0,.55)";
  ctx.fillText("KERSIA", 26, 28);

  ctx.fillStyle = "#12152B";
  let size = 78;
  ctx.font = `400 ${size}px Tanker, Impact, sans-serif`;
  while (ctx.measureText(item.name).width > W - 52 && size > 30) { size -= 4; ctx.font = `400 ${size}px Tanker, Impact, sans-serif`; }
  ctx.textBaseline = "alphabetic";
  ctx.fillText(item.name, 26, 54 + 24 + size * 0.82);

  const liters = item.litros.toLocaleString("pt-BR", { maximumFractionDigits: item.litros < 10 ? 1 : 0 }) + " L";
  ctx.font = "400 104px Tanker, Impact, sans-serif";
  ctx.fillStyle = "#232A7C";
  ctx.fillText(liters, 26, H - 36);
  ctx.font = "600 26px Switzer, Arial, sans-serif";
  ctx.fillStyle = "#6B7090";
  const lw = ctx.measureText(liters).width;
  ctx.font = "400 104px Tanker, Impact, sans-serif";
  const lw2 = ctx.measureText(liters).width;
  ctx.font = "600 26px Switzer, Arial, sans-serif";
  ctx.fillText("por mês", 26 + lw2 + 16, H - 70);
  ctx.fillText(item.pack.n > 1 ? `${item.pack.n} × ${item.pack.size} L` : `bombona ${item.pack.size} L`, 26 + lw2 + 16, H - 38);
  c.tex.needsUpdate = true;
}

function roundRect(ctx, x, y, w, h, r) {
  const R = typeof r === "number" ? { tl: r, tr: r, br: r, bl: r } : r;
  ctx.beginPath();
  ctx.moveTo(x + R.tl, y);
  ctx.lineTo(x + w - R.tr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + R.tr);
  ctx.lineTo(x + w, y + h - R.br); ctx.quadraticCurveTo(x + w, y + h, x + w - R.br, y + h);
  ctx.lineTo(x + R.bl, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - R.bl);
  ctx.lineTo(x, y + R.tl); ctx.quadraticCurveTo(x, y, x + R.tl, y);
  ctx.closePath();
}

/* ---------- bombona ---------- */
function makeCan(item) {
  const [w, h, d] = DIMS[item.pack.size];
  const root = new THREE.Group();
  const col = new THREE.Color(item.color);

  // líquido (geometria com base em y=0 para escalar só para cima)
  const lg = new RoundedBoxGeometry(w * 0.9, 1, d * 0.86, 3, Math.min(w, d) * 0.12);
  lg.translate(0, 0.5, 0);
  const liquid = new THREE.Mesh(lg, new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, metalness: 0 }));
  liquid.position.y = 0.035;
  liquid.scale.y = 0.001;
  liquid.renderOrder = 0;
  root.add(liquid);

  // corpo translúcido (PEAD natural)
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(w, h, d, 5, Math.min(w, d) * 0.18),
    new THREE.MeshPhysicalMaterial({ color: 0xf4f6f8, roughness: 0.32, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.3,
      transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }));
  body.position.y = h / 2;
  body.castShadow = true;
  body.renderOrder = 2;
  root.add(body);

  // alça
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(w * 0.2, 0.045, 12, 28, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.45 }));
  handle.position.set(w * 0.12, h - 0.01, -d * 0.12);
  handle.castShadow = true;
  root.add(handle);

  // tampa
  const capCol = col.clone().multiplyScalar(0.7);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.11, w * 0.11, 0.06, 24), new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.4 }));
  neck.position.set(-w * 0.27, h + 0.03, d * 0.05);
  root.add(neck);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.13, w * 0.13, 0.11, 28), new THREE.MeshStandardMaterial({ color: capCol, roughness: 0.5 }));
  cap.position.set(-w * 0.27, h + 0.11, d * 0.05);
  cap.castShadow = true;
  root.add(cap);

  // etiqueta
  const lc = document.createElement("canvas");
  lc.width = 512; lc.height = 360;
  const tex = new THREE.CanvasTexture(lc);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const lw = w * 0.74, lh = lw * (360 / 512);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(lw, lh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
  label.position.set(0, Math.max(lh / 2 + 0.06, h * 0.36), d / 2 + 0.004);
  label.renderOrder = 3;
  root.add(label);

  const c = { root, liquid, maxH: h * 0.86, target: 0, ctx: lc.getContext("2d"), tex, item, w, h, drop: reduced ? 0 : 1.4 };
  drawLabel(c, item);
  return c;
}

function disposeCan(c) {
  c.root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
  });
  group.remove(c.root);
}

function layout() {
  const total = cans.reduce((s, c) => s + c.w, 0) + GAP * Math.max(0, cans.length - 1);
  let x = -total / 2;
  cans.forEach((c) => { c.root.position.x = x + c.w / 2; c.root.position.z = 0; x += c.w + GAP; });
  fitCamera(total, Math.max(...cans.map((c) => c.h), 1));
}

function fitCamera(totalW, maxH) {
  const { clientWidth: W, clientHeight: H } = wrap;
  camera.aspect = W / Math.max(1, H);
  const vf = THREE.MathUtils.degToRad(camera.fov);
  const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const distW = (totalW / 2 + 0.18) / Math.tan(hf / 2);
  const distH = (maxH * 0.6 + 0.15) / Math.tan(vf / 2);
  const dist = Math.max(distW, distH, 2.6);
  camera.position.set(0, maxH * 0.5 + dist * 0.2, dist);
  camera.lookAt(0, maxH * 0.48, 0);
  camera.updateProjectionMatrix();
}

function update(items) {
  if (!items || !items.length) return;
  const sig = items.map((i) => i.name + ":" + i.pack.size).join("|");
  if (sig !== signature) {
    cans.forEach(disposeCan);
    cans = items.map(makeCan);
    cans.forEach((c) => group.add(c.root));
    signature = sig;
    layout();
  }
  cans.forEach((c, i) => {
    const it = items[i];
    c.item = it;
    c.target = Math.max(0.04, Math.min(1, it.litros / (it.pack.size * it.pack.n)));
    drawLabel(c, it);
  });
  wake();
}

/* ---------- loop ---------- */
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  let moving = false;

  rotTarget = pointerX * 0.35 + (reduced ? 0 : Math.sin(t * 0.4) * 0.05);
  group.rotation.y += (rotTarget - group.rotation.y) * Math.min(1, dt * 4);

  cans.forEach((c, i) => {
    if (c.drop > 0) {
      c.drop = Math.max(0, c.drop - dt * 2.6 * (1 + i * 0.04));
      const k = c.drop / 1.4;
      c.root.position.y = Math.abs(Math.sin(k * Math.PI * 1.5)) * k * 1.2;
      moving = true;
    } else c.root.position.y = 0;
    const want = c.target * c.maxH;
    const cur = c.liquid.scale.y;
    const next = reduced ? want : cur + (want - cur) * Math.min(1, dt * 3.2);
    c.liquid.scale.y = Math.max(0.001, next);
    if (Math.abs(want - next) > 0.002) moving = true;
  });

  renderer.render(scene, camera);
  if (moving) lastActive = t;
  if (running && (t - lastActive < 2.5 || Math.abs(rotTarget - group.rotation.y) > 0.001 || !reduced)) {
    requestAnimationFrame(frame);
  } else running = false;
}
function wake() { if (!running && visible) { running = true; clock.getDelta(); requestAnimationFrame(frame); } }

function resize() {
  const { clientWidth: W, clientHeight: H } = wrap;
  if (!W || !H) return;
  renderer.setSize(W, H, false);
  if (cans.length) layout(); else { camera.aspect = W / H; camera.updateProjectionMatrix(); }
  wake();
}

let visible = false;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else running = false; }).observe(wrap);
new ResizeObserver(resize).observe(wrap);

wrap.addEventListener("pointermove", (e) => {
  const r = wrap.getBoundingClientRect();
  pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
  wake();
});
wrap.addEventListener("pointerleave", () => { pointerX = 0; wake(); });

addEventListener("protocolo", (e) => update(e.detail));
resize();
update(window.__protocolo);

// redesenha as etiquetas quando a fonte Tanker terminar de carregar
if (document.fonts) {
  Promise.all([document.fonts.load('400 80px "Tanker"'), document.fonts.load('600 26px "Switzer"')])
    .then(() => { cans.forEach((c) => drawLabel(c, c.item)); wake(); })
    .catch(() => {});
}
