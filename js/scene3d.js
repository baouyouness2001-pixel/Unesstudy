/* ==========================================================================
   scene3d.js — خلفية ثلاثية الأبعاد لموقع Unesstudy (بدون أي مكتبة خارجية)
   محيط من الماء (Shader GLSL) + أشكال زجاجية بألوان الشعار:
   كحلي #16265B / أحمر #E02027 / أصفر #F5B301
   لا تعدّل أي منطق موجود — طبقة بصرية فقط، تعمل مع الوضعين الفاتح والداكن.
   WebGL خام — لا يعتمد على أي ملف في vendor/، يعمل دون اتصال بالإنترنت.
   ========================================================================== */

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

  var gl = canvas.getContext('webgl2', { antialias: true, alpha: true }) ||
           canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) { canvas.remove(); veil.remove(); return; }

  /* ============================================================
     أدوات مصفوفات صغيرة (بدون مكتبات)
     ============================================================ */
  function mat4Identity() { return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); }
  function mat4Perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0]);
  }
  function mat4LookAt(eye, center, up) {
    var z = norm3(sub3(eye, center));
    var x = norm3(cross3(up, z));
    var y = cross3(z, x);
    return new Float32Array([
      x[0], y[0], z[0], 0,
      x[1], y[1], z[1], 0,
      x[2], y[2], z[2], 0,
      -dot3(x, eye), -dot3(y, eye), -dot3(z, eye), 1]);
  }
  function mat4Mul(a, b) {
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function mat4TranslateRot(x, y, z, rx, ry, s) {
    var cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
    // R = RotX * RotY (ترتيب تقريبي يكفي للأشكال العائمة) + مقياس
    return new Float32Array([
      cy * s,       sx * sy * s,  -cx * sy * s,  0,
      0,            cx * s,       sx * s,        0,
      sy * s,      -sx * cy * s,  cx * cy * s,   0,
      x,            y,            z,             1]);
  }
  function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm3(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  /* ============================================================
     هندسات الأشكال (Icosahedron / Torus / Sphere / Octahedron)
     ============================================================ */
  function buildGeometry(positions, normals, indices) {
    return { pos: new Float32Array(positions), nor: new Float32Array(normals),
             idx: new Uint16Array(indices), count: indices.length };
  }
  function icosahedron(subdiv) {
    var t = (1 + Math.sqrt(5)) / 2;
    var base = [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
    var faces = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
                 [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    var verts = base.map(norm3);
    var pos = [], nor = [], idx = [], map = {}, next = 0;
    function mid(a, b) {
      var k = a < b ? a + '_' + b : b + '_' + a;
      if (map[k] !== undefined) return map[k];
      var m = norm3([(verts[a][0] + verts[b][0]) / 2, (verts[a][1] + verts[b][1]) / 2, (verts[a][2] + verts[b][2]) / 2]);
      verts.push(m); map[k] = verts.length - 1; return map[k];
    }
    for (var s = 0; s < subdiv; s++) {
      var nf = [];
      for (var f = 0; f < faces.length; f++) {
        var v = faces[f];
        var a = mid(v[0], v[1]), b = mid(v[1], v[2]), c = mid(v[2], v[0]);
        nf.push([v[0], a, c], [v[1], b, a], [v[2], c, b], [a, b, c]);
      }
      faces = nf;
    }
    for (var i = 0; i < faces.length; i++) {
      var tri = faces[i];
      for (var j = 0; j < 3; j++) {
        var vi = tri[j];
        pos.push(verts[vi][0], verts[vi][1], verts[vi][2]);
        nor.push(verts[vi][0], verts[vi][1], verts[vi][2]);
        idx.push(next++);
      }
    }
    return buildGeometry(pos, nor, idx);
  }
  function octahedron() {
    var v = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    var f = [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];
    var pos = [], nor = [], idx = [], n = 0;
    for (var i = 0; i < f.length; i++) {
      var a = v[f[i][0]], b = v[f[i][1]], c = v[f[i][2]];
      var fn = norm3(cross3(sub3(b, a), sub3(c, a)));
      [a, b, c].forEach(function (p) { pos.push(p[0], p[1], p[2]); nor.push(fn[0], fn[1], fn[2]); idx.push(n++); });
    }
    return buildGeometry(pos, nor, idx);
  }
  function sphere(r, seg) {
    var pos = [], nor = [], idx = [], n = 0;
    for (var y = 0; y <= seg; y++) {
      var v = y / seg, phi = v * Math.PI;
      for (var x = 0; x <= seg; x++) {
        var u = x / seg, th = u * Math.PI * 2;
        var nx = Math.sin(phi) * Math.cos(th), ny = Math.cos(phi), nz = Math.sin(phi) * Math.sin(th);
        pos.push(r * nx, r * ny, r * nz); nor.push(nx, ny, nz); idx.push(n++);
      }
    }
    var grid = seg + 1, out = [];
    for (var yy = 0; yy < seg; yy++) for (var xx = 0; xx < seg; xx++) {
      var a = yy * grid + xx, b = a + grid;
      out.push(a, b, a + 1, b, b + 1, a + 1);
    }
    return buildGeometry(pos, nor, out);
  }
  function torus(R, r, segU, segV) {
    var pos = [], nor = [], idx = [], n = 0;
    for (var i = 0; i <= segU; i++) {
      var u = i / segU * Math.PI * 2, cu = Math.cos(u), su = Math.sin(u);
      for (var j = 0; j <= segV; j++) {
        var v = j / segV * Math.PI * 2, cv = Math.cos(v), sv = Math.sin(v);
        var nx = cv * cu, ny = sv, nz = cv * su;
        pos.push((R + r * cv) * cu, r * sv, (R + r * cv) * su);
        nor.push(nx, ny, nz); idx.push(n++);
      }
    }
    var grid = segV + 1, out = [];
    for (var ii = 0; ii < segU; ii++) for (var jj = 0; jj < segV; jj++) {
      var a = ii * grid + jj, b = a + grid;
      out.push(a, b, a + 1, b, b + 1, a + 1);
    }
    return buildGeometry(pos, nor, out);
  }

  /* ============================================================
     الشيدرات
     ============================================================ */
  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('[Unesstudy 3D]', gl.getShaderInfoLog(s));
    }
    return s;
  }
  function program(vs, fs) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.warn('[Unesstudy 3D]', gl.getProgramInfoLog(p));
    }
    return p;
  }

  var COMMON_MAT = [
    'uniform mat4 uProj;',
    'uniform mat4 uView;',
    'uniform mat4 uModel;',
    'uniform vec3 uCam;',
    'varying vec3 vWorld;',
    'varying vec3 vNormal;',
  ].join('\n');

  /* ---------- الماء — دواليك موجات + فرينيل + بريق ذهبي + تموع عند اللمس ---------- */
  var waterProg = program([
    'attribute vec3 position;',
    'uniform mat4 uProj; uniform mat4 uView; uniform float uTime; uniform vec4 uRipple;',
    'varying vec3 vWorld; varying vec3 vNormal; varying float vCrest; varying float vRip;',
    'float wave(vec2 p, vec2 dir, float freq, float speed, float amp) {',
    '  return amp * sin(dot(p, dir) * freq + uTime * speed);',
    '}',
    'void main() {',
    '  vec3 pos = position;',
    '  vec2 p = pos.xz;',
    '  vec2 d1 = normalize(vec2( 1.0,  0.3));',
    '  vec2 d2 = normalize(vec2(-0.7, 1.0));',
    '  vec2 d3 = normalize(vec2( 0.4, -0.8));',
    '  vec2 d4 = normalize(vec2(-0.2, -0.4));',
    '  float h  = wave(p, d1, 0.20, 1.0, 0.34);',
    '  h       += wave(p, d2, 0.34, 1.5, 0.20);',
    '  h       += wave(p, d3, 0.65, 2.1, 0.10);',
    '  h       += wave(p, d4, 1.30, 2.8, 0.05);',
    '  float age = uTime - uRipple.z;',
    '  float dR = length(p - uRipple.xy);',
    '  float rip = 0.30 * sin(16.0 * dR - 9.0 * age) * exp(-dR * 0.9 - age * 1.1) * step(0.0, age);',
    '  h += rip; vRip = abs(rip) * 2.5;',
    '  float dx = 0.34 * 0.20 * d1.x * cos(dot(p, d1) * 0.20 + uTime * 1.0);',
    '  float dz = 0.34 * 0.20 * d1.y * cos(dot(p, d1) * 0.20 + uTime * 1.0);',
    '  dx += 0.20 * 0.34 * d2.x * cos(dot(p, d2) * 0.34 + uTime * 1.5);',
    '  dz += 0.20 * 0.34 * d2.y * cos(dot(p, d2) * 0.34 + uTime * 1.5);',
    '  dx += 0.10 * 0.65 * d3.x * cos(dot(p, d3) * 0.65 + uTime * 2.1);',
    '  dz += 0.10 * 0.65 * d3.y * cos(dot(p, d3) * 0.65 + uTime * 2.1);',
    '  dx += 0.05 * 1.30 * d4.x * cos(dot(p, d4) * 1.30 + uTime * 2.8);',
    '  dz += 0.05 * 1.30 * d4.y * cos(dot(p, d4) * 1.30 + uTime * 2.8);',
    '  pos.y += h; vCrest = h;',
    '  vWorld = pos; vNormal = normalize(vec3(-dx, 1.0, -dz));',
    '  gl_Position = uProj * uView * vec4(pos, 1.0);',
    '}',
  ].join('\n'), [
    'precision highp float;',
    'uniform vec3 uCam; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uSky;',
    'uniform vec3 uSunDir; uniform vec3 uFog;',
    'varying vec3 vWorld; varying vec3 vNormal; varying float vCrest; varying float vRip;',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(uCam - vWorld);',
    '  float micro = sin(vWorld.x * 2.6 + vWorld.z * 2.0) * 0.03 + sin(vWorld.x * 5.5 - vWorld.z * 4.3) * 0.017;',
    '  N = normalize(N + vec3(micro, 0.0, micro));',
    '  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);',
    '  vec3 col = mix(uDeep, uShallow, clamp(fresnel * 0.9 + vCrest * 0.4, 0.0, 1.0));',
    '  col = mix(col, uSky, fresnel * 0.5);',
    '  vec3 R = reflect(-V, N);',
    '  float spec = pow(max(dot(R, uSunDir), 0.0), 110.0);',
    '  col += vec3(1.0, 0.85, 0.45) * spec * 2.0;',
    '  float glint = pow(max(dot(R, uSunDir), 0.0), 650.0);',
    '  col += vec3(1.0, 0.9, 0.55) * glint * 2.6;',
    '  float foam = smoothstep(0.45, 0.9, vCrest) * 0.08;',
    '  col = mix(col, vec3(0.8, 0.88, 1.0), foam);',
    '  col += vec3(1.0, 0.85, 0.5) * vRip * 0.12;',
    '  float dist = length(uCam - vWorld);',
    '  float fogF = 1.0 - exp(-dist * 0.032);',
    '  col = mix(col, uFog, clamp(fogF, 0.0, 1.0));',
    '  gl_FragColor = vec4(col, 1.0);',
    '}',
  ].join('\n'));

  /* ---------- الأشكال الزجاجية — فرينيل + بيئة وهمية بألوان الشعار ---------- */
  var glassProg = program([
    'attribute vec3 position; attribute vec3 normal;',
    COMMON_MAT,
    'void main() {',
    '  vec4 w = uModel * vec4(position, 1.0);',
    '  vWorld = w.xyz;',
    '  vNormal = normalize(mat3(uModel) * normal);',
    '  gl_Position = uProj * uView * w;',
    '}',
  ].join('\n'), [
    'precision highp float;',
    'uniform vec3 uCam; uniform vec3 uTint; uniform vec3 uSunDir; uniform vec3 uFog;',
    'varying vec3 vWorld; varying vec3 vNormal;',
    'vec3 envColor(vec3 d) {',
    '  float sun = pow(max(dot(d, uSunDir), 0.0), 2.0);',
    '  vec3 c = vec3(0.04, 0.06, 0.15);',
    '  c = mix(c, vec3(0.45, 0.55, 0.95), smoothstep(-0.2, 1.0, d.y) * 0.8);',
    '  c += vec3(1.0, 0.9, 0.65) * sun * 1.4;',
    '  c += vec3(0.9, 0.25, 0.28) * max(-d.y, 0.0) * 0.25;',
    '  c += vec3(0.96, 0.70, 0.05) * pow(max(d.x * 0.5 + d.y * 0.5, 0.0), 3.0) * 0.5;',
    '  return c;',
    '}',
    'void main() {',
    '  vec3 N = normalize(vNormal);',
    '  vec3 V = normalize(uCam - vWorld);',
    '  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);',
    '  vec3 R = reflect(-V, N);',
    '  vec3 refl = envColor(R);',
    '  vec3 refr = uTint * (0.72 + 0.28 * max(dot(N, uSunDir), 0.0));',
    '  vec3 col = mix(refr, refl, clamp(fres * 1.1, 0.0, 0.8));',
    '  float spec = pow(max(dot(R, uSunDir), 0.0), 90.0);',
    '  col += vec3(1.0, 0.95, 0.8) * spec * 1.6;',
    '  col += uTint * fres * 0.35;',
    '  float dist = length(uCam - vWorld);',
    '  float fogF = 1.0 - exp(-dist * 0.032);',
    '  col = mix(col, uFog, clamp(fogF, 0.0, 1.0) * 0.9);',
    '  float alpha = clamp(0.72 + fres * 0.25, 0.0, 0.97);',
    '  gl_FragColor = vec4(col, alpha);',
    '}',
  ].join('\n'));

  /* ---------- الجزيئات الذهبية ---------- */
  var partProg = program([
    'attribute vec3 position;',
    'uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel; uniform float uPtScale;',
    'varying float vFade;',
    'void main() {',
    '  vec4 mv = uView * uModel * vec4(position, 1.0);',
    '  float dist = max(-mv.z, 0.6);',
    '  gl_PointSize = clamp(uPtScale / dist, 1.0, 7.0);',
    '  vFade = smoothstep(70.0, 12.0, dist);',
    '  gl_Position = uProj * mv;',
    '}',
  ].join('\n'), [
    'precision mediump float;',
    'uniform float uOpacity;',
    'varying float vFade;',
    'void main() {',
    '  vec2 c = gl_PointCoord - vec2(0.5);',
    '  float m = smoothstep(0.5, 0.12, length(c));',
    '  gl_FragColor = vec4(vec3(1.0, 0.85, 0.48), m * uOpacity * vFade);',
    '}',
  ].join('\n'));

  /* ============================================================
     البناء: الماء + الأشكال + الجزيئات
     ============================================================ */
  function makeBuf(geo) {
    var vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.pos, gl.STATIC_DRAW);
    var nbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.nor, gl.STATIC_DRAW);
    var ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.idx, gl.STATIC_DRAW);
    return { vbo: vbo, nbo: nbo, ibo: ibo, count: geo.count };
  }

  var segments = window.innerWidth < 760 ? 110 : 170;
  var waterGeo = (function () {
    var size = 240, seg = segments, pos = [], idx = [], n = 0;
    for (var i = 0; i <= seg; i++) {
      for (var j = 0; j <= seg; j++) {
        pos.push((j / seg - 0.5) * size, 0, (i / seg - 0.5) * size);
        n++;
      }
    }
    var grid = seg + 1;
    for (var a = 0; a < seg; a++) for (var b = 0; b < seg; b++) {
      var v0 = a * grid + b, v1 = v0 + grid;
      idx.push(v0, v1, v0 + 1, v1, v1 + 1, v0 + 1);
    }
    var nor = new Float32Array(pos.length);
    for (var k = 0; k < nor.length; k += 3) { nor[k + 1] = 1; }
    return buildGeometry(pos, nor, idx);
  })();
  var waterBuf = makeBuf(waterGeo);

  var shapes = [
    { geo: icosahedron(1),  buf: null, tint: [0.78, 0.52, 0.04], pos: [-5.2, 3.4, -4], speed: 0.26, scale: 1.15 }, // ذهبي
    { geo: torus(1.35, 0.4, 40, 90),  tint: [0.92, 0.22, 0.26],  pos: [5.0, 3.8, -8], speed: 0.20, scale: 1 },   // أحمر
    { geo: sphere(0.8, 40),           tint: [0.22, 0.34, 0.92],  pos: [3.4, 1.8, 1.5], speed: 0.30, scale: 1 },   // كحلي
    { geo: octahedron(),              tint: [0.50, 0.62, 1.0],  pos: [-2.6, 1.4, 0.5], speed: 0.34, scale: 0.85 }, // فاتح
  ];
  shapes.forEach(function (s, i) {
    s.buf = makeBuf(s.geo);
    s.seed = i * 2.7;
  });

  var COUNT = window.innerWidth < 760 ? 260 : 560;
  var pPos = new Float32Array(COUNT * 3);
  for (var i = 0; i < COUNT; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 55;
    pPos[i * 3 + 1] = Math.random() * 20 - 2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 55;
  }
  var pBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
  gl.bufferData(gl.ARRAY_BUFFER, pPos, gl.STATIC_DRAW);

  /* ---------- uniforms ---------- */
  function uni(p, name) { return gl.getUniformLocation(p, name); }
  var U = {
    water: {
      proj: uni(waterProg, 'uProj'), view: uni(waterProg, 'uView'),
      time: uni(waterProg, 'uTime'), ripple: uni(waterProg, 'uRipple'),
      deep: uni(waterProg, 'uDeep'), shallow: uni(waterProg, 'uShallow'),
      sky: uni(waterProg, 'uSky'), sun: uni(waterProg, 'uSunDir'), fog: uni(waterProg, 'uFog'),
    },
    glass: {
      proj: uni(glassProg, 'uProj'), view: uni(glassProg, 'uView'), model: uni(glassProg, 'uModel'),
      cam: uni(glassProg, 'uCam'), tint: uni(glassProg, 'uTint'),
      sun: uni(glassProg, 'uSunDir'), fog: uni(glassProg, 'uFog'),
    },
    part: { proj: uni(partProg, 'uProj'), view: uni(partProg, 'uView'), model: uni(partProg, 'uModel'), scale: uni(partProg, 'uPtScale'), op: uni(partProg, 'uOpacity') },
  };
  var A = {
    water: { pos: gl.getAttribLocation(waterProg, 'position') },
    glass: { pos: gl.getAttribLocation(glassProg, 'position'), nor: gl.getAttribLocation(glassProg, 'normal') },
    part: { pos: gl.getAttribLocation(partProg, 'position') },
  };

  var deep = [0.04, 0.086, 0.20], shallow = [0.118, 0.227, 0.541], sky = [0.616, 0.706, 1.0], fog = [0.039, 0.063, 0.188];
  var sunDir = norm3([0.4, 0.75, 0.3]);

  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  /* ---------- التموج عند اللمس (raycast يدوي على المستوى y=0) ---------- */
  var ripple = [0, 0, -100, 0];
  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('input, button, a, textarea, select, [contenteditable]')) return;
    var ndcX = (e.clientX / window.innerWidth) * 2 - 1;
    var ndcY = -(e.clientY / window.innerHeight) * 2 + 1;
    // قاعدة الكاميرا في الفضاء العالمي (اتجاه النظر + يمين + فوق)
    var fwd = norm3(sub3(camLook, camPos));
    var right = norm3(cross3(fwd, [0, 1, 0]));
    var upv = cross3(right, fwd);
    var th = currentFov * Math.PI / 360; // fov/2
    var aspect = window.innerWidth / window.innerHeight;
    var dir = norm3([
      fwd[0] + right[0] * ndcX * Math.tan(th) * aspect + upv[0] * ndcY * Math.tan(th),
      fwd[1] + right[1] * ndcX * Math.tan(th) * aspect + upv[1] * ndcY * Math.tan(th),
      fwd[2] + right[2] * ndcX * Math.tan(th) * aspect + upv[2] * ndcY * Math.tan(th)
    ]);
    if (dir[1] < -0.0001 && camPos[1] > 0) {
      var t = -camPos[1] / dir[1];
      ripple = [camPos[0] + dir[0] * t, camPos[2] + dir[2] * t, clock, 0];
    }
  }, { passive: true });

  /* ---------- الكاميرا — انجراف هادئ + بارالاكس + دفعة خفيفة مع التمرير ---------- */
  var pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', function (e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  var scrollP = 0;
  window.addEventListener('scroll', function () {
    var max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scrollP = Math.min(window.scrollY / max, 1);
  }, { passive: true });

  /* ---------- حلقة العرض ---------- */
  var clock = 0, last = performance.now();
  var camPos = [0, 3.0, 13], camLook = [0, 1.2, -2], currentFov = 48;
  var proj = mat4Perspective(48 * Math.PI / 180, window.innerWidth / window.innerHeight, 0.1, 220);

  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio, w < 760 ? 1.5 : 1.75);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    proj = mat4Perspective(currentFov * Math.PI / 180, w / h, 0.1, 220);
  }
  resize();
  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { paused = true; }
    else { paused = false; last = performance.now(); }
  });
  var paused = false;

  function render() {
    var t = clock;
    var target = [
      Math.sin(t * 0.11) * 0.7 + pointer.x * (prefersReduced ? 0 : 0.7),
      3.0 + Math.sin(t * 0.16) * 0.25 - pointer.y * (prefersReduced ? 0 : 0.4) + scrollP * 1.6,
      13 - scrollP * 3.2
    ];
    for (var k = 0; k < 3; k++) camPos[k] += (target[k] - camPos[k]) * 0.05;
    var lookT = [pointer.x * 0.4, 1.2 - pointer.y * 0.3, -2];
    for (var k2 = 0; k2 < 3; k2++) camLook[k2] += (lookT[k2] - camLook[k2]) * 0.05;
    var fovT = 48 + scrollP * 4;
    currentFov += (fovT - currentFov) * 0.05;
    proj = mat4Perspective(currentFov * Math.PI / 180, window.innerWidth / window.innerHeight, 0.1, 220);
    var view = mat4LookAt(camPos, camLook, [0, 1, 0]);

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    /* ---- الماء ---- */
    gl.useProgram(waterProg);
    gl.uniformMatrix4fv(U.water.proj, false, proj);
    gl.uniformMatrix4fv(U.water.view, false, view);
    gl.uniform1f(U.water.time, t);
    gl.uniform4f(U.water.ripple, ripple[0], ripple[1], ripple[2], 0);
    gl.uniform3fv(U.water.deep, deep);
    gl.uniform3fv(U.water.shallow, shallow);
    gl.uniform3fv(U.water.sky, sky);
    gl.uniform3fv(U.water.sun, sunDir);
    gl.uniform3fv(U.water.fog, fog);
    gl.bindBuffer(gl.ARRAY_BUFFER, waterBuf.vbo);
    gl.enableVertexAttribArray(A.water.pos);
    gl.vertexAttribPointer(A.water.pos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, waterBuf.ibo);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.drawElements(gl.TRIANGLES, waterBuf.count, gl.UNSIGNED_SHORT, 0);
    gl.disableVertexAttribArray(A.water.pos);

    /* ---- الأشكال الزجاجية ---- */
    gl.useProgram(glassProg);
    gl.uniformMatrix4fv(U.glass.proj, false, proj);
    gl.uniformMatrix4fv(U.glass.view, false, view);
    gl.uniform3fv(U.glass.cam, camPos);
    gl.uniform3fv(U.glass.sun, sunDir);
    gl.uniform3fv(U.glass.fog, fog);
    gl.enable(gl.BLEND);
    shapes.forEach(function (s) {
      var y = s.pos[1] + Math.sin(t * s.speed + s.seed) * 0.4;
      var x = s.pos[0] + Math.cos(t * s.speed * 0.6 + s.seed) * 0.28;
      var model = mat4TranslateRot(x, y, s.pos[2], t * 0.2 + s.seed, t * 0.28 + s.seed, s.scale);
      gl.uniformMatrix4fv(U.glass.model, false, model);
      gl.uniform3fv(U.glass.tint, s.tint);
      gl.bindBuffer(gl.ARRAY_BUFFER, s.buf.vbo);
      gl.enableVertexAttribArray(A.glass.pos);
      gl.vertexAttribPointer(A.glass.pos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, s.buf.nbo);
      gl.enableVertexAttribArray(A.glass.nor);
      gl.vertexAttribPointer(A.glass.nor, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, s.buf.ibo);
      gl.drawElements(gl.TRIANGLES, s.buf.count, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(A.glass.pos);
      gl.disableVertexAttribArray(A.glass.nor);
    });

    /* ---- الجزيئات الذهبية ---- */
    gl.useProgram(partProg);
    gl.uniformMatrix4fv(U.part.proj, false, proj);
    gl.uniformMatrix4fv(U.part.view, false, view);
    gl.uniform1f(U.part.scale, canvas.height * 0.055 * 1.2);
    gl.uniform1f(U.part.op, 0.55);
    var pRot = t * 0.011;
    var cpr = Math.cos(pRot), spr = Math.sin(pRot);
    var rotModel = new Float32Array([cpr, 0, -spr, 0, 0, 1, 0, 0, spr, 0, cpr, 0, 0, 0, 0, 1]);
    gl.uniformMatrix4fv(U.part.model, false, rotModel);
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.enableVertexAttribArray(A.part.pos);
    gl.vertexAttribPointer(A.part.pos, 3, gl.FLOAT, false, 0, 0);
    gl.depthMask(false);
    gl.drawArrays(gl.POINTS, 0, COUNT);
    gl.depthMask(true);
    gl.disableVertexAttribArray(A.part.pos);
  }

  function loop(now) {
    if (!paused) {
      clock += (now - last) / 1000;
      render();
    }
    last = now;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  if (prefersReduced) {
    // إطار ثابت واحد بدون حركة
    render();
  }

  /* حركة دخول الصفحة */
  window.requestAnimationFrame(function () {
    document.body.classList.add('s3d-ready');
  });
})();
