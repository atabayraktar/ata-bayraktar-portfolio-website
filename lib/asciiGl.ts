// WebGL2 ASCII shapes: scene -> grid-sized target -> glyph index -> glyph atlas final pass.
const RAMP = " .:-=+*#%@";
const N = RAMP.length;
const CW = 6;
const CH = 11;
const INK = [0.545 * 0.62, 0.482 * 0.62, 0.847 * 0.62];
const DT = 1 / 60;

const FS_TRI = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

const VS_SCENE = `#version 300 es
in vec3 aPos; in vec3 aNrm;
uniform mat3 uRot; uniform vec2 uCenter; uniform vec2 uView; uniform float uScale; uniform float uZ;
out vec3 vN;
void main(){
  vec3 w = uRot * aPos * uScale;
  vN = uRot * aNrm;
  vec2 s = vec2(uCenter.x + w.x, uCenter.y - w.y);
  gl_Position = vec4(s.x / uView.x * 2.0 - 1.0, 1.0 - s.y / uView.y * 2.0, -(w.z + uZ) / 1500.0, 1.0);
}`;

const FS_SCENE = `#version 300 es
precision highp float;
in vec3 vN; out vec4 o;
void main(){
  vec3 n = normalize(vN);
  vec3 L = normalize(vec3(-0.45, 0.65, 0.75));
  vec3 F = normalize(vec3(0.8, 0.2, -0.3));
  float d = max(dot(n, L), 0.0);
  float f = max(dot(n, F), 0.0) * 0.25;
  float lum = 0.1 + 0.9 * d + f;
  lum = floor(clamp(lum, 0.0, 1.0) * 6.0 + 0.5) / 6.0;
  o = vec4(lum, 1.0, 0.0, 1.0);
}`;

const FS_CELL = `#version 300 es
precision highp float;
uniform sampler2D uScene; uniform float uN; uniform float uT; uniform float uS; uniform float uRows; uniform vec4 uM[8]; out vec4 o;
float hs(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec4 s = texelFetch(uScene, ivec2(gl_FragCoord.xy), 0);
  if (s.g < 0.3) {
    vec2 c = floor(gl_FragCoord.xy);
    vec2 px = vec2(c.x + 0.5, uRows - c.y - 0.5) * vec2(6.0, 11.0);
    float bm = 0.0, gm = 1.0;
    for (int i = 0; i < 8; i++) {
      vec4 m = uM[i];
      if (m.z <= 0.0) continue;
      vec2 d = px - m.xy, dr = vec2(-0.87, 0.5);
      float al = -dot(d, dr), pp = abs(d.x * dr.y - d.y * dr.x);
      if (al > -4.0 && al < 150.0 && pp < 6.5) {
        float f = (1.0 - max(al, 0.0) / 150.0) * m.z;
        if (f > bm) { bm = f; gm = al < 8.0 ? 6.0 : (f > 0.5 ? 4.0 : (f > 0.25 ? 3.0 : 1.0)); }
      }
    }
    if (bm > 0.08) { o = vec4(gm / 255.0, 0.5 + 0.5 * bm, 0.0, 1.0); return; }
    // three parallax star layers: faint dust '.', mid ':', rare bright '+'; gentle twinkle, never blinking out
    vec2 q1 = vec2(c.x, c.y - floor(uS * 0.08));
    vec2 q2 = vec2(c.x + 57.0, c.y - floor(uS * 0.2));
    vec2 q3 = vec2(c.x + 131.0, c.y - floor(uS * 0.35));
    float r1 = hs(q1), r2 = hs(q2), r3 = hs(q3);
    if (r3 < 0.0005) {
      float tw = 0.5 + 0.5 * sin(uT * 1.1 + hs(q3 + 7.3) * 6.283);
      o = vec4(5.0 / 255.0, 0.6 + 0.35 * tw, 0.0, 1.0);
    } else if (r2 < 0.0022) {
      float tw = 0.5 + 0.5 * sin(uT * 0.7 + hs(q2 + 3.1) * 6.283);
      o = vec4(2.0 / 255.0, 0.35 + 0.3 * tw, 0.0, 1.0);
    } else if (r1 < 0.007) {
      float tw = 0.5 + 0.5 * sin(uT * 0.45 + hs(q1 + 1.7) * 6.283);
      o = vec4(1.0 / 255.0, 0.18 + 0.22 * tw, 0.0, 1.0);
    } else o = vec4(0.0);
    return;
  }
  float l = pow(clamp(s.r / s.g, 0.0, 1.0), 0.9);
  l = clamp((l - 0.5) * 1.45 + 0.5, 0.0, 1.0);
  float idx = 1.0 + floor(l * (uN - 1.0) * 0.999);
  o = vec4(idx / 255.0, l, 0.0, 1.0);
}`;

