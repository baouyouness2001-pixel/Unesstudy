/* ==========================================================================
   scene3d.js — خلفية ثلاثية الأبعاد لموقع Unesstudy
   محيط من الماء (Shader GLSL) + أشكال زجاجية بألوان الشعار:
   كحلي #16265B / أحمر #E02027 / أصفر #F5B301
   لا تعدّل أي منطق موجود — طبقة بصرية فقط، تعمل مع الوضعين الفاتح والداكن.
   المكتبة: three.js (رخصة MIT) — ملف محلي في vendor/three/
   ========================================================================== */

import * as THREE from '../vendor/three/three.module.js';

(function initScene3D() {
  'use strict';
  if (window.__UNES_3D__) return;
  window.__UNES_3D__ = true;

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- حقن ملف التنسيق ---------- */
  if (!document.querySelector('link[data-unes3d]')) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'css/scene3d.css';
    link.setAttribute('data-unes3d', '1');
    document.head.appendChild(link);
  }

  /* ---------- العناصر ---------- */
  var canvas = document.createElement('canvas');
  canvas.id = 'bg3d';
  document.body.prepend(canvas);

  var veil = document.createElement('div');
  veil.className = 's3d-veil';
  canvas.after(veil);

  var renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 760 ? 1.5 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a1030, 0.03);

  var camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 220);
  camera.position.set(0, 3.0, 13);

  /* ---------- بيئة انعكاسات بسيطة (PMREM) ---------- */
  var pmrem = new THREE.PMREMGenerator(renderer);
  var envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060a18);
  function envLight(color, x, y, z, s) {
    var m = new THREE.Mesh(
      new THREE.SphereGeometry(s, 16, 16),
      new THREE.MeshBasicMaterial({ color: color })
    );
    m.position.set(x, y, z);
    envScene.add(m);
  }
  envLight(0xfff2c0, 6, 9, 2, 3.2);     // شمس دافئة
  envLight(0x9db4ff, -8, 4, -4, 2.6);   // انعكاس أزرق
  envLight(0xffb0a0, 0, -6, -6, 2.2);   // أرضية حمراء خفيفة
  envLight(0xf5b301, 2, 7, -9, 1.6);    // لمسة ذهبية
  scene.environment = pmrem.fromScene(envScene, 0.035).texture;

  /* ---------- إضاءة ---------- */
  var sun = new THREE.DirectionalLight(0xffe9b0, 2.0);
  sun.position.set(6, 11, 4);
  scene.add(sun);
  var fill = new THREE.DirectionalLight(0x5f7dff, 1.0);
  fill.position.set(-8, 3, -6);
  scene.add(fill);
  scene.add(new THREE.HemisphereLight(0x9db4ff, 0x060a18, 0.5));

  /* ============================================================
     الماء — دواليك موجات + فرينيل + بريق ذهبي + تموج عند اللمس
     ============================================================ */
  var uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color(0x0a1633) },
    uShallow: { value: new THREE.Color(0x1e3a8a) },
    uSky: { value: new THREE.Color(0x9db4ff) },
    uSunDir: { value: new THREE.Vector3(0.4, 0.75, 0.3).normalize() },
    uFog: { value: new THREE.Color(0x0a1030) },
    uRipple: { value: new THREE.Vector4(0, 0, -100, 0) }, // x, z, زمن البدء
  };

  var segments = window.innerWidth < 760 ? 110 : 170;
  var waterMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec4 uRipple;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vCrest;
      varying float vRip;

      float wave(vec2 p, vec2 dir, float freq, float speed, float amp) {
        return amp * sin(dot(p, dir) * freq + uTime * speed);
      }

      void main() {
        vec3 pos = position;
        vec2 p = pos.xz;
        vec2 d1 = normalize(vec2( 1.0,  0.3));
        vec2 d2 = normalize(vec2(-0.7, 1.0));
        vec2 d3 = normalize(vec2( 0.4, -0.8));
        vec2 d4 = normalize(vec2(-0.2, -0.4));

        float h  = wave(p, d1, 0.20, 1.0, 0.34);
        h       += wave(p, d2, 0.34, 1.5, 0.20);
        h       += wave(p, d3, 0.65, 2.1, 0.10);
        h       += wave(p, d4, 1.30, 2.8, 0.05);

        // تموج عند اللمس
        float age = uTime - uRipple.z;
        float dR = length(p - uRipple.xy);
        float rip = 0.30 * sin(16.0 * dR - 9.0 * age) * exp(-dR * 0.9 - age * 1.1) * step(0.0, age);
        h += rip;
        vRip = abs(rip) * 2.5;

        float dx = 0.34 * 0.20 * d1.x * cos(dot(p, d1) * 0.20 + uTime * 1.0);
        float dz = 0.34 * 0.20 * d1.y * cos(dot(p, d1) * 0.20 + uTime * 1.0);
        dx += 0.20 * 0.34 * d2.x * cos(dot(p, d2) * 0.34 + uTime * 1.5);
        dz += 0.20 * 0.34 * d2.y * cos(dot(p, d2) * 0.34 + uTime * 1.5);
        dx += 0.10 * 0.65 * d3.x * cos(dot(p, d3) * 0.65 + uTime * 2.1);
        dz += 0.10 * 0.65 * d3.y * cos(dot(p, d3) * 0.65 + uTime * 2.1);
        dx += 0.05 * 1.30 * d4.x * cos(dot(p, d4) * 1.30 + uTime * 2.8);
        dz += 0.05 * 1.30 * d4.y * cos(dot(p, d4) * 1.30 + uTime * 2.8);

        pos.y += h;
        vCrest = h;
        vec4 world = modelMatrix * vec4(pos, 1.0);
        vWorldPos = world.xyz;
        vNormal = normalize(vec3(-dx, 1.0, -dz));
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform vec3 uSunDir;
      uniform vec3 uFog;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vCrest;
      varying float vRip;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);

        float micro = sin(vWorldPos.x * 2.6 + vWorldPos.z * 2.0) * 0.03
                    + sin(vWorldPos.x * 5.5 - vWorldPos.z * 4.3) * 0.017;
        N = normalize(N + vec3(micro, 0.0, micro));

        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 col = mix(uDeep, uShallow, clamp(fresnel * 0.9 + vCrest * 0.4, 0.0, 1.0));
        col = mix(col, uSky, fresnel * 0.5);

        // بريق ذهبي (لون الشعار)
        vec3 R = reflect(-V, N);
        float spec = pow(max(dot(R, uSunDir), 0.0), 110.0);
        col += vec3(1.0, 0.85, 0.45) * spec * 2.0;
        float glint = pow(max(dot(R, uSunDir), 0.0), 650.0);
        col += vec3(1.0, 0.9, 0.55) * glint * 2.6;

        float foam = smoothstep(0.45, 0.9, vCrest) * 0.08;
        col = mix(col, vec3(0.8, 0.88, 1.0), foam);

        // أثر اللمس
        col += vec3(1.0, 0.85, 0.5) * vRip * 0.12;

        float dist = length(cameraPosition - vWorldPos);
        float fogF = 1.0 - exp(-dist * 0.032);
        col = mix(col, uFog, clamp(fogF, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  var water = new THREE.Mesh(new THREE.PlaneGeometry(240, 240, segments, segments), waterMat);
  water.rotation.x = -Math.PI / 2;
  scene.add(water);

  /* ============================================================
     أشكال زجاجية عائمة — كحلي / أحمر / ذهبي
     ============================================================ */
  function glassMat(color) {
    return new THREE.MeshPhysicalMaterial({
      color: color,
      metalness: 0,
      roughness: 0.07,
      transmission: 1,
      thickness: 1.2,
      ior: 1.42,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
      transparent: true,
    });
  }

  var shapes = [];
  function addShape(geometry, material, position, speed) {
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.userData = { base: mesh.position.clone(), speed: speed, seed: Math.random() * 10 };
    shapes.push(mesh);
    scene.add(mesh);
  }

  addShape(new THREE.IcosahedronGeometry(1.15, 1), glassMat(0xf5c93e), [-5.2, 3.4, -4], 0.26);   // ذهبي
  addShape(new THREE.TorusGeometry(1.35, 0.4, 40, 90), glassMat(0xff7d82), [5.0, 3.8, -8], 0.2); // أحمر
  addShape(new THREE.SphereGeometry(0.8, 40, 40), glassMat(0x9fb2ff), [3.4, 1.8, 1.5], 0.3);     // كحلي
  addShape(new THREE.OctahedronGeometry(0.85, 0), glassMat(0xc9d6ff), [-2.6, 1.4, 0.5], 0.34);   // فاتح

  /* ---------- جزيئات ذهبية ---------- */
  var COUNT = window.innerWidth < 760 ? 260 : 560;
  var positions = new Float32Array(COUNT * 3);
  for (var i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 55;
    positions[i * 3 + 1] = Math.random() * 20 - 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 55;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0xffd97a,
    size: 0.055,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  }));
  scene.add(particles);

  /* ============================================================
     الكاميرا — انجراف هادئ + بارالاكس + دفعة خفيفة مع التمرير
     ============================================================ */
  var pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', function (e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  var raycaster = new THREE.Raycaster();
  var plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var hit = new THREE.Vector3();
  var ndc = new THREE.Vector2();

  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('input, button, a, textarea, select, [contenteditable]')) return;
    ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) {
      uniforms.uRipple.value.set(hit.x, hit.z, clock.elapsedTime, 0);
    }
  }, { passive: true });

  var scrollP = 0;
  window.addEventListener('scroll', function () {
    var max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scrollP = Math.min(window.scrollY / max, 1);
  }, { passive: true });

  /* ============================================================
     حلقة العرض
     ============================================================ */
  var clock = new THREE.Clock();
  var paused = false;
  var camTarget = new THREE.Vector3();
  var lookTarget = new THREE.Vector3(0, 1.2, -2);
  var currentLook = lookTarget.clone();
  var currentFov = 48;

  function render() {
    var t = clock.elapsedTime;

    // انجراف هادئ + بارالاكس + دفعة خفيفة مع التمرير
    camTarget.set(
      Math.sin(t * 0.11) * 0.7 + pointer.x * (prefersReduced ? 0 : 0.7),
      3.0 + Math.sin(t * 0.16) * 0.25 - pointer.y * (prefersReduced ? 0 : 0.4) + scrollP * 1.6,
      13 - scrollP * 3.2
    );
    camera.position.lerp(camTarget, 0.05);
    lookTarget.set(pointer.x * 0.4, 1.2 - pointer.y * 0.3, -2);
    currentLook.lerp(lookTarget, 0.05);
    camera.lookAt(currentLook);
    currentFov += ((48 + scrollP * 4) - currentFov) * 0.05;
    camera.fov = currentFov;
    camera.updateProjectionMatrix();

    uniforms.uTime.value = t;

    for (var i = 0; i < shapes.length; i++) {
      var m = shapes[i];
      var u = m.userData;
      m.position.y = u.base.y + Math.sin(t * u.speed + u.seed) * 0.4;
      m.position.x = u.base.x + Math.cos(t * u.speed * 0.6 + u.seed) * 0.28;
      m.rotation.x += 0.0035;
      m.rotation.y += 0.005;
    }

    particles.rotation.y = t * 0.011;
    particles.position.y = Math.sin(t * 0.22) * 0.35;

    renderer.render(scene, camera);
  }

  function loop() {
    if (!paused) render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  if (prefersReduced) {
    // إطار ثابت واحد بدون حركة
    render();
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) clock.stop();
    else clock.start();
  });

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* حركة دخول الصفحة */
  window.requestAnimationFrame(function () {
    document.body.classList.add('s3d-ready');
  });
})();
