// Generated from Garuda Engine V2 by import-garuda.mjs.
import * as THREE from '../../rig/three.module.js';
export const MB = { "ink": "#22183A", "sky": "#5FC6F2", "skyLo": "#86D5F7", "cloud": "#FFFFFF", "cloudSh": "#C9E9F8", "grass": "#5CCB4E", "grassSh": "#3E9F3A", "grassHi": "#8BE06A", "dirt": "#B8744A", "dirtSh": "#8F5636", "dirtLine": "#9E6040", "lava": "#FF5A1F", "lavaHi": "#FFB021", "lavaSh": "#D9400F", "panel": "#1E1A33", "panelHi": "#2F2852", "night": "#2B2257", "nightHi": "#342A6B", "gold": "#FFC93C", "goldSh": "#E39A12", "red": "#F0373F", "redSh": "#B81E2B", "blue": "#2F6BFF", "blueSh": "#1E48C4", "green": "#2ECC71", "greenSh": "#1E9C55", "pink": "#FF6FA8", "pinkSh": "#D94C86", "white": "#FFFFFF", "grey": "#C9C4DB", "greySh": "#9C95B5", "skin": "#F7C99C", "skinSh": "#DFA472", "blush": "#FF8FA3", "tongue": "#F2566A", "sweat": "#8FDBFF", "stone": "#F2E5C6", "stoneSh": "#D6C095" };
const CREST_ASPECT = 310 / 260;
const loader = new THREE.TextureLoader();
const CREST_MATS = Object.fromEntries(["garuda", "banteng", "elang", "kampret", "cimol", "ojol", "macan", "real"].map(kind => {
    const map = loader.load('/sandbox-tiktok/karier/city/garuda/' + kind + '.svg');
    map.colorSpace = THREE.SRGBColorSpace;
    return [kind, new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false })];
}));
const INK = MB.ink;
const ramp = (() => {
    const d = new Uint8Array([90, 170, 255]);
    const tx = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
    tx.minFilter = tx.magFilter = THREE.NearestFilter;
    tx.needsUpdate = true;
    return tx;
})();
const toon = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp });
const OUT = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
const textTex = (lines, w, h, bg) => {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    lines.forEach(([txt, col, y], i) => { g.fillStyle = col; g.font = `900 ${i === 0 ? h * 0.42 : h * 0.2}px "Barlow", "Arial Black", sans-serif`; g.fillText(txt, w / 2, y * h, w * .94); });
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
};
const netTex = (() => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const g = cv.getContext('2d');
    g.strokeStyle = '#ffffff';
    g.lineWidth = 6;
    for (let i = 0; i <= 256; i += 32) {
        g.beginPath();
        g.moveTo(i, 0);
        g.lineTo(i, 256);
        g.stroke();
        g.beginPath();
        g.moveTo(0, i);
        g.lineTo(256, i);
        g.stroke();
    }
    const tx = new THREE.CanvasTexture(cv);
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    return tx;
})();
/** Adds a toon mesh with an inked inverted-hull outline. */
const put = (parent, geo, col, pos, rot = [0, 0, 0], ink = 1.05) => {
    const m = new THREE.Mesh(geo, toon(col));
    m.position.set(...pos);
    m.rotation.set(...rot);
    if (ink) {
        const o = new THREE.Mesh(geo, OUT);
        o.scale.setScalar(ink);
        m.add(o);
    }
    parent.add(m);
    return m;
};
const flat = (parent, geo, mat, pos, rot = [-Math.PI / 2, 0, 0]) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    parent.add(m);
    return m;
};
const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const BAMBOO = '#D6B85A', BAMBOO_SH = '#A8893A';
const bambooStand = (s, x, z, seed) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    s.add(g);
    const post = new THREE.CylinderGeometry(0.16, 0.16, 5.2, 8);
    [-5, -1.7, 1.7, 5].forEach((px) => [0, 2.4].forEach((pz) => put(g, post, BAMBOO, [px, 2.6, pz], [0, 0, 0], 1.12)));
    [0, 1, 2].forEach((i) => {
        put(g, new THREE.BoxGeometry(10.6, 0.25, 0.9), BAMBOO, [0, 1 + i * 1.3, -0.1 + i * 0.95]);
        for (let k = 0; k < 6 - i; k++) {
            const h = hash(seed * 13 + i * 7 + k);
            if (h < 0.25)
                continue;
            const fx = -4 + k * (8 / Math.max(1, 5 - i)) + (h - 0.5);
            const cols = [MB.red, MB.gold, '#ffffff', MB.blue, MB.pink, MB.green];
            put(g, new THREE.CylinderGeometry(0.28, 0.32, 0.8, 8), cols[Math.floor(h * cols.length)], [fx, 1.55 + i * 1.3, -0.1 + i * 0.95]);
            put(g, new THREE.SphereGeometry(0.27, 10, 8), ['#F7C99C', '#C98B5E', '#8A5A34'][Math.floor(h * 3)], [fx, 2.2 + i * 1.3, -0.1 + i * 0.95]);
        }
    });
};
const motor = (s, x, z, ry, night) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    s.add(g);
    const wheel = new THREE.TorusGeometry(0.32, 0.12, 8, 16);
    put(g, wheel, INK, [-0.7, 0.42, 0], [0, 0, 0], 0);
    put(g, wheel, INK, [0.7, 0.42, 0], [0, 0, 0], 0);
    put(g, new THREE.BoxGeometry(1.5, 0.45, 0.42), MB.red, [0, 0.85, 0]);
    put(g, new THREE.BoxGeometry(0.8, 0.16, 0.38), INK, [-0.25, 1.15, 0], [0, 0, 0], 0);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshBasicMaterial({ color: MB.gold }));
    lamp.position.set(0.85, 1.05, 0);
    g.add(lamp);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(3.2, 14, 20, 1, true), new THREE.MeshBasicMaterial({ color: MB.gold, transparent: true, opacity: 0.06 + night * 0.18, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.set(7.9, 0.6, 0);
    beam.rotation.z = Math.PI / 2 + 0.06;
    g.add(beam);
};
/** Near-side bamboo bench (dugout) with a tin roof, centred at X 0, Z -39. Seats at Y 0.9, Z -39.6. */
export const BENCH = { x0: -9, x1: 9, z: -39.6, seat: 0.9 };
const bench = (s) => {
    const g = new THREE.Group();
    g.position.set(0, 0, -39.6);
    s.add(g);
    put(g, new THREE.BoxGeometry(19, 0.22, 1.1), BAMBOO, [0, 0.9, 0]);
    put(g, new THREE.BoxGeometry(19, 1.0, 0.18), BAMBOO_SH, [0, 1.5, -0.6]);
    [-9, -4.5, 0, 4.5, 9].forEach((x) => { put(g, new THREE.CylinderGeometry(0.12, 0.12, 0.9, 6), BAMBOO_SH, [x, 0.45, 0], [0, 0, 0], 0); put(g, new THREE.CylinderGeometry(0.14, 0.14, 3.6, 8), BAMBOO, [x, 1.8, -0.75], [0, 0, 0], 1.1); });
    put(g, new THREE.BoxGeometry(20, 0.16, 2.6), '#8F9AA8', [0, 3.6, 0.1], [0.12, 0, 0]);
};
const house = (s, x, z, i) => {
    const w = 5 + hash(i) * 3, d = 4 + hash(i + 1) * 2, h = 3 + hash(i + 2) * 1.5;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = hash(i + 3) * 0.6 - 0.3;
    s.add(g);
    put(g, new THREE.BoxGeometry(w, h, d), ['#F2E5C6', '#FFFFFF', '#CDEBFC', '#F7D9A8'][i % 4], [0, h / 2, 0]);
    const roof = new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.4, 4);
    roof.rotateY(Math.PI / 4);
    roof.scale(w / Math.max(w, d), 1, d / Math.max(w, d));
    put(g, roof, '#C9503A', [0, h + 1.2, 0]);
    put(g, new THREE.BoxGeometry(0.9, 1.7, 0.1), '#8A5A34', [0, 0.85, -d / 2 - 0.05], [0, 0, 0], 0);
};
const tree = (s, x, z, i) => {
    const h = 3 + hash(i) * 2.5;
    put(s, new THREE.CylinderGeometry(0.25, 0.35, h, 7), '#6E4424', [x, h / 2, z]);
    put(s, new THREE.IcosahedronGeometry(1.8 + hash(i + 1) * 1.2, 0), i % 2 ? '#3E9F3A' : '#4FB844', [x, h + 1.2, z]);
};
const goal = (s, x) => {
    const sgn = Math.sign(x), W = 7.32 * 1.3, H = 2.44 * 1.6, D = 2.4;
    const post = new THREE.CylinderGeometry(0.11, 0.11, H, 10);
    put(s, post, '#ffffff', [x, H / 2, -W / 2], [0, 0, 0], 1.25);
    put(s, post, '#ffffff', [x, H / 2, W / 2], [0, 0, 0], 1.25);
    put(s, new THREE.CylinderGeometry(0.11, 0.11, W + 0.22, 10), '#ffffff', [x, H, 0], [Math.PI / 2, 0, 0], 1.25);
    const net = new THREE.MeshBasicMaterial({ map: netTex, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
    const back = netTex.clone();
    back.repeat.set(4, 2);
    back.needsUpdate = true;
    flat(s, new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: back, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }), [x + sgn * D, H / 2, 0], [0, Math.PI / 2, 0]);
    flat(s, new THREE.PlaneGeometry(D, W), net, [x + sgn * D / 2, H, 0]);
    [-1, 1].forEach((k) => flat(s, new THREE.PlaneGeometry(D, H), net, [x + sgn * D / 2, H / 2, (k * W) / 2], [0, 0, 0]));
};
const pitch = (k, g, o) => {
    k.flat(g, new THREE.PlaneGeometry(420, 420), k.toon(o.ground), [0, -0.03, 0]);
    k.flat(g, new THREE.PlaneGeometry(o.L + 6, o.Wd + 6), k.toon(o.grass), [0, 0, 0]);
    if (o.stripes)
        for (let i = 0; i < 10; i += 2)
            k.flat(g, new THREE.PlaneGeometry(o.L / 10, o.Wd), k.toon(o.stripes), [-o.L / 2 + (i + 0.5) * (o.L / 10), 0.005, 0]);
    if (o.patch)
        [[0, 0, 5, 4], [-o.L / 2 + 6, 0, 3, 5], [o.L / 2 - 6, 0, 3, 5], [-14, 9, 3, 2], [16, -8, 2.5, 2]].forEach(([x, z, rx, rz]) => {
            const m = k.flat(g, new THREE.CircleGeometry(1, 20), k.toon(o.patch), [x, 0.01, z]);
            m.scale.set(rx, rz, 1);
        });
    const chalk = new THREE.MeshBasicMaterial({ color: o.line ?? '#F4F1E0' });
    const line = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); const m = k.flat(g, new THREE.PlaneGeometry(l, 0.18), chalk, [(x0 + x1) / 2, 0.02, (z0 + z1) / 2]); m.rotation.z = -Math.atan2(z1 - z0, x1 - x0); };
    const hl = o.L / 2, hw = o.Wd / 2, bw = Math.min(18, hw - 2);
    line(-hl, -hw, hl, -hw);
    line(-hl, hw, hl, hw);
    line(-hl, -hw, -hl, hw);
    line(hl, -hw, hl, hw);
    line(0, -hw, 0, hw);
    [-1, 1].forEach((s) => { const x = s * hl; line(x, -bw, x - s * 14, -bw); line(x - s * 14, -bw, x - s * 14, bw); line(x - s * 14, bw, x, bw); k.goal(g, x); });
    k.flat(g, new THREE.RingGeometry(Math.min(8, hw - 3), Math.min(8, hw - 3) + 0.18, 48), chalk, [0, 0.02, 0]);
};
const sign = (k, g, txt, col, bg, pos, w = 22, h = 2.6) => k.flat(g, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: k.textTex([[txt, col, 0.52]], 2000, Math.round(2000 * h / w), bg), side: THREE.DoubleSide }), pos, [0, Math.PI, 0]);
const glow = (col) => new THREE.MeshBasicMaterial({ color: col });
const lampPost = (k, g, x, z, h = 6, col = '#FFE08A') => {
    k.put(g, new THREE.CylinderGeometry(0.12, 0.16, h, 8), '#4A4A55', [x, h / 2, z], [0, 0, 0], 0);
    k.flat(g, new THREE.SphereGeometry(0.45, 12, 8), glow(col), [x, h + 0.2, z], [0, 0, 0]);
};
const box = (k, g, w, h, d, col, pos, rot = [0, 0, 0], ink = 1.04) => k.put(g, new THREE.BoxGeometry(w, h, d), col, pos, rot, ink);
/** Club crest board facing the near side (-Z): dark backing, gold frame, optional posts down to the ground. */
export const crestBoard = (k, g, kind, pos, w, posts = true) => {
    const h = w * CREST_ASPECT;
    box(k, g, w + 0.9, h + 0.9, 0.3, MB.gold, [pos[0], pos[1], pos[2] + 0.25]);
    box(k, g, w + 0.3, h + 0.3, 0.32, '#1A1426', [pos[0], pos[1], pos[2] + 0.2], [0, 0, 0], 0);
    k.flat(g, new THREE.PlaneGeometry(w, h), CREST_MATS[kind], [pos[0], pos[1], pos[2]], [0, Math.PI, 0]);
    if (posts)
        [-1, 1].forEach((s) => k.put(g, new THREE.CylinderGeometry(0.16, 0.16, pos[1], 6), '#4A4A55', [pos[0] + s * w * 0.35, pos[1] / 2, pos[2] + 0.5], [0, 0, 0], 0));
};
const SHIRTS = [MB.red, MB.gold, '#FFFFFF', MB.blue, MB.pink, MB.green, '#FF8A2A'];
const SKIN = ['#F7C99C', '#D9A272', '#C98B5E', '#8A5A34'];
/** One standing/sitting fan (no ink outline: cheap enough for crowds). */
const fan = (k, g, x, y, z, seed, shirts = SHIRTS) => {
    k.put(g, new THREE.CylinderGeometry(0.3, 0.36, 0.95, 8), shirts[Math.floor(k.hash(seed) * shirts.length)], [x, y + 0.48, z], [0, 0, 0], 0);
    k.put(g, new THREE.SphereGeometry(0.28, 10, 8), SKIN[Math.floor(k.hash(seed + 1) * SKIN.length)], [x, y + 1.2, z], [0, 0, 0], 0);
};
/** Stepped bleacher along X (rows climb away from the pitch toward +Z, or -Z when back < 0) with fans. */
const bleacher = (k, g, x, z, len, rows, seat, seed, back = 1, shirts = SHIRTS) => {
    for (let r = 0; r < rows; r++) {
        box(k, g, len, 0.6 + r * 1.1, 1.4, seat, [x, (0.6 + r * 1.1) / 2, z + back * r * 1.4], [0, 0, 0], 1.02);
        for (let i = 0; i < len / 1.3; i++) {
            const h = k.hash(seed + r * 97 + i);
            if (h < 0.3)
                continue;
            fan(k, g, x - len / 2 + 0.7 + i * 1.3 + (h - 0.5) * 0.3, 0.6 + r * 1.1, z + back * r * 1.4, seed + r * 31 + i, shirts);
        }
    }
};
/** Themed stand: bleacher placed at (x, z), turned by rotY (0 = faces the near side), with an optional roof. */
const stand = (k, g, x, z, rotY, len, rows, seat, seed, shirts = SHIRTS, roof) => {
    const s = new THREE.Group();
    s.position.set(x, 0, z);
    s.rotation.y = rotY;
    g.add(s);
    bleacher(k, s, 0, 0, len, rows, seat, seed, 1, shirts);
    if (roof) {
        const back = (rows - 1) * 1.4, top = 0.6 + rows * 1.1 + 2.6;
        [-len / 2 + 0.4, len / 2 - 0.4].forEach((px) => [0 - 0.5, back + 0.5].forEach((pz) => k.put(s, new THREE.CylinderGeometry(0.12, 0.12, top, 6), '#6E6E78', [px, top / 2, pz], [0, 0, 0], 0)));
        box(k, s, len + 1, 0.2, back + 3, roof, [0, top, back / 2], [-0.12, 0, 0]);
    }
    return s;
};
// ── Banteng Cisalak · KANDANG SAPI CISALAK: cattle-pen ground, tall grass, red barn, hay, cows, horned gate
const banteng = (k, g) => {
    pitch(k, g, { L: 92, Wd: 56, grass: '#2F7A2E', ground: '#3C6B2A', patch: '#5E8A3A' });
    const tuft = new THREE.ConeGeometry(0.35, 1.6, 5);
    for (let i = 0; i < 260; i++) {
        const x = -60 + k.hash(i) * 120, z = -40 + k.hash(i + 500) * 80;
        if (Math.abs(x) < 50 && Math.abs(z) < 34.5)
            continue;
        if (z > 34.5 && Math.abs(x) < 56)
            continue;
        k.put(g, tuft, k.hash(i + 3) < 0.5 ? '#3E9F3A' : '#2E7A3C', [x, 0.7, z], [0, 0, (k.hash(i + 4) - 0.5) * 0.5], 0);
    }
    for (let x = -54; x <= 54; x += 4.5)
        [-33, 33].forEach((z) => k.put(g, new THREE.CylinderGeometry(0.16, 0.18, 1.8, 6), '#7A4A26', [x, 0.9, z], [0, 0, 0], 0));
    [-33, 33].forEach((z) => [0.7, 1.45].forEach((y) => k.put(g, new THREE.BoxGeometry(110, 0.2, 0.14), '#9A6236', [0, y, z], [0, 0, 0], 0)));
    // barn
    box(k, g, 18, 9, 12, '#A83A2E', [-18, 4.5, 46]);
    const roof = new THREE.ConeGeometry(12.5, 6, 4);
    roof.rotateY(Math.PI / 4);
    roof.scale(1.45, 1, 1);
    k.put(g, roof, '#4A2A22', [-18, 12, 46]);
    box(k, g, 6, 6, 0.3, '#F2E5C6', [-18, 3, 39.9], [0, 0, 0], 0);
    [[0, 0, 0.78], [0, 0, -0.78]].forEach((r) => box(k, g, 8.2, 0.4, 0.2, '#A83A2E', [-18, 3, 39.7], r, 0));
    // hay bales
    for (let i = 0; i < 7; i++)
        k.put(g, new THREE.CylinderGeometry(1.2, 1.2, 1.6, 12), '#E2C15A', [-4 + i * 2.7, 1.2, 39 + (i % 2) * 2.4], [0, 0, Math.PI / 2]);
    // cows
    [[12, 38, 0.3], [20, 41, -0.5], [28, 37.5, 0.9], [-40, 38, 2.6], [-48, 41, 2.2]].forEach(([x, z, r], i) => {
        const c = new THREE.Group();
        c.position.set(x, 0, z);
        c.rotation.y = r;
        g.add(c);
        box(k, c, 3, 1.5, 1.4, '#F4F1E8', [0, 1.8, 0]);
        box(k, c, 1.1, 1.0, 1.42, '#2A2238', [0.4, 2.0, 0], [0, 0, 0], 0);
        box(k, c, 1.1, 1.1, 1.0, i % 2 ? '#8A5A34' : '#F4F1E8', [1.9, 2.4, 0]);
        box(k, c, 0.6, 0.5, 0.9, '#E8A0A0', [2.5, 2.1, 0], [0, 0, 0], 0);
        [-0.35, 0.35].forEach((zz) => k.put(c, new THREE.ConeGeometry(0.12, 0.6, 6), '#F4F1E8', [2.0, 3.1, zz], [0, 0, zz * 2]));
        [[-1, -0.5], [-1, 0.5], [1, -0.5], [1, 0.5]].forEach(([lx, lz]) => box(k, c, 0.3, 1.1, 0.3, '#F4F1E8', [lx, 0.55, lz], [0, 0, 0], 0));
    });
    // horned gate + sign
    [8, 30].forEach((x) => box(k, g, 0.8, 8, 0.8, '#7A4A26', [x, 4, 44]));
    box(k, g, 24, 1.2, 1, '#7A4A26', [19, 8.4, 44]);
    sign(k, g, 'KANDANG SAPI CISALAK', '#FFFFFF', '#A83A2E', [19, 6.6, 44.6], 20, 2.4);
    [-1, 1].forEach((s) => { const h = new THREE.ConeGeometry(0.8, 5, 8); k.put(g, h, '#F4F1E8', [19 + s * 13.2, 10.2, 44], [0, 0, -s * 1.0]); });
    crestBoard(k, g, 'banteng', [19, 12.4, 44], 5, false); // on the horned gate, between the horns
    [-44, -20, 0, 22, 44].forEach((x) => lampPost(k, g, x, 35, 5.5, '#FFC46B'));
    stand(k, g, 45, 37, 0, 18, 4, '#9A6236', 11, [MB.red, '#FFFFFF', '#8A1F1F', MB.gold], '#9AA3AE'); // wooden stand, tin roof
    stand(k, g, -45, 37, 0, 12, 2, '#9A6236', 12, [MB.red, '#FFFFFF', '#8A1F1F', MB.gold]);
    for (let i = 0; i < 9; i++)
        k.put(g, new THREE.CylinderGeometry(0.7, 0.7, 1.2, 10), '#E2C15A', [37.5 + i * 1.9, 0.7, 35.9], [0, 0, Math.PI / 2]); // hay-bale front row
    for (let i = 0; i < 12; i++)
        k.tree(g, -90 + i * 16 + k.hash(i) * 6, 62 + k.hash(i + 2) * 12, i + 100);
};
// ── Elang Gang Sempit · ARENA GANG BUNTU: narrow concrete strip squeezed between houses, dead-end wall
const elang = (k, g) => {
    pitch(k, g, { L: 70, Wd: 26, grass: '#8E949B', ground: '#6E747B', line: '#FFFFFF', patch: '#7A8087' });
    const walls = ['#F2E5C6', '#CDEBFC', '#F7D9A8', '#E8B4C8', '#BFE3C0', '#FFFFFF', '#F2C46B'];
    [-1, 1].forEach((s) => {
        for (let i = 0; i < 14; i++) {
            const x = -48 + i * 7, h = s > 0 ? 6 + k.hash(i * 3 + s) * 7 : 3.4 + k.hash(i * 3 + s) * 1.4, z = s * (16.5 + 3.2);
            box(k, g, 6.6, h, 6, walls[(i + (s > 0 ? 3 : 0)) % walls.length], [x, h / 2, z]);
            k.put(g, new THREE.BoxGeometry(7.2, 0.3, 7), '#8F9AA8', [x, h + 0.15, z], [s * 0.08, 0, 0], 0);
            for (let f = 0; f < Math.max(1, Math.floor(h / 3.2)); f++)
                [-1.6, 1.6].forEach((wx) => box(k, g, 1.2, 1.4, 0.2, k.hash(i + f + wx) < 0.4 ? '#FFE08A' : '#2A2560', [x + wx, 2 + f * 3, z - s * 3.05], [0, 0, 0], 0));
            if (s > 0)
                for (let q = 0; q < 3; q++)
                    if (k.hash(i * 7 + q) > 0.35)
                        fan(k, g, x - 2 + q * 2, h + 0.3, z - 1, 700 + i * 3 + q); // nonton dari atap
        }
    });
    const scaf = stand(k, g, -44, 0, -Math.PI / 2, 22, 4, '#8F9AA8', 31, [MB.blue, '#FFFFFF', MB.gold]); // pipe scaffold stand
    for (let r = 0; r < 4; r++)
        [-11, 11].forEach((px) => k.put(scaf, new THREE.CylinderGeometry(0.1, 0.1, 1.4 + r * 1.1, 6), '#C9C9C9', [px, (1.4 + r * 1.1) / 2, r * 1.4], [0, 0, 0], 0));
    // dead-end wall with mural
    box(k, g, 1.2, 10, 40, '#C9503A', [40, 5, 0]);
    k.flat(g, new THREE.PlaneGeometry(36, 5), new THREE.MeshBasicMaterial({ map: k.textTex([['GANG BUNTU', '#FFFFFF', 0.5]], 1800, 250, '#2F6FD6'), side: THREE.DoubleSide }), [39.3, 6.5, 0], [0, -Math.PI / 2, 0]);
    [-9, 9].forEach((x) => k.put(g, new THREE.CylinderGeometry(0.18, 0.18, 17, 6), '#4A4A55', [x, 8.5, 24], [0, 0, 0], 0));
    sign(k, g, 'ARENA GANG BUNTU', '#FFFFFF', '#2F6FD6', [0, 16, 24], 20, 2.6);
    crestBoard(k, g, 'elang', [0, 21.6, 24], 6, false); // on top of the rooftop billboard
    for (let i = 0; i < 40; i++) {
        const x = -44 + i * 2.1 + k.hash(i) * 0.8;
        if (k.hash(i + 3) < 0.35)
            continue;
        fan(k, g, x, 0, i % 2 ? 15.2 : -15.2, 400 + i);
    }
    // street lamps (the laundry is drawn in 2D in front)
    [-30, -10, 10, 30].forEach((x) => lampPost(k, g, x, 15.5, 7, '#FFF1C9')); // far side only: near-side poles blocked the match cameras
};
// ── Kampret United · GOA KALONG: dirt pitch inside a cave, rock walls, stalactites, torches, bats
const kampret = (k, g) => {
    pitch(k, g, { L: 80, Wd: 48, grass: '#6B4E33', ground: '#3E2E22', line: '#E8D9B0', patch: '#57402A' });
    const rock = ['#5A4F45', '#4A4038', '#6A5E52'];
    for (let i = 0; i < 46; i++) {
        const a = (i / 46) * Math.PI * 2, rx = 70 + k.hash(i) * 8, rz = 52 + k.hash(i + 1) * 6, s = 9 + k.hash(i + 2) * 6;
        k.put(g, new THREE.IcosahedronGeometry(s, 0), rock[i % 3], [Math.cos(a) * rx, s * 0.6, Math.sin(a) * rz], [k.hash(i + 3), k.hash(i + 4), 0]);
    }
    k.flat(g, new THREE.PlaneGeometry(240, 200), k.toon('#2A231D'), [0, 30, 0], [Math.PI / 2, 0, 0]);
    bleacher(k, g, 0, 31, 60, 3, '#5A4F45', 21, 1, ['#6B3FA0', '#1A1426', '#B98AE8', '#FFFFFF']);
    for (let i = 0; i < 70; i++) {
        const h = 3 + k.hash(i + 30) * 7;
        k.put(g, new THREE.ConeGeometry(0.8 + k.hash(i) * 1.2, h, 6), rock[i % 3], [-70 + k.hash(i + 40) * 140, 30 - h / 2, -10 + k.hash(i + 50) * 70], [Math.PI, 0, 0]);
    }
    const torch = (x, z) => {
        k.put(g, new THREE.CylinderGeometry(0.15, 0.2, 3.2, 6), '#7A4A26', [x, 1.6, z], [0, 0, 0], 0);
        k.flat(g, new THREE.ConeGeometry(0.55, 1.6, 8), glow('#FF8A2A'), [x, 3.9, z], [0, 0, 0]);
        k.flat(g, new THREE.ConeGeometry(0.28, 1.0, 8), glow('#FFE08A'), [x, 3.7, z], [0, 0, 0]);
    };
    for (let x = -40; x <= 40; x += 10) {
        torch(x, 28);
        torch(x, -28);
    }
    for (let i = 0; i < 26; i++) {
        const b = new THREE.OctahedronGeometry(0.7, 0);
        b.scale(2.2, 0.35, 1);
        k.put(g, b, '#120F22', [-40 + k.hash(i + 70) * 80, 16 + k.hash(i + 80) * 11, 10 + k.hash(i + 90) * 40], [0, k.hash(i) * 3, 0], 0);
    }
    sign(k, g, 'GOA KALONG', '#FFE08A', '#3E2E22', [0, 9, 38], 16, 2.6);
    crestBoard(k, g, 'kampret', [0, 16, 39], 7, false); // hung on the rock face
};
// ── Dinamo Cimol · ALUN-ALUN GEROBAK: town square, paving, banyan tree, ring of food carts, string lights
const cart = (k, g, x, z, ry, label, col) => {
    const c = new THREE.Group();
    c.position.set(x, 0, z);
    c.rotation.y = ry;
    g.add(c);
    box(k, c, 3, 1.3, 1.4, '#FFFFFF', [0, 1.25, 0]);
    k.flat(c, new THREE.PlaneGeometry(2.8, 0.85), new THREE.MeshBasicMaterial({ map: k.textTex([[label, col, 0.5]], 560, 170, '#FFFFFF') }), [0, 1.3, -0.72], [0, Math.PI, 0]);
    box(k, c, 3.4, 0.14, 1.9, col, [0, 2.75, 0]);
    [-1.3, 1.3].forEach((xx) => k.put(c, new THREE.CylinderGeometry(0.06, 0.06, 1.3, 6), '#8A5A34', [xx, 2.1, 0], [0, 0, 0], 0));
    [-1, 1].forEach((xx) => k.put(c, new THREE.TorusGeometry(0.42, 0.11, 8, 16), INK, [xx, 0.45, -0.75], [0, 0, 0], 0));
    k.flat(c, new THREE.SphereGeometry(0.22, 8, 6), glow('#FFE08A'), [0, 2.5, -0.6], [0, 0, 0]);
};
const cimol = (k, g) => {
    pitch(k, g, { L: 90, Wd: 54, grass: '#4FA84A', ground: '#C9B79C', patch: '#8FB060' });
    for (let i = 0; i < 18; i++)
        k.flat(g, new THREE.PlaneGeometry(0.15, 120), new THREE.MeshBasicMaterial({ color: '#B3A184' }), [-60 + i * 7, -0.01, 0]);
    // banyan (beringin)
    k.put(g, new THREE.CylinderGeometry(2.2, 3.2, 12, 10), '#6E4424', [-26, 6, 50]);
    [[-26, 15, 50, 9], [-34, 13, 48, 7], [-18, 13, 52, 7], [-26, 19, 52, 6], [-30, 14, 56, 7]].forEach(([x, y, z, r], i) => k.put(g, new THREE.IcosahedronGeometry(r, 0), i % 2 ? '#2E7A3C' : '#246330', [x, y, z]));
    for (let i = 0; i < 6; i++)
        k.put(g, new THREE.CylinderGeometry(0.08, 0.08, 8, 4), '#5A3A22', [-31 + i * 2, 8, 46], [0, 0, 0], 0);
    const items = [['CIMOL', '#FF8A2A'], ['CILOK', MB.red], ['BAKSO', MB.blue], ['SEBLAK', MB.pink], ['ES TEH', MB.gold], ['MARTABAK', MB.green], ['CILOR', '#FF8A2A'], ['BATAGOR', MB.red]];
    for (let i = 0; i < 10; i++) {
        const [l, c] = items[i % items.length];
        cart(k, g, -42 + i * 9.5, 34 + (i % 2) * 1.5, (k.hash(i) - 0.5) * 0.4, l, c);
    }
    for (let i = 0; i < 5; i++) {
        const [l, c] = items[(i + 3) % items.length];
        cart(k, g, -57, -24 + i * 12, Math.PI / 2, l, c);
        cart(k, g, 57, -24 + i * 12, -Math.PI / 2, l, c);
    }
    for (let i = 0; i < 26; i++) {
        if (k.hash(i + 5) < 0.3)
            continue;
        fan(k, g, -44 + i * 3.6, 0, 32 - k.hash(i) * 1.2, 500 + i);
    }
    // string lights
    [-46, -23, 0, 23, 46].forEach((x) => k.put(g, new THREE.CylinderGeometry(0.12, 0.12, 8, 6), '#4A4A55', [x, 4, 38], [0, 0, 0], 0));
    const bulbs = [MB.red, MB.gold, MB.green, MB.blue, MB.pink];
    for (let i = 0; i < 4; i++)
        for (let b = 0; b < 12; b++) {
            const x0 = -46 + i * 23, u = b / 11;
            k.flat(g, new THREE.SphereGeometry(0.28, 8, 6), glow(bulbs[(b + i) % 5]), [x0 + u * 23, 8 - Math.sin(u * Math.PI) * 1.6, 38], [0, 0, 0]);
        }
    sign(k, g, 'ALUN-ALUN GEROBAK', '#FFFFFF', '#FF8A2A', [14, 11, 44], 20, 2.4);
    [10, 18].forEach((x) => box(k, g, 0.5, 10, 0.5, '#4A4A55', [x, 5, 44.4], [0, 0, 0], 0));
    crestBoard(k, g, 'cimol', [-4, 9, 44], 6.5);
    stand(k, g, 35, 40, 0, 20, 3, '#FF8A2A', 41, [MB.red, MB.gold, MB.blue, MB.pink, '#FFFFFF'], '#E8455A'); // bangku plastik, tenda pasar
};
// ── Persatuan Ojol · PANGKALAN HIJAU: everything green, rows of parked ojek, shelter, giant helmet
const bike = (k, g, x, z, ry) => {
    const b = new THREE.Group();
    b.position.set(x, 0, z);
    b.rotation.y = ry;
    g.add(b);
    const wheel = new THREE.TorusGeometry(0.32, 0.12, 8, 16);
    k.put(b, wheel, INK, [-0.7, 0.42, 0], [0, 0, 0], 0);
    k.put(b, wheel, INK, [0.7, 0.42, 0], [0, 0, 0], 0);
    box(k, b, 1.5, 0.45, 0.42, '#1E9C55', [0, 0.85, 0]);
    box(k, b, 0.8, 0.16, 0.38, INK, [-0.25, 1.15, 0], [0, 0, 0], 0);
    k.put(b, new THREE.SphereGeometry(0.3, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#2FC46A', [-0.25, 1.24, 0]);
};
const ojol = (k, g) => {
    pitch(k, g, { L: 92, Wd: 56, grass: '#3FAE5A', ground: '#2D7A40', patch: '#5CC46E' });
    for (let i = 0; i < 26; i++) {
        bike(k, g, -50 + i * 4, 34, -Math.PI / 2 + 0.25);
        if (i % 2)
            bike(k, g, -50 + i * 4, -33, Math.PI / 2 - 0.25);
    }
    // pangkalan shelter
    [-8, 8].forEach((x) => [40, 46].forEach((z) => k.put(g, new THREE.CylinderGeometry(0.2, 0.2, 5, 8), '#C9C9C9', [x, 2.5, z], [0, 0, 0], 0)));
    box(k, g, 19, 0.35, 8.5, '#1E9C55', [0, 5.2, 43], [0.18, 0, 0]);
    box(k, g, 12, 0.4, 1.2, '#8A5A34', [0, 0.9, 45]);
    sign(k, g, 'PANGKALAN HIJAU', '#FFFFFF', '#1E9C55', [0, 6.8, 38.8], 16, 2.2);
    crestBoard(k, g, 'ojol', [-22, 7.5, 42], 6);
    stand(k, g, -44, 40, 0, 18, 3, '#1A1426', 51, ['#2FC46A', '#1E9C55', '#2FC46A', '#FFFFFF'], '#1E9C55'); // jok motor, jaket hijau
    // giant helmet monument
    k.put(g, new THREE.CylinderGeometry(2.2, 2.6, 2, 12), '#C9C9C9', [32, 1, 46]);
    k.put(g, new THREE.SphereGeometry(5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), '#2FC46A', [32, 2, 46]);
    box(k, g, 6, 1.4, 0.4, '#1E2A38', [32, 4.2, 41.5], [0.3, 0, 0], 0);
    // green tarps and lights
    for (let i = 0; i < 6; i++)
        k.flat(g, new THREE.PlaneGeometry(9, 3), new THREE.MeshBasicMaterial({ color: i % 2 ? '#1E9C55' : '#2FC46A', side: THREE.DoubleSide }), [-52 + i * 9.5, 2.2, 38], [0, 0, 0]);
    [-40, -14, 14, 40].forEach((x) => lampPost(k, g, x, 37, 6, '#C8FFD9'));
    for (let i = 0; i < 10; i++)
        k.tree(g, -80 + i * 17 + k.hash(i) * 5, 60 + k.hash(i + 2) * 12, i + 200);
};
// ── Macan Kandang · BENTENG MACAN: mud pitch with puddles inside tall brick fort walls, corner towers, striped banners
const stripeTex = (() => {
    let tx = null;
    return () => {
        if (tx)
            return tx;
        const cv = document.createElement('canvas');
        cv.width = 64;
        cv.height = 256;
        const c = cv.getContext('2d');
        for (let i = 0; i < 8; i++) {
            c.fillStyle = i % 2 ? '#1A1426' : '#FF8A2A';
            c.fillRect(0, i * 32, 64, 32);
        }
        tx = new THREE.CanvasTexture(cv);
        tx.colorSpace = THREE.SRGBColorSpace;
        return tx;
    };
})();
const macan = (k, g) => {
    pitch(k, g, { L: 88, Wd: 54, grass: '#7A5A36', ground: '#5B4630', line: '#EADBB8', patch: '#5E4226' });
    [[-20, 6, 6, 4], [14, -10, 5, 3], [30, 12, 4, 3], [-36, -14, 4, 2.5], [2, 18, 3, 2]].forEach(([x, z, rx, rz]) => { const m = k.flat(g, new THREE.CircleGeometry(1, 20), k.toon('#6F8A99'), [x, 0.02, z]); m.scale.set(rx, rz, 1); });
    const brick = '#A8492F';
    const wall = (cx, cz, len, alongX) => {
        box(k, g, alongX ? len : 2, 7, alongX ? 2 : len, brick, [cx, 3.5, cz]);
        for (let i = 0; i < len / 3; i++) {
            const u = -len / 2 + 1.5 + i * 3;
            if (i % 2)
                box(k, g, 1.4, 1.2, 2.1, brick, alongX ? [cx + u, 7.6, cz] : [cx, 7.6, cz + u]);
        }
        for (let i = 0; i < len / 4; i++)
            for (let r = 0; r < 3; r++) {
                const u = -len / 2 + 2 + i * 4 + (r % 2) * 2;
                box(k, g, 1.6, 0.12, 0.05, '#7A2F1E', alongX ? [cx + u, 1.5 + r * 2, cz - 1.05 * Math.sign(cz)] : [cx - 1.05 * Math.sign(cx), 1.5 + r * 2, cz + u], alongX ? [0, 0, 0] : [0, Math.PI / 2, 0], 0);
            }
    };
    wall(0, 38, 116, true);
    wall(0, -38, 116, true);
    wall(-58, 0, 76, false);
    wall(58, 0, 76, false);
    for (let i = 0; i < 34; i++) {
        if (i % 2 || k.hash(i + 8) < 0.25)
            continue;
        fan(k, g, -52 + i * 3 + 1.5, 7, 38, 600 + i, ['#FF8A2A', '#1A1426', '#FFFFFF', MB.gold]);
    }
    [-31, 31].forEach((x, j) => stand(k, g, x, 31.6, 0, 30, 3, '#8E3B25', 61 + j, ['#FF8A2A', '#1A1426', '#FFFFFF', MB.gold])); // brick terraces
    [[-58, 38], [58, 38], [-58, -38], [58, -38]].forEach(([x, z]) => {
        box(k, g, 6, 13, 6, '#8E3B25', [x, 6.5, z]);
        const r = new THREE.ConeGeometry(5, 4.5, 4);
        r.rotateY(Math.PI / 4);
        k.put(g, r, '#1A1426', [x, 15.2, z]);
        k.flat(g, new THREE.SphereGeometry(0.5, 10, 8), glow('#FFC46B'), [x, 11, z - Math.sign(z) * 3.2], [0, 0, 0]);
    });
    for (let i = 0; i < 7; i++)
        k.flat(g, new THREE.PlaneGeometry(3, 6.5), new THREE.MeshBasicMaterial({ map: stripeTex(), side: THREE.DoubleSide }), [-45 + i * 15, 4.2, 36.8], [0, Math.PI, 0]);
    sign(k, g, 'BENTENG MACAN', '#1A1426', '#FF8A2A', [0, 10.4, 36.7], 18, 2.4);
    crestBoard(k, g, 'macan', [0, 16.2, 37], 6, false); // standing on the wall above the gate
};
// ── Real Madura · SANTIAGO BERNAMADURA: striped lawn, white tiered stands with gold trim, columns, crown, salt hills
const real = (k, g) => {
    pitch(k, g, { L: 100, Wd: 64, grass: '#5CC24E', ground: '#3F8A3A', line: '#FFFFFF', stripes: '#4FB044' });
    const stand = (cx, cz, len, rotY) => {
        const s = new THREE.Group();
        s.position.set(cx, 0, cz);
        s.rotation.y = rotY;
        g.add(s);
        for (let r = 0; r < 5; r++) {
            box(k, s, len, 1.6, 2.4, '#F4F1E8', [0, 0.8 + r * 1.6, r * 2.4]);
            box(k, s, len, 0.2, 0.25, MB.gold, [0, 1.65 + r * 1.6, r * 2.4 - 1.15], [0, 0, 0], 0);
            for (let i = 0; i < len / 2.2; i++) {
                const h = k.hash(r * 50 + i + rotY * 9);
                if (h < 0.45)
                    continue;
                k.put(s, new THREE.SphereGeometry(0.3, 8, 6), [MB.gold, '#FFFFFF', MB.red, '#F7C99C'][Math.floor(h * 4)], [-len / 2 + 1 + i * 2.2, 2.1 + r * 1.6, r * 2.4], [0, 0, 0], 0);
            }
        }
    };
    stand(0, 39.6, 90, 0);
    stand(-57, 0, 56, -Math.PI / 2);
    stand(57, 0, 56, Math.PI / 2); // rows climb away from the pitch (local +Z = outward)
    for (let i = 0; i < 10; i++) {
        const x = -36 + i * 8;
        k.put(g, new THREE.CylinderGeometry(0.7, 0.8, 11, 12), '#FFFFFF', [x, 5.5, 36.2]);
        box(k, g, 2, 0.6, 2, MB.gold, [x, 11.2, 36.2]);
    }
    box(k, g, 82, 1.2, 3, '#FFFFFF', [0, 12.1, 36.2]);
    crestBoard(k, g, 'real', [0, 19.4, 35.4], 4.6, false); // in front of the crown, spikes above it
    sign(k, g, 'SANTIAGO BERNAMADURA', MB.gold, '#FFFFFF', [0, 14.2, 37], 30, 3.0);
    // crown on top
    k.put(g, new THREE.CylinderGeometry(4, 4.4, 2.4, 16), MB.gold, [0, 18.6, 40]);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        k.put(g, new THREE.ConeGeometry(0.8, 2.6, 6), MB.gold, [Math.cos(a) * 3.6, 21, 40 + Math.sin(a) * 3.6]);
        k.flat(g, new THREE.SphereGeometry(0.35, 8, 6), glow(MB.red), [Math.cos(a) * 3.6, 22.4, 40 + Math.sin(a) * 3.6], [0, 0, 0]);
    }
    // salt hills (Madura, pulau garam) and flags
    [[-80, 70, 9], [-62, 78, 7], [70, 72, 10], [88, 66, 7], [52, 84, 8]].forEach(([x, z, r]) => k.put(g, new THREE.ConeGeometry(r, r * 0.9, 10), '#FFFFFF', [x, r * 0.45, z]));
    [-46, -30, 30, 46].forEach((x, i) => { k.put(g, new THREE.CylinderGeometry(0.1, 0.1, 9, 6), '#C9C9C9', [x, 4.5, 34], [0, 0, 0], 0); k.flat(g, new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshBasicMaterial({ color: i % 2 ? MB.gold : '#FFFFFF', side: THREE.DoubleSide }), [x + 1.3, 8.2, 34], [0, 0, 0]); });
    [-40, 40].forEach((x) => lampPost(k, g, x, 34, 9, '#FFF1C9'));
};
const BUILD = { banteng, elang, kampret, cimol, ojol, macan, real };
function garuda(k, scene) {
    const night = 0;
    // ground, pitch, worn patches, chalk lines
    flat(scene, new THREE.PlaneGeometry(600, 600), toon(MB.grassSh), [0, -0.02, 0]);
    flat(scene, new THREE.PlaneGeometry(111, 74), toon(MB.grass), [0, 0, 0]);
    [[0, 0, 6, 4.5], [-46, 0, 4, 7], [46, 0, 4, 7], [-24, -18, 3, 2], [20, 22, 4, 3], [12, -10, 2.5, 2]].forEach(([x, z, rx, rz]) => {
        const m = flat(scene, new THREE.CircleGeometry(1, 24), toon('#B8955A'), [x, 0.01, z]);
        m.scale.set(rx, rz, 1);
    });
    const chalk = new THREE.MeshBasicMaterial({ color: '#F4F1E0' });
    const line = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); const m = flat(scene, new THREE.PlaneGeometry(l, 0.18), chalk, [(x0 + x1) / 2, 0.02, (z0 + z1) / 2]); m.rotation.z = -Math.atan2(z1 - z0, x1 - x0); };
    line(-52.5, -34, 52.5, -34);
    line(-52.5, 34, 52.5, 34);
    line(-52.5, -34, -52.5, 34);
    line(52.5, -34, 52.5, 34);
    line(0, -34, 0, 34);
    [-1, 1].forEach((s) => { const x = s * 52.5; line(x, -20.15, x - s * 16.5, -20.15); line(x - s * 16.5, -20.15, x - s * 16.5, 20.15); line(x - s * 16.5, 20.15, x, 20.15); line(x, -9.15, x - s * 5.5, -9.15); line(x - s * 5.5, -9.15, x - s * 5.5, 9.15); line(x - s * 5.5, 9.15, x, 9.15); goal(scene, x); });
    flat(scene, new THREE.RingGeometry(9.0, 9.18, 64), chalk, [0, 0.02, 0]);
    // far side: bamboo fence, stands, banner, chalkboard, cilok cart, motorbike lights
    for (let x = -56; x <= 56; x += 3.5)
        put(scene, new THREE.CylinderGeometry(0.1, 0.1, 1.2, 6), BAMBOO_SH, [x, 0.6, 37], [0, 0, 0], 0);
    put(scene, new THREE.CylinderGeometry(0.09, 0.09, 112, 6), BAMBOO, [0, 1.1, 37], [0, 0, Math.PI / 2], 0);
    [-34, -12, 30].forEach((x, i) => bambooStand(scene, x, 41, i + 1));
    [-10, 10].forEach((x) => put(scene, new THREE.CylinderGeometry(0.16, 0.16, 7, 8), BAMBOO, [x + 9, 3.5, 47], [0, 0, 0], 1.12));
    flat(scene, new THREE.PlaneGeometry(20, 2.4), new THREE.MeshBasicMaterial({ map: textTex([['STADION SAYAP GARUDA EMAS', MB.gold, 0.5]], 2000, 240, MB.red), side: THREE.DoubleSide }), [9, 5.4, 47], [0, Math.PI, 0]);
    const board = new THREE.Group();
    board.position.set(12, 0, 40);
    scene.add(board);
    put(board, new THREE.BoxGeometry(4.4, 2.6, 0.25), '#A8703F', [0, 3.2, 0]);
    flat(board, new THREE.PlaneGeometry(3.9, 2.1), new THREE.MeshBasicMaterial({ map: textTex([['0 - 0', '#F2F2E6', 0.62], ['GRD   vs   ???', '#F2F2E6', 0.22]], 520, 280, '#2E5A44') }), [0, 3.2, -0.14], [0, Math.PI, 0]);
    [-1.6, 1.6].forEach((x) => put(board, new THREE.BoxGeometry(0.22, 2, 0.22), '#8A5A34', [x, 1, 0]));
    const cart = new THREE.Group();
    cart.position.set(42, 0, 40);
    cart.rotation.y = -0.3;
    scene.add(cart);
    put(cart, new THREE.BoxGeometry(2.8, 1.2, 1.3), '#ffffff', [0, 1.2, 0]);
    flat(cart, new THREE.PlaneGeometry(2.6, 0.8), new THREE.MeshBasicMaterial({ map: textTex([['CILOK', MB.red, 0.5]], 520, 160, '#ffffff') }), [0, 1.25, -0.67], [0, Math.PI, 0]);
    put(cart, new THREE.BoxGeometry(3.2, 0.12, 1.7), MB.red, [0, 2.6, 0]);
    [-1.2, 1.2].forEach((x) => put(cart, new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6), '#8A5A34', [x, 2, 0], [0, 0, 0], 0));
    [-1, 1].forEach((x) => put(cart, new THREE.TorusGeometry(0.4, 0.1, 8, 16), INK, [x, 0.45, -0.7], [0, 0, 0], 0));
    // headlights aim across the pitch (local +X = forward, so ry = atan2(-dz, dx) toward a point on the halfway line)
    [[-46, 36], [-22, 36.5], [22, 36.5], [48, 36]].forEach(([x, z]) => motor(scene, x, z, Math.atan2(z, -x * 0.5), night));
    bench(scene);
    crestBoard({ put, flat, toon, textTex, goal, house, tree, hash }, scene, 'garuda', [-6, 6.2, 47], 5.2);
    // kampung around the ground
    for (let i = 0; i < 14; i++)
        house(scene, -80 + i * 12 + hash(i) * 4, 62 + hash(i + 9) * 14, i);
    for (let i = 0; i < 22; i++)
        tree(scene, -95 + i * 9 + hash(i + 2) * 5, 52 + hash(i + 4) * 30, i);
    for (let i = 0; i < 10; i++) {
        tree(scene, -75 - hash(i) * 20, -40 + i * 9, i + 40);
        tree(scene, 75 + hash(i + 3) * 20, -40 + i * 9, i + 60);
    }
    for (let i = 0; i < 6; i++)
        house(scene, -70 + i * 26, -58 - hash(i + 20) * 10, i + 30);
}
export function makeGround(kind) {
    const g = new THREE.Group();
    const build = kind === 'garuda' ? garuda : BUILD[kind];
    build({ put, flat, toon, textTex, goal, house, tree, hash }, g);
    return g;
}
