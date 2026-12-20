import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mountWorld(canvas: HTMLCanvasElement, org: boolean) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 80);
  const sun = new T.DirectionalLight(0xfff2dd, 2.55);
  sun.position.set(-5, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  sun.shadow.normalBias = 0.018;
  const rim = new T.DirectionalLight(0xe1ecff, 2);
  rim.position.set(3, 4, -6);
  scene.add(sun, rim, new T.HemisphereLight(0xfffaff, 0xc3cbed, 1.7));
  const root = new T.Group();
  scene.add(root);
  const gold = 0xffae20,
    ink = 0x152850,
    white = 0xfff8ea;
  const materials = new Map<number, T.MeshStandardMaterial>();
  function model(
    parent: T.Object3D,
    geometry: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
  ) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: color === gold ? 0.28 : 0.53,
          metalness: color === gold ? 0.26 : 0.03,
        }),
      );
    const mesh = new T.Mesh(geometry, materials.get(color)!);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function box(
    p: T.Object3D,
    c: number,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.04,
  ) {
    return model(
      p,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
    );
  }
  function round(
    p: T.Object3D,
    c: number,
    r: number,
    h: number,
    x: number,
    y: number,
    z: number,
    base = r,
  ) {
    return model(p, new T.CylinderGeometry(r, base, h, 48), c, x, y, z);
  }
  function ball(
    p: T.Object3D,
    c: number,
    r: number,
    x: number,
    y: number,
    z: number,
  ) {
    return model(p, new T.SphereGeometry(r, 32, 24), c, x, y, z);
  }
  const group = (x: number, y: number, z: number) => {
    const g = new T.Group();
    root.add(g);
    g.position.set(x, y, z);
    return g;
  };
  if (org) {
    // Architectural scale model, with recessed glazing and projecting floor slabs.
    box(root, 0xb2c3d0, 9, 0.32, 6, 0, -0.23, 0, 0.13);
    box(root, 0xeaf0f2, 8.95, 0.13, 5.95, 0, -0.06, 0);
    for (const [x, z, w, d, floors] of [
      [-2.45, -0.52, 2.6, 3, 4],
      [0.05, -1, 2.4, 2, 6],
      [2.37, -0.2, 2.3, 3.6, 3],
    ] as const) {
      const tower = group(x, 0, z);
      for (let i = 0; i < floors; i++) {
        const y = i * 0.81;
        box(tower, 0x245071, w - 0.24, 0.8, d - 0.24, 0, y + 0.4, 0, 0);
        box(tower, 0xe3edf5, w, 0.13, d, 0, y + 0.8, 0, 0.018);
        for (let j = 0; j < 7; j++) {
          box(
            tower,
            0x91adbf,
            0.044,
            0.73,
            d - 0.16,
            ((j - 3) * (w - 0.32)) / 6,
            y + 0.38,
            0,
            0,
          );
          box(
            tower,
            0x91adbf,
            w - 0.14,
            0.73,
            0.044,
            0,
            y + 0.38,
            ((j - 3) * (d - 0.32)) / 6,
            0,
          );
        }
      }
      box(
        tower,
        0xa1b6c5,
        w * 0.54,
        0.24,
        d * 0.56,
        0,
        floors * 0.81 + 0.16,
        0,
      );
    }
    for (const x of [-1.07, 1.07])
      box(root, white, 0.15, 1.45, 0.16, x, 0.72, 1.36);
    box(root, 0x163f79, 2.6, 0.17, 1.95, 0, 1.51, 0.65);
    for (let j = 0; j < 4; j++)
      box(
        root,
        0xc5d4de,
        2.5,
        0.1,
        2.5 - j * 0.34,
        0,
        0.05 + j * 0.095,
        1 - j * 0.17,
        0.01,
      );
    for (const x of [-3.65, -2.7, -1.77, 1.8, 2.8, 3.78]) {
      const h = 0.48 + 0.12 * Math.cos(x * 5);
      round(root, 0x695942, 0.047, 0.68, x, 0.34, 2.18);
      ball(root, 0x42786e, 0.31, x, 0.82, 2.18).scale.y = h / 0.31;
    }
  } else {
    const colors = [0x235ad2, 0xff6224, 0xffbf31];
    colors.forEach((color, i) => {
      const book = group(0, 0.32 + i * 0.66, 0);
      book.rotation.y = [-0.19, 0.18, -0.08][i]!;
      box(book, white, 4.2, 0.5, 2.86, 0, 0, 0, 0.09);
      for (const y of [-0.28, 0.28])
        box(book, color, 4.46, 0.12, 3.08, 0, y, 0, 0.055);
      box(book, color, 0.34, 0.67, 3.08, -2.09, 0, 0, 0.15);
      for (const y of [-0.12, 0.06, 0.13])
        box(book, 0xe3cba5, 4.08, 0.014, 0.01, 0, y, 1.431, 0);
      box(book, ink, 0.33, 0.04, 0.58, 1.3, 0.18, 1.6, 0.01);
    });
    const cap = group(0.1, 2.04, 0);
    cap.rotation.y = -0.34;
    round(cap, ink, 1.28, 0.96, 0, 0.5, 0, 1.12);
    round(cap, 0x284484, 1.17, 0.1, 0, 0.12, 0);
    box(cap, ink, 3.24, 0.19, 3.24, 0, 1, 0, 0.085);
    round(cap, gold, 0.15, 0.11, 0, 1.13, 0);
    const cord = new T.CatmullRomCurve3([
      new T.Vector3(0, 1.16, 0),
      new T.Vector3(1, 1.16, 1.35),
      new T.Vector3(1.21, 1, 1.7),
      new T.Vector3(1.21, 0.34, 1.74),
    ]);
    model(cap, new T.TubeGeometry(cord, 32, 0.046, 10, false), gold, 0, 0, 0);
    ball(cap, gold, 0.13, 1.21, 0.34, 1.74);
    round(cap, gold, 0.085, 0.57, 1.21, 0.01, 1.74, 0.21);
    const pencil = group(-3.65, 1.94, 0);
    pencil.rotation.z = 0.46;
    round(pencil, 0xff9810, 0.29, 3, 0, 0, 0);
    round(pencil, 0xbecad7, 0.31, 0.37, 0, 1.51, 0);
    round(pencil, 0xf57366, 0.28, 0.38, 0, 1.87, 0);
    round(pencil, 0xffdda6, 0.29, 0.68, 0, -1.84, 0, 0.05);
    round(pencil, ink, 0.09, 0.24, 0, -2.18, 0, 0);
    const planet = group(3.94, 2.25, -0.3);
    ball(planet, 0x396ce1, 1, 0, 0, 0);
    model(
      planet,
      new T.TorusGeometry(1.43, 0.094, 14, 72),
      gold,
      0,
      0,
      0,
    ).rotation.set(1.53, -0.4, 0.2);
    for (const [x, y, z, r] of [
      [-5, 0.65, 1, 0.28],
      [2.98, 0.38, 1, 0.34],
      [5, 3.15, -0.5, 0.21],
      [-2.8, 3.24, -0.4, 0.18],
    ] as const)
      ball(root, x < 0 ? 0x418d80 : 0xff6332, r, x, y, z);
  }
  const ground = new T.Mesh(
    new T.PlaneGeometry(60, 60),
    new T.ShadowMaterial({ opacity: 0.17 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = org ? -0.4 : -0.03;
  ground.receiveShadow = true;
  scene.add(ground);
  const track = canvas.closest(".tg-track") as HTMLElement;
  const hero = canvas.closest(".tg-stage") as HTMLElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    current = -1,
    visible = true,
    width = 1,
    height = 1,
    prev = 0;
  function request() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  function draw(time: number) {
    frame = 0;
    const t = reduce.matches
      ? 0
      : Math.max(
          0,
          Math.min(
            1,
            -track.getBoundingClientRect().top /
              Math.max(
                hero.offsetHeight * 0.65,
                track.offsetHeight - hero.offsetHeight,
              ),
          ),
        );
    const target = t * t * (3 - 2 * t);
    current =
      current < 0 || reduce.matches
        ? target
        : target +
          (current - target) * Math.exp(-Math.min(50, time - prev) / 68);
    prev = time;
    if (Math.abs(target - current) > 0.0004) request();
    else current = target;
    const angle = org ? 0.68 - current * 1.28 : -0.32 + current * 1.04;
    const elevation = org ? 0.57 - current * 0.35 : 0.29 + current * 0.56;
    const aspect = width / height;
    const narrow = !org && aspect < 1.38;
    if (!org) {
      const [, , , , pencil, planet] = root.children;
      pencil!.position.set(
        narrow ? -2.74 : -3.65,
        narrow ? 3.36 : 1.94,
        narrow ? -1.9 : 0,
      );
      planet!.position.set(
        narrow ? 2.55 : 3.94,
        narrow ? 4.25 : 2.25,
        narrow ? -1.65 : -0.3,
      );
      root.children.slice(6).forEach((dot) => (dot.visible = !narrow));
    }
    const span =
      Math.max(org ? 9.8 : 6.6, (org ? 12.7 : narrow ? 10.2 : 13.1) / aspect) /
      (1 + current * (org ? 0.09 : 0.08));
    camera.left = (-span * aspect) / 2;
    camera.right = -camera.left;
    camera.top = span / 2;
    camera.bottom = -camera.top;
    const center = org ? 1.95 : narrow ? 2.7 : 1.82;
    camera.position.setFromSphericalCoords(22, Math.PI / 2 - elevation, angle);
    camera.position.y += center;
    camera.lookAt(0, center, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    canvas.dataset.ready = "true";
    renderer.shadowMap.autoUpdate = false;
  }
  const resize = new ResizeObserver(() => {
    hero.style.setProperty("--stage-height", hero.offsetHeight + "px");
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(width, height, false);
    renderer.shadowMap.needsUpdate = true;
    request();
  });
  resize.observe(canvas);
  resize.observe(hero);
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (visible) request();
  });
  observer.observe(canvas);
  window.addEventListener("scroll", request, { passive: true });
  reduce.addEventListener("change", request);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    window.removeEventListener("scroll", request);
    reduce.removeEventListener("change", request);
    scene.traverse((o) => {
      if (o instanceof T.Mesh) o.geometry.dispose();
    });
    materials.forEach((m) => m.dispose());
    ground.material.dispose();
    sun.shadow.dispose();
    renderer.dispose();
  };
}
