// Original Three.js r149 World: "FROM CHAOS TO CLARITY"
// GPU ShaderMaterial particle interpolation, dynamic resize/orientation, iOS sensor permission, and full resource cleanup.
import { THEME } from '../data/config.js';
import { updateFlyTitles } from './scroll-effects.js';

function createCardTexture(tag, title, accent) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 400;
  const g = c.getContext('2d');

  g.fillStyle = '#FFFFFF';
  g.fillRect(0, 0, 320, 400);
  g.strokeStyle = '#10121B';
  g.lineWidth = 10;
  g.strokeRect(5, 5, 310, 390);

  g.fillStyle = '#10121B';
  g.fillRect(16, 16, 288, 64);
  g.fillStyle = accent;
  g.font = 'bold 26px Arial, sans-serif';
  g.fillText(tag, 30, 57);

  g.fillStyle = '#10121B';
  g.font = 'bold 34px Arial, sans-serif';
  g.fillText(title, 26, 140);

  g.strokeStyle = '#7047EB';
  g.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const y = 188 + i * 44;
    g.fillStyle = i % 2 === 0 ? '#D6FF35' : '#10121B';
    g.fillRect(28, y, 22, 22);
    g.strokeRect(28, y, 22, 22);
    g.beginPath();
    g.moveTo(64, y + 11);
    g.lineTo(286 - (i % 2) * 40, y + 11);
    g.stroke();
  }

  g.fillStyle = accent;
  g.fillRect(24, 356, 272, 16);

  return new window.THREE.CanvasTexture(c);
}

