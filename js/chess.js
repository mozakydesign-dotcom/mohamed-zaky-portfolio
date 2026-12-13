/* Glass chess pieces built from lathe profiles (no cross on any piece). Height ≈ 3 units, centred. */
export function makeQueen(THREE, mat) {
  const g = new THREE.Group();
  const pts = [
    [0, 0], [0.78, 0], [0.8, 0.08], [0.72, 0.16], [0.74, 0.24], [0.6, 0.32],
    [0.44, 0.42], [0.34, 0.6], [0.28, 1.0], [0.24, 1.5], [0.24, 1.75],
    [0.4, 1.82], [0.42, 1.9], [0.3, 1.96], [0.3, 2.04], [0.5, 2.36], [0.56, 2.46], [0.0, 2.46],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), mat);
  g.add(body);
  // crown points: small spheres around the rim
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 24), mat);
    s.position.set(Math.cos(a) * 0.52, 2.56, Math.sin(a) * 0.52);
    g.add(s);
  }
  // dome + finial ball (no cross)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2), mat);
  dome.position.y = 2.42; g.add(dome);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 32), mat);
  ball.position.y = 2.88; g.add(ball);
  g.position.y = -1.5;
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}

export function makeRook(THREE, mat) {
  const g = new THREE.Group();
  const pts = [
    [0, 0], [0.8, 0], [0.82, 0.08], [0.74, 0.16], [0.76, 0.26], [0.6, 0.34],
    [0.5, 0.48], [0.44, 1.2], [0.46, 1.6], [0.62, 1.72], [0.66, 1.8], [0.6, 1.86], [0.6, 2.2], [0.0, 2.2],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 96), mat));
  // battlements
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.2), mat);
    b.position.set(Math.cos(a) * 0.5, 2.34, Math.sin(a) * 0.5);
    b.rotation.y = -a;
    g.add(b);
  }
  g.position.y = -1.2;
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}
