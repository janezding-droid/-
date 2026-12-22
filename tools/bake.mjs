import { PNG } from "pngjs";
// Offline planar light atlas for the floor, plus diffuse ramp sampled by suit normals.
export function bake(doc, map) {
  const n = map ? 512 : 96,
    img = new PNG({ width: n, height: n });
  const boxes = [
    [-6, -6, 2, 1],
    [6, 6, 2, 1],
    [-6, 6, 2, 1],
    [6, -6, 2, 1],
    [12, 0, 1, 3],
    [-12, 0, 1, 3],
    [0, 10, 2, 0.5],
    [0, -10, 2, 0.5],
  ];
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i / n) * 38 - 19,
        z = (j / n) * 38 - 19;
      let light = 1;
      if (map) {
        light =
          0.95 -
          0.32 *
            Math.exp(
              -Math.max(0, 17 - Math.max(Math.abs(x), Math.abs(z))) * 0.92,
            );
        for (const [a, b, w, d] of boxes) {
          const near = Math.hypot(
            Math.max(0, Math.abs(x - a) - w),
            Math.max(0, Math.abs(z - b) - d),
          );
          light -= 0.36 * Math.exp(-near * 1.55);
          if (
            Math.abs(x - a - 0.54) < w + 0.1 &&
            Math.abs(z - b + 0.48) < d + 0.1
          )
            light -= 0.22;
        }
        light +=
          0.04 * Math.sin(i * 17 + j * 9.3) +
          0.035 * Math.cos(x * 1.52) * Math.cos(z * 1.52);
      } else light = 0.63 + (0.37 * j) / n + 0.02 * Math.sin(i * 0.25);
      const t = (j * n + i) * 4;
      for (let c = 0; c < 3; c++)
        img.data[t + c] = Math.max(
          0,
          Math.min(255, Math.round(255 * light + (map && c === 2 ? 8 : 0))),
        );
      img.data[t + 3] = 255;
    }
  const tex = doc
    .createTexture("BakedDiffuse")
    .setMimeType("image/png")
    .setImage(PNG.sync.write(img));
  for (const node of doc.getRoot().listNodes()) {
    const mesh = node.getMesh();
    if (!mesh) continue;
    const m = node.getWorldMatrix();
    for (const prim of mesh.listPrimitives()) {
      const mat = prim.getMaterial();
      if (
        !mat ||
        (map && mat.getName() !== "36465a") ||
        mat.getName().includes("!")
      )
        continue;
      const pos = prim.getAttribute("POSITION"),
        normal = prim.getAttribute("NORMAL");
      const uv = [];
      for (let i = 0; i < pos.getCount(); i++) {
        const [x, y, z] = pos.getElement(i, []),
          [nx, ny, nz] = normal.getElement(i, []);
        if (map)
          uv.push(
            0.5 + (m[0] * x + m[4] * y + m[8] * z + m[12]) / 38,
            0.5 + (m[2] * x + m[6] * y + m[10] * z + m[14]) / 38,
          );
        else uv.push(0.5 + 0.45 * nx, 0.5 + 0.45 * ny - 0.12 * nx + 0.09 * nz);
      }
      prim.setAttribute(
        "TEXCOORD_0",
        doc
          .createAccessor()
          .setBuffer(pos.getBuffer())
          .setType("VEC2")
          .setArray(new Float32Array(uv)),
      );
      mat.setBaseColorTexture(tex);
    }
  }
}