export function initThreeWorld() {
  const THREE = window.THREE;
  const gaps = [].slice.call(document.querySelectorAll('.fly'));
  if (!THREE) {
    updateFlyTitles(gaps);
    return;
  }

  const cv = document.getElementById('gl');
  if (!cv) {
    updateFlyTitles(gaps);
    return;
  }

  let R;
  try {
    R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  } catch {
    updateFlyTitles(gaps);
    return;
  }

  document.documentElement.classList.add('gl');
  let lost = false;
  let disposed = false;
  let rafId = null;

  const disposables = { geometries: [], materials: [], textures: [] };
  const trackG = (g) => { disposables.geometries.push(g); return g; };
  const trackM = (m) => { disposables.materials.push(m); return m; };
  const trackT = (t) => { disposables.textures.push(t); return t; };

  cv.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault();
      lost = true;
      document.documentElement.classList.remove('gl');
      updateFlyTitles(gaps);
    },
    false
  );
  cv.addEventListener(
    'webglcontextrestored',
    () => {
      lost = false;
      document.documentElement.classList.add('gl');
    },
    false
  );

  let mob = window.innerWidth < 760;
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  R.setPixelRatio(Math.min(mob ? 1.5 : 2, window.devicePixelRatio || 1));

  const S = new THREE.Scene();
  S.fog = new THREE.FogExp2(0xf4f1e8, 0.03);
  const cam = new THREE.PerspectiveCamera(mob ? 62 : 60, 1, 0.1, 240);

  // CatmullRomCurve3 camera spline
  const N = 20;
  const L = 320;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    pts.push(new THREE.Vector3(Math.sin(i * 1.08) * 5.2, Math.cos(i * 0.85) * 2.4, (-i * L) / N));
  }
  const curve = new THREE.CatmullRomCurve3(pts);

  function dotTex(c0, c1) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, c0);
    r.addColorStop(0.28, c1);
    r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
    return trackT(new THREE.CanvasTexture(c));
  }

  // Glowing Electric Lime core thread + halo + weaving Electric Purple thread
  S.add(new THREE.Mesh(trackG(new THREE.TubeGeometry(curve, 720, 0.04, 6, false)), trackM(new THREE.MeshBasicMaterial({ color: 0xd6ff35 }))));
  S.add(
    new THREE.Mesh(
      trackG(new THREE.TubeGeometry(curve, 500, 0.24, 8, false)),
      trackM(new THREE.MeshBasicMaterial({ color: 0xd6ff35, transparent: true, opacity: 0.12, depthWrite: false }))
    )
  );
  const p2 = pts.map((p, i) => new THREE.Vector3(p.x + Math.cos(i * 1.9) * 2.8, p.y + Math.sin(i * 1.6) * 2.1, p.z));
  S.add(
    new THREE.Mesh(
      trackG(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p2), 500, 0.028, 5, false)),
      trackM(new THREE.MeshBasicMaterial({ color: 0x7047eb }))
    )
  );

  // GPU-interpolated Chaos -> Clarity particle field (zero per-frame JS array iteration)
  const pCount = mob ? 900 : 2000;
  const chaosPos = new Float32Array(pCount * 3);
  const clarityPos = new Float32Array(pCount * 3);
  const colors = new Float32Array(pCount * 3);

  const tmp = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);
  const sideV = new THREE.Vector3();

  for (let i = 0; i < pCount; i++) {
    chaosPos[i * 3] = (Math.random() - 0.5) * 66;
    chaosPos[i * 3 + 1] = (Math.random() - 0.5) * 44;
    chaosPos[i * 3 + 2] = 10 - Math.random() * (L + 28);

    const u = Math.min(0.99, (i / pCount) * 0.96);
    curve.getPointAt(u, tmp);
    const angle = (i % 12) * ((Math.PI * 2) / 12) + u * 8;
    const rad = 4.2 + (i % 3) * 1.8;
    clarityPos[i * 3] = tmp.x + Math.cos(angle) * rad;
    clarityPos[i * 3 + 1] = tmp.y + Math.sin(angle) * rad;
    clarityPos[i * 3 + 2] = tmp.z;

    const mode = i % 3;
    if (mode === 0) {
      colors[i * 3] = 0.84; colors[i * 3 + 1] = 1.0; colors[i * 3 + 2] = 0.21;
    } else if (mode === 1) {
      colors[i * 3] = 0.44; colors[i * 3 + 1] = 0.28; colors[i * 3 + 2] = 0.92;
    } else {
      colors[i * 3] = 0.06; colors[i * 3 + 1] = 0.07; colors[i * 3 + 2] = 0.11;
    }
  }

  const pg = trackG(new THREE.BufferGeometry());
  pg.setAttribute('position', new THREE.BufferAttribute(chaosPos, 3));
  pg.setAttribute('aClarity', new THREE.BufferAttribute(clarityPos, 3));
  pg.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleUniforms = {
    uOrder: { value: 0 },
    uSize: { value: mob ? 22.0 : 28.0 },
    uMap: { value: dotTex('rgba(255,255,255,1)', 'rgba(255,255,255,.85)') },
  };

  const particleMat = trackM(
    new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec3 aClarity;
        attribute vec3 color;
        uniform float uOrder;
        uniform float uSize;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec3 mixedPos = mix(position, aClarity, uOrder);
          vec4 mvPosition = modelViewMatrix * vec4(mixedPos, 1.0);
          gl_PointSize = clamp(uSize / max(1.0, -mvPosition.z), 2.0, 14.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          if (tex.a < 0.05) discard;
          gl_FragColor = vec4(vColor, tex.a * 0.88);
        }
      `,
    })
  );
  S.add(new THREE.Points(pg, particleMat));

  // Geometric nodes morphing from chaotic scatter to aligned operational corridors
  const geoShapes = [
    trackG(new THREE.OctahedronGeometry(0.55, 0)),
    trackG(new THREE.BoxGeometry(0.75, 0.75, 0.75)),
    trackG(new THREE.TetrahedronGeometry(0.65, 0)),
  ];
  const geoNodes = [];
  const nodeCount = mob ? 14 : 24;
  for (let i = 0; i < nodeCount; i++) {
    const mat = trackM(
      new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xd6ff35 : i % 3 === 1 ? 0x7047eb : 0x10121b,
        wireframe: i % 2 === 0,
      })
    );
    const mesh = new THREE.Mesh(geoShapes[i % geoShapes.length], mat);
    const u = Math.min(0.96, 0.05 + (i / nodeCount) * 0.88);
    curve.getPointAt(u, tmp);
    curve.getTangentAt(u, tan);
    sideV.crossVectors(tan, UP).normalize();
    const side = i % 2 ? 1 : -1;
    const clarityV = tmp.clone().addScaledVector(sideV, side * 5.2).add(new THREE.Vector3(0, (i % 3) - 1, 0));
    const chaosV = clarityV
      .clone()
      .add(new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 14));
    mesh.position.copy(chaosV);
    S.add(mesh);
    geoNodes.push({ mesh, chaosV, clarityV, ph: Math.random() * 6.28 });
  }

  // Leading clarity beacon sprite
  const head = new THREE.Sprite(
    trackM(
      new THREE.SpriteMaterial({
        map: dotTex('rgba(214,255,53,.95)', 'rgba(112,71,235,.45)'),
        depthWrite: false,
        transparent: true,
      })
    )
  );
  head.scale.set(6.8, 6.8, 1);
  S.add(head);

  // 8 Episode Portals & 16 Floating 3D Creative Interface Cards
  const cardDefs = [
    ['EP 01', 'STRATEGY', THEME.electricLime],
    ['EP 01', 'MINDSET', THEME.electricPurple],
    ['EP 02', 'DESIGN LAB', THEME.electricLime],
    ['EP 02', 'VISUALS', THEME.electricPurple],
    ['EP 03', 'LENS', THEME.electricLime],
    ['EP 03', 'PHOTOGRAPHY', THEME.electricPurple],
    ['EP 04', 'EDITING', THEME.electricLime],
    ['EP 04', 'VIDEO & VFX', THEME.electricPurple],
    ['EP 05', 'GROWTH', THEME.electricLime],
    ['EP 05', 'ADS & ROAS', THEME.electricPurple],
    ['EP 06', 'AI LAB', THEME.electricLime],
    ['EP 06', 'CONCEPTS', THEME.electricPurple],
    ['EP 07', 'PROOF', THEME.electricLime],
    ['EP 07', 'GALLERY', THEME.electricPurple],
    ['EP 08', 'CREATE', THEME.electricLime],
    ['EP 08', 'IMPACT', THEME.electricPurple],
  ];

  const groups = [];
  const K = 0.92;
  const ringG = trackG(new THREE.TorusGeometry(4.8, 0.1, 10, 84));
  const ringG2 = trackG(new THREE.TorusGeometry(4.8, 0.34, 10, 84));
  const cardPlaneG = trackG(new THREE.PlaneGeometry(2.2, 2.75));

  gaps.forEach((el, gi) => {
    const g = { el, items: [], ring: new THREE.Group(), u: 0 };
    const ringColor = gi % 2 ? 0x7047eb : 0x10121b;
    g.ring.add(new THREE.Mesh(ringG, trackM(new THREE.MeshBasicMaterial({ color: ringColor }))));
    g.ring.add(
      new THREE.Mesh(
        ringG2,
        trackM(new THREE.MeshBasicMaterial({ color: 0xd6ff35, transparent: true, opacity: 0.18, depthWrite: false }))
      )
    );
    S.add(g.ring);

    for (let j = 0; j < 2; j++) {
      const def = cardDefs[(gi * 2 + j) % cardDefs.length];
      const tex = trackT(createCardTexture(def[0], def[1], def[2]));
      const grp = new THREE.Group();
      if (mob) grp.scale.set(1.22, 1.22, 1);
      const cardMesh = new THREE.Mesh(cardPlaneG, trackM(new THREE.MeshBasicMaterial({ map: tex })));
      const shadowMesh = new THREE.Mesh(
        cardPlaneG,
        trackM(new THREE.MeshBasicMaterial({ color: j % 2 ? 0x7047eb : 0x10121b }))
      );
      shadowMesh.position.set(0.14, -0.14, -0.06);
      grp.add(shadowMesh);
      grp.add(cardMesh);
      S.add(grp);
      g.items.push({
        o: grp,
        j,
        side: j % 2 ? 1 : -1,
        ph: Math.random() * 6.28,
        dx: 3.1 + j * 0.9,
        dy: j % 2 ? 0.6 : -0.5,
      });
    }
    groups.push(g);
  });

  function place() {
    const H = document.documentElement.scrollHeight - window.innerHeight;
    if (H <= 0) return;
    groups.forEach((g) => {
      const r = g.el.getBoundingClientRect();
      const mid = r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
      g.u = Math.max(0, Math.min(1, mid / H)) * K;
      const ur = Math.min(0.995, g.u + 0.02);
      g.ring.scale.setScalar(mob ? 0.64 : 1);
      curve.getPointAt(ur, g.ring.position);
      curve.getTangentAt(ur, tan);
      g.ring.lookAt(tmp.copy(g.ring.position).add(tan));
      g.items.forEach((it) => {
        const u = Math.min(0.995, g.u + 0.008 + it.j * 0.014);
        const dx = mob ? 1.55 + it.j * 0.42 : it.dx;
        curve.getPointAt(u, tmp);
        curve.getTangentAt(u, tan);
        sideV.crossVectors(tan, UP).normalize();
        it.base = tmp.clone().addScaledVector(sideV, it.side * dx).add(new THREE.Vector3(0, 0.8 + it.dy, 0));
        it.o.position.copy(it.base);
        it.o.lookAt(tmp.copy(it.base).sub(tan));
        it.o.rotateY(-it.side * 0.36);
        it.ry = it.o.rotation.y;
      });
    });
  }

  function size() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    mob = w < 760;
    R.setPixelRatio(Math.min(mob ? 1.5 : 2, window.devicePixelRatio || 1));
    R.setSize(w, h, false);
    particleUniforms.uSize.value = mob ? 22.0 : 28.0;
    cam.aspect = w / h;
    cam.fov = mob ? 62 : 60;
    cam.updateProjectionMatrix();
    place();
  }

  size();
  window.addEventListener('resize', size);
  window.addEventListener('orientationchange', () => setTimeout(size, 120));
  window.addEventListener('load', place);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(place).catch(() => {});
  }
  let tries = 0;
  const iv = setInterval(() => {
    place();
    if (++tries > 8) clearInterval(iv);
  }, 600);

  let target = 0;
  let cur = 0;
  let mx = 0;
  let my = 0;
  let cmx = 0;
  let cmy = 0;
  const t0 = performance.now();
  const look = new THREE.Vector3();
  const cp = new THREE.Vector3();

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    },
    { passive: true }
  );

  let gyroAttached = false;
  function attachGyro() {
    if (gyroAttached) return;
    gyroAttached = true;
    window.addEventListener(
      'deviceorientation',
      (e) => {
        if (e.gamma == null) return;
        mx = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
        my = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 70));
      },
      { passive: true }
    );
  }

  // iOS 13+ requires DeviceOrientationEvent.requestPermission() inside a user gesture
  if (typeof window.DeviceOrientationEvent !== 'undefined' && typeof window.DeviceOrientationEvent.requestPermission === 'function') {
    const requestIosGyro = () => {
      window.removeEventListener('pointerdown', requestIosGyro, true);
      window.DeviceOrientationEvent.requestPermission()
        .then((state) => {
          if (state === 'granted') attachGyro();
        })
        .catch(() => {});
    };
    window.addEventListener('pointerdown', requestIosGyro, true);
  } else {
    attachGyro();
  }

  function frame(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(frame);
    if (document.hidden || lost) return;
    const t = (now - t0) / 1000;
    const H = document.documentElement.scrollHeight - window.innerHeight;
    target = window.__P != null ? window.__P : H > 0 ? Math.max(0, Math.min(1, window.scrollY / H)) : 0;
    cur += (target - cur) * (still ? 1 : 0.08);
    cmx += (mx - cmx) * 0.06;
    cmy += (my - cmy) * 0.06;

    const order = Math.max(0, Math.min(1, (cur - 0.05) / 0.74));
    particleUniforms.uOrder.value = order;

    geoNodes.forEach((gn, idx) => {
      gn.mesh.position.lerpVectors(gn.chaosV, gn.clarityV, order);
      if (!still) {
        const spinRate = (1 - order * 0.72) * 0.8 + 0.2;
        gn.mesh.rotation.x = t * spinRate + gn.ph;
        gn.mesh.rotation.y = t * spinRate * 0.7 + idx;
      }
    });

    const u = Math.min(0.97, cur * K);
    curve.getPointAt(u, cp);
    curve.getTangentAt(u, tan);
    sideV.crossVectors(tan, UP).normalize();
    cam.position
      .copy(cp)
      .addScaledVector(sideV, cmx * 2.2 + Math.sin(t * 0.4) * 0.2)
      .add(tmp.set(0, 1.05 - cmy * 1.5 + Math.cos(t * 0.5) * 0.1, 0));
    curve.getPointAt(Math.min(0.999, u + 0.03), look);
    cam.lookAt(look);
    cam.rotateZ(Math.sin(u * 34) * 0.05 + cmx * -0.07);

    curve.getPointAt(Math.min(0.999, u + 0.05 + Math.sin(t * 0.7) * 0.004), head.position);
    const hs = 6.2 + Math.sin(t * 2.6) * 0.7;
    head.scale.set(hs, hs, 1);

    if (!still) {
      groups.forEach((g) => {
        g.ring.rotation.z = t * 0.28;
        g.items.forEach((it) => {
          if (!it.base) return;
          it.o.position.y = it.base.y + Math.sin(t * 0.85 + it.ph) * 0.16;
          it.o.rotation.y = it.ry + Math.sin(t * 0.55 + it.ph) * 0.08;
        });
      });
    }

    updateFlyTitles(gaps);
    R.render(S, cam);
  }

  window.addEventListener('pagehide', () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    disposables.geometries.forEach((g) => g.dispose && g.dispose());
    disposables.materials.forEach((m) => m.dispose && m.dispose());
    disposables.textures.forEach((t) => t.dispose && t.dispose());
    R.dispose();
  });

  rafId = requestAnimationFrame(frame);
}
