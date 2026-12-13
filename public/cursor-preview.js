// A browser preview of Revide's cubic cursor stretch, rotating particles
// and arrival effects. See crates/revide/src/{cursor,effects}.rs in Red.
const settings = {
  animation_length: 0.36,
  trail_size: 0.96,
  vfx_particle_lifetime: 0.75,
  vfx_particle_highlight_lifetime: 0.44,
  vfx_particle_density: 2.5,
};
const initial = ["railgun", "ripple"];
const arrivals = new Set(["ripple", "wireframe", "sonicboom"]);
const ease = t => 1 - (1 - Math.min(1, Math.max(t, 0))) ** 3;

function particles(modes, from, to, height) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const steps = Math.min(200, Math.ceil(distance / height * settings.vfx_particle_density));
  const result = [];
  for (const mode of modes) {
    if (arrivals.has(mode)) continue;
    for (let i = 0; i < steps; i++) {
      const f = (i + 0.5) / steps;
      const random = Math.random() * 2 * Math.PI;
      const at = mode === "railgun" ? f : Math.random();
      const dust = mode === "pixiedust";
      let dx, dy;
      if (mode === "railgun") {
        const phase = angle + f * distance / height * 1.5;
        dx = 2 * Math.cos(phase);
        dy = 2 * Math.sin(phase);
      } else if (dust) {
        dx = Math.cos(random) * 1.5;
        dy = 1.2 + Math.abs(Math.sin(random)) * 3;
      } else {
        dx = Math.cos(random) - 1.5 * Math.cos(angle);
        dy = Math.sin(random) - 1.5 * Math.sin(angle);
        const length = Math.hypot(dx, dy);
        dx /= length;
        dy /= length;
      }
      result.push({
        x: from.x + (to.x - from.x) * at,
        y: from.y + (to.y - from.y) * at,
        dx: dx * 10,
        dy: dy * 10,
        spin: mode === "railgun" ? Math.PI : Math.random() * 1.6 - 0.8,
        lifetime: settings.vfx_particle_lifetime * (0.18 + 0.82 * f),
        dust,
      });
    }
  }
  return result;
}

