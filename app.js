import { loadSculta } from "./vendor/sculta/lib/edge.mjs";
import FIGHTER_SCRIPT from "./presets/fighter.js";

const WASM_URL = new URL("./vendor/sculta/wasm/sculta.wasm", import.meta.url);

const PRESETS = {
  fighter: FIGHTER_SCRIPT,
  _legacyFighterDraft: `# 第五代风格双发战斗机：参数化多零件模型
airframe = (0.43, 0.49, 0.54)
airframe_dark = (0.20, 0.24, 0.28)
steel = (0.52, 0.56, 0.60)
glass = (0.06, 0.18, 0.30)
gold = (0.92, 0.67, 0.18)

# 流线型机身与深色雷达罩
fuselage = revolve([
    (0.00, -3.35), (0.32, -3.28), (0.48, -2.75), (0.61, -1.75),
    (0.66, -0.45), (0.62, 0.55), (0.49, 1.55), (0.32, 2.35), (0.00, 2.62)
  ], segs=16)
  | scale(0.72, 1.04, 1.0)
  | rot(0, 90, 0)
  | mat("airframe", color=airframe, metallic=0.58, roughness=0.34)

radome = cone(0.36, 0.012, 1.05, segs=16)
  | rot(0, 90, 0)
  | move(3.02, 0, 0)
  | mat("radome", color=(0.15, 0.18, 0.21), roughness=0.28)

# 座舱与深色座舱框
canopy_base = sphere(0.50, segs=16, rings=10)
  | scale(1.62, 0.62, 0.49)
  | move(1.43, 0, 0.43)
  | mat("canopy_frame", color=(0.09, 0.12, 0.15), metallic=0.52, roughness=0.25)

canopy = sphere(0.46, segs=18, rings=10)
  | scale(1.55, 0.60, 0.53)
  | move(1.48, 0, 0.49)
  | mat("canopy_glass", color=glass, metallic=0.48, roughness=0.10, alpha=0.80, transmission=0.28)

# 主翼：梯形后掠翼，薄翼面与圆角
wing_r = extrude2d([
    (1.72, 0.34), (-1.40, 2.61), (-2.02, 2.46), (-1.12, 0.34)
  ], -0.060, 0.060)
  | bevel(horizontal, 0.040, segs=1)
  | mat("wing_r", color=(0.35, 0.41, 0.47), metallic=0.52, roughness=0.38)
wing_l = wing_r | mirror(y) | mat("wing_l", color=(0.35, 0.41, 0.47), metallic=0.52, roughness=0.38)

# 前缘鸭翼
canard_r = extrude2d([
    (2.00, 0.31), (0.94, 1.13), (0.63, 1.08), (1.15, 0.31)
  ], -0.045, 0.045)
  | bevel(horizontal, 0.032, segs=1)
  | move(0, 0, 0.04)
  | mat("canard_r", color=airframe_dark, metallic=0.58, roughness=0.34)
canard_l = canard_r | mirror(y) | mat("canard_l", color=airframe_dark, metallic=0.58, roughness=0.34)

# 后掠水平尾翼
tail_r = extrude2d([
    (-1.62, 0.34), (-2.72, 1.25), (-3.21, 1.20), (-2.52, 0.34)
  ], -0.050, 0.050)
  | bevel(horizontal, 0.034, segs=1)
  | move(0, 0, 0.02)
  | mat("tailplane_r", color=airframe_dark, metallic=0.56, roughness=0.36)
tail_l = tail_r | mirror(y) | mat("tailplane_l", color=airframe_dark, metallic=0.56, roughness=0.36)

# 外倾双垂尾
fin_r = extrude2d([
    (-1.18, 0.0), (-2.60, 1.13), (-2.94, 1.04), (-2.63, 0.0)
  ], -0.055, 0.055)
  | bevel(horizontal, 0.034, segs=1)
  | rot(90, 0, 0)
  | rot(-18, 0, 0)
  | move(0, 0.39, 0.27)
  | mat("fin_r", color=(0.30, 0.36, 0.42), metallic=0.48, roughness=0.38)
fin_l = fin_r | mirror(y) | mat("fin_l", color=(0.30, 0.36, 0.42), metallic=0.48, roughness=0.38)

# 两侧进气道
intake_r = box(1.35, 0.43, 0.44)
  | bevel(vertical, 0.10, segs=2)
  | move(0.88, 0.61, -0.19)
  | mat("intake_r", color=(0.12, 0.15, 0.18), metallic=0.45, roughness=0.32)
intake_l = intake_r | mirror(y) | mat("intake_l", color=(0.12, 0.15, 0.18), metallic=0.45, roughness=0.32)

# 双发喷口
nozzle_r = pipe(0.255, 0.185, 0.78, segs=14)
  | rot(0, 90, 0)
  | move(-3.22, 0.32, -0.05)
  | mat("nozzle_r", color=steel, metallic=0.88, roughness=0.24)
nozzle_l = nozzle_r | mirror(y) | mat("nozzle_l", color=steel, metallic=0.88, roughness=0.24)

# 翼尖挂载：弹体与金色导引头
missile_r = cyl(0.060, 1.10, segs=10, axis=x)
  | move(-1.72, 2.55, -0.035)
  | mat("missile_r", color=(0.86, 0.88, 0.84), roughness=0.38)
missile_l = missile_r | mirror(y) | mat("missile_l", color=(0.86, 0.88, 0.84), roughness=0.38)
tip_r = cone(0.060, 0.0, 0.25, segs=10)
  | rot(0, 90, 0)
  | move(-1.045, 2.55, -0.035)
  | mat("tip_r", color=gold, metallic=0.75, roughness=0.25)
tip_l = tip_r | mirror(y) | mat("tip_l", color=gold, metallic=0.75, roughness=0.25)`,

  hinge: `# 双色铰链：两个独立零件、倒角、布尔开孔与 PBR 材质
base = box(0.24, 0.16, 0.018, z0=0)
  | bevel(vertical, 0.009, segs=3)
  | cut(cyl(0.007, 0.04), at=[
      (-0.095, -0.059, 0.01),
      (-0.095,  0.059, 0.01),
      ( 0.095, -0.059, 0.01),
      ( 0.095,  0.059, 0.01)
    ])
  | add(box(0.046, 0.018, 0.047), at=[(-0.06, -0.044, 0.034), (-0.06, 0.044, 0.034)])
  | add(cyl(0.009, 0.112, axis=y, at=(-0.06, 0, 0.05)))
  | mat("slate", color=(0.17, 0.29, 0.42), metallic=0.65, roughness=0.31)

arm = box(0.148, 0.054, 0.018, at=(0.012, 0, 0.05))
  | bevel(vertical, 0.008, segs=3)
  | add(cyl(0.018, 0.058, axis=y, at=(-0.06, 0, 0.05)))
  | cut(cyl(0.011, 0.08, axis=y, at=(-0.06, 0, 0.05)))
  | cut(cyl(0.009, 0.04), at=[(0.010, 0, 0.05), (0.057, 0, 0.05)])
  | mat("copper", color=(0.87, 0.46, 0.19), metallic=0.58, roughness=0.32)`,

  gear: `# 黄铜直齿轮：渐开线齿形、轴孔与程序化参数
units("mm")
gear_24 = gear(24, module=2.0, h=8.0, bore=6.0, z0=0)
  | mat("brass", color=(0.84, 0.62, 0.22), metallic=0.9, roughness=0.25)`,

  flange: `# 参数化安装法兰：倒角、中心孔与四角螺栓孔
units("mm")
flange = box(80, 40, 8, z0=0)
  | bevel(vertical, 2.5)
  | cut(cyl(10, 12, z0=-2))
  | cut(cyl(4, 12, z0=-2), at=[
      (-28,  12, 0),
      ( 28,  12, 0),
      (-28, -12, 0),
      ( 28, -12, 0)
    ])
  | mat("steel", color=(0.55, 0.68, 0.85), metallic=0.9, roughness=0.25)`,

  enclosure: `# 多零件场景：抽壳外壳、橙色上盖与安装支架
base = box(0.080, 0.050, 0.024, at=(-0.045, 0, 0), z0=0)
  | bevel(vertical, 0.004, segs=2)
  | shell(0.003, open_top=true)
  | mat("enclosure_dark", color=(0.18, 0.20, 0.24))

lid = box(0.080, 0.050, 0.005, at=(0.045, 0, 0), z0=0)
  | bevel(vertical, 0.004, segs=2)
  | mat("lid_orange", color=(0.92, 0.42, 0.12))

bracket = box(0.060, 0.040, 0.006, z0=0)
  | add(box(0.060, 0.006, 0.030, at=(0, -0.017, 0), z0=0.004))
  | add(box(0.006, 0.024, 0.020, at=(0, -0.005, 0), z0=0.004))
  | cut(cyl(0.0022, 0.020, at=[
      (-0.022,  0.010, 0),
      ( 0.022,  0.010, 0),
      (-0.022, -0.004, 0),
      ( 0.022, -0.004, 0)
    ]))
  | cut(cyl(0.005, 0.020, axis=y, at=(0, -0.017, 0.020)))
  | mat("petg_black", color=(0.15, 0.15, 0.17))`,
};

