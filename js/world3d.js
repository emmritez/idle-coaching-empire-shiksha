import * as THREE from "../vendor/three.module.js";

let initialized = false;

export function initWorld3D() {
  if (initialized) return;

  const container = document.getElementById("world3d");
  if (!container) return;

  initialized = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xb9d9ef);

  const camera = new THREE.OrthographicCamera(
    -10, 10, 7, -7, 0.1, 100
  );

  camera.position.set(15, 17, 15);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.5)
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setSize(container.clientWidth, container.clientHeight);

  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const ambient = new THREE.HemisphereLight(
    0xffffff, 0x637b52, 2
  );
  scene.add(ambient);

  const sunlight = new THREE.DirectionalLight(
    0xffffff, 2.5
  );
  sunlight.position.set(10, 18, 12);
  sunlight.castShadow = true;
  scene.add(sunlight);

  function box(w, h, d, color, x, y, z) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    const material = new THREE.MeshStandardMaterial({ color });
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);
    return mesh;
  }

  // Ground
  box(22, 0.3, 18, 0x659b54, 0, -0.2, 0);

  // Campus plot
  box(15, 0.12, 12, 0xd9d1b8, 0, 0, 0);

  // Front pathway
  box(2.2, 0.08, 6, 0xb9b5a8, 0, 0.1, 7);

  // Main building walls
  box(8, 3.2, 6, 0xf1d5a6, 0, 1.7, -1);

  // Roof
  box(8.5, 0.35, 6.5, 0x9b4435, 0, 3.5, -1);

  // Front entrance
  box(1.3, 2.2, 0.12, 0x70452d, 0, 1.2, 2.08);

  // Windows
  for (const x of [-2.8, -1.5, 1.5, 2.8]) {
    box(0.85, 1.05, 0.12, 0x6eb6d8, x, 2, 2.09);
    box(0.9, 0.08, 0.15, 0xffffff, x, 2, 2.18);
  }

  // SHIKSHA signboard
  box(3.6, 0.65, 0.18, 0x173c65, 0, 3, 2.2);

  // Signboard lettering
  function makeText(message, size, color) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(message, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true
    });

    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.3, 0.55),
      material
    );

    mesh.position.set(0, 3, 2.31);
    scene.add(mesh);
  }

  makeText("SHIKSHA", 76, "#ffffff");

  // Trees
  function tree(x, z) {
    box(0.25, 1.1, 0.25, 0x70452d, x, 0.65, z);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x267b3e })
    );

    crown.position.set(x, 1.7, z);
    crown.castShadow = true;
    scene.add(crown);
  }

  tree(-7, -4);
  tree(-7, 3);
  tree(7, -4);
  tree(7, 3);
  tree(-5, 5);
  tree(5, 5);

  // Garden plants
  for (let i = 0; i < 5; i++) {
    const flower = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd34e })
    );

    flower.position.set(-4 + i * 2, 0.35, 4.5);
    scene.add(flower);
  }

  // Initial rendering
  renderer.render(scene, camera);

  // Responsive resizing
  function resizeWorld() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    const aspect = width / height;
    const viewHeight = 14;

    camera.left = -viewHeight * aspect / 2;
    camera.right = viewHeight * aspect / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;

    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderer.render(scene, camera);
  }

  window.addEventListener("resize", resizeWorld);
  resizeWorld();
}