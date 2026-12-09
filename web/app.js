const PX_PER_MM = 20;
const PAD_MM = 2;
const EXPORT_DPI = 508;

const COLORS = {
  red: "#b21616",
  blue: "#003cc8",
  black: "#141414",
  green: "#007828",
  purple: "#6e006e",
  orange: "#c85000",
};

const PRESETS = {
  circle: {
    "业务专用章（直排）": {
      diameter: 42,
      borderWidth: 1.2,
      starRadius: 7,
      companyFont: 7,
      recordFont: 2,
      typeFont: 5.2,
      numberFont: 2.2,
      companyArc: 220,
      typeAngle: 12,
      typeOffset: 0.8,
      recordArc: 80,
      arcGap: 1.2,
      companyWidth: 0.85,
      centerWidth: 0.95,
      sealType: "业务专用章",
      recordNo: "",
      sealNo: "",
    },
    "标准公司章": {
      diameter: 42,
      borderWidth: 1.2,
      starRadius: 7,
      companyFont: 7,
      recordFont: 2,
      typeFont: 4,
      numberFont: 2.2,
      companyArc: 250,
      typeAngle: 0,
      typeOffset: 0,
      recordArc: 80,
      arcGap: 1.2,
      companyWidth: 0.8,
      centerWidth: 1,
      sealType: "合同专用章",
      recordNo: "",
      sealNo: "2",
    },
    "合同专用章": {
      diameter: 42,
      borderWidth: 1.2,
      starRadius: 7,
      companyFont: 7,
      recordFont: 2,
      typeFont: 4.2,
      numberFont: 2.2,
      companyArc: 250,
      typeAngle: 0,
      typeOffset: 0,
      recordArc: 80,
      arcGap: 1.2,
      companyWidth: 0.8,
      centerWidth: 1,
      sealType: "合同专用章",
      recordNo: "5301234567890",
      sealNo: "2",
    },
    "财务专用章": {
      diameter: 40,
      borderWidth: 1,
      starRadius: 6.5,
      companyFont: 7,
      recordFont: 1.65,
      typeFont: 3.8,
      numberFont: 2,
      companyArc: 250,
      typeAngle: 0,
      typeOffset: 0,
      recordArc: 80,
      arcGap: 1.2,
      companyWidth: 0.8,
      centerWidth: 1,
      sealType: "财务专用章",
      recordNo: "",
      sealNo: "2",
    },
    "个体/私营企业": {
      diameter: 38,
      borderWidth: 1,
      starRadius: 6,
      companyFont: 7,
      recordFont: 1.55,
      typeFont: 3.6,
      numberFont: 2,
      companyArc: 250,
      typeAngle: 0,
      typeOffset: 0,
      recordArc: 80,
      arcGap: 1.2,
      companyWidth: 0.8,
      centerWidth: 1,
      sealType: "合同专用章",
      recordNo: "",
      sealNo: "2",
    },
  },
  ellipse: {
    "发票专用章": {
      axisA: 40,
      axisB: 30,
      borderWidth: 1,
      companyFont: 4.2,
      recordFont: 3.7,
      typeFont: 4.6,
      numberFont: 2.2,
      companyArc: 170,
      typeAngle: 0,
      typeOffset: 0,
      arcGap: 0.6,
      companyWidth: 0.72,
      recordWidth: 0.85,
      centerWidth: 0.85,
      sealType: "发票专用章",
      recordNo: "5301000000000000000X",
      sealNo: "2",
    },
    "业务专用章": {
      axisA: 40,
      axisB: 30,
      borderWidth: 1,
      companyFont: 4.6,
      recordFont: 3,
      typeFont: 4.6,
      numberFont: 2.4,
      companyArc: 170,
      typeAngle: 0,
      typeOffset: 0,
      arcGap: 0.6,
      companyWidth: 0.8,
      recordWidth: 0.92,
      centerWidth: 0.95,
      sealType: "业务专用章",
      recordNo: "",
      sealNo: "",
    },
    "合同专用章": {
      axisA: 42,
      axisB: 30,
      borderWidth: 1,
      companyFont: 4.8,
      recordFont: 3,
      typeFont: 4.6,
      numberFont: 2.4,
      companyArc: 170,
      typeAngle: 0,
      typeOffset: 0,
      arcGap: 0.6,
      companyWidth: 0.8,
      recordWidth: 0.92,
      centerWidth: 0.95,
      sealType: "合同专用章",
      recordNo: "",
      sealNo: "",
    },
  },
};