const FS_FINAL = `#version 300 es
precision highp float;
uniform sampler2D uIdx; uniform sampler2D uAtlas; uniform vec2 uCell; uniform float uN; uniform vec3 uInk; out vec4 o;
void main(){
  vec2 c = floor(gl_FragCoord.xy / uCell);
  vec2 loc = gl_FragCoord.xy - c * uCell;
  vec4 t = texelFetch(uIdx, ivec2(c), 0);
  float idx = floor(t.r * 255.0 + 0.5);
  if (idx < 0.5) { o = vec4(0.0); return; }
  float a = texture(uAtlas, vec2((idx * uCell.x + loc.x) / (uN * uCell.x), loc.y / uCell.y)).a;
  float k = a * (0.3 + 0.7 * t.g) * 0.4;
  o = vec4(uInk * k, k);
}`;

export function createAscii(cv: HTMLCanvasElement, reduced: boolean) {
  const gl = cv.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  // No GPU (software WebGL: SwiftShader, llvmpipe, Microsoft Basic Render): every frame costs main-thread CPU,
  // so draw at a gentle 12 fps instead of 60. Real GPUs are unaffected.
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
  const minGap = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer) ? 1000 / 12 : 0;

  const prog = (vs: string, fs: string) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return p;
  };
  const pScene = prog(VS_SCENE, FS_SCENE);
  const pCell = prog(FS_TRI, FS_CELL);
  const pFinal = prog(FS_TRI, FS_FINAL);
  if (!gl.getProgramParameter(pScene, gl.LINK_STATUS) || !gl.getProgramParameter(pCell, gl.LINK_STATUS) || !gl.getProgramParameter(pFinal, gl.LINK_STATUS)) return null;
  const u = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);

  // flat-shaded crystals: every face gets one normal, so it renders as one uniform glyph
  const verts: number[] = [];
  const ranges: [number, number][] = [];
  const start = () => verts.length / 6;
  const end = (s0: number) => ranges.push([s0, verts.length / 6 - s0]);
  const tri = (a: number[], b: number[], c: number[]) => {
    const e1 = b.map((v, i) => v - a[i]), e2 = c.map((v, i) => v - a[i]);
    let fn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...fn) || 1;
    const out = fn[0] * (a[0] + b[0] + c[0]) + fn[1] * (a[1] + b[1] + c[1]) + fn[2] * (a[2] + b[2] + c[2]) < 0 ? -1 : 1;
    fn = fn.map((v) => (v / l) * out);
    for (const p of [a, b, c]) verts.push(...p, ...fn);
  };
  const unit = (p: number[]) => { const l = Math.hypot(...p); return p.map((x) => x / l); };
  const poly = (v: number[][], faces: number[][], norm = true) => {
    const s0 = start();
    const q = norm ? v.map(unit) : v;
    for (const [i, j, k] of faces) tri(q[i], q[j], q[k]);
    end(s0);
  };
  const t = (1 + Math.sqrt(5)) / 2;
  const IV = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
  const IF = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  { // 0 icosphere "planet", subdivision 1
    const s0 = start();
    const iv = IV.map(unit);
    const mid = (a: number[], b: number[]) => unit(a.map((x, i) => (x + b[i]) / 2));
    for (const [i, j, k] of IF) {
      const a = iv[i], b = iv[j], c = iv[k], ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      tri(a, ab, ca); tri(ab, b, bc); tri(ca, bc, c); tri(ab, bc, ca);
    }
    end(s0);
  }
  poly([[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]],
    [[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1], [3, 2, 6], [3, 6, 7], [0, 3, 7], [0, 7, 4], [1, 5, 6], [1, 6, 2]], false); // 1 cube
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  for (const [name, off] of [["aPos", 0], ["aNrm", 12]] as const) {
    const l = gl.getAttribLocation(pScene, name);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, off);
  }
  const emptyVao = gl.createVertexArray();

  let w = 0, h = 0, cols = 0, rows = 0, cpw = 0, cph = 0;
  const sceneTex = gl.createTexture(), idxTex = gl.createTexture(), atlasTex = gl.createTexture();
  const sceneFbo = gl.createFramebuffer(), idxFbo = gl.createFramebuffer(), depth = gl.createRenderbuffer();

  const target = (tex: WebGLTexture, fbo: WebGLFramebuffer, depthRb?: WebGLRenderbuffer) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (depthRb) {
      gl.bindRenderbuffer(gl.RENDERBUFFER, depthRb);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, cols, rows);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);
    }
  };

  const buildAtlas = () => {
    const a = document.createElement("canvas");
    a.width = N * cpw; a.height = cph;
    const c = a.getContext("2d")!;
    c.font = `700 ${cpw / 0.6}px ${getComputedStyle(document.body).fontFamily}`;
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff";
    for (let i = 1; i < N; i++) c.fillText(RAMP[i], i * cpw + cpw / 2, cph / 2 + cph * 0.04);
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };


  const size = () => {
    w = window.innerWidth; h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w * h * dpr * dpr > 8e6) dpr = Math.sqrt(8e6 / (w * h));
    cpw = Math.max(3, Math.round(CW * dpr)); cph = Math.max(5, Math.round(CH * dpr));
    base = Math.min(w, h); small = w < 720;
    measure();
    cols = Math.ceil(w / CW); rows = Math.ceil(h / CH);
    cv.width = cols * cpw; cv.height = rows * cph;
    target(sceneTex, sceneFbo, depth);
    target(idxTex, idxFbo);
    buildAtlas();
    if (reduced || !raf) draw(st, 0);
  };

  // Seeded PRNG: the layout is identical on every load (no Math.random).
  let seed = 0x2f6b1d;
  const rnd = (a: number, b: number) => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return a + (((x ^ (x >>> 14)) >>> 0) / 4294967296) * (b - a);
  };
  const H0 = window.innerHeight;
  let base = Math.min(window.innerWidth, H0), small = window.innerWidth < 720;
  let maxS = 1;
  // Background planets go where the page has no content: scan the laid-out page in 150px bands,
  // take the longest runs whose content ends before ~55% of the width and park a planet in the free right side.
  // every body is a different kind, so nothing repeats down the page
  type Kind = "big1" | "sun" | "small2" | "binary" | "rocks" | "dwarf";
  const KINDS: Kind[] = ["big1", "binary", "small2", "sun", "rocks"]; // the star closes the page
  const SIZE: Record<Kind, number> = { big1: 1.25, sun: 1.2, small2: 0.7, binary: 1, rocks: 0.8, dwarf: 1 };
  type Pl = { x: number; y: number; r: number; w: number; tilt: number; kind: Kind; hero?: boolean };
  // Saturn and the big one-moon planet swap places: Saturn takes the first content gap (beside the first job),
  // the big planet takes the spot just below the hero.
  let satGap: { x: number; y: number } | null = null;
  let planets: Pl[] = [];
  const findGaps = () => {
    const W = window.innerWidth, B = 150, ext: number[] = [];
    for (const el of document.querySelectorAll("main *, footer *")) {
      if (el.children.length) continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      for (let i = Math.floor((b.top + window.scrollY) / B), e = (b.bottom + window.scrollY) / B; i < e; i++) ext[i] = Math.max(ext[i] ?? 0, b.right);
    }
    const runs: { s: number; n: number; right: number }[] = [];
    for (let i = 0; i < ext.length; i++) {
      if ((ext[i] ?? 0) > W * 0.55) continue;
      let j = i, right = 0;
      while (j < ext.length && (ext[j] ?? 0) <= W * 0.55) right = Math.max(right, ext[j++] ?? 0);
      if (j - i >= 2) runs.push({ s: i, n: j - i, right });
      i = j;
    }
    const top = runs.filter((g) => g.s * B > window.innerHeight).sort((a, b) => b.n - a.n).slice(0, 5).sort((a, b) => a.s - b.s);
    const found: Pl[] = top.map((g, k) => {
      const free = W - g.right;
      const kind = KINDS[k % KINDS.length];
      return { x: g.right + free * 0.55, y: (g.s + g.n / 2) * B, r: Math.min(free * 0.09, g.n * B * 0.16, base * 0.09) * SIZE[kind], w: k % 2 ? -0.1 : 0.12, tilt: 0.35 - k * 0.25, kind };
    });
    // the experience list leaves a narrow right gutter on wide screens: one small planet there
    const ex = document.getElementById("experience");
    let exR = 0;
    ex?.querySelectorAll("*").forEach((c) => { if (!c.children.length) exR = Math.max(exR, c.getBoundingClientRect().right); });
    const gy = ex ? ex.getBoundingClientRect().top + window.scrollY + ex.offsetHeight * 0.5 : 0;
    if (ex && W - exR > 170 && !found.some((p) => Math.abs(p.y - gy) < 600)) {
      const b = ex.getBoundingClientRect();
      found.unshift({ x: (exR + W) / 2, y: b.top + window.scrollY + b.height * 0.5, r: Math.min((W - exR) * 0.12, base * 0.04), w: -0.12, tilt: 0.5, kind: "dwarf" });
    }
    const big = found.find((p) => p.kind === "big1");
    satGap = big ? { x: big.x, y: big.y } : null;
    if (big) { big.hero = true; big.r = base * (small ? 0.08 : 0.1); }
    planets = found;
  };
  let heroB = window.innerHeight * 0.76; // page Y of the hero's bottom edge, refreshed in measure()
  let gt: ReturnType<typeof setTimeout>;
  const measure = () => {
    maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const hero = document.getElementById("top");
    if (hero) heroB = hero.getBoundingClientRect().bottom + window.scrollY;
    clearTimeout(gt);
    gt = setTimeout(findGaps, 250);
  };
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  measure();

  // Saturn: anchored beside the hero (lower half, leaving room above it), pushed by the pointer, springs back.
  const sat = { ox: 0, oy: 0, vx: 0, vy: 0, pox: 0, poy: 0 };
  // Saturn sits entirely below the hero (the hero's right side is reserved for another component): its top edge starts at the hero's bottom
  const satAt = () => {
    const r = base * (small ? 0.14 : 0.17);
    return satGap ? { x: satGap.x, y: satGap.y - window.scrollY, r } : { x: w * (small ? 0.74 : 0.8), y: heroB + r * 1.25 - window.scrollY * 0.6, r };
  };
  const mt = new Float32Array(32);
  // Meteor showers only fire while scrolling through these stretches of the page (scroll progress 0..1).
  const ZONES = [[0.12, 0.3], [0.45, 0.62], [0.74, 0.9]];
  const mets: { x: number; y: number; t0: number; L: number }[] = [];
  let lastSy = window.scrollY, budget = 0;

  let mx = -1e4, my = -1e4;
  const step = (dt: number) => {
    sat.pox = sat.ox; sat.poy = sat.oy;
    const a = satAt(), dx = a.x + sat.ox - mx, dy = a.y + sat.oy - my, d = Math.hypot(dx, dy), reach = a.r * 1.7;
    if (d < reach && d > 1) { const f = ((1 - d / reach) * 420 * dt) / d; sat.vx += dx * f; sat.vy += dy * f; }
    sat.vx += (-sat.ox * 4 - sat.vx * 2.6) * dt; sat.vy += (-sat.oy * 4 - sat.vy * 2.6) * dt;
    sat.ox += sat.vx * dt; sat.oy += sat.vy * dt;
  };

  const draw = (t: number, alpha: number) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
    gl.viewport(0, 0, cols, rows);
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(pScene);
    gl.bindVertexArray(vao);
    gl.uniform2f(u(pScene, "uView"), w, h);
    const tt = t + alpha * DT;
    const sy = window.scrollY;
    const sc = sy * 0.0025;
    const rot = (a: number, b: number) => {
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      gl.uniformMatrix3fv(u(pScene, "uRot"), false, [cb, ca * sb, sa * sb, -sb, ca * cb, sa * cb, 0, -sa, ca]);
    };
    const put = (kind: number, x: number, y: number, scale: number, z: number, a: number, b: number) => {
      gl.uniform1f(u(pScene, "uZ"), z);
      rot(a, b);
      gl.uniform2f(u(pScene, "uCenter"), x, y);
      gl.uniform1f(u(pScene, "uScale"), scale);
      gl.drawArrays(gl.TRIANGLES, ranges[kind][0], ranges[kind][1]);
    };
    // ring of tumbling cubes, tilted; back half drawn behind the planet
    const ringed = (cx: number, cy: number, r: number, n: number, spin: number, tilt: number) => {
      for (let k = 0; k < n; k++) {
        const g = spin + (k * 2 * Math.PI) / n;
        const px = Math.cos(g) * r * 1.9, pz = Math.sin(g) * r * 1.9;
        const y1 = -pz * Math.sin(0.55), z1 = pz * Math.cos(0.55);
        put(1, cx + px * Math.cos(tilt) - y1 * Math.sin(tilt), cy - (px * Math.sin(tilt) + y1 * Math.cos(tilt)), Math.max(r * 0.09, 2.5), z1 * 0.35 + (z1 > 0 ? 0 : -r), g * 1.7, g * 1.1);
      }
    };
    {
      const a = satAt();
      const cx = a.x + sat.pox + (sat.ox - sat.pox) * alpha;
      const cy = a.y + sat.poy + (sat.oy - sat.poy) * alpha + Math.sin(tt * 0.4) * 6;
      if (cy > -a.r * 3) {
        put(0, cx, cy, a.r, 0, 0.6 + 0.2 * tt + sc, 0.3 + 0.1 * tt + sc * 0.6);
        ringed(cx, cy, a.r, small ? 10 : 14, tt * 0.45 + sc * 0.5, 0.3);
      }
    }
    for (const p of planets) {
      // page-anchored: scrolls with the content so it always stays inside its gap
      const r = p.r;
      const cx = p.hero ? w * (small ? 0.74 : 0.8) : p.x;
      const cy = p.hero ? heroB + r * 1.6 - sy * 0.6 : p.y - sy;
      if (cy < -r * 4 || cy > h + r * 4) continue;
      const spinA = 0.8 + p.w * tt + sc * 0.8, spinB = 0.4 + p.w * 0.6 * tt + sc * 0.4;
      // a body on a tilted elliptical orbit around (cx, cy); drawn behind the centre on the far side
      const orbit = (g: number, orb: number, tl: number, size: number, kind = 0) => {
        const ox = Math.cos(g) * orb, oy = Math.sin(g) * orb * 0.32;
        put(kind, cx + ox * Math.cos(tl) - oy * Math.sin(tl), cy - (ox * Math.sin(tl) + oy * Math.cos(tl)), Math.max(size, 2.5), Math.sin(g) > 0 ? 0 : -r * 2, g * 1.3, g * 0.9);
      };
      if (p.kind === "sun") {
        // sun: sphere with a slowly turning crown of pulsing rays
        put(0, cx, cy, r, 0, spinA, spinB);
        for (let k = 0; k < 14; k++) {
          const a = tt * 0.12 + sc * 0.3 + (k * 2 * Math.PI) / 14, d = r * (1.45 + 0.14 * Math.sin(tt * 1.6 + k * 1.9));
          put(1, cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * (k % 2 ? 0.08 : 0.12), 0, a, a * 0.5);
        }
      } else if (p.kind === "binary") {
        // two planets circling their common centre
        const g = tt * 0.3 + sc * 0.5;
        orbit(g, r * 0.75, p.tilt, r * 0.55);
        orbit(g + Math.PI, r * 1.1, p.tilt, r * 0.38);
      } else if (p.kind === "rocks") {
        // tumbling asteroid with a loose swarm of debris
        put(1, cx, cy, r * 0.75, 0, tt * 0.3 + sc, tt * 0.2 + sc * 0.7);
        for (let k = 0; k < 7; k++) orbit(tt * (0.2 + k * 0.04) + sc * 0.3 + k * 0.9, r * (1.5 + (k % 3) * 0.35), p.tilt + k * 0.2, r * (0.08 + (k % 3) * 0.04), 1);
      } else {
        put(0, cx, cy, r, 0, spinA, spinB);
        if (p.kind === "big1") orbit(tt * 0.3 + sc * 0.4, r * 2.3, p.tilt, r * 0.24);
        if (p.kind === "small2") {
          orbit(tt * 0.45 + sc * 0.4, r * 2.0, p.tilt, r * 0.26);
          orbit(-tt * 0.28 - sc * 0.3 + 2.4, r * 2.9, -p.tilt, r * 0.18);
        }
      }
    }
    // meteor shower: scrolling inside a zone spawns meteors (about one per 45px scrolled, max 8 at once)
    const ds = Math.abs(sy - lastSy);
    lastSy = sy;
    const prog = sy / maxS;
    if (!reduced && ds > 0 && ds < 600 && ZONES.some(([a, b]) => prog > a && prog < b)) budget += ds / 45;
    while (budget >= 1) {
      budget -= 1;
      if (mets.length < 8) mets.push({ x: w * rnd(0.25, 1.05), y: h * rnd(-0.08, 0.45), t0: tt, L: w * rnd(0.3, 0.5) });
    }
    for (let i = mets.length - 1; i >= 0; i--) if (tt - mets[i].t0 >= 0.9 || tt < mets[i].t0) mets.splice(i, 1);
    mt.fill(0);
    mets.forEach((m, i) => {
      const pr = (tt - m.t0) / 0.9;
      mt.set([m.x - 0.87 * m.L * pr, m.y + 0.5 * m.L * pr, Math.sin(pr * Math.PI), 0], i * 4);
    });
    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(emptyVao);

    gl.bindFramebuffer(gl.FRAMEBUFFER, idxFbo);
    gl.useProgram(pCell);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, sceneTex);
    gl.uniform1i(u(pCell, "uScene"), 0);
    gl.uniform1f(u(pCell, "uN"), N);
    gl.uniform1f(u(pCell, "uT"), tt);
    gl.uniform1f(u(pCell, "uRows"), rows);
    gl.uniform4fv(u(pCell, "uM[0]"), mt);
    gl.uniform1f(u(pCell, "uS"), sy / CH);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(pFinal);
    gl.bindTexture(gl.TEXTURE_2D, idxTex);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.uniform1i(u(pFinal, "uIdx"), 0);
    gl.uniform1i(u(pFinal, "uAtlas"), 1);
    gl.uniform2f(u(pFinal, "uCell"), cpw, cph);
    gl.uniform1f(u(pFinal, "uN"), N);
    gl.uniform3f(u(pFinal, "uInk"), INK[0], INK[1], INK[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.activeTexture(gl.TEXTURE0);
  };

  let raf = 0, last = 0, acc = 0, st = 0, visible = true, drawn = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    acc += Math.min((now - last) / 1000, 0.1);
    last = now;
    while (acc >= DT) { step(DT); acc -= DT; st += DT; }
    if (now - drawn < minGap) return;
    drawn = now;
    draw(st, acc / DT);
  };
  const run = () => { if (!raf && !reduced && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  let rt: ReturnType<typeof setTimeout>;
  const onResize = () => { clearTimeout(rt); rt = setTimeout(size, 150); };
  const onVis = () => (document.hidden ? stop() : run());
  const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) run(); else stop(); });

  size();
  draw(0, 0);
  io.observe(cv);
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", onVis);
  run();

  return () => {
    stop(); clearTimeout(rt); clearTimeout(gt); io.disconnect(); ro.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", onVis);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