const elements = {
  editor: document.querySelector("#codeEditor"),
  runButton: document.querySelector("#runButton"),
  resetButton: document.querySelector("#resetButton"),
  viewSelect: document.querySelector("#viewSelect"),
  sizeSelect: document.querySelector("#sizeSelect"),
  previewStage: document.querySelector("#previewStage"),
  previewImage: document.querySelector("#previewImage"),
  previewPlaceholder: document.querySelector("#previewPlaceholder"),
  previewBadge: document.querySelector("#previewBadge"),
  engineDot: document.querySelector("#engineDot"),
  engineStatus: document.querySelector("#engineStatus"),
  runState: document.querySelector("#runState"),
  diagnostics: document.querySelector("#diagnostics"),
  stats: {
    parts: document.querySelector("#statParts"),
    vertices: document.querySelector("#statVertices"),
    faces: document.querySelector("#statFaces"),
    watertight: document.querySelector("#statWatertight"),
    assembly: document.querySelector("#statAssembly"),
    nonManifold: document.querySelector("#statNonManifold"),
    elapsed: document.querySelector("#statElapsed"),
  },
  presets: [...document.querySelectorAll(".preset")],
  downloadButtons: [...document.querySelectorAll(".download-button")],
};

let engine = null;
let session = null;
let currentObs = null;
let currentPartCount = 0;
let currentPreset = "fighter";
let currentPreviewBytes = null;
let currentPreviewUrl = null;
let busy = false;