export function mountPreview(copyText, motion) {
  const panel = document.querySelector("#motion");
  const box = panel.querySelector(".code-window");
  const canvas = panel.querySelector("canvas");
  const pen = canvas.getContext("2d");
  const source = panel.querySelector("#sample-code");
  const rows = [...source.querySelectorAll("span")].map(line => line.textContent);
  const buttons = [...panel.querySelectorAll("[data-effect]")];
  const modes = new Set(initial);
  let cell, line, left, top, request;
  let current = [0, 7];

  function updateChoices() {
    const names = [];
    for (const button of buttons) {
      const on = modes.has(button.dataset.effect);
      button.setAttribute("aria-pressed", String(on));
      if (on) names.push(button.textContent);
    }
    panel.querySelector("#cursor-label").textContent = names.join(" + ") || "Stretch only";
  }
  function center([row, col]) {
    return { x: left + (col + 0.5) * cell, y: top + (row + 0.5) * line };
  }
  function paint(from, to, sparks, time) {
    pen.clearRect(0, 0, box.clientWidth, box.clientHeight);
    pen.fillStyle = pen.strokeStyle = "#ff6374";
    const rise = ease(time / settings.animation_length);
    const head = ease(time / (settings.animation_length * (1 - settings.trail_size)));
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const x = from.x + dx * head;
    const y = from.y + dy * head;
    if (rise < head) {
      const extent = Math.abs(dx * cell) + Math.abs(dy * line);
      pen.beginPath();
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const weight = extent ? 0.5 + 0.5 * (dx * u * cell + dy * v * line) / extent : 1;
        const progress = rise + (head - rise) * weight;
        pen.lineTo(from.x + dx * progress + u * cell / 2, from.y + dy * progress + v * line / 2);
      }
      pen.globalAlpha = 0.64;
      pen.fill();
    }
    const age = time / settings.vfx_particle_highlight_lifetime;
    if (age < 1) {
      const radius = line * (0.32 + 1.33 * age * (2 - age));
      pen.lineWidth = line * (0.16 - 0.09 * age);
      pen.globalAlpha = 0.85 * (1 - age * age);
      pen.beginPath();
      pen.arc(to.x, to.y, radius, 0, Math.PI * 2);
      if (modes.has("ripple")) pen.stroke();
      if (modes.has("wireframe")) pen.strokeRect(to.x - radius, to.y - radius, 2 * radius, 2 * radius);
      if (modes.has("sonicboom")) {
        pen.globalAlpha *= 0.6;
        pen.fill();
      }
    }
    for (const spark of sparks) {
      if (time >= spark.lifetime) continue;
      const half = 0.5 * spark.spin * time;
      const arc = time * (half ? Math.sin(half) / half : 1);
      const px = spark.x + (spark.dx * Math.cos(half) - spark.dy * Math.sin(half)) * arc;
      const py = spark.y + (spark.dx * Math.sin(half) + spark.dy * Math.cos(half)) * arc;
      pen.globalAlpha = (1 - time / spark.lifetime) * 0.88;
      if (spark.dust) {
        pen.fillRect(px - cell * 0.12, py - cell * 0.12, cell * 0.24, cell * 0.24);
      } else {
        pen.beginPath();
        pen.lineWidth = Math.max(1, cell * 0.14);
        pen.arc(px, py, cell * 0.22, 0, Math.PI * 2);
        pen.stroke();
      }
    }
    pen.globalAlpha = 1;
    pen.fillRect(x - cell / 2, y - line / 2, cell, line);
    pen.fillStyle = "#211625";
    pen.fillText(rows[current[0]][current[1]], x - cell / 2, y + line * 0.01);
  }
  function measure() {
    cancelAnimationFrame(request);
    const deviceScale = Math.min(3, devicePixelRatio || 1);
    canvas.width = Math.round(box.clientWidth * deviceScale);
    canvas.height = Math.round(box.clientHeight * deviceScale);
    pen.scale(deviceScale, deviceScale);
    const font = getComputedStyle(source);
    pen.font = font.fontWeight + " " + font.fontSize + " " + font.fontFamily;
    pen.textBaseline = "middle";
    cell = pen.measureText("M").width;
    line = parseFloat(font.lineHeight);
    left = source.offsetLeft + 4 * cell;
    top = source.offsetTop;
    paint(center(current), center(current), [], 1);
  }
  function jump(row, col) {
    const from = center(current);
    row = Math.max(0, Math.min(rows.length - 1, row));
    col = Math.max(0, Math.min(rows[row].length - 1, col));
    current = [row, col];
    const to = center(current);
    const sparks = particles(modes, from, to, line);
    cancelAnimationFrame(request);
    const start = performance.now();
    function animate(now) {
      const time = motion.matches ? 1 : Math.max(0, (now - start) / 1000);
      paint(from, to, sparks, time);
      if (time < settings.vfx_particle_lifetime) request = requestAnimationFrame(animate);
    }
    request = requestAnimationFrame(animate);
  }
  function replay() {
    if (current[0] > 5) jump(0, 7);
    else jump(10, rows[10].length - 2);
  }
  box.addEventListener("click", e => {
    const bounds = box.getBoundingClientRect();
    jump(Math.floor((e.clientY - bounds.top - top) / line), Math.floor((e.clientX - bounds.left - left) / cell));
  });
  let lastG = 0;
  box.addEventListener("keydown", e => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const [r, c] = current;
    const moves = {
      ArrowLeft: [r, c - 1], h: [r, c - 1], ArrowRight: [r, c + 1], l: [r, c + 1],
      ArrowUp: [r - 1, c], k: [r - 1, c], ArrowDown: [r + 1, c], j: [r + 1, c],
      G: [rows.length - 1, 0], Home: [r, 0], End: [r, rows[r].length - 1],
    };
    if (e.key === "g") {
      if (lastG && e.timeStamp - lastG < 1500) {
        jump(0, 0);
        lastG = 0;
      } else lastG = e.timeStamp;
      return;
    }
    lastG = 0;
    if (Object.hasOwn(moves, e.key)) {
      e.preventDefault();
      jump(...moves[e.key]);
    }
  });
  buttons.forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.effect;
    if (modes.has(id)) modes.delete(id);
    else modes.add(id);
    updateChoices();
    replay();
  }));
  panel.querySelector("#cursor-reset").addEventListener("click", () => {
    modes.clear();
    initial.forEach(mode => modes.add(mode));
    updateChoices();
    replay();
  });
  panel.querySelector("#replay").addEventListener("click", replay);
  panel.querySelector("#copy-cursor").addEventListener("click", () => {
    const lines = ["[cursor]", ...Object.entries(settings).map(([key, value]) => key + " = " + value)];
    lines.push("vfx_mode = " + JSON.stringify([...modes]));
    copyText(lines.join("\n"), "Copied cursor settings");
  });
  measure();
  new ResizeObserver(measure).observe(box);
  document.fonts.ready.then(measure);
  const once = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.intersectionRatio >= 0.55)) return;
    once.disconnect();
    if (!motion.matches) replay();
  }, { threshold: 0.55 });
  once.observe(box);
}
