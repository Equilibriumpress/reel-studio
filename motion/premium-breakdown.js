// Browser adaptation of skills/animator/modes/breakdown/assets/template.html.
// Original animate-skills MIT notice: skills/animator/modes/LICENSE-maverickmaltin-animate-skills.txt.
// Original geometry, material, texture, camera fitting, label anchor and animation logic retained.
// Detached canvases, shared geometry for repeated parts, bounded shadow map, explicit disposal.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, q) => a + (b - a) * q;
const prog = (t, t0, t1) => clamp((t - t0) / Math.max(1e-6, t1 - t0));
const E = {
  lin: x => x, out: x => 1 - Math.pow(1 - x, 3), out5: x => 1 - Math.pow(1 - x, 5), in: x => x * x * x,
  io: x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, sine: x => -(Math.cos(Math.PI * x) - 1) / 2,
  back: x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
};
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function splitLines(text) { return String(text == null ? '' : text).split(/\n|\|/).map(s => s.trim()).filter(Boolean); }
function wrap(g, text, maxW) {
  const out = [];
  for (const para of splitLines(text)) {
    let line = '';
    for (const w of para.split(/\s+/)) { const t2 = line ? line + ' ' + w : w; if (line && g.measureText(t2).width > maxW) { out.push(line); line = w; } else line = t2; }
    if (line) out.push(line);
  }
  return out;
}
function balanced(g, text, maxW) {
  const base = wrap(g, text, maxW); if (base.length < 2) return base;
  let lo = maxW * 0.3, hi = maxW;
  for (let k = 0; k < 16; k++) { const mid = (lo + hi) / 2, L = wrap(g, text, mid);
    if (L.length <= base.length && L.every(l => g.measureText(l).width <= mid + 0.5)) hi = mid; else lo = mid; }
  return wrap(g, text, hi);
}
function fitText(g, text, o) {
  const wt = o.weight || 800, min = o.min || o.size * 0.5, n = o.maxLines || 2;
  for (let s = o.size; s >= min; s -= Math.max(1, o.size * 0.03)) {
    g.font = `${wt} ${s}px ${o.family}`; const lines = wrap(g, text, o.maxW);
    if (lines.length <= n && lines.every(l => g.measureText(l).width <= o.maxW)) return {lines: o.balance === false ? lines : balanced(g, text, o.maxW), size: s};
  }
  g.font = `${wt} ${min}px ${o.family}`; return {lines: wrap(g, text, o.maxW).slice(0, n), size: min};
}

