import { mountPreview } from "./cursor-preview.js";

const $ = (selector) => document.querySelector(selector);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

function themeSwitcher() {
  const button = $("#theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  function apply(name) {
    const dark = name === "dark";
    document.documentElement.dataset.theme = name;
    document.documentElement.style.colorScheme = name;
    button.setAttribute("aria-label", dark ? "Use light color theme" : "Use dark color theme");
    button.querySelector("use").setAttribute("href", dark ? "#sun" : "#moon");
    $('meta[name="theme-color"]').content = dark ? "#111013" : "#fff4ed";
  }
  apply(document.documentElement.dataset.theme);
  button.addEventListener("click", () => {
    const name = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(name);
    try { localStorage.setItem("red-color-theme", name); } catch { /* This tab still updates. */ }
  });
  system.addEventListener("change", () => {
    try { if (localStorage.getItem("red-color-theme")) return; } catch { /* Use the system choice. */ }
    apply(system.matches ? "dark" : "light");
  });
}

function navigation() {
  const menu = $("#menu");
  const links = $("#links");
  function expand(open) {
    menu.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  }
  menu.addEventListener("click", () => expand(!links.classList.contains("open")));
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) expand(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && links.classList.contains("open")) {
      expand(false);
      menu.focus();
    }
  });
  $(".nav").addEventListener("focusout", (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) expand(false);
  });
}

// Sound is only enabled by the explicit replay controls.
function wordmark() {
  const word = $(".word");
  const letters = [...word.querySelectorAll(".ch")];
  const caret = word.querySelector(".cur");
  const caps = [...document.querySelectorAll(".key")];
  const stage = $(".keys-stage");
  let sound;
  let timers = [];

  function click() {
    if (!sound || sound.state !== "running") return;
    const now = sound.currentTime;
    const key = sound.createOscillator();
    const gain = sound.createGain();
    key.frequency.setValueAtTime(300 + Math.random() * 55, now);
    key.frequency.exponentialRampToValueAtTime(75, now + 0.055);
    gain.gain.setValueAtTime(0.23, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    key.connect(gain).connect(sound.destination);
    key.start(now);
    key.stop(now + 0.08);

    const noise = sound.createBuffer(1, Math.floor(sound.sampleRate * 0.031), sound.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 6 * 0.12;
    }
    for (const t of [now, now + 0.078]) {
      const strike = sound.createBufferSource();
      strike.buffer = noise;
      strike.connect(sound.destination);
      strike.start(t);
    }
  }
  function show(count) {
    letters.forEach((letter, i) => letter.classList.toggle("pending", i >= count));
    word.insertBefore(caret, letters[count] ?? null);
  }
  function type(withSound) {
    timers.forEach(clearTimeout);
    timers = [];
    caret.classList.remove("blink");
    if (withSound && window.AudioContext) {
      sound ??= new AudioContext();
      sound.resume().catch(() => {});
    }
    if (!motion.matches) show(0);
    for (let i = 0; i < letters.length; i++) {
      timers.push(setTimeout(() => {
        show(motion.matches ? letters.length : i + 1);
        if (withSound) click();
        if (i === letters.length - 1) caret.classList.add("blink");
      }, 100 + i * 158));
    }
  }
  document.querySelectorAll("[data-retype]").forEach(button => {
    button.addEventListener("click", () => type(true));
  });
  if (!motion.matches) type(false);

  const depths = [14, -19, 24];
  function drift(dx, dy) {
    caps.forEach((cap, i) => {
      cap.style.setProperty("--drift", dx * depths[i] + "px");
      cap.style.setProperty("--offset", dy * depths[i] + "px");
    });
  }
  stage.addEventListener("pointermove", e => {
    if (motion.matches || !finePointer.matches) return;
    const box = stage.getBoundingClientRect();
    drift((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
  });
  stage.addEventListener("pointerleave", () => drift(0, 0));
  motion.addEventListener("change", () => drift(0, 0));
}

function hints() {
  const tape = $(".tape");
  const row = $(".hints");
  const toggle = $(".tape-pause");
  const copy = row.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll("a").forEach(link => link.tabIndex = -1);
  row.after(copy);
  toggle.addEventListener("click", () => {
    const paused = tape.classList.toggle("pause");
    toggle.setAttribute("aria-label", paused ? "Play shortcuts" : "Pause shortcuts");
    toggle.querySelector("use").setAttribute("href", paused ? "#play" : "#pause");
  });
}

function setupDialogs() {
  const film = $("#film");
  const movie = film.querySelector("video");
  const source = movie.querySelector("source");
  const say = $("#say-name");
  const pronunciation = new Audio();
  pronunciation.addEventListener("playing", () => say.classList.add("playing"));
  pronunciation.addEventListener("pause", () => say.classList.remove("playing"));
  say.addEventListener("click", event => {
    if (event.metaKey || event.altKey || event.shiftKey || event.ctrlKey) return;
    event.preventDefault();
    if (!pronunciation.src) pronunciation.src = say.href;
    pronunciation.currentTime = 0;
    pronunciation.play().catch(() => say.classList.remove("playing"));
  });
  document.querySelectorAll("[data-film],[data-download]").forEach(link => {
    const isFilm = link.hasAttribute("data-film");
    const dialog = isFilm ? film : $("#downloads");
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.metaKey || event.altKey || event.shiftKey || event.ctrlKey) return;
      event.preventDefault();
      dialog.showModal();
      if (isFilm) {
        pronunciation.pause();
        if (!source.hasAttribute("src")) {
          movie.poster = movie.dataset.poster;
          source.src = source.dataset.src;
          movie.load();
        }
        movie.play().catch(() => {});
      }
    });
  });
  film.addEventListener("close", () => movie.pause());
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
}