const DEFAULT_STATE = {
  shape: "circle",
  preset: "业务专用章（直排）",
  companyName: "示例检测技术有限责任公司",
  recordNo: "",
  sealType: "业务专用章",
  sealNo: "",
  sealColor: "red",
  fontFamily: "SimSun, Songti SC, serif",
  texture: true,
  diameter: 42,
  starRadius: 7,
  axisA: 40,
  axisB: 30,
  borderWidth: 1.2,
  companyFont: 7,
  recordFont: 2,
  typeFont: 5.2,
  numberFont: 2.2,
  companyArc: 220,
  typeAngle: 12,
  typeOffset: 0.8,
  recordArc: 80,
  arcGap: 1.2,
  companyWidth: 0.85,
  recordWidth: 1,
  centerWidth: 0.95,
};

const RANGE_KEYS = [
  "diameter",
  "starRadius",
  "axisA",
  "axisB",
  "borderWidth",
  "companyFont",
  "recordFont",
  "typeFont",
  "numberFont",
  "companyArc",
  "typeAngle",
  "typeOffset",
  "recordArc",
  "arcGap",
];

const TEXT_KEYS = ["companyName", "recordNo", "sealType", "sealNo"];

const canvas = document.getElementById("sealCanvas");
const ctx = canvas.getContext("2d");
const previewSize = document.getElementById("previewSize");
const previewInfo = document.getElementById("previewInfo");
const presetSelect = document.getElementById("preset");
const shapeSelect = document.getElementById("shape");

let state = { ...DEFAULT_STATE };
let renderFrame = 0;
let toastEl = null;
let toastTimer = 0;

function mm(value) {
  return value * PX_PER_MM;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function chars(text) {
  return Array.from(String(text || "").trim());
}

function fontCss(px, family) {
  return `700 ${Math.max(8, Math.round(px))}px ${family}`;
}

function makeFont(px) {
  ctx.font = fontCss(px, state.fontFamily);
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function makeRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function updateOutputs() {
  const units = {
    diameter: " mm",
    starRadius: " mm",
    axisA: " mm",
    axisB: " mm",
    borderWidth: " mm",
    companyFont: " mm",
    recordFont: " mm",
    typeFont: " mm",
    numberFont: " mm",
    companyArc: "°",
    typeAngle: "°",
    typeOffset: " mm",
    recordArc: "°",
    arcGap: " mm",
  };
  document.querySelectorAll("[data-value-for]").forEach((output) => {
    const key = output.dataset.valueFor;
    const value = Number(state[key]);
    const digits = key === "borderWidth" || key === "arcGap" || key === "typeOffset" ? 2 : 1;
    output.textContent = `${Number.isFinite(value) ? value.toFixed(digits).replace(/\.0$/, "") : "—"}${units[key] || ""}`;
  });
}

function syncControls() {
  shapeSelect.value = state.shape;
  document.querySelectorAll(".circle-only").forEach((element) => {
    element.style.display = state.shape === "circle" ? "" : "none";
  });
  document.querySelectorAll(".ellipse-only").forEach((element) => {
    element.style.display = state.shape === "ellipse" ? "block" : "none";
  });

  const arcInput = document.getElementById("companyArc");
  arcInput.min = state.shape === "ellipse" ? "150" : "180";
  arcInput.max = state.shape === "ellipse" ? "260" : "330";

  TEXT_KEYS.forEach((key) => {
    const input = document.getElementById(key);
    if (input) input.value = state[key] ?? "";
  });
  document.getElementById("sealColor").value = state.sealColor;
  document.getElementById("fontFamily").value = state.fontFamily;
  document.getElementById("texture").checked = Boolean(state.texture);

  RANGE_KEYS.forEach((key) => {
    const input = document.getElementById(key);
    if (input) input.value = state[key];
  });

  if (state.companyArc > Number(arcInput.max)) {
    state.companyArc = Number(arcInput.max);
    arcInput.value = state.companyArc;
  }
  updateOutputs();
}

function populatePresets(preferred) {
  const names = Object.keys(PRESETS[state.shape]);
  presetSelect.innerHTML = "";
  names.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    presetSelect.appendChild(option);
  });
  const next = names.includes(preferred) ? preferred : names[0];
  presetSelect.value = next;
  return next;
}