const integer = new Intl.NumberFormat("zh-CN");

function setRunState(text, kind = "") {
  elements.runState.textContent = text;
  elements.runState.className = `run-state ${kind}`.trim();
}

function setBusy(value) {
  busy = value;
  elements.runButton.disabled = value;
  elements.runButton.lastChild.textContent = value ? " 正在计算…" : " 运行并预览";
  elements.downloadButtons.forEach((button) => {
    button.disabled = value || !session;
  });
}

function updateStats(obs, lint) {
  const parts = Object.values(obs.parts ?? {});
  const totalVertices = parts.reduce((sum, part) => sum + (part.verts ?? 0), 0);
  const totalFaces = parts.reduce((sum, part) => sum + (part.faces ?? 0), 0);
  const nonManifold = parts.reduce(
    (sum, part) => sum + (part.non_manifold_edges ?? 0),
    0,
  );
  const watertight = parts.length > 0 && parts.every((part) => part.watertight);

  elements.stats.parts.textContent = integer.format(parts.length);
  elements.stats.vertices.textContent = integer.format(totalVertices);
  elements.stats.faces.textContent = integer.format(totalFaces);
  elements.stats.watertight.textContent = watertight ? "通过" : "未通过";
  elements.stats.watertight.className = watertight ? "good" : "";
  const assemblyClean = lint?.clean === true;
  const findingCount = lint?.findings?.length ?? 0;
  elements.stats.assembly.textContent = assemblyClean ? "无穿模" : `${findingCount} 项`;
  elements.stats.assembly.className = assemblyClean ? "good" : "";
  elements.stats.nonManifold.textContent = integer.format(nonManifold);
  elements.stats.nonManifold.className = nonManifold === 0 ? "good" : "";
  elements.stats.elapsed.textContent = `${Number(obs.elapsed_ms ?? 0).toFixed(1)} ms`;
}

function setPreview(pngBytes, label) {
  if (!(pngBytes instanceof Uint8Array) || pngBytes.length === 0) {
    throw new Error("引擎没有返回预览图。");
  }
  if (currentPreviewUrl) URL.revokeObjectURL(currentPreviewUrl);
  currentPreviewBytes = pngBytes;
  currentPreviewUrl = URL.createObjectURL(
    new Blob([pngBytes], { type: "image/png" }),
  );
  elements.previewImage.src = currentPreviewUrl;
  elements.previewImage.hidden = false;
  elements.previewPlaceholder.hidden = true;
  elements.previewBadge.hidden = false;
  elements.previewBadge.textContent = label;
}

function scenePngBytes(size, view) {
  if (currentPartCount > 1) {
    return session.exportScenePngBytes(size, view);
  }
  return session.exportViewPngBytes({
    size,
    view,
    scene: false,
    labels: true,
    transparent: false,
  });
}

function renderCurrentPreview() {
  if (!session) return;
  const size = Number(elements.sizeSelect.value);
  const view = elements.viewSelect.value;
  const pngBytes = scenePngBytes(size, view);
  setPreview(
    pngBytes,
    `${view.toUpperCase()} · ${size}px · ${currentPartCount} PART${currentPartCount > 1 ? "S" : ""}`,
  );
}

