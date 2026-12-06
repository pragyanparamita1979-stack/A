const loveButton = document.querySelector("#loveButton");
const letterDisclosure = document.querySelector("#babaLetter");
const toast = document.querySelector("#toast");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const ambientLayer = document.querySelector("#hearts");
if (ambientLayer && !prefersReducedMotion) {
  for (let i = 0; i < 7; i += 1) {
    const petal = document.createElement("span");
    petal.className = "ambient-petal";
    petal.textContent = i % 2 === 0 ? "♡" : "·";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${12 + Math.random() * 10}s`;
    petal.style.animationDelay = `${Math.random() * -20}s`;
    petal.style.setProperty("--petal-drift", `${(Math.random() - 0.5) * 180}px`);
    ambientLayer.appendChild(petal);
  }
}

const siteFooter = document.querySelector(".site-footer");
if (siteFooter && !prefersReducedMotion && "IntersectionObserver" in window) {
  const heartObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }

      heartObserver.disconnect();
      const heartColors = ["#9d5262", "#b95f6d", "#cf8791"];
      for (let i = 0; i < 36; i += 1) {
        const heart = document.createElement("span");
        heart.className = "heart-particle heart-bloom-particle";
        heart.setAttribute("aria-hidden", "true");
        heart.textContent = i % 3 === 0 ? "♡" : "♥";
        heart.style.left = `${5 + Math.random() * 90}%`;
        heart.style.bottom = `${16 + Math.random() * 100}px`;
        heart.style.fontSize = `${14 + Math.random() * 24}px`;
        heart.style.color = heartColors[i % heartColors.length];
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 220}px`);
        heart.style.setProperty("--rise", `${-180 - Math.random() * 260}px`);
        heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 90}deg`);
        heart.style.animationDelay = `${Math.random() * 0.8}s`;
        heart.style.animationDuration = `${2.4 + Math.random() * 1.6}s`;
        document.body.appendChild(heart);
        heart.addEventListener("animationend", () => heart.remove());
      }
    },
    { threshold: 0.4 }
  );

  heartObserver.observe(siteFooter);
}

const flowerCanvas = document.querySelector("#flowerCanvas");
const flowerContext = flowerCanvas?.getContext("2d");
const flowerOptions = document.querySelectorAll(".flower-option");
const generatorName = document.querySelector("#generatorName");
const generatorMessage = document.querySelector("#generatorMessage");
const flowerTypes = {
  lily: {
    label: "LILY",
    message: "A lily for the quiet grace you carry into every room.",
    petals: 6, length: 142, width: 43, color: "#d56478", light: "#fff1d2", center: "#c75d28"
  },
  rose: {
    label: "ROSE",
    message: "A rose for the love that keeps unfolding, petal by petal.",
    petals: 20, length: 103, width: 35, color: "#d53c65", light: "#ff8291", center: "#681d38"
  },
  "spider-lily": {
    label: "SPIDER LILY",
    message: "A spider lily for a love as rare and lovely as you.",
    petals: 10, length: 158, width: 13, color: "#e94458", light: "#ffb2a1", center: "#76283c"
  },
  sunflower: {
    label: "SUNFLOWER",
    message: "A little sunflower, for the light you bring into my life.",
    petals: 26, length: 136, width: 29, color: "#f2a900", light: "#ffe13b", center: "#512b14"
  },
  lavender: {
    label: "LAVENDER",
    message: "Lavender for the calm and comfort I find in you.",
    color: "#9b77bb", light: "#d1a9e3", center: "#594574"
  },
  hydrangea: {
    label: "HYDRANGEA",
    message: "Hydrangeas for all the little moments that make us a whole.",
    color: "#6488d1", light: "#b5d8ff", center: "#394c89"
  },
  bouquet: {
    label: "MIXED BOUQUET",
    message: "A whole bouquet, because one flower could never say it all.",
    color: "#ec8c48", light: "#ffd28c", center: "#653953"
  }
};

function drawPetal(ctx, length, width, color, light, detailCount = 48, roundTip = false) {
  ctx.save();
  ctx.beginPath();
  if (roundTip) {
    ctx.moveTo(-width * 0.32, 0);
    ctx.bezierCurveTo(-width * 0.78, -length * 0.2, -width * 0.66, -length * 0.75, -width * 0.18, -length * 0.9);
    ctx.quadraticCurveTo(0, -length * 1.05, width * 0.18, -length * 0.9);
    ctx.bezierCurveTo(width * 0.66, -length * 0.75, width * 0.78, -length * 0.2, width * 0.32, 0);
  } else {
    ctx.moveTo(-width * 0.34, 0);
    ctx.bezierCurveTo(-width * 0.7, -length * 0.22, -width * 0.54, -length * 0.86, 0, -length);
    ctx.bezierCurveTo(width * 0.54, -length * 0.86, width * 0.7, -length * 0.22, width * 0.34, 0);
  }
  ctx.closePath();
  const gradient = ctx.createLinearGradient(0, 0, 0, -length);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.28, light);
  gradient.addColorStop(0.7, color);
  gradient.addColorStop(1, light);
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.clip();

  for (let i = 0; i < detailCount; i += 1) {
    const y = -Math.random() * length;
    const spread = width * 0.34 * Math.sin((Math.abs(y) / length) * Math.PI);
    const x = (Math.random() * 2 - 1) * spread;
    ctx.fillStyle = i % 5 === 0 ? "rgba(255,255,255,.76)" : "rgba(91,38,28,.28)";
    ctx.fillRect(x, y, 0.7 + Math.random() * 1.3, 1 + Math.random() * 3.2);
  }
  ctx.strokeStyle = "rgba(255,248,225,.46)";
  ctx.lineWidth = Math.max(0.6, width * 0.018);
  ctx.beginPath();
  ctx.moveTo(0, -3);
  ctx.quadraticCurveTo(width * 0.05, -length * 0.48, 0, -length + 4);
  ctx.stroke();
  ctx.strokeStyle = "rgba(112,38,48,.25)";
  ctx.lineWidth = Math.max(0.4, width * 0.012);
  for (const side of [-1, 1]) {
    for (let vein = 1; vein <= 3; vein += 1) {
      const startY = -length * (0.18 + vein * 0.14);
      ctx.beginPath();
      ctx.moveTo(0, startY);
      ctx.quadraticCurveTo(side * width * 0.18, startY - length * 0.04, side * width * 0.31, startY - length * 0.12);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBloom(ctx, x, y, type, scale = 1) {
  const { petals, length, width, color, light, center } = type;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const rings = type.label === "SUNFLOWER"
    ? [{ count: 30, length: 1.04, width: 1.08, color: "#dc7600", light: "#ffc21d" }, { count: 23, length: 0.79, width: 0.9, color, light: "#fff04b" }]
    : type.label === "ROSE"
      ? [{ count: 13, length: 0.95, width: 1.42, color: "#a91e49", light: "#fa6680" }, { count: 10, length: 0.76, width: 1.28, color: "#bd2852", light: "#ff8992" }, { count: 8, length: 0.57, width: 1.08, color: "#8f1f45", light: "#ed526e" }, { count: 6, length: 0.4, width: 0.9, color: "#a91e49", light: "#fb8290" }]
      : [{ count: petals, length: 1, width: 1, color, light }];
  rings.forEach((ring, ringIndex) => {
    const detailCount = length < 25 ? 4 : type.label === "SUNFLOWER" ? 72 : 54;
    for (let i = 0; i < ring.count; i += 1) {
      const angle = (Math.PI * 2 * (i + ringIndex * 0.5)) / ring.count + (Math.random() - 0.5) * 0.045;
      const petalLength = length * ring.length * (0.94 + Math.random() * 0.12);
      const petalWidth = width * ring.width * (0.92 + Math.random() * 0.16);
      ctx.save();
      ctx.rotate(angle);
      drawPetal(ctx, petalLength, petalWidth, ring.color, ring.light, detailCount, type.label === "ROSE" || length < 25);
      ctx.restore();
    }
  });
  const radius = type.label === "SUNFLOWER" ? 48 : length < 25 ? 3.5 : type.label === "ROSE" ? 12 : 19;
  const core = ctx.createRadialGradient(-radius * 0.25, -radius * 0.3, 1, 0, 0, radius);
  core.addColorStop(0, light);
  core.addColorStop(0.36, center);
  core.addColorStop(1, "#24141a");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  const seedCount = type.label === "SUNFLOWER" ? 760 : length < 25 ? 8 : 90;
  for (let i = 0; i < seedCount; i += 1) {
    const angle = type.label === "SUNFLOWER" ? i * 2.399963 : Math.random() * Math.PI * 2;
    const distance = type.label === "SUNFLOWER"
      ? Math.sqrt(i / seedCount) * radius
      : Math.sqrt(Math.random()) * radius;
    ctx.fillStyle = type.label === "SUNFLOWER"
      ? i % 7 === 0 ? "rgba(255,211,85,.92)" : "rgba(16,12,10,.82)"
      : i % 3 === 0 ? "rgba(255,255,255,.82)" : "rgba(28,20,42,.58)";
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * distance, Math.sin(angle) * distance, Math.random() * 1.5 + 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  if (type.label === "ROSE") {
    ctx.strokeStyle = "rgba(255,193,205,.74)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i += 1) {
      const angle = i * 0.16;
      const distance = 1 + (i / 80) * radius * 0.72;
      const px = Math.cos(angle) * distance;
      const py = Math.sin(angle) * distance;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawStem(ctx, x, y, height, lean = 0) {
  const stemGradient = ctx.createLinearGradient(x - 5, y, x + 7, y + height);
  stemGradient.addColorStop(0, "#75a64d");
  stemGradient.addColorStop(0.45, "#39713a");
  stemGradient.addColorStop(1, "#244e32");
  ctx.strokeStyle = stemGradient;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + lean * 0.4, y + height * 0.36, x - lean * 0.3, y + height * 0.72, x + lean, y + height);
  ctx.stroke();
  [0.35, 0.62].forEach((position, index) => {
    const leafY = y + height * position;
    const side = index ? 1 : -1;
    const leafX = x + lean * position + side * 12;
    ctx.save();
    ctx.translate(leafX, leafY);
    ctx.rotate(side * -0.22);
    const leafGradient = ctx.createLinearGradient(0, -11, 0, 12);
    leafGradient.addColorStop(0, "#91bc58");
    leafGradient.addColorStop(0.55, "#4c8b3c");
    leafGradient.addColorStop(1, "#28563a");
    ctx.fillStyle = leafGradient;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(side * 14, -15, side * 37, -13, side * 48, 0);
    ctx.bezierCurveTo(side * 35, 12, side * 13, 9, 0, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(218,239,163,.58)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(side * 23, -2, side * 45, 0);
    ctx.stroke();
    ctx.restore();
  });
}

function drawStamens(ctx, x, y, scale, color, count = 6, length = 42) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const reach = length * (0.78 + (i % 3) * 0.12);
    const endX = Math.cos(angle) * reach;
    const endY = Math.sin(angle) * reach;
    ctx.strokeStyle = "rgba(255,230,182,.88)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * 10, Math.sin(angle) * 10);
    ctx.quadraticCurveTo(endX * 0.58 - Math.sin(angle) * 5, endY * 0.58 + Math.cos(angle) * 5, endX, endY);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(endX, endY, 3.2, 5.2, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawLavender(ctx, x, baseline, scale = 1) {
  ctx.save();
  ctx.translate(x, baseline);
  ctx.scale(scale, scale);
  for (let branch = -2; branch <= 2; branch += 1) {
    const startX = branch * 25;
    const tipX = branch * 19;
    ctx.strokeStyle = "#46713f";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX, 0);
    ctx.quadraticCurveTo(startX - 10, -95, tipX, -230 + Math.abs(branch) * 15);
    ctx.stroke();
    for (let bud = 0; bud < 12; bud += 1) {
      const progress = bud / 12;
      const bx = startX + (tipX - startX) * progress;
      const by = -progress * (230 - Math.abs(branch) * 15);
      const shade = bud % 2 ? "#8f68b2" : "#c29cda";
      for (const side of [-1, 1]) {
        const floret = ctx.createLinearGradient(bx, by - 10, bx + side * 9, by + 8);
        floret.addColorStop(0, "#e1c3f1");
        floret.addColorStop(0.45, shade);
        floret.addColorStop(1, "#704c99");
        ctx.fillStyle = floret;
        ctx.beginPath();
        ctx.ellipse(bx + side * 5, by + 3, 5, 9, side * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(255,235,255,.82)";
      ctx.beginPath();
      ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const leafAt of [0.55, 0.78]) {
      const leafY = -leafAt * (230 - Math.abs(branch) * 15);
      ctx.fillStyle = leafAt > 0.7 ? "#477849" : "#638d4c";
      ctx.beginPath();
      ctx.ellipse(startX + branch * 12, leafY, 17, 5, branch * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawFlowerScene() {
  if (!flowerCanvas || !flowerContext) return;
  const bounds = flowerCanvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  flowerCanvas.width = Math.round(bounds.width * dpr);
  flowerCanvas.height = Math.round(bounds.height * dpr);
  const ctx = flowerContext;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#08080b";
  ctx.fillRect(0, 0, bounds.width, bounds.height);

  const selected = flowerTypes[flowerCanvas.dataset.flower || "sunflower"];
  const scale = Math.min(bounds.width / 450, bounds.height / 440, 1);
  const baseline = bounds.height * 0.91;
  const centerX = bounds.width * 0.54;
  const centerY = bounds.height * 0.49;
  const [red, green, blue] = [1, 3, 5].map((index) => parseInt(selected.color.slice(index, index + 2), 16));
  const bloomGlow = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, 245 * scale);
  bloomGlow.addColorStop(0, `rgba(${red},${green},${blue},.22)`);
  bloomGlow.addColorStop(0.42, `rgba(${red},${green},${blue},.09)`);
  bloomGlow.addColorStop(1, `rgba(${red},${green},${blue},0)`);
  ctx.fillStyle = bloomGlow;
  ctx.fillRect(0, 0, bounds.width, bounds.height);

  ctx.save();
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < 100; i += 1) {
    ctx.fillStyle = i % 2 ? "#f8bd3a" : "#a8cf8a";
    ctx.fillRect(Math.random() * bounds.width, Math.random() * bounds.height, 1, 1);
  }
  ctx.restore();

  if (selected === flowerTypes.lavender) {
    drawLavender(ctx, centerX, baseline, scale);
  } else if (selected === flowerTypes.hydrangea) {
    drawStem(ctx, centerX, centerY + 10, baseline - centerY - 5);
    const hydrangeaColors = [
      ["#5778c8", "#c5dcff"],
      ["#7965bd", "#d4b8f5"],
      ["#6992d5", "#d1e4ff"]
    ];
    for (let i = 0; i < 60; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * 76 * scale;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance * 0.7;
      const [color, light] = hydrangeaColors[i % hydrangeaColors.length];
      const mini = { label: "HYDRANGEA FLORET", petals: 4, length: 20, width: 11, color, light, center: selected.center };
      drawBloom(ctx, x, y, mini, 0.68 * scale);
    }
  } else if (selected === flowerTypes.bouquet) {
    const bouquetTypes = [
      { ...flowerTypes.rose, petals: 18, length: 75, width: 24 },
      { ...flowerTypes.sunflower, petals: 20, length: 82, width: 18 },
      { ...flowerTypes.lily, petals: 6, length: 86, width: 27 }
    ];
    const offsets = [-105, 0, 105];
    bouquetTypes.forEach((type, index) => {
      drawStem(ctx, centerX + offsets[index] * scale, centerY + 35 * scale, (baseline - centerY - 40) * scale, offsets[index] * 0.14);
      drawBloom(ctx, centerX + offsets[index] * scale, centerY + (index === 1 ? -25 : 12) * scale, type, 0.72 * scale);
    });
  } else {
    drawStem(ctx, centerX, centerY + 28 * scale, (baseline - centerY - 34) * scale, 12 * scale);
    drawBloom(ctx, centerX, centerY, selected, scale);
    if (selected === flowerTypes.lily) {
      drawStamens(ctx, centerX, centerY, scale, "#cf7834", 6, 55);
    } else if (selected === flowerTypes["spider-lily"]) {
      drawStamens(ctx, centerX, centerY, scale, "#f5b5b0", 14, 88);
    }
  }
}

flowerOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const type = flowerTypes[option.dataset.flower];
    if (!type) return;
    flowerOptions.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    option.classList.add("is-selected");
    option.setAttribute("aria-pressed", "true");
    flowerCanvas.dataset.flower = option.dataset.flower;
    flowerCanvas.setAttribute("aria-label", `A glowing ${type.label.toLowerCase()} made from points and lines`);
    generatorName.textContent = `${type.label} · POINT LINES`;
    generatorMessage.textContent = type.message;
    drawFlowerScene();
  });
});

flowerCanvas.dataset.flower = "sunflower";
drawFlowerScene();
window.addEventListener("resize", drawFlowerScene);

let toastTimeout;
letterDisclosure.addEventListener("toggle", () => {
  const isOpen = letterDisclosure.open;
  loveButton.querySelector("span").textContent = isOpen
    ? "Close your letter"
    : "Open your letter from Baba";

  if (!isOpen) {
    return;
  }

  toast.textContent = "Your letter is ready, with all my love ♡";
  toast.classList.add("show");

  if (!prefersReducedMotion) {
    for (let i = 0; i < 12; i += 1) {
      const heart = document.createElement("span");
      heart.className = "heart-particle";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = i % 3 === 0 ? "♡" : "♥";
      heart.style.left = `${48 + (Math.random() - 0.5) * 18}%`;
      heart.style.bottom = "70px";
      heart.style.fontSize = `${14 + Math.random() * 18}px`;
      heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
      heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 90}deg`);
      heart.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }
  }

  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
});