function applyPreset(name, options = {}) {
  const preset = PRESETS[state.shape]?.[name];
  if (!preset) return;
  state.preset = name;
  Object.entries(preset).forEach(([key, value]) => {
    if (key === "recordNo" || key === "sealNo" || key === "sealType") {
      state[key] = value;
    } else if (key in state) {
      state[key] = value;
    }
  });
  if (options.keepText === false) {
    if (preset.sealType === undefined) state.sealType = "";
    if (preset.recordNo === undefined) state.recordNo = "";
    if (preset.sealNo === undefined) state.sealNo = "";
  }
  syncControls();
  scheduleRender();
}

function onShapeChange() {
  state.shape = shapeSelect.value;
  const name = populatePresets(PRESETS[state.shape] ? Object.keys(PRESETS[state.shape])[0] : "");
  applyPreset(name);
}

function updateStateFromElement(element) {
  const id = element.id;
  if (!id) return;
  if (element.type === "checkbox") {
    state[id] = element.checked;
  } else if (element.type === "range") {
    state[id] = Number(element.value);
  } else if (id === "shape" || id === "preset") {
    return;
  } else if (RANGE_KEYS.includes(id)) {
    state[id] = Number(element.value);
  } else if (TEXT_KEYS.includes(id) || id === "sealColor" || id === "fontFamily") {
    state[id] = element.value;
  }
  updateOutputs();
  scheduleRender();
}

