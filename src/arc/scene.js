// The ribbon on the home page: one sheet of WebGL that carries every project's
// card side by side, flat in the middle of the screen and curling toward the
// viewer at both edges. The cards themselves are painted on 2D canvases (see
// cards.js) and handed over as textures.
//
// Distances are in CSS pixels: the camera sits DIST back with a field of view
// chosen so that, at depth zero, one unit is one pixel.

const DIST = 1400;
const wrap = (v, n) => ((v % n) + n) % n;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

// ---- a little matrix maths (column-major, as WebGL wants it) ---------------
function perspective(fovY, aspect, near, far) {
  const f = 1 / Math.tan(fovY / 2);
  const nf = 1 / (near - far);
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
}
function lookAt(eye, at) {
  let zx = eye[0] - at[0], zy = eye[1] - at[1], zz = eye[2] - at[2];
  const zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;
  // x = up × z, with up = +y
  let xx = zz, xy = 0, xz = -zx;
  const xl = Math.hypot(xx, xy, xz) || 1;
  xx /= xl; xy /= xl; xz /= xl;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  return [
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ];
}
function multiply(a, b) {
  const out = new Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

// ---- shaders ----------------------------------------------------------------
const VERTEX = `#version 300 es
in vec2 aPos;               // the sheet, -0.5 to 0.5 each way
uniform mat4 uViewProj;
uniform vec2 uSheet;        // its width and height
uniform float uLift;        // how far above the screen's middle it sits
uniform float uHalf;        // half the screen width
uniform float uFlat;        // the share of the screen that stays flat
uniform float uBend;        // 0 with reduced motion: no curl at all
uniform float uSway;        // smoothed speed
out vec2 vSheet;
out float vCurl;

void main() {
  vec3 p = vec3(aPos.x * uSheet.x, aPos.y * uSheet.y + uLift, 0.0);
  vSheet = vec2(p.x, p.y - uLift);

  float side = p.x / uHalf;
  float past = max(0.0, abs(side) - uFlat);
  float curl = min(past * past, 0.9);
  float strength = uBend * (1.0 + abs(uSway) * 0.45);
  vCurl = curl * uBend;

  // Past the flat middle the sheet twists, climbs and comes toward the camera.
  float across = p.y - uLift;
  float twist = sign(side) * curl * 0.34 * strength;
  p.y = uLift + across * cos(twist) + sign(side) * curl * 78.0 * strength;
  p.z = across * sin(twist) + 700.0 * curl * strength;
  // and it ripples a little while it is moving
  p.y += sin(side * 2.6) * uSway * 22.0 * uBend;

  gl_Position = uViewProj * vec4(p, 1.0);
}`;

const fragment = (count) => {
  const each = (fn) => Array.from({ length: count }, (_, i) => fn(i)).join("\n");
  return `#version 300 es
precision highp float;
${each((i) => `uniform sampler2D uArt${i};`)}
uniform vec3 uAccent[${count}];
uniform vec2 uCard;
uniform float uStep;
uniform float uRail;
uniform float uScroll;
uniform float uSway;
uniform float uAlpha;
uniform float uHalf;
uniform float uTime;
in vec2 vSheet;
in float vCurl;
out vec4 outColor;

const float COUNT = ${count}.0;

float roundedBox(vec2 p, vec2 halfSize, float r) {
  vec2 q = abs(p) - halfSize + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// 1 inside a shape, 0 outside, one pixel of blend between
float inside(float d) {
  float w = max(fwidth(d), 0.0001);
  return 1.0 - smoothstep(-w, w, d);
}
vec3 art(int i, vec2 uv) {
${each((i) => `  if (i == ${i}) return texture(uArt${i}, uv).rgb;`)}
  return vec3(0.0);
}
vec3 accentAt(float slot) {
  return uAccent[int(mod(slot, COUNT))];
}

void main() {
  float along = vSheet.x + uScroll;
  float slot = floor(along / uStep + 0.5);
  vec2 p = vec2(along - slot * uStep, vSheet.y);
  float halfHeight = uCard.y * 0.5 + uRail;

  // The rails take each project's colour, blending into the next between cards.
  float t = along / uStep;
  vec3 hue = mix(accentAt(floor(t)), accentAt(floor(t) + 1.0), smoothstep(0.3, 0.7, fract(t)));

  // Dark glass, tinted at the top and bottom rails
  float toEdge = halfHeight - abs(p.y);
  float rim = 1.0 - smoothstep(0.0, uRail, toEdge);
  vec3 color = mix(vec3(0.055, 0.057, 0.068), hue * 0.3, rim * 0.75);

  // A lit hairline on each rail, with a slow pulse travelling along it
  float hairline = inside(abs(toEdge - 1.4) - 0.8);
  float lap = fract(along / (uStep * 1.6) - uTime * 0.11 * sign(p.y));
  float pulse = exp(-pow((lap - 0.5) * 9.0, 2.0));
  color = mix(color, hue * (0.75 + pulse * 0.6), hairline);
  color += hue * pulse * rim * 0.22;
  color += vec3(0.1) * inside(abs(toEdge - uRail * 0.55) - 0.5);

  // The card
  float card = roundedBox(p, uCard * 0.5, 16.0);
  vec2 uv = p / uCard + 0.5;
  int index = int(mod(slot, COUNT));
  float split = uSway * 0.0012; // colours part slightly at speed
  vec3 picture = art(index, uv);
  picture.r = art(index, uv + vec2(split, 0.0)).r;
  picture.b = art(index, uv - vec2(split, 0.0)).b;
  float offCentre = smoothstep(uCard.x * 0.45, uStep, abs(vSheet.x));
  picture *= 1.0 - offCentre * 0.18;
  color = mix(color, picture, inside(card));
  color += 0.14 * inside(abs(card - 1.0) - 0.7);

  // Light where the sheet turns, shadow at the far ends
  color += vCurl * (0.07 + 0.1 * smoothstep(-0.4, 1.0, p.y / halfHeight));
  color *= 1.0 - 0.38 * smoothstep(1.15, 1.8, abs(vSheet.x / uHalf));

  float alpha = inside(abs(p.y) - halfHeight) * uAlpha;
  outColor = vec4(color * alpha, alpha);
}`;
};

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log || "shader failed to compile");
  }
  return shader;
}

