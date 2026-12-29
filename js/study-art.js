function sculpture() {
  const canvas = document.querySelector(".study-art canvas");
  if (!window.THREE || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 50);
  camera.position.z = 10;
  const group = new THREE.Group();
  scene.add(group);
  const geo = new THREE.TorusKnotGeometry(1.45, 0.54, 540, 72, 2, 3);
  geo.center();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x1845fa,
    roughness: 0.31,
    metalness: 0.18,
  });
  const knot = new THREE.Mesh(geo, mat);
  group.add(knot);
  const ridges = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.542, 0.011, 6, 72),
    new THREE.MeshStandardMaterial({
      color: 0x547cff,
      roughness: 0.27,
      metalness: 0.25,
    }),
    180,
  );
  const points = geo.attributes.position;
  const center = (i) =>
    new THREE.Vector3()
      .fromBufferAttribute(points, i * 73)
      .lerp(new THREE.Vector3().fromBufferAttribute(points, i * 73 + 36), 0.5);
  const temp = new THREE.Object3D();
  for (let i = 0; i < 180; i++) {
    temp.position.copy(center(3 * i));
    temp.lookAt(center(3 * i + 1));
    temp.updateMatrix();
    ridges.setMatrixAt(i, temp.matrix);
  }
  group.add(ridges);
  scene.add(new THREE.HemisphereLight(0xf5faff, 0x858dff, 1.45));
  function light(x, y, z, p) {
    const l = new THREE.DirectionalLight(0xffffff, p);
    l.position.set(x, y, z);
    scene.add(l);
  }
  light(-4, 6, 3, 3.4);
  light(2, 3, -3, 4);
  light(4, -2, 2, 1.1);
  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(3.38, 0.006, 6, 240),
    new THREE.MeshBasicMaterial({ color: 0x7783ac }),
  );
  orbit.rotation.order = "ZXY";
  orbit.rotation.set(1.26, 0, 0.38);
  scene.add(orbit);
  function ball(x, y, z, r, color) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(r, 48, 32),
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.21,
        metalness: 0.15,
      }),
    );
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  const orange = ball(2.79, 1.43, 1.6, 0.33, 0xff670e);
  ball(-2.93, -1.26, 1, 0.17, 0x2950fc);
  let targetX = 0,
    targetY = 0,
    x = 0,
    y = 0;

  canvas.onpointermove = (e) => {
    const box = canvas.getBoundingClientRect();
    targetX = ((e.clientX - box.left) / box.width - 0.5) * 1.35;
    targetY = ((e.clientY - box.top) / box.height - 0.5) * 0.9;
  };
  canvas.onpointerleave = canvas.onpointerup = () => {
    targetX = targetY = 0;
  };
  function size() {
    if (!canvas.clientHeight) return;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const h = Math.max(3.07, 3.65 / aspect);
    camera.left = -h * aspect;
    camera.right = h * aspect;
    camera.top = h;
    camera.bottom = -h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    draw(0);
  }
  function draw(time) {
    x += (targetX - x) * 0.065;
    y += (targetY - y) * 0.065;
    group.rotation.set(
      0.29 + y,
      -0.24 + x + 0.14 * Math.sin(time),
      0.55 + 0.09 * Math.sin(time * 0.7),
    );
    group.position.y = 0.08 * Math.sin(time * 1.6);
    orange.position.y = 1.43 + 0.09 * Math.sin(time * 2);
    renderer.render(scene, camera);
    document.querySelector(".study-art img").hidden = true;
  }
  size();
  canvas.addEventListener("webglcontextlost", () => {
    document.querySelector(".study-art img").hidden = false;
  });
  new ResizeObserver(size).observe(canvas.parentNode);
  let visible = true;
  new IntersectionObserver(
    (entries) => (visible = entries[0].isIntersecting),
  ).observe(canvas);
  let lastFrame = 0;
  renderer.setAnimationLoop((t) => {
    if (!visible || document.hidden || t - lastFrame < 1000 / 45) return;
    lastFrame = t;
    draw(t * 0.00046);
  });
}


const artwork = document.querySelector(".study-art");
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting || document.querySelector(".unes-maintenance")) return;
  observer.disconnect();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const library = document.createElement("script");
  library.src = "vendor/study/three.min.js";
  library.onload = sculpture;
  document.head.appendChild(library);
});
observer.observe(artwork);