async function runCurrentScript() {
  if (!engine || busy) return;
  setBusy(true);
  setRunState("计算中…");

  await new Promise((resolve) => requestAnimationFrame(() => resolve()));

  let nextSession = null;
  try {
    nextSession = engine.createSession();
    const obs = nextSession.eval(elements.editor.value, { strict: true });
    if (!obs.ok) throw new Error(obs.text || "Sculta 脚本未通过。");
    const lint = nextSession.lint();

    if (session) session.free();
    session = nextSession;
    nextSession = null;
    currentObs = obs;
    currentPartCount = Object.keys(obs.parts ?? {}).length;

    updateStats(obs, lint);
    renderCurrentPreview();

    const warnings = obs.warnings?.length
      ? `\n\n警告：\n${obs.warnings.map((warning) => `- ${warning}`).join("\n")}`
      : "";
    const lintSummary = lint.clean
      ? "装配检查：PASS — 无穿模、无悬浮壳体"
      : `装配检查：${lint.findings.length} 项警告\n${lint.text}`;
    elements.diagnostics.textContent = `${obs.text}\n\n${lintSummary}${warnings}`;
    setRunState("运行成功", "success");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    elements.diagnostics.textContent =
      `运行失败：\n${message}\n\n事务已自动回滚，上一次成功结果保持不变。`;
    setRunState("运行失败", "error");
  } finally {
    if (nextSession) nextSession.free();
    setBusy(false);
  }
}

function bytesForExport(format) {
  if (!session) throw new Error("请先成功运行一次脚本。");
  const size = Number(elements.sizeSelect.value);
  const view = elements.viewSelect.value;

  if (format === "png") {
    return scenePngBytes(size, view);
  }

  if (currentPartCount > 1) {
    if (format === "svg") {
      return new TextEncoder().encode(session.exportSceneSvg());
    }
    return session.exportSceneBytes(format);
  }
  return session.exportBytes(format, { size, view });
}

function downloadBytes(bytes, format) {
  const mimeTypes = {
    glb: "model/gltf-binary",
    stl: "model/stl",
    "3mf": "model/3mf",
    step: "model/step",
    svg: "image/svg+xml",
    png: "image/png",
  };
  const blob = new Blob([bytes], {
    type: mimeTypes[format] || "application/octet-stream",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sculta-${currentPreset}.${format}`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function handleDownload(format) {
  if (!session || busy) return;
  const button = elements.downloadButtons.find(
    (candidate) => candidate.dataset.format === format,
  );
  const originalText = button.textContent;
  button.textContent = "…";
  button.disabled = true;
  await new Promise((resolve) => requestAnimationFrame(() => resolve()));

  try {
    const bytes = bytesForExport(format);
    downloadBytes(bytes, format);
    setRunState(`已导出 ${format.toUpperCase()}`);
  } catch (error) {
    elements.diagnostics.textContent =
      `导出 ${format.toUpperCase()} 失败：\n${error instanceof Error ? error.message : String(error)}`;
    setRunState("导出失败", "error");
  } finally {
    button.textContent = originalText;
    button.disabled = false;
  }
}

function applyPreset(name) {
  currentPreset = name;
  elements.editor.value = PRESETS[name];
  elements.presets.forEach((button) => {
    button.classList.toggle("active", button.dataset.preset === name);
  });
}

async function init() {
  applyPreset("fighter");

  elements.presets.forEach((button) => {
    button.addEventListener("click", async () => {
      applyPreset(button.dataset.preset);
      await runCurrentScript();
    });
  });
  elements.resetButton.addEventListener("click", async () => {
    applyPreset(currentPreset);
    await runCurrentScript();
  });
  elements.runButton.addEventListener("click", runCurrentScript);
  elements.editor.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runCurrentScript();
    }
  });
  elements.viewSelect.addEventListener("change", () => {
    if (!session || busy) return;
    try {
      renderCurrentPreview();
    } catch (error) {
      elements.diagnostics.textContent = `预览失败：${error.message}`;
      setRunState("预览失败", "error");
    }
  });
  elements.sizeSelect.addEventListener("change", () => {
    if (!session || busy) return;
    try {
      renderCurrentPreview();
    } catch (error) {
      elements.diagnostics.textContent = `预览失败：${error.message}`;
      setRunState("预览失败", "error");
    }
  });
  elements.downloadButtons.forEach((button) => {
    button.addEventListener("click", () => handleDownload(button.dataset.format));
  });

  try {
    engine = await loadSculta(WASM_URL);
    elements.engineDot.className = "status-dot ready";
    elements.engineStatus.textContent = "WASM 引擎已就绪 · 本地运行";
    await runCurrentScript();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    elements.engineDot.className = "status-dot error";
    elements.engineStatus.textContent = "WASM 加载失败";
    elements.diagnostics.textContent = `无法加载 Sculta WASM：\n${message}`;
    setRunState("引擎不可用", "error");
  }
}

init();