function drawRing(cx, cy, radius, width, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawEllipseRing(cx, cy, a, b, width, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function fitFont(text, desiredPx, maxWidth, widthScale = 1) {
  let px = Math.max(8, desiredPx);
  makeFont(px);
  while (ctx.measureText(text).width * widthScale > maxWidth && px > 8) {
    px = Math.max(8, px * 0.94);
    makeFont(px);
  }
  return px;
}

function drawCenteredText(text, cx, centerY, desiredPx, color, maxWidth, widthScale = 1, angleDeg = 0) {
  if (!text) return 0;
  const px = fitFont(text, desiredPx, maxWidth, widthScale);
  makeFont(px);
  ctx.save();
  ctx.translate(cx, centerY);
  ctx.rotate((-angleDeg * Math.PI) / 180);
  ctx.scale(widthScale, 1);
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 0);
  ctx.restore();
  return px * 1.04;
}

function drawArcText(text, options) {
  const list = chars(text);
  if (!list.length) return;
  const {
    cx,
    cy,
    radius,
    centerDeg,
    spanDeg,
    direction,
    desiredPx,
    color,
    widthScale = 1,
    maxSpread = 1.6,
  } = options;
  const arcLen = Math.abs((radius * spanDeg * Math.PI) / 180);
  let px = Math.max(8, desiredPx);
  let stepArc = 0;

  for (let iteration = 0; iteration < 80; iteration += 1) {
    makeFont(px);
    const widths = list.map((ch) => ctx.measureText(ch).width);
    const maxWidth = Math.max(...widths, 1);
    const nominal = list.length > 1 ? arcLen / (list.length - 1) : 0;
    stepArc = list.length > 1 ? Math.min(nominal, maxWidth * widthScale * maxSpread) : 0;
    if (list.length === 1 || maxWidth * widthScale * 1.02 <= stepArc || px <= 8) break;
    px = Math.max(8, px * 0.94);
  }

  makeFont(px);
  ctx.save();
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  list.forEach((ch, index) => {
    const offset = (index - (list.length - 1) / 2) * stepArc;
    const thetaDeg = centerDeg + direction * ((offset / Math.max(radius, 1)) * 180) / Math.PI;
    const theta = (thetaDeg * Math.PI) / 180;
    const x = cx + radius * Math.cos(theta);
    const y = cy - radius * Math.sin(theta);
    const canvasRotation = -((thetaDeg + direction * 90) * Math.PI) / 180;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(canvasRotation);
    ctx.scale(widthScale, 1);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function drawStar(cx, cy, radius, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? radius : radius * 0.382;
    const angle = ((90 - i * 36) * Math.PI) / 180;
    const x = cx + r * Math.cos(angle);
    const y = cy - r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCircle() {
  const color = COLORS[state.sealColor] || COLORS.red;
  const diameter = mm(state.diameter);
  const pad = mm(PAD_MM);
  const size = diameter + pad * 2;
  canvas.width = size;
  canvas.height = size;
  const cx = size / 2;
  const cy = size / 2;
  const border = Math.min(Math.max(1, mm(state.borderWidth)), diameter / 8);
  const pathRadius = (diameter - border) / 2;
  const inner = pathRadius - border;
  const gap = Math.max(1, mm(state.arcGap));
  const starRadius = Math.min(mm(state.starRadius), diameter / 4);
  const room = Math.max(24, inner - starRadius - gap * 2);

  drawRing(cx, cy, pathRadius, border, color);

  const companyPx = Math.min(mm(state.companyFont), room);
  const recordPx = Math.min(mm(state.recordFont), room);
  const typePx = Math.min(mm(state.typeFont), room);
  const numberPx = Math.min(mm(state.numberFont), room);
  const companyRadius = inner - gap - companyPx / 2;

  drawArcText(state.companyName, {
    cx,
    cy,
    radius: companyRadius,
    centerDeg: 90,
    spanDeg: state.companyArc,
    direction: -1,
    desiredPx: companyPx,
    color,
    widthScale: state.companyWidth,
    maxSpread: 1.6,
  });

  if (state.recordNo) {
    drawArcText(state.recordNo, {
      cx,
      cy,
      radius: inner - gap - recordPx / 2,
      centerDeg: 270,
      spanDeg: state.recordArc,
      direction: 1,
      desiredPx: recordPx,
      color,
      widthScale: state.recordWidth,
      maxSpread: 3.2,
    });
  }

  drawStar(cx, cy, starRadius, color);

  let textTop = cy + starRadius + Math.max(gap / 2, mm(0.5));
  if (state.sealType) {
    const availableOffset = Math.max(0, inner - gap - typePx - (textTop - cy));
    const typeOffset = Math.min(mm(state.typeOffset), availableOffset);
    const height = drawCenteredText(
      state.sealType,
      cx,
      textTop + typePx / 2 + typeOffset,
      typePx,
      color,
      diameter * 0.72,
      state.centerWidth,
      state.typeAngle,
    );
    textTop += height + typeOffset + mm(0.5);
  }
  if (state.sealNo) {
    drawCenteredText(
      `（${state.sealNo}）`,
      cx,
      textTop + numberPx / 2,
      numberPx,
      color,
      diameter * 0.6,
    );
  }
  return { width: size, height: size };
}

function ellipsePathSamples(cx, cy, a, b, spanDeg) {
  const start = (90 + spanDeg / 2) * (Math.PI / 180);
  const end = (90 - spanDeg / 2) * (Math.PI / 180);
  const samples = [];
  let total = 0;
  for (let i = 0; i <= 720; i += 1) {
    const t = start + ((end - start) * i) / 720;
    const x = cx + a * Math.cos(t);
    const y = cy - b * Math.sin(t);
    if (i > 0) {
      const prev = samples[i - 1];
      total += Math.hypot(x - prev.x, y - prev.y);
    }
    samples.push({ t, x, y, length: total });
  }
  return { samples, total };
}

function sampleAt(samples, target) {
  let low = 0;
  let high = samples.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (samples[mid].length < target) low = mid + 1;
    else high = mid;
  }
  return samples[Math.max(1, low)];
}

function drawEllipseArcText(text, options) {
  const list = chars(text);
  if (!list.length) return;
  const { cx, cy, a, b, spanDeg, desiredPx, color, widthScale, maxSpread } = options;
  const { samples, total } = ellipsePathSamples(cx, cy, a, b, spanDeg);
  let px = Math.max(8, desiredPx);
  let step = 0;

  for (let iteration = 0; iteration < 80; iteration += 1) {
    makeFont(px);
    const maxWidth = Math.max(...list.map((ch) => ctx.measureText(ch).width), 1);
    const nominal = list.length > 1 ? total / (list.length - 1) : 0;
    step = list.length > 1 ? Math.min(nominal, maxWidth * widthScale * maxSpread) : 0;
    if (list.length === 1 || maxWidth * widthScale * 1.02 <= step || px <= 8) break;
    px = Math.max(8, px * 0.94);
  }

  makeFont(px);
  ctx.save();
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  list.forEach((ch, index) => {
    const distance = total / 2 + (index - (list.length - 1) / 2) * step;
    const point = sampleAt(samples, clamp(distance, 0, total));
    let rotation = Math.atan2(-Math.cos(point.t) / a, Math.sin(point.t) / b);
    let rotationDeg = (rotation * 180) / Math.PI;
    rotationDeg = ((rotationDeg + 90) % 180 + 180) % 180 - 90;
    rotationDeg = clamp(rotationDeg, -85, 85);
    ctx.save();
    ctx.translate(point.x, point.y);
    ctx.rotate((-rotationDeg * Math.PI) / 180);
    ctx.scale(widthScale, 1);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function drawEllipse() {
  const color = COLORS[state.sealColor] || COLORS.red;
  const wa = mm(state.axisA);
  const ha = mm(state.axisB);
  const pad = mm(PAD_MM);
  const width = wa + pad * 2;
  const height = ha + pad * 2;
  canvas.width = width;
  canvas.height = height;
  const cx = width / 2;
  const cy = height / 2;
  const border = Math.min(Math.max(1, mm(state.borderWidth)), Math.min(wa, ha) / 8);
  const a = (wa - border) / 2;
  const b = (ha - border) / 2;
  const aIn = a - border / 2;
  const bIn = b - border / 2;
  const gap = Math.max(1, Math.min(mm(state.arcGap), ha / 10));
  const inset = Math.max(gap, mm(0.5));
  const compPx = Math.min(mm(state.companyFont), Math.max(16, (bIn - inset) * 0.6));
  const aT = Math.max(compPx / 2, aIn - inset - compPx / 2);
  const bT = Math.max(compPx / 2, bIn - inset - compPx / 2);

  drawEllipseRing(cx, cy, a, b, border, color);
  drawEllipseArcText(state.companyName, {
    cx,
    cy,
    a: aT,
    b: bT,
    spanDeg: state.companyArc,
    desiredPx: compPx,
    color,
    widthScale: state.companyWidth,
    maxSpread: 3.2,
  });

  const maxWidth = Math.max(40, 2 * aIn * 0.88);
  const recordPx = mm(state.recordFont);
  const typePx = mm(state.typeFont);
  const numberPx = mm(state.numberFont);
  let textTop = cy - recordPx / 2;

  if (state.recordNo) {
    drawCenteredText(
      state.recordNo,
      cx,
      cy + mm(4.0),
      recordPx,
      color,
      maxWidth,
      state.recordWidth,
    );
    textTop = cy + mm(6.8);
  } else {
    textTop = cy - typePx / 2;
  }

  if (state.sealType) {
    const typeOffset = mm(state.typeOffset);
    const height = drawCenteredText(
      state.sealType,
      cx,
      textTop + typePx / 2 + typeOffset,
      typePx,
      color,
      maxWidth,
      state.centerWidth,
      state.typeAngle,
    );
    textTop += height + typeOffset + mm(0.5);
  }
  if (state.sealNo) {
    drawCenteredText(
      `（${state.sealNo}）`,
      cx,
      textTop + numberPx / 2,
      numberPx,
      color,
      maxWidth,
    );
  }
  return { width, height };
}

function applyTexture(width, height) {
  if (!state.texture) return;
  const lowWidth = Math.max(2, Math.floor(width / 2));
  const lowHeight = Math.max(2, Math.floor(height / 2));
  const noise = document.createElement("canvas");
  noise.width = lowWidth;
  noise.height = lowHeight;
  const noiseCtx = noise.getContext("2d");
  const image = noiseCtx.createImageData(lowWidth, lowHeight);
  const random = makeRandom(hashString(`${state.companyName}|${state.sealType}|${state.sealColor}`));
  for (let i = 0; i < image.data.length; i += 4) {
    if (random() > 0.22) continue;
    image.data[i] = 0;
    image.data[i + 1] = 0;
    image.data[i + 2] = 0;
    image.data[i + 3] = Math.floor(30 + random() * 90);
  }
  noiseCtx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.globalAlpha = 0.38;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(noise, 0, 0, width, height);
  ctx.restore();
}

function render() {
  const size = state.shape === "ellipse" ? drawEllipse() : drawCircle();
  applyTexture(size.width, size.height);
  previewSize.textContent = `${size.width} × ${size.height} px`;
  if (state.shape === "ellipse") {
    previewInfo.textContent = `椭圆章 · ${state.axisA} × ${state.axisB} mm · 约 508 DPI`;
  } else {
    previewInfo.textContent = `圆形章 · ${state.diameter} mm · 约 508 DPI`;
  }
}

function scheduleRender() {
  if (renderFrame) cancelAnimationFrame(renderFrame);
  renderFrame = requestAnimationFrame(() => {
    renderFrame = 0;
    render();
  });
}

function showToast(message) {
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 1800);
}

function makeCrcTable() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = makeCrcTable();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function addPngDpi(bytes, dpi) {
  const ppm = Math.round(dpi / 0.0254);
  const chunk = new Uint8Array(21);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, 9);
  chunk.set([0x70, 0x48, 0x59, 0x73], 4);
  view.setUint32(8, ppm);
  view.setUint32(12, ppm);
  chunk[16] = 1;
  view.setUint32(17, crc32(chunk.subarray(4, 17)));
  const output = new Uint8Array(bytes.length + chunk.length);
  output.set(bytes.subarray(0, 33), 0);
  output.set(chunk, 33);
  output.set(bytes.subarray(33), 33 + chunk.length);
  return output;
}

async function makePngBlob() {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  const buffer = await blob.arrayBuffer();
  const png = addPngDpi(new Uint8Array(buffer), EXPORT_DPI);
  return new Blob([png], { type: "image/png" });
}

function safeName(value) {
  return String(value || "印章").replace(/[\\/:*?"<>|]+/g, "_").trim() || "印章";
}

async function downloadPng() {
  try {
    const blob = await makePngBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${safeName(state.companyName)}_${safeName(state.sealType || "印章")}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("已导出透明背景 PNG（508 DPI）");
  } catch (error) {
    showToast("导出失败，请重试");
  }
}

async function copyPng() {
  try {
    if (!navigator.clipboard || !window.ClipboardItem) throw new Error("unsupported");
    const blob = await makePngBlob();
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    showToast("图片已复制到剪贴板");
  } catch (error) {
    showToast("当前浏览器不支持复制图片，请下载 PNG");
  }
}

function bindControls() {
  document.querySelectorAll("input, select").forEach((element) => {
    if (element.id === "shape") {
      element.addEventListener("change", onShapeChange);
      return;
    }
    if (element.id === "preset") {
      element.addEventListener("change", () => applyPreset(element.value));
      return;
    }
    element.addEventListener("input", () => updateStateFromElement(element));
    element.addEventListener("change", () => updateStateFromElement(element));
  });

  document.getElementById("resetPreset").addEventListener("click", () => applyPreset(state.preset));
  document.getElementById("downloadPng").addEventListener("click", downloadPng);
  document.getElementById("copyPng").addEventListener("click", copyPng);
}

function boot() {
  bindControls();
  const preset = populatePresets(DEFAULT_STATE.preset);
  applyPreset(preset);
  syncControls();
  render();
}

boot();
