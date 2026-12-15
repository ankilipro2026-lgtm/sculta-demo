const viewer = document.querySelector("#eagleViewer");
const loader = document.querySelector("#viewerLoader");
const rotateButton = document.querySelector("#rotateButton");
const exposureSlider = document.querySelector("#exposureSlider");
const exposureValue = document.querySelector("#exposureValue");
const cameraButtons = [...document.querySelectorAll("[data-camera]")];

const CAMERAS = {
  hero: { orbit: "62deg 68deg 112%", fov: "31deg", target: "0m 0m 0m" },
  top: { orbit: "0deg 12deg 135%", fov: "30deg", target: "0m 0m 0m" },
  side: { orbit: "90deg 72deg 120%", fov: "31deg", target: "0m 0m 0m" },
  rear: { orbit: "0deg 72deg 115%", fov: "31deg", target: "0m 0m 0m" },
  front: { orbit: "180deg 76deg 112%", fov: "31deg", target: "0m 0m 0m" },
};

function setActiveCamera(name) {
  const camera = CAMERAS[name];
  if (!camera) return;
  viewer.cameraOrbit = camera.orbit;
  viewer.fieldOfView = camera.fov;
  viewer.cameraTarget = camera.target;
  viewer.jumpCameraToGoal();
  cameraButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.camera === name);
  });
}

viewer.addEventListener("load", () => {
  loader.classList.add("hidden");
  document.body.dataset.modelReady = "true";
});

viewer.addEventListener("error", (event) => {
  loader.classList.remove("hidden");
  loader.innerHTML = `
    <strong>模型加载失败</strong>
    <small>${event.detail?.sourceError?.message ?? "请刷新页面重试"}</small>
  `;
});

cameraButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveCamera(button.dataset.camera);
  });
});

rotateButton.addEventListener("click", () => {
  const enabled = !viewer.autoRotate;
  viewer.autoRotate = enabled;
  rotateButton.classList.toggle("active", enabled);
  rotateButton.setAttribute("aria-pressed", String(enabled));
});

exposureSlider.addEventListener("input", () => {
  const value = Number(exposureSlider.value);
  viewer.exposure = value;
  exposureValue.textContent = value.toFixed(2);
});