/**
 * Builds the ribbon inside `host`. `cards` come from cards.js. Returns null
 * when WebGL 2 is not available, and the page shows a plain list instead.
 *
 * Callbacks: onActive(index) as the middle card changes, onSelect(index) when
 * one is opened, onDive(0..1) while scrolling down into one, onCountdown(0..1)
 * until the next automatic step.
 */
export function createScene(host, { cards, reducedMotion, onActive, onSelect, onDive, onCountdown }) {
  const count = cards.length;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  // A software renderer gets a lighter job.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  const slow = /basic render|swiftshader|llvmpipe|software/i.test(renderer);
  const ratio = slow ? Math.min(window.devicePixelRatio, 1) : Math.min(window.devicePixelRatio, 2);
  const quality = slow ? 0.64 : window.devicePixelRatio > 1.3 ? 0.9 : 0.75;

  let program;
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment(count)));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "link failed");
  } catch (error) {
    console.warn("Carousel fell back to a list:", error);
    return null;
  }
  gl.useProgram(program);

  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.touchAction = "none";
  canvas.style.cursor = "grab";
  host.appendChild(canvas);

  // The sheet: a grid fine enough to bend smoothly.
  const [cols, rows] = slow ? [140, 16] : [360, 40];
  const points = new Float32Array((cols + 1) * (rows + 1) * 2);
  for (let r = 0, k = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      points[k++] = c / cols - 0.5;
      points[k++] = r / rows - 0.5;
    }
  }
  const order = new Uint16Array(cols * rows * 6);
  for (let r = 0, k = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1;
      order[k++] = a; order[k++] = b; order[k++] = d;
      order[k++] = b; order[k++] = e; order[k++] = d;
    }
  }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const pointBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const orderBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, orderBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, order, gl.STATIC_DRAW);

  const U = {};
  for (const name of ["uViewProj", "uSheet", "uLift", "uHalf", "uFlat", "uBend", "uSway", "uCard", "uStep", "uRail", "uScroll", "uAlpha", "uTime"]) {
    U[name] = gl.getUniformLocation(program, name);
  }
  gl.uniform3fv(gl.getUniformLocation(program, "uAccent"), new Float32Array(cards.flatMap((c) => c.accent)));

  // One canvas and one texture per card.
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const faces = cards.map((card, i) => {
    const surface = document.createElement("canvas");
    surface.width = Math.round(1600 * quality);
    surface.height = Math.round(1000 * quality);
    const ctx = surface.getContext("2d");
    ctx.setTransform(quality, 0, 0, quality, 0, 0);
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, `uArt${i}`), i);
    return { card, surface, ctx, texture, painted: -1, seen: -1 };
  });

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // ---- layout ---------------------------------------------------------------
  let width = 1, height = 1;
  let layout = { w: 1, h: 1, step: 1, lift: 0, rail: 1 };
  let projection = perspective(1, 1, 1, 4000);
  let still = false; // nothing to redraw while a project is open

  function measure() {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    projection = perspective(2 * Math.atan(height / 2 / DIST), width / height, 1, 4000);

    // The header keeps the top 112px, the title and controls the bottom 236px.
    const room = height - 236;
    const rail = width < 700 ? 14 : 22;
    const w = Math.min(width * (width < 700 ? 0.8 : 0.46), (room - 112 - 2 * rail) * 1.6);
    layout = { w, h: w / 1.6, step: w + Math.max(12, 0.012 * width), lift: height / 2 - (112 + room) / 2, rail };
  }
  measure();
  const resizer = new ResizeObserver(() => { measure(); still = false; });
  resizer.observe(host);

  // ---- motion ---------------------------------------------------------------
  let position = reducedMotion ? 0 : -1.4; // where the ribbon is, in cards
  let target = 0;                          // where it is heading
  let velocity = 0;
  let sway = 0;
  let active = -1;
  let idle = 0, wait = 5, stepping = false, autoplay = true;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let open = null;       // index of the project that is open, or null
  let openness = 0;      // 0 to 1 as the ribbon fades behind an open project
  const drag = { on: false, moved: 0, lastX: 0, lastT: 0, speed: 0, from: 0 };
  let touch = { touch: false, x: 0, y: 0, axis: null };
  let wheelFrom = null;  // the card a wheel gesture started on
  let wheelTimer = 0;
  let wheelMode = "x", wheelAt = 0;
  let dive = 0, diveAt = 0, diveEased = 0, diveShown = 0;
  let clock = 0, last = null, frame = 0;

  const rest = () => { idle = 0; wait = 5; stepping = false; };
  const settleWheel = () => { window.clearTimeout(wheelTimer); wheelFrom = null; rest(); };
  const snap = () => { target = Math.round(target); };

  function setDive(amount) {
    if (open !== null || Math.abs(position - Math.round(position)) > 0.3) return;
    dive = Math.max(0, Math.min(1, amount));
    diveAt = clock;
    rest();
  }
  function select() {
    const index = Math.round(position);
    target = index;
    dive = 0;
    onSelect(wrap(index, count));
  }
  // A wheel gesture moves at least one whole card once it has clearly started.
  function finishWheel() {
    if (wheelFrom === null) return;
    const moved = target - wheelFrom;
    const whole = Math.abs(moved) < 0.08 ? 0 : Math.max(1, Math.round(Math.abs(moved)));
    target = wheelFrom + Math.sign(moved) * whole;
    wheelFrom = null;
  }

  function onWheel(event) {
    if (event.ctrlKey || open !== null) return;
    event.preventDefault();
    rest();
    const unit = event.deltaMode === 1 ? 32 : 1;
    // A fresh gesture decides what it is: sideways, down (dive in) or up (walk on).
    if (event.timeStamp - wheelAt > 160) {
      wheelMode = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) ? "x" : event.deltaY > 0 ? "dive" : "walk";
    }
    wheelAt = event.timeStamp;
    if (wheelMode === "dive") {
      setDive(dive + clamp(event.deltaY * unit, 110) / 330);
      if (dive >= 1) select();
      return;
    }
    dive = 0;
    const amount = wheelMode === "walk" ? Math.max(0, -event.deltaY * unit) : (event.deltaX || event.deltaY) * unit;
    if (wheelFrom === null) wheelFrom = Math.round(target);
    target += clamp(amount, 140) / (0.62 * layout.step);
    window.clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(finishWheel, 150);
  }

  function onDown(event) {
    if (open !== null || event.button !== 0) return;
    settleWheel();
    touch = { touch: event.pointerType === "touch", x: event.clientX, y: event.clientY, axis: null };
    Object.assign(drag, { on: true, moved: 0, lastX: event.clientX, lastT: event.timeStamp, speed: 0, from: Math.round(position) });
    target = position;
    canvas.setPointerCapture(event.pointerId);
  }
  function onMove(event) {
    if (open !== null) return;
    rest();
    const box = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - box.left) / width - 0.5;
    pointer.y = (event.clientY - box.top) / height - 0.5;
    if (!drag.on) return;
    // On a touch screen, a mostly vertical drag is the dive, not a swipe.
    if (touch.touch && !touch.axis) {
      const dx = Math.abs(event.clientX - touch.x), dy = Math.abs(event.clientY - touch.y);
      if (Math.max(dx, dy) > 10) touch.axis = dy > dx ? "y" : "x";
    }
    if (touch.axis === "y") { setDive((touch.y - event.clientY) / 170); return; }
    const dx = event.clientX - drag.lastX;
    const dt = Math.max(1, event.timeStamp - drag.lastT);
    target -= dx / layout.step;
    drag.speed = lerp(drag.speed, -dx / layout.step / dt, 0.4);
    drag.moved += Math.abs(dx);
    drag.lastX = event.clientX;
    drag.lastT = event.timeStamp;
    canvas.style.cursor = "grabbing";
  }
  // Where a point on the flat sheet lands on screen, so clicks hit curled cards.
  function screenX(x) {
    const past = Math.max(0, Math.abs(x) / (width / 2) - 0.4);
    return width / 2 + (DIST * x) / (DIST - 700 * Math.min(past * past, 0.9));
  }
  function onUp(event) {
    if (!drag.on) return;
    drag.on = false;
    rest();
    canvas.style.cursor = "grab";
    if (touch.axis === "y") {
      if (dive > 0.75 && event.type === "pointerup") { select(); return; }
      dive = 0;
      snap();
      return;
    }
    if (drag.moved < 8 && event.type === "pointerup") {
      // A click: the middle card opens, a neighbour comes to the middle.
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      if (Math.abs(event.clientY - box.top - (height / 2 - layout.lift)) > 0.75 * layout.h) { snap(); return; }
      const middle = Math.round(position);
      for (let offset = -1; offset <= 1; offset++) {
        const centre = (middle + offset - position) * layout.step;
        if (x >= screenX(centre - layout.w / 2) && x <= screenX(centre + layout.w / 2)) {
          target = middle + offset;
          if (offset === 0 && Math.abs(position - middle) < 0.2) onSelect(wrap(middle, count));
          return;
        }
      }
      snap();
      return;
    }
    // A throw: carry on a little, and land on a card.
    const speed = event.timeStamp - drag.lastT > 90 ? 0 : drag.speed * 1000;
    velocity = clamp(speed, 4.5);
    const reach = Math.max(1, Math.round(Math.abs(target - drag.from)));
    const landed = Math.round(target + clamp(0.22 * speed, 0.6)) - drag.from;
    target = drag.from + clamp(landed, reach);
  }
  const onLeave = () => { pointer.x = 0; pointer.y = 0; };

  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);
  window.addEventListener("keydown", rest);

  // ---- painting the cards ---------------------------------------------------
  function paint(index) {
    const face = faces[index];
    face.painted = clock;
    face.seen = face.card.version;
    const changed = face.card.draw(face.ctx, reducedMotion ? 5.2 : clock);
    if (changed) {
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, face.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, face.surface);
    }
    return changed;
  }
  faces.forEach((_, i) => paint(i));

  // Each frame repaints at most one card: whichever is most overdue. The
  // middle card runs at full rate, its neighbours at half.
  function repaintOne() {
    const middle = wrap(Math.round(position), count);
    let pick = -1, most = 1;
    faces.forEach((face, i) => {
      const away = Math.abs(wrap(i - position + count / 2, count) - count / 2);
      const near = open === null ? away < 1.6 : i === middle;
      face.card.setNear(near);
      let due = 0;
      if (face.seen !== face.card.version) due = 1000;
      else if (near && face.card.animated) due = (clock - face.painted) / (i === middle ? 1 / 62 : slow ? 1 / 16 : 1 / 31);
      if (due >= most) { most = due; pick = i; }
    });
    if (pick >= 0) paint(pick);
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(Math.max(0, now - (last ?? now)) / 1000, 0.05);
    last = now;
    clock += dt;

    // Step on by itself after a few seconds of nobody touching anything.
    const running = autoplay && !reducedMotion && open === null && !drag.on;
    const keyboard = !!document.activeElement?.matches?.("button:focus-visible");
    if (running && !keyboard) {
      idle += dt;
      if (idle >= wait) { idle = 0; wait = 4.2; stepping = true; target = Math.round(target) + 1; }
    } else rest();
    onCountdown(running && !keyboard ? idle / wait : 0);

    // A spring pulls the ribbon to its target: tight in the hand, lazy on autoplay.
    if (reducedMotion) { position = target; velocity = 0; }
    else {
      const stiffness = drag.on ? 280 : stepping ? 20 : 80;
      const damping = 2 * Math.sqrt(stiffness) * (drag.on ? 1 : 0.94);
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        velocity += (stiffness * (target - position) - damping * velocity) * h;
        position += velocity * h;
      }
    }
    sway = lerp(sway, reducedMotion ? 0 : clamp(0.3 * velocity, 1), 1 - Math.exp(-8 * dt));

    const now_active = wrap(Math.round(target), count);
    if (now_active !== active) { active = now_active; onActive(active); }

    const covered = open !== null && openness === 1;
    if (covered && still) return;
    still = covered;

    repaintOne();

    const goal = open !== null ? 1 : 0;
    if (reducedMotion) openness = goal;
    else if (openness < goal) openness = Math.min(1, openness + dt / 0.75);
    else if (openness > goal) openness = Math.max(0, openness - dt / 0.75);
    const eased = openness < 0.5 ? 4 * openness ** 3 : 1 - (-2 * openness + 2) ** 3 / 2;

    const follow = 1 - Math.exp(-4 * dt);
    pointer.sx = lerp(pointer.sx, pointer.x, follow);
    pointer.sy = lerp(pointer.sy, pointer.y, follow);

    // The dive lets go a moment after the scrolling stops.
    if (!drag.on && clock - diveAt > 0.28) dive = Math.max(0, dive - 2.4 * dt);
    diveEased = lerp(diveEased, dive, 1 - Math.exp(-14 * dt));
    if (Math.abs(diveEased - diveShown) > 0.004 || (dive === 0 && diveShown !== 0)) {
      diveShown = dive === 0 && diveEased < 0.01 ? 0 : diveEased;
      onDive(diveShown);
    }

    // Camera: drifts with the pointer, and moves in on the card during a dive.
    const lean = reducedMotion ? 0 : 1 - eased;
    const closeIn = reducedMotion ? 0 : diveEased * (1 - eased);
    const eye = [46 * pointer.sx * lean, -30 * pointer.sy * lean + layout.lift * closeIn, DIST * (1 - 0.22 * closeIn)];
    const view = lookAt(eye, [0, layout.lift * closeIn, 0]);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(U.uViewProj, false, new Float32Array(multiply(projection, view)));
    gl.uniform2f(U.uSheet, Math.max(2.6 * width, 4 * layout.step), layout.h + 2 * layout.rail + 2);
    gl.uniform1f(U.uLift, layout.lift);
    gl.uniform1f(U.uHalf, width / 2);
    gl.uniform1f(U.uFlat, width < 700 ? 0.82 : 0.4);
    gl.uniform1f(U.uBend, reducedMotion ? 0 : 1);
    gl.uniform1f(U.uSway, sway);
    gl.uniform2f(U.uCard, layout.w, layout.h);
    gl.uniform1f(U.uStep, layout.step);
    gl.uniform1f(U.uRail, layout.rail);
    gl.uniform1f(U.uScroll, wrap(position * layout.step, count * layout.step));
    gl.uniform1f(U.uAlpha, 1 - Math.min(1, 1.7 * eased));
    gl.uniform1f(U.uTime, clock);
    gl.drawElements(gl.TRIANGLES, order.length, gl.UNSIGNED_SHORT, 0);
  }
  frame = requestAnimationFrame(tick);

  // Go to a card by the shortest way round.
  function goTo(index) {
    settleWheel();
    const from = Math.round(target);
    let hop = wrap(index - from, count);
    if (hop > count / 2) hop -= count;
    target = from + hop;
  }

  return {
    step(by) { settleWheel(); target = Math.round(target) + by; },
    goTo,
    setOpen(index) {
      still = false;
      if (index !== null) goTo(index);
      open = index;
      canvas.style.cursor = index === null ? "grab" : "default";
    },
    // The middle card's box on screen, for the page that opens out of it.
    cardRect: () => ({ left: (width - layout.w) / 2, top: height / 2 - layout.lift - layout.h / 2, width: layout.w, height: layout.h }),
    setAutoplay(on) { autoplay = on; rest(); },
    // Slide in from the side, once the intro has lifted.
    enter() { if (!reducedMotion) { position = target - 1.6; velocity = 0; } },
    dispose() {
      cancelAnimationFrame(frame);
      window.clearTimeout(wheelTimer);
      resizer.disconnect();
      window.removeEventListener("keydown", rest);
      faces.forEach((face) => gl.deleteTexture(face.texture));
      gl.deleteBuffer(pointBuffer);
      gl.deleteBuffer(orderBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };
}