export function createPremiumBreakdown(S) {
if(!S?.parts?.length) throw Error('A breakdown part specification is required');
const DEFAULT=S;
const W=1080,H=1920; let duration=Number(S.duration)||12;
const U = Math.min(W / 1080, H / 1350), P = H >= W * 1.2;
const FONT = 'Inter, -apple-system, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const LIGHT = S.theme === 'light';
const glc = document.createElement('canvas'), uic = document.createElement('canvas'); glc.width = uic.width = W; glc.height = uic.height = H;
const renderer = new THREE.WebGLRenderer({canvas: glc, antialias: true, preserveDrawingBuffer: true});
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;   // Khronos PBR Neutral: product colours stay true
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root);
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment(); const env = pmrem.fromScene(room, 0.04); scene.environment = env.texture; room.dispose(); pmrem.dispose();
const camera = new THREE.PerspectiveCamera(30, W / H, 1, 20000);
function gradTex(top, mid, bot) { const c = document.createElement('canvas'); c.width = 4; c.height = 512; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(1, bot); x.fillStyle = gr; x.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
scene.background = LIGHT ? gradTex('#f3f1ec', '#ecebe6', '#dedcd5') : gradTex('#23262d', '#121419', '#07080a');
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0012; key.shadow.normalBias = 0.6; key.shadow.radius = 3; scene.add(key); scene.add(key.target);
const rim = new THREE.DirectionalLight(0x9fc4ff, 1.4); scene.add(rim);
const warm = new THREE.PointLight(0xffcfa8, 2000, 0, 1.6); scene.add(warm);
scene.add(new THREE.AmbientLight(0xffffff, LIGHT ? 0.35 : 0.15));

// ---------------- textures ----------------
const TEXS = [];
function canvasTex(w, h, draw, repeat) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  TEXS.push(() => { draw(c.getContext('2d'), w, h); t.needsUpdate = true; }); return t; }
const TX = {
  pcb: () => canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#0f3a2b'; x.fillRect(0, 0, w, h); const r = rng(7); x.strokeStyle = 'rgba(214,170,74,0.55)'; x.lineWidth = 3;
    for (let i = 0; i < 140; i++) { let px = r() * w, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { if (r() < 0.5) px += (r() - 0.5) * 300; else py += (r() - 0.5) * 300; x.lineTo(px, py); } x.stroke(); }
    x.fillStyle = 'rgba(230,190,90,0.9)'; for (let i = 0; i < 260; i++) x.fillRect(r() * w, r() * h, 6, 6); }),
  battery: (text) => canvasTex(1024, 1400, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2b2e35'); gr.addColorStop(1, '#16181d'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    const lines = splitLines(text || 'Li-ion|Rechargeable battery'); x.fillStyle = 'rgba(255,255,255,0.9)'; x.font = '700 110px Inter, -apple-system, sans-serif'; x.textAlign = 'left'; x.fillText(lines[0] || '', 90, 380);
    x.font = '500 62px Inter, -apple-system, sans-serif'; x.fillStyle = 'rgba(255,255,255,0.65)'; lines.slice(1, 4).forEach((l, i) => x.fillText(l, 90, 480 + i * 84));
    x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 4; x.strokeRect(60, 240, w - 120, 380 + Math.max(0, lines.length - 2) * 84); }),
  coil: () => canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#111214'; x.fillRect(0, 0, w, h); for (let k = 0; k < 26; k++) { const rr = 470 - k * 15; x.beginPath(); x.arc(w / 2, h / 2, rr, 0, 2 * Math.PI); x.strokeStyle = k % 2 ? '#b8622d' : '#e79a5c'; x.lineWidth = 11; x.stroke(); }
    x.fillStyle = '#111214'; x.beginPath(); x.arc(w / 2, h / 2, 80, 0, 2 * Math.PI); x.fill(); }),
  screen: () => canvasTex(720, 1500, (x, w, h) => { x.fillStyle = '#0b0b1a'; x.fillRect(0, 0, w, h); const blob = (cx, cy, r, c) => { const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); };
    blob(150, 350, 700, 'rgba(255,92,52,0.95)'); blob(620, 700, 650, 'rgba(176,44,255,0.85)'); blob(260, 1250, 700, 'rgba(38,120,255,0.9)'); blob(560, 1150, 380, 'rgba(255,200,80,0.55)'); }),
  fabric: (col) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = col || '#3a3d44'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,0.35)'; for (let i = 0; i < w; i += 8) for (let j = 0; j < h; j += 8) { x.beginPath(); x.arc(i + 4 + (j / 8 % 2) * 4, j + 4, 1.8, 0, 2 * Math.PI); x.fill(); } }, [6, 6]),
  wood: (col) => canvasTex(512, 512, (x, w, h) => { x.fillStyle = col || '#a8743f'; x.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(60,30,10,${0.08 + r() * 0.14})`; x.lineWidth = 1 + r() * 3; x.beginPath(); const y0 = r() * h; x.moveTo(0, y0); for (let k = 0; k <= 8; k++) x.lineTo(k * w / 8, y0 + Math.sin(k + i) * 6 * r()); x.stroke(); } }, [1, 1]),
  label: (text, col) => canvasTex(1024, 512, (x, w, h) => { x.fillStyle = col || '#1c1e23'; x.fillRect(0, 0, w, h); const lines = splitLines(text); x.fillStyle = 'rgba(255,255,255,0.88)'; x.textAlign = 'center'; x.font = '700 120px Inter, -apple-system, sans-serif';
    lines.slice(0, 2).forEach((l, i) => x.fillText(l, w / 2, h / 2 + (i - (Math.min(2, lines.length) - 1) / 2) * 140 + 40)); }),
};
let PHOTO = null;
function photoTex(crop) { if (!PHOTO) return null; const t = PHOTO.clone(); t.needsUpdate = true; if (crop && crop.length === 4) { t.offset.set(crop[0], 1 - crop[3]); t.repeat.set(crop[2] - crop[0], crop[3] - crop[1]); } return t; }

// ---------------- materials ----------------
function material(p) {
  const c = p.color ? new THREE.Color(p.color) : null, m = String(p.material || 'plastic').toLowerCase();
  const std = (o) => new THREE.MeshStandardMaterial(o), phys = (o) => new THREE.MeshPhysicalMaterial(o);
  switch (m) {
    case 'glass': return phys({color: c || 0xffffff, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.22, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.2, side: THREE.DoubleSide});
    case 'glass-tint': case 'tinted-glass': return phys({color: c || 0x3d5571, roughness: 0.45, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.45});
    case 'aluminum': case 'aluminium': case 'metal': case 'silver': return phys({color: c || 0x8e9196, metalness: 1, roughness: 0.3, clearcoat: 0.3});
    case 'steel': return std({color: c || 0x5d6168, metalness: 1, roughness: 0.38});
    case 'gold': return std({color: c || 0xd4a649, metalness: 1, roughness: 0.3});
    case 'copper': return std({color: c || 0xc07a45, metalness: 0.9, roughness: 0.35});
    case 'black': return std({color: c || 0x0b0b0d, roughness: 0.35, metalness: 0.2});
    case 'white': return phys({color: c || 0xf2f2f0, roughness: 0.35, clearcoat: 0.4});
    case 'ceramic': return phys({color: c || 0xf4f2ee, roughness: 0.15, clearcoat: 1});
    case 'rubber': return std({color: c || 0x1c1d20, roughness: 0.9, metalness: 0});
    case 'foam': return std({color: c || 0x4a4d55, roughness: 1, metalness: 0});
    case 'fabric': case 'mesh': return std({map: TX.fabric(p.color), roughness: 0.95});
    case 'wood': return std({map: TX.wood(p.color), roughness: 0.7});
    case 'leather': return std({color: c || 0x6b3e26, roughness: 0.6, metalness: 0});
    case 'pcb': return std({map: TX.pcb(), roughness: 0.55, metalness: 0.15});
    case 'chip': return std({color: c || 0x1a1b1f, roughness: 0.38, metalness: 0.3});
    case 'battery': return std({color: c || 0x1c1e23, roughness: 0.45, metalness: 0.25});
    case 'coil': return std({color: 0x111214, roughness: 0.4, metalness: 0.5});
    case 'lens': return phys({color: c || 0x0b1a33, roughness: 0.05, metalness: 0.2, clearcoat: 1, envMapIntensity: 2.5});
    case 'screen': return std({color: c || 0x232428, roughness: 0.4, metalness: 0.3});
    case 'magnet': return std({color: c || 0x8a8f99, roughness: 0.5, metalness: 0.8});
    case 'emissive': case 'light': return std({color: c || 0xffffff, emissive: c || 0xffffff, emissiveIntensity: 1.2});
    default: return phys({color: c || 0xd9dbe0, roughness: 0.4, metalness: 0.05, clearcoat: 0.3});   // plastic
  }
}
const topFace = p => { const m = String(p.material || '').toLowerCase(); if (p.texture === 'photo') return {map: photoTex(p.crop), roughness: 0.4};
  if (m === 'battery') return {map: TX.battery(p.text), roughness: 0.55}; if (m === 'coil') return {map: TX.coil(), roughness: 0.3, metalness: 0.8};
  if (m === 'screen') return {map: TX.screen(), roughness: 0.2, emissive: 0x111111}; if (p.text) return {map: TX.label(p.text, p.color), roughness: 0.5}; return null; };

// ---------------- shapes (sizes in mm: size = [width x, height y, depth z]) ----------------
function rrShape(w, l, r) { const s = new THREE.Shape(), x0 = -w / 2, z0 = -l / 2; r = Math.max(0.01, Math.min(r, w / 2 - 0.01, l / 2 - 0.01));
  s.moveTo(x0 + r, z0); s.lineTo(x0 + w - r, z0); s.quadraticCurveTo(x0 + w, z0, x0 + w, z0 + r); s.lineTo(x0 + w, z0 + l - r); s.quadraticCurveTo(x0 + w, z0 + l, x0 + w - r, z0 + l);
  s.lineTo(x0 + r, z0 + l); s.quadraticCurveTo(x0, z0 + l, x0, z0 + l - r); s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0); return s; }
function extrude(shape, h, bevel) { const b = Math.min(bevel, h * 0.45); const geo = new THREE.ExtrudeGeometry(shape, {depth: Math.max(0.01, h - 2 * b), bevelEnabled: b > 0.01, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 28});
  geo.rotateX(Math.PI / 2); geo.translate(0, h - b, 0); return geo; }
function topPlane(w, l, r, y, opts) { const geo = new THREE.ShapeGeometry(rrShape(w, l, r), 28); geo.rotateX(-Math.PI / 2); const uv = geo.attributes.uv, ps = geo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) + w / 2) / w, 1 - (ps.getZ(i) + l / 2) / l);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(Object.assign({roughness: 0.5}, opts))); m.position.y = y + 0.02; m.receiveShadow = true; return m; }
function circlePlane(r, y, opts) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 96), new THREE.MeshStandardMaterial(Object.assign({roughness: 0.5}, opts))); m.rotation.x = -Math.PI / 2; m.position.y = y + 0.02; return m; }
function spokes(grp, n, r, y, p) {   // thin spokes from a small hub to radius r, in the flat plane at height y
  const sm = material({material: p.spokeMaterial || 'steel'}), hub = Math.max(2, r * 0.08), th = Math.max(0.4, Number(p.spokeWidth) || r * 0.012);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, A = new THREE.Vector3(Math.cos(a) * hub, y, Math.sin(a) * hub), B = new THREE.Vector3(Math.cos(a + 0.35) * r, y, Math.sin(a + 0.35) * r);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(th, th, A.distanceTo(B), 6), sm); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); m.castShadow = true; grp.add(m); }
  const h2 = new THREE.Mesh(new THREE.CylinderGeometry(hub * 1.4, hub * 1.4, hub * 2.2, 24), sm); h2.position.y = y; grp.add(h2);
}
function buildShape(p) {
  const [w, h, d] = (p.size || [40, 10, 40]).map(Number), r = p.radius != null ? Number(p.radius) : Math.min(w, d) * 0.12, mat = material(p), grp = new THREE.Group(), shp = String(p.shape || 'slab');
  const add = (geo, m = mat) => { const mesh = new THREE.Mesh(geo, m); mesh.castShadow = !(p.material === 'glass'); mesh.receiveShadow = true; grp.add(mesh); return mesh; };
  const tf = topFace(p);
  if (shp === 'slab' || shp === 'plate' || shp === 'board') { add(extrude(rrShape(w, d, r), h, Math.min(0.6, h * 0.25))); if (tf) grp.add(topPlane(w * 0.995, d * 0.995, r, h, tf)); }
  else if (shp === 'frame') { const s = rrShape(w, d, r), wall = Number(p.wall || Math.min(w, d) * 0.04); s.holes.push(rrShape(w - 2 * wall, d - 2 * wall, Math.max(0.5, r - wall))); add(extrude(s, h, Math.min(0.6, wall * 0.3))); }
  else if (shp === 'box') { const geo = new THREE.BoxGeometry(w, h, d); geo.translate(0, h / 2, 0); add(geo); if (tf) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial(Object.assign({roughness: 0.5}, tf))); m.rotation.x = -Math.PI / 2; m.position.y = h + 0.02; grp.add(m); } }
  else if (shp === 'cylinder' || shp === 'disc' || shp === 'puck') { const rr = p.radius != null ? Number(p.radius) : w / 2; const geo = new THREE.CylinderGeometry(rr, rr, h, 72); geo.translate(0, h / 2, 0); add(geo); if (tf) grp.add(circlePlane(rr * 0.995, h, tf)); }
  else if (shp === 'ring') { const ro = p.radius != null ? Number(p.radius) : w / 2, ri = Number(p.inner != null ? p.inner : ro * 0.7), arc = THREE.MathUtils.degToRad(Number(p.arc) || 360);
    const s = new THREE.Shape();
    if (arc >= Math.PI * 2 - 1e-3) { s.absarc(0, 0, ro, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(0, 0, ri, 0, Math.PI * 2, true); s.holes.push(hole); }
    else { s.absarc(0, 0, ro, 0, arc, false); s.absarc(0, 0, ri, arc, 0, true); s.closePath(); }   // a partial ring: a C-shape
    add(extrude(s, h, Math.min(0.5, (ro - ri) * 0.2))); if (p.spokes) spokes(grp, Number(p.spokes), ri, h / 2, p); }
  else if (shp === 'tube' || shp === 'rod') { const A = new THREE.Vector3(...(p.from || [0, 0, 0]).map(Number)), B = new THREE.Vector3(...(p.to || [0, h, 0]).map(Number)), rr = p.radius != null ? Number(p.radius) : w / 2;
    const m = add(new THREE.CylinderGeometry(p.radiusTo != null ? Number(p.radiusTo) : rr, rr, Math.max(0.01, A.distanceTo(B)), 32));
    m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); }
  else if (shp === 'lens') { const rr = p.radius != null ? Number(p.radius) : w / 2; const ring = new THREE.CylinderGeometry(rr * 1.2, rr * 1.2, h * 0.9, 56); ring.translate(0, h * 0.45, 0); add(ring, material({material: 'aluminum'}));
    const gl = new THREE.CylinderGeometry(rr, rr, h, 56); gl.translate(0, h / 2 + 0.05, 0); add(gl, material({material: 'lens'})); }
  else if (shp === 'sphere' || shp === 'ball') { const geo = new THREE.SphereGeometry(0.5, 64, 40); geo.scale(w, h, d); geo.translate(0, h / 2, 0); add(geo); }
  else if (shp === 'capsule') { const rr = Math.min(w, d) / 2, geo = new THREE.CapsuleGeometry(rr, Math.max(0.01, h - 2 * rr), 12, 48); geo.translate(0, h / 2, 0); add(geo); }
  else if (shp === 'cone') { const geo = new THREE.CylinderGeometry(Number(p.radiusTop != null ? p.radiusTop : 0), w / 2, h, 64); geo.translate(0, h / 2, 0); add(geo); }
  else if (shp === 'torus' || shp === 'cushion' || shp === 'band') { const tube = Number(p.tube || h / 2), rr = (p.radius != null ? Number(p.radius) : w / 2) - tube, arc = THREE.MathUtils.degToRad(Number(p.arc) || 360);
    const geo = new THREE.TorusGeometry(rr, tube, 32, 128, arc);
    if (shp === 'band') { geo.rotateZ(Math.PI / 2 - arc / 2); geo.translate(0, tube, 0); }   // standing up, arching over the top (a headband)
    else { geo.rotateX(Math.PI / 2); geo.translate(0, tube, 0); }                            // lying flat, hole along y (a cushion)
    add(geo); if (p.spokes && shp !== 'band') spokes(grp, Number(p.spokes), Math.max(1, rr - tube), tube, p); }
  else if (shp === 'lathe') { const prof = (p.profile || [[0, 0], [w / 2, 0], [w / 2, h], [0, h]]).map(([x, y]) => new THREE.Vector2(Math.max(0, x), y));
    const geo = new THREE.LatheGeometry(prof, 96, 0, THREE.MathUtils.degToRad(Number(p.arc) || 360)); const m2 = mat.clone(); m2.side = THREE.DoubleSide; add(geo, m2); }
  else { add(extrude(rrShape(w, d, r), h, 0.4)); }
  if (p.stretch) grp.scale.set(...p.stretch.map(Number));                 // e.g. [1.15, 1, 0.9] makes a round cushion oval
  if (p.rot) grp.rotation.set(...p.rot.map(a => Number(a) * Math.PI / 180));
  return grp;
}

// ---------------- assemble the product ----------------
const PARTS = (S.parts && S.parts.length ? S.parts : DEFAULT.parts).map((p, i) => Object.assign({i}, p));
const AXIS = new THREE.Vector3(...(S.axis === 'x' ? [1, 0, 0] : S.axis === 'z' ? [0, 0, 1] : [0, 1, 0]));
const parts = [];
function buildAll() {
  PARTS.forEach(p => {
    const holder = new THREE.Group(), base = p.pos ? p.pos.map(Number) : [Number(p.x || 0), Number(p.y || 0), Number(p.z || 0)];
    const copies = p.copies ? p.copies.map(c => Array.isArray(c) ? (c.length === 3 ? c.map(Number) : [Number(c[0]), 0, Number(c[1])]) : Object.assign((c.pos || [0, 0, 0]).map(Number), {rot: c.rot})) : [[0, 0, 0]];
    if (p.grid) { const g = p.grid, nx = g.nx || 1, nz = g.nz || 1, px = g.pitch || g.px || 10, pz = g.pitchZ || g.pz || px; copies.length = 0;
      for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) copies.push([(i - (nx - 1) / 2) * px, 0, (k - (nz - 1) / 2) * pz]); }
    const prototype=buildShape(p); copies.forEach(c => { const s = c.rot ? buildShape(Object.assign({},p,{rot:c.rot})) : prototype.clone(true); s.position.set(c[0], c[1], c[2]); holder.add(s); });
    holder.position.set(...base); root.add(holder);
    parts.push({p, holder, base: new THREE.Vector3(...base), level: Number(p.level || 0), off: p.explode ? new THREE.Vector3(...p.explode.map(Number)) : null});
  });
}
const box3 = new THREE.Box3(), tmpBox = new THREE.Box3();
function bounds(q) { place(q); root.updateMatrixWorld(true); box3.makeEmpty(); parts.forEach(o => { tmpBox.setFromObject(o.holder); box3.union(tmpBox); }); return box3.clone(); }
let GAP = 0;
function place(q) { parts.forEach(o => { const off = o.off ? o.off.clone() : AXIS.clone().multiplyScalar(o.level * GAP); o.holder.position.copy(o.base).addScaledVector(off, q); }); }

// ---------------- timing and camera ----------------
const LABELLED = () => parts.filter(o => o.p.label !== false);
let T_TURN, T_APART0, T_APART1, T_LAB0, B0, B1, C0, C1, R0, R1;
const LABEL_X = P ? 0.60 : 0.62;
function plan() {
  const b = bounds(0), sz = b.getSize(new THREE.Vector3()); GAP = Number(S.gap) || Math.max(6, 0.19 * Math.max(sz.x, sz.z, sz.y));
  B0 = b; B1 = bounds(1); place(0);
  C0 = B0.getCenter(new THREE.Vector3()); C1 = B1.getCenter(new THREE.Vector3());
  R0 = B0.getBoundingSphere(new THREE.Sphere()).radius; R1 = B1.getBoundingSphere(new THREE.Sphere()).radius;
  const n = LABELLED().length;
  T_TURN = 0; T_APART0 = Number(S.apartAt || 1.5); T_APART1 = T_APART0 + (Number(S.apartDuration)||0.95); T_LAB0 = T_APART1 - 0.05;
  duration = Number(S.duration) || Math.max(6, T_LAB0 + 0.1 * n + 0.3 + 2.6);   // time to read every label
  const sc = Math.max(R1, 1); key.position.set(-1.1 * sc, 1.8 * sc, 1.0 * sc); key.target.position.copy(C1);
  Object.assign(key.shadow.camera, {left: -sc * 1.3, right: sc * 1.3, top: sc * 1.3, bottom: -sc * 1.3, near: sc * 0.05, far: sc * 6}); key.shadow.camera.updateProjectionMatrix();
  rim.position.set(1.5 * sc, 0.8 * sc, -1.5 * sc); warm.position.set(1.0 * sc, 0.4 * sc, 1.1 * sc); warm.intensity = 2200 * Math.pow(sc / 90, 1.6) / 1;
  camera.near = sc * 0.05; camera.far = sc * 40; camera.updateProjectionMatrix();
}
// The camera fits the product's real on-screen size every frame: the bounding box (assembled -> exploded) is turned with
// the turntable, projected from a test distance, and the distance and view offset are set so it fills its share of the
// frame (the whole width while assembled; the left part once the labels need the right side).
const _m = new THREE.Matrix4(), _c = new THREE.Vector3();
function frameIt(bmin, bmax, el, share, cx, cy) {
  const corners = []; for (let i = 0; i < 8; i++) corners.push(new THREE.Vector3(i & 1 ? bmax.x : bmin.x, i & 2 ? bmax.y : bmin.y, i & 4 ? bmax.z : bmin.z).applyMatrix4(_m));
  const c = corners.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / 8);
  let d = 1000;
  for (let it = 0; it < 3; it++) {
    camera.clearViewOffset(); camera.position.set(c.x, c.y + d * Math.sin(el), c.z + d * Math.cos(el)); camera.lookAt(c); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    corners.forEach(v => { _c.copy(v).project(camera); const px = (_c.x + 1) / 2 * W, py = (1 - _c.y) / 2 * H; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); });
    const k = Math.max((x1 - x0) / (W * share[0]), (y1 - y0) / (H * share[1]));
    if (it < 2) { d *= k; continue; }
    camera.setViewOffset(W, H, (x0 + x1) / 2 - W * cx, (y0 + y1) / 2 - H * cy, W, H);
  }
}
function pose(t) {
  const q = E.io(prog(t, T_APART0, T_APART1)); place(q);
  root.rotation.y = Number(S.spin != null ? S.spin : 0.95) - Number(S.spinSpeed != null ? S.spinSpeed : 0.07) * t;
  _m.makeRotationY(root.rotation.y);
  const o = E.io(prog(t, T_APART0 - 0.2, T_APART1 + 0.35));
  const el = THREE.MathUtils.degToRad(lerp(Number(S.elevation0 || 38), Number(S.elevation1 || 24), o));
  const bmin = B0.min.clone().lerp(B1.min, q), bmax = B0.max.clone().lerp(B1.max, q);
  const top = (TY + (TT.lines.length - 1) * TLH + (S.subtitle ? 110 : 70) * U) / H, bottom = P ? 0.75 : 0.94;
  const zm = Number(S.zoom) || 1;
  frameIt(bmin, bmax, el, [lerp(P ? 0.75 : 0.62, P ? 0.52 : 0.46, o) * zm, (bottom - top) * lerp(0.86, 0.94, o) * zm], lerp(0.5, P ? 0.33 : 0.36, o), (top + bottom) / 2);
  return q;
}

// ---------------- labels ----------------
const ui = uic.getContext('2d'), _v = new THREE.Vector3();
let ORDER = null;
let TT, TLH, TY;
function project(v) { _v.copy(v).project(camera); return [(_v.x + 1) / 2 * W, (1 - _v.y) / 2 * H]; }
function anchorOf(o) {   // the point of the part furthest right on screen, on its own top face (sampled in the part's own space)
  let best = null; o.holder.updateMatrixWorld(true);
  const first = o.holder.children[o.anchorChild || 0] || o.holder;   // one copy only (the right-most in the final view), so the dot doesn't jump
  first.traverse(m => {
    if (!m.isMesh) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const bb = m.geometry.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, rx = (bb.max.x - bb.min.x) / 2 * 0.9, rz = (bb.max.z - bb.min.z) / 2 * 0.9;
    const mid = new THREE.Vector3(cx, (bb.min.y + bb.max.y) / 2, cz).applyMatrix4(m.matrixWorld).y;
    for (const yy of [bb.max.y, bb.min.y]) for (let k = 0; k < 24; k++) {   // the face that is up in the world (a flipped part's local bottom)
      const a = k / 24 * Math.PI * 2, v = new THREE.Vector3(cx + rx * Math.cos(a), yy, cz + rz * Math.sin(a)).applyMatrix4(m.matrixWorld);
      if (v.y < mid - 1e-6) continue; const p = project(v); if (!best || p[0] > best[0]) best = p; }
  });
  return best;
}
function labels(t) {
  ui.clearRect(0, 0, W, H);
  const q0 = E.out5(prog(t, -0.25, 0.3));
  ui.save(); ui.globalAlpha = q0; ui.translate(0, (1 - q0) * 22 * U); ui.fillStyle = LIGHT ? '#15171c' : '#ffffff'; ui.textAlign = 'center'; ui.textBaseline = 'alphabetic';
  ui.font = `800 ${TT.size}px ${FONT}`; ui.letterSpacing = '-2px'; TT.lines.forEach((l, i) => ui.fillText(l, W / 2, TY + i * TLH)); ui.letterSpacing = '0px';
  if (S.subtitle) { ui.font = `600 ${44 * U}px ${FONT}`; ui.fillStyle = LIGHT ? '#5b606b' : 'rgba(255,255,255,0.65)'; ui.fillText(S.subtitle, W / 2, TY + (TT.lines.length - 1) * TLH + 70 * U); }
  ui.restore();
  if (t < T_LAB0 - 0.05) return;
  root.updateMatrixWorld(true);
  if (!ORDER) {   // the label rows keep one order all the way: the parts' top-to-bottom order in the final exploded view
    pose(duration); root.updateMatrixWorld(true);
    LABELLED().forEach(o => { if (o.holder.children.length < 2) return; let bx = -1e9;
      o.holder.children.forEach((c, i) => { o.anchorChild = i; const p = anchorOf(o); if (p && p[0] > bx) { bx = p[0]; o.best = i; } }); o.anchorChild = o.best; });
    const fin = new Map(LABELLED().map(o => [o, anchorOf(o)]));
    ORDER = new Map([...fin.entries()].sort((a, b) => a[1][1] - b[1][1]).map(([o], i) => [o, i])); pose(t); root.updateMatrixWorld(true); }
  const items = LABELLED().map(o => ({o, t: typeof o.p.label === 'string' ? o.p.label : (o.p.name || ''), p: anchorOf(o)})).filter(it => it.t);
  const sorted = items.sort((a, b) => ORDER.get(a.o) - ORDER.get(b.o)), sp = 80 * U, top = TY + (TT.lines.length - 1) * TLH + (S.subtitle ? 130 : 90) * U, bottom = P ? H * 0.75 : H * 0.92;
  let yy = -1e9; sorted.forEach(p => { p.ly = Math.max(p.p[1], yy + sp); yy = p.ly; });
  const over = Math.max(0, sorted.length ? sorted[sorted.length - 1].ly - bottom : 0); sorted.forEach(p => p.ly -= over);
  const under = Math.max(0, sorted.length ? top - sorted[0].ly : 0); sorted.forEach(p => p.ly += under);
  const lx = W * LABEL_X + 45 * U, fs = 42 * U, maxW = W - lx - 28 * U;
  sorted.forEach((p, i) => {
    const a = E.out(prog(t, T_LAB0 + 0.10 * i, T_LAB0 + 0.10 * i + 0.26)); if (a <= 0) return;
    const [x, y] = p.p, q = E.out(clamp(a * 1.25)), ex = lx - 22 * U, ey = p.ly;
    ui.save(); ui.globalAlpha = a; ui.strokeStyle = LIGHT ? 'rgba(20,22,28,0.7)' : 'rgba(255,255,255,0.8)'; ui.lineWidth = 2.5 * U;
    ui.beginPath(); ui.moveTo(x, y); ui.lineTo(lerp(x, ex, q), lerp(y, ey, q)); ui.stroke();
    ui.fillStyle = LIGHT ? '#15171c' : '#ffffff'; ui.beginPath(); ui.arc(x, y, 6.5 * U, 0, 2 * Math.PI); ui.fill();
    let s = fs; ui.font = `650 ${s}px ${FONT}`; while (s > 22 * U && ui.measureText(p.t).width > maxW) { s -= 1; ui.font = `650 ${s}px ${FONT}`; }
    ui.textAlign = 'left'; ui.textBaseline = 'middle'; ui.fillText(p.t, lx - 8 * U + (1 - a) * 18 * U, ey + 2 * U);
    ui.restore();
  });
}
function layoutText() {
  ui.letterSpacing = '-2px'; TT = fitText(ui, S.title || '', {maxW: W * 0.88, maxLines: 2, size: 92 * U, weight: 800, family: FONT}); ui.letterSpacing = '0px';
  TLH = TT.size * 1.12; TY = (P ? H * 0.149 : H * 0.12) + (TT.lines.length < 2 ? TLH * 0.3 : 0);
}


buildAll(); TEXS.forEach(f=>f()); plan(); layoutText();
let renderScale=1;return {duration,resize(k){if(k!==renderScale){renderer.setSize(Math.round(W*k),Math.round(H*k),false);renderScale=k}},draw(c,t){pose(Math.max(0,Math.min(duration,t)));renderer.render(scene,camera);labels(t);c.drawImage(glc,0,0,W,H);c.drawImage(uic,0,0,W,H)},dispose(){const geometries=new Set(),materials=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m)});materials.forEach(m=>{for(const v of Object.values(m))if(v?.isTexture)textures.add(v);m.dispose()});geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());scene.background?.dispose();env.dispose();key.shadow.map?.dispose();renderer.dispose();renderer.forceContextLoss();glc.width=1;glc.height=1;uic.width=1;uic.height=1;}};
}
