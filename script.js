(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const css = (n) => getComputedStyle(root).getPropertyValue(n).trim();

  /* ---------- theme: follows the device, the button overrides ---------- */
  const sysDark = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : sysDark.matches;
  let colors = {};
  const readColors = () => {
    colors = { text: css("--text"), soft: css("--soft"), green: css("--green"), sun: css("--sun"), chip: css("--chip"), bg: css("--bg"), line: css("--line") };
    document.body.classList.toggle("is-dark", isDark());
  };
  try { const t = localStorage.getItem("dev-theme"); if (t === "dark" || t === "light") root.dataset.theme = t; } catch (e) {}
  document.getElementById("toggle").addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("dev-theme", root.dataset.theme); } catch (e) {}
    readColors();
  });
  sysDark.addEventListener("change", readColors);
  readColors();

  /* ---------- clock ---------- */
  const clock = document.getElementById("clock");
  const tick = () => { clock.textContent = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }); };
  tick(); setInterval(tick, 15000);

  /* ---------- pixel portrait ----------
     The design-site portrait at 64 × 64. Letters: "." empty · "y" yellow · "k" ink · "w" paper.
     The eyes are redrawn by hand so they can blink and follow the pointer. */
  const G = ["................................................................", ".........................wwyyyyyyyyyyww.........................", ".....................wwyyyyyyyyyyyyyyyyyyy......................", "...................wyyyyyyyyyyyyyyyyyyyyyyyyw...................", ".................wyyyyyyyyyyyyyyyyyyyyyyyyyyyyw.................", "...............wyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyw...............", "..............yyyyyyyyyyyyyyywkkkkkkwyyyyyyyyyyyyy..............", "............wyyyyyyyyyyyyywkkkwwwwwwkwyyyyyyyyyyyyy.............", "...........wyyyyyyyyyyyyykkwwwwwkwwwwkyyyyyyyyyyyyyyw...........", "..........wyyyyyyyyyyyywkkwwkkwkwwkkwkwkkkkyyyyyyyyyyw..........", ".........wyyyyyyyyyyyywkwwwkwwkwwkwwwwkwkkwwyyyyyyyyyyw.........", "........wyyyyyyyyyyyywkwwwkwwkwwkwwwwwwkkkkkkwyyyyyyyyyw........", ".......wyyyyyyyyyyyywkwwwkwwkwwwkwkkkkwwkkwwwkkwyyyyyyyy........", ".......yyyyyyyyyyyywkwwwkwwwkwwkwkkkkkkkwwwwwkwkyyyyyyyyy.......", "......yyyyyyyyyyyywkwwwkwwwkwwwkwkkkkkwkkkkkwkwkwyyyyyyyyy......", ".....wyyyyyyyyyyywkwwkkwwwkwwwkwkkkkkkkkkkwwkwkwkyyyyyyyyyw.....", ".....yyyyyyyyyywkkwwkwwwwkwwwwkwkwwkkkkkkkkwwkwwkyyyyyyyyyy.....", "....wyyyyyyyyykkwwwwwwwwwwwwwkwwkwwwwwwkkkkwwwwwkyyyyyyyyyyy....", "....yyyyyyyyywwkwwwwwwwwwwwwkwwkwwwwwwwwwkkwwwwwkwyyyyyyyyyy....", "...wyyyyyyyywkkkkkwwwwwwwwwkwwwkwwwwwwwwwwkwwwwwkwyyyyyyyyyyy...", "...yyyyyyyyywkwkwwwwkkwwwwwwwwkwwwwwwwwwwwkwwwkwwkwyyyyyyyyyy...", "..wyyyyyyyykkkkwkkkwwwwwwwwwwkwwwwwwwwwwwwkwwkwkwwkkkkyyyyyyy...", "..yyyyyyyywkwwwkkkkkkwwwwwwwkwwwwwwwwwwwwwkwwwwwwwwwwkyyyyyyyy..", "..yyyyyyyyykwwwwwwwwwwwwwwwkwwwwwwwwkkkkkwkwwwkwwwwkkwyyyyyyyy..", ".wyyyyyyyyykwwwwwwwwwwwwwwkkkkwwwwwkkkkkkkkkwwkkwwkkkkyyyyyyyy..", ".wyyyyyyyyyykwwkwwwwwwwwkkwkkkwwwwkkkwwwwkkkwwwkkwwwwkyyyyyyyyy.", ".yyyyyyyyyyywkwwkkkkkkkkwwwwwwwwwwwwwwwwwwwwkwwwwwwwkyyyyyyyyyy.", ".yyyyyyyyyyywkkkkkkkkkkkkkkkkkkwwkkkkkkkkkkkkkkwwkkkwyyyyyyyyyy.", ".yyyyyyyyyyykwwkwwkkkykkkkkkkkkkkkkkkkkkkkykkkwkkwwkkwyyyyyyyyy.", "wyyyyyyyyyyywkkkwkkkyykkkkkykkkkkkkkkkkykkyykkkwkkwwkyyyyyyyyyy.", "wyyyyyyyyyyyykkwkwkkykkykkkkyykkwkyykkkkykkykkwkwwkkwyyyyyyyyyy.", "wyyyyyyyyyyywkwwwkwkykyykkkkyykwwkyykkkkyykykwkwwwkwyyyyyyyyyyy.", "wyyyyyyyyyyywkwwwwwkkyyyykkkkkkwwkkkkkkyyyyykwwwwwkkyyyyyyyyyyy.", "wyyyyyyyyyyywkwwwwwkkyykkkkkkkwwwwkkkkkkkyykkwwwwwwkyyyyyyyyyyy.", "wyyyyyyyyyyywkwwwwwkkkkkkkkkkwwwwwwkkkkkkkkkkwkwwwkwyyyyyyyyyyy.", ".yyyyyyyyyyyykkwwkwwwwwwwwwwwwwwwwwwwwwwwwwwkwkwwwkyyyyyyyyyyyy.", ".yyyyyyyyyyyyykkwwwwkwwwwwwwwwwwwwwwwwwwwwwkwwwwkkyyyyyyyyyyyyy.", ".yyyyyyyyyyyyyywkwwwkwwwwwwwwkwwwwkwwwwwwwwkwwwkkyyyyyyyyyyyyyy.", ".yyyyyyyyyyyyyyywkkkkwwwwwwwwkkkkkkwwwwwwwwkkkkwyyyyyyyyyyyyyyy.", ".wyyyyyyyyyyyyyyywkkwkwwwwwwwwwwwwwwwwwwwwkwkkwyyyyyyyyyyyyyyyw.", ".wyyyyyyyyyyyyyyywkwwkwwwwwwwwwwwwwwwwwwwwkwkkwyyyyyyyyyyyyyyy..", "..yyyyyyyyyyyyyyyywkkwkwwwwwkkkkkkkkwwwwwkwkkwyyyyyyyyyyyyyyyy..", "..yyyyyyyyyyyyyyyyywkwwkwwwwwwwwwwwwwwwwkkkkwyyyyyyyyyyyyyyyyy..", "..wyyyyyyyyyyyyyyyyywkkkkwwwwwwwwwwwwwwkkyyyyyyyyyyyyyyyyyyyy...", "...yyyyyyyyyyyyyyyyyyywkkkwwwwwwwwwwwwkwyyyyyyyyyyyyyyyyyyyyy...", "...wyyyyyyyyyyyyyyyyyyyyywkkkwwwwwwwkkwyyyyyyyyyyyyyyyyyyyyy....", "....yyyyyyyyyyyyyyyyyyyyywkkkkkkkkkkkkwyyyyyyyyyyyyyyyyyyyyy....", "....wyyyyyyyyyyyyyyyyyyyyykkkkkkkkkkkkyyyyyyyyyyyyyyyyyyyyy.....", ".....yyyyyyyyyyyyyyyyyyyyykkkkkkkkkkwkyyyyyyyyyyyyyyyyyyyyy.....", "......yyyyyyyyyyyyyyyyyyyykkkkkkkkkwwkyyyyyyyyyyyyyyyyyyyy......", "......wyyyyyyyyyyyyyyyyyywkkkkkkkwwwwkwyyyyyyyyyyyyyyyyyy.......", ".......yyyyyyyyyyyyyyyyywkkwwwwwwwwwwkkwyyyyyyyyyyyyyyyyy.......", "........yyyyyyyyyyyyywwkkwwwwwwwwwwwwwwkkwyyyyyyyyyyyyyy........", ".........yyyyyyyyywkkkkkkwwwwwwwwwwwwwwkwkkkwyyyyyyyyyy.........", "..........yyyyyywkkkkwwwwkkwwwwwwwwwwwkwwkwwkkwyyyyyyy..........", "...........yyywkkwwwwwkkwwwkkwwwwwwwwkwwkwwwwwkkyyyyy...........", "............ywkwwwwwwwwwkwwwwkkkkkkkkwwkkwwwwwwwkyyy............", ".............wwwwwwwwwwwwkkwwwwwwwwwwwwwwwwwwwwwwkw.............", "...............wwwwwwwwwwwwkwwwwwwwwwwwwwwwwwwwww...............", "................wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww................", "..................wwwwwwwwwwwwwwwwwwwwwwwwwwww..................", "....................wwwwwwwwwwwwwwwwwwwwwww.....................", ".......................wwwwwwwwwwwwwwwww........................", ".............................wwwwww............................."];
  const N = 64;
  const base = G.map((r) => [...r]);
  // remove the old circle's white rim: paper pixels that touch the background but no ink line
  // (only above the shoulders, so the shirt keeps its edge)
  {
    const at = (r, c) => (r < 0 || c < 0 || r >= N || c >= N ? "." : G[r][c]);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      if (G[r][c] !== "w") continue;
      if (r >= 50 && c >= 13 && c <= 50) continue;   // shirt area
      let ink = false, open = false;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const v = at(r + dr, c + dc);
        if (v === "k") ink = true;
        if (v === "." || v === "y") open = true;
      }
      if (open && !ink) base[r][c] = "y";
    }
  }
  // let the shoulders carry on down to the bottom edge (the old circle used to cut them off)
  for (let r = 56; r < N; r++) {
    const left = 13 - (r - 56), right = 49 + (r - 56);
    for (let c = 0; c < N; c++) {
      if (c < left || c > right) base[r][c] = "y";
      else if (c === left || c === right) base[r][c] = "k";
      else base[r][c] = G[r][c] === "k" ? "k" : "w";
    }
  }
  const LL = { x0: 19, x1: 29, cx: 24 }, RL = { x0: 35, x1: 45, cx: 40 }, EY0 = 27, EY1 = 34;
  for (let r = EY0; r <= EY1; r++) for (let c = 13; c <= 51; c++) base[r][c] = "w";
  const lens = (l) => {
    for (let r = EY0; r <= EY1; r++) for (let c = l.x0; c <= l.x1; c++) {
      const edgeR = r === EY0 || r === EY1, edgeC = c === l.x0 || c === l.x1;
      base[r][c] = edgeR && edgeC ? "w" : edgeR || edgeC ? "k" : "y";
    }
  };
  lens(LL); lens(RL);
  for (let c = LL.x1 + 1; c < RL.x0; c++) base[29][c] = "k";   // bridge
  for (let c = 13; c < LL.x0; c++) base[28][c] = "k";          // arms
  for (let c = RL.x1 + 1; c <= 51; c++) base[28][c] = "k";
  base[43][27] = "k";   // the mole, on his right side of the chin (our left as we look at him)

  const PALS = [
    { name: "green",    y: "#74a643", k: "#14131a", w: "#fffaf0", hi: "#ffffff" },
    { name: "yellow",   y: "#f9bb06", k: "#14131a", w: "#fffaf0", hi: "#ffffff" },
    { name: "red",      y: "#d9432f", k: "#14131a", w: "#fffaf0", hi: "#ffffff" },
    { name: "game boy", y: "#8bac0f", k: "#0f380f", w: "#9bbc0f", hi: "#e0f8d0" },
    { name: "terminal", y: "#1a1a1a", k: "#74a643", w: "#262622", hi: "#fac658" },
    { name: "night",    y: "#2d3a9e", k: "#f2e8d8", w: "#1d1d1b", hi: "#fac658" },
  ];
  let pal = 0;
  const cv = document.getElementById("ascii");
  const cx = cv.getContext("2d");
  cv.width = N; cv.height = N;

  const look = { dx: 0, dy: 0 };
  let happyUntil = 0;   // set when Billu wakes up: the portrait smiles while he's awake
  let blinkUntil = 0, nextBlink = performance.now() + 2500, glintAt = performance.now() + 1500;
  let usingPointer = false, nextWander = 0;

  const drawPortrait = (now) => {
    const p = PALS[pal];
    cx.fillStyle = p.y; cx.fillRect(0, 0, N, N);   // the colour fills the whole box, no circle
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const v = base[r][c];
      if (v === "." || v === "y") continue;
      cx.fillStyle = p[v]; cx.fillRect(c, r, 1, 1);
    }
    const happy = now < happyUntil;
    if (happy) {
      // a smile: rub out the straight mouth, draw a curve (corners up, middle down)
      cx.fillStyle = p.w; cx.fillRect(28, 41, 8, 1);
      cx.fillStyle = p.k;
      cx.fillRect(27, 40, 1, 1); cx.fillRect(36, 40, 1, 1);
      cx.fillRect(28, 41, 1, 1); cx.fillRect(35, 41, 1, 1);
      cx.fillRect(29, 42, 6, 1);
    }
    const closed = now < blinkUntil;
    const glint = reduced ? -99 : (now - glintAt) / 40;   // moves one cell per 40 ms
    for (const l of [LL, RL]) {
      if (happy) {
        // happy eyes: little "^" arches
        cx.fillStyle = p.k;
        cx.fillRect(l.cx - 2, 32, 1, 1); cx.fillRect(l.cx + 2, 32, 1, 1);
        cx.fillRect(l.cx - 1, 31, 1, 1); cx.fillRect(l.cx + 1, 31, 1, 1);
        cx.fillRect(l.cx, 30, 1, 1);
      } else if (closed) {
        cx.fillStyle = p.k; cx.fillRect(l.x0 + 1, 31, l.x1 - l.x0 - 1, 1);
      } else {
        const px = l.cx - 1 + look.dx, py = 29 + look.dy;
        cx.fillStyle = p.k; cx.fillRect(px, py, 3, 3);
        cx.fillStyle = p.hi; cx.fillRect(px, py, 1, 1);
      }
      // a glint sweeps across the lenses now and then
      cx.fillStyle = p.hi; cx.globalAlpha = 0.85;
      for (let r = EY0 + 1; r < EY1; r++) for (let c = l.x0 + 1; c < l.x1; c++) {
        const d = c + r - (l.x0 + EY0) - glint;
        if (d >= 0 && d < 2) cx.fillRect(c, r, 1, 1);
      }
      cx.globalAlpha = 1;
    }
  };

  const loop = (now) => {
    if (!reduced) {
      if (now > nextBlink) { blinkUntil = now + 140; nextBlink = now + 2500 + Math.random() * 3500; if (Math.random() < 0.25) nextBlink = now + 320; }
      if (now - glintAt > 7000) glintAt = now;
      if (!usingPointer && now > nextWander) { look.dx = Math.round(Math.random() * 4 - 2); look.dy = Math.round(Math.random() * 2 - 1); nextWander = now + 1500 + Math.random() * 2500; }
    }
    drawPortrait(now);
    requestAnimationFrame(loop);
  };

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    usingPointer = true;
    const b = cv.getBoundingClientRect();
    const ex = b.left + b.width * (32 / N), ey = b.top + b.height * (30.5 / N);
    const clamp = (v) => Math.max(-1, Math.min(1, v));
    look.dx = Math.round(clamp((e.clientX - ex) / 160) * 3);
    look.dy = Math.round(clamp((e.clientY - ey) / 160));
    if (reduced) drawPortrait(performance.now());
  });
  cv.addEventListener("click", () => {
    pal = (pal + 1) % PALS.length;
    blinkUntil = performance.now() + 140;
    if (reduced) drawPortrait(performance.now());
  });

  /* ---------- Billu (ginger tabby): sleeps on the bio card, wakes when pressed ---------- */
  const paint = (rows, pal) => {
    const c = document.createElement("canvas");
    c.width = rows[0].length; c.height = rows.length;
    const x = c.getContext("2d");
    rows.forEach((r, y) => [...r].forEach((ch, i) => { if (pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i, y, 1, 1); } }));
    return c.toDataURL();
  };
  const CAT = { o: "#2a1406", b: "#ea8530", s: "#b4531a", w: "#fff3e0", e: "#3fbf6f", p: "#ff8fb1" };
  // Billu's drawings face right; on Ashish's card he faces left, so his tail end is at the card's edge.
  // flip = mirror each row and add 4 empty columns; pad = add 8 empty rows below (room for the tail).
  const flip = (rows) => rows.map((r) => [...r].reverse().join("") + "....");
  const pad = (rows) => [...rows, ...Array(8).fill(".".repeat(22))];
  const SLEEP = pad(flip(["..................", "..................", "..................", "..................", "..................", "..........o...o...",
    ".........obo.obo..", "...ooooooobsbsbo..", "..obsbbsbbsbobobo.", ".obbsbbsbbsbbbpbo.", ".obbbbbbbbbbbwbbo.", "..oooooooooooooo.."]));
  const SIT = pad(flip(["..........o...o...", ".........obo.obo..", ".........obsbsbo..", ".........obebebo..", ".........obwpwbo..", "........oobbwbbo..",
    ".......obsbwwbbo..", "......obsbbwwbbo..", "......obbsbwwbbo..", "..oo..obsbbbbbbo..", "..osooobbbobbbbo..", "...oooooooooooo..."]));
  // the tail: comes out of his back end, then hangs straight down past the edge, striped.
  // sway = 0 or 1: moves the lower half of the tail one pixel, so it swings.
  const withTail = (rows, sway) => {
    const g = rows.map((r) => [...r]);
    const set = (r, c, v) => { g[r][c] = v; };
    set(9, 17, "o"); set(9, 18, "o");
    set(10, 16, "b"); set(10, 17, "b"); set(10, 18, "b"); set(10, 19, "o");
    set(11, 16, "o");
    for (let r = 11; r <= 18; r++) {
      const c = r >= 15 ? 18 + sway : 18;
      set(r, c - 1, "o"); set(r, c, r % 2 ? "s" : "b"); set(r, c + 1, "o");
    }
    set(19, 18 + sway, "o");
    return g.map((r) => r.join(""));
  };
  const billuSleep = paint(SLEEP, CAT);
  const billuHang = [paint(withTail(SLEEP, 0), CAT), paint(withTail(SLEEP, 1), CAT)];
  const billuSit = paint(SIT, CAT);
  // the logo in the top bar: just the sleeping Billu's face from the card (9 × 7 pixels),
  // with the outline closed off on the right where his body would carry on
  document.getElementById("logo").src = paint([
    "...o...o.",
    "..obo.obo",
    "..obsbsbo",
    ".obobobso",
    ".obpbbbso",
    ".obbwbbbo",
    "..oooooo.",
  ], CAT);
  const billu = document.getElementById("billu"), billuImg = document.getElementById("billuImg"), billuSay = document.getElementById("billuSay");
  billuImg.src = billuSleep;
  const lines = ["mrrp?", "I'm Billu.", "prrr…", "5 more minutes…", "*yawns*", "meow!"];
  let napTimer = null, n = 0;
  billu.addEventListener("click", () => {
    clearTimeout(napTimer);
    billu.classList.remove("is-asleep");
    billuImg.src = billuSit;
    billuSay.textContent = n === 0 ? "mrrp? I'm Billu." : lines[(Math.random() * lines.length) | 0];
    billuSay.hidden = false; n++;
    billu.setAttribute("aria-label", "Billu the cat, awake. Press to say hi.");
    happyUntil = performance.now() + 3500;   // Billu's awake, so Ashish smiles
    if (reduced) drawPortrait(performance.now());
    napTimer = setTimeout(() => {
      if (reduced) drawPortrait(performance.now());
      billuSay.hidden = true;
      billuImg.src = billuSleep;
      billu.classList.add("is-asleep");
      billu.setAttribute("aria-label", "Billu the cat, asleep. Press to wake him.");
    }, 3500);
  });

  // Sometimes, while he sleeps, his tail slips over the edge and swings for a few seconds.
  const asleep = () => billu.classList.contains("is-asleep");
  const tailNap = () => {
    if (reduced) return;
    setTimeout(() => {
      if (!asleep()) return tailNap();
      let k = 0;
      const swing = setInterval(() => {
        if (!asleep()) { clearInterval(swing); return tailNap(); }   // woken up: stop, try again later
        billuImg.src = billuHang[k % 2]; k++;
        if (k > 10) { clearInterval(swing); billuImg.src = billuSleep; tailNap(); }
      }, 450);
    }, 4000 + Math.random() * 6000);
  };
  tailNap();

  /* ---------- Duet: two frames playing the same clip, in sync ---------- */
  const dv = document.getElementById("duet");
  const dx = dv.getContext("2d");
  const W = 140, H = 90;
  // both frames sit on the same baseline, the pair is centred, and the green ground is the
  // same height in both, so the two grounds line up into one level line
  // breathing room: 8 px above the frames, 10 px between frames and play bar, 7 px below it
  const A = { x: 26, y: 8, w: 35, h: 62 };   // 9:16
  const B = { x: 75, y: 30, w: 40, h: 40 };  // 1:1
  const scene = (f, p) => {
    dx.fillStyle = colors.chip; dx.fillRect(f.x, f.y, f.w, f.h);
    const ground = f.y + f.h - 14;
    dx.fillStyle = colors.green; dx.fillRect(f.x, ground, f.w, f.y + f.h - ground);
    // the same ball, at the same moment, in both frames
    const bx = f.x + 3 + Math.round((f.w - 9) * p);
    const by = ground - 6 - Math.round(Math.abs(Math.sin(p * Math.PI * 3)) * (f.h * 0.42));
    dx.fillStyle = colors.sun; dx.fillRect(bx, by, 6, 6);
    dx.strokeStyle = colors.text; dx.lineWidth = 2; dx.strokeRect(f.x - 1, f.y - 1, f.w + 2, f.h + 2);
  };
  const drawDuet = (now) => {
    const p = reduced ? 0.35 : (now % 4000) / 4000;
    dx.fillStyle = colors.bg; dx.fillRect(0, 0, W, H);
    scene(A, p); scene(B, p);
    dx.fillStyle = colors.text;
    // play icon + bar, lined up with the frames' left and right edges
    dx.fillRect(26, 79, 1, 5); dx.fillRect(27, 80, 1, 3); dx.fillRect(28, 81, 1, 1);
    dx.fillStyle = colors.line; dx.fillRect(32, 80, 83, 3);
    dx.fillStyle = colors.green; dx.fillRect(32, 80, Math.round(83 * p), 3);
  };
  const duetLoop = (now) => { drawDuet(now); requestAnimationFrame(duetLoop); };

  const start = () => {
    readColors();
    if (reduced) { drawPortrait(performance.now()); drawDuet(0); }
    else { requestAnimationFrame(loop); requestAnimationFrame(duetLoop); }
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  document.getElementById("toggle").addEventListener("click", () => { if (reduced) { drawPortrait(performance.now()); drawDuet(0); } });
})();