function recordings() {
  const tabs = [...document.querySelectorAll(".tabs a")];
  const scenes = tabs.map(tab => $(tab.hash));
  const userPaused = new WeakSet();
  const inView = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (!entry.isIntersecting || entry.intersectionRatio < 0.4) {
        inView.delete(video);
        video.pause();
      } else {
        inView.add(video);
        if (!motion.matches && !userPaused.has(video)) video.play().catch(() => {});
      }
    }
  }, { threshold: [0, 0.4] });
  for (const video of document.querySelectorAll(".flare-film,.feature-scene video")) {
    video.addEventListener("pause", () => {
      if (inView.has(video) && !motion.matches) userPaused.add(video);
    });
    video.addEventListener("play", () => userPaused.delete(video));
    motion.addEventListener("change", () => {
      if (motion.matches) video.pause();
      else if (inView.has(video) && !userPaused.has(video)) video.play().catch(() => {});
    });
    observer.observe(video);
  }
  // Some scenes show a screenshot instead of a recording.
  const videos = scenes.map(scene => scene.querySelector("video"));
  function select(index) {
    scenes.forEach((scene, i) => {
      scene.hidden = index !== i;
      if (scene.hidden) {
        const video = videos[i];
        if (video) {
          inView.delete(video);
          video.pause();
        }
        tabs[i].removeAttribute("aria-current");
      } else tabs[i].setAttribute("aria-current", "true");
    });
  }
  for (const [i, tab] of tabs.entries()) {
    tab.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(i);
      if (location.hash !== tab.hash) history.pushState(null, "", tab.hash);
    });
  }
  function route() {
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    if (index < 0) return;
    select(index);
    $(".tabs").scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", route);
  $(".tape").addEventListener("click", event => {
    const link = event.target.closest("a");
    if (link?.hash === location.hash) route();
  });
  select(0);
  route();
}

// Flare's film has its buttons below it, so that no controls cover the picture.
// It starts silent. The version with music loads only when somebody asks for it.
function flareFilm() {
  const film = $(".flare-film");
  const toggle = $(".film-toggle");
  const sound = $(".film-sound");
  const silentFilm = film.getAttribute("src");
  film.removeAttribute("controls");
  function update() {
    toggle.querySelector("use").setAttribute("href", film.paused ? "#play" : "#pause");
    toggle.querySelector("span").textContent = film.paused ? "Play film" : "Pause film";
    sound.querySelector("span").textContent = film.muted ? "Play with sound" : "Turn sound off";
  }
  function show(source) {
    if (film.getAttribute("src") !== source) film.src = source;
    film.currentTime = 0;
    film.play().catch(() => {});
  }
  for (const event of ["play", "pause", "volumechange"]) film.addEventListener(event, update);
  film.addEventListener("error", () => {
    if (film.getAttribute("src") === silentFilm) return;
    film.muted = true;
    show(silentFilm);
  });
  sound.addEventListener("click", () => {
    film.muted = !film.muted;
    // The music tells the story from its beginning.
    if (!film.muted) show(film.dataset.sound);
  });
  toggle.addEventListener("click", () => {
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  });
}

let notice;
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    const toast = $("#toast");
    clearTimeout(notice);
    toast.textContent = label;
    toast.classList.add("on");
    notice = setTimeout(() => toast.classList.remove("on"), 1600);
  } catch {
    const dialog = $("#manual-copy");
    const field = dialog.querySelector("textarea");
    field.value = text;
    dialog.showModal();
    field.select();
  }
}
function installers() {
  const windows = /Windows NT|^Win/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent);
  if (windows) {
    const row = $(".os[data-platform=windows]");
    $(".os[data-platform=unix]").before(row);
  }
  document.querySelectorAll("[data-copy]").forEach(button => {
    const platform = button.parentElement.querySelector("span").textContent;
    button.setAttribute("aria-label", "Copy " + platform + " install command");
    button.addEventListener("click", () => copyText(button.dataset.copy, "Install command copied"));
  });
}
document.documentElement.classList.add("enhanced");
themeSwitcher();
navigation();
wordmark();
hints();
setupDialogs();
installers();
recordings();
flareFilm();
mountPreview(copyText, motion);
