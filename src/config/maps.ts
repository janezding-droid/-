export const point = (x: number, z: number) => ({ x, z });
export type V = ReturnType<typeof point>;
export const exits = [
  point(-9, -11),
  point(9, 11),
  point(-9, 11),
  point(9, -11),
];
export const meds = [point(-15, 0), point(15, 0), point(0, -6), point(0, 6)];
export const caches = [
  point(-6, 0),
  point(6, 0),
  point(0, 0),
  point(-9, -3),
  point(9, 3),
  point(-9, 3),
  point(9, -3),
];
export const walls = [
  [-6, -6, 2, 1],
  [6, 6, 2, 1],
  [6, -6, 2, 1],
  [-6, 6, 2, 1],
  [-12, 0, 1, 3],
  [12, 0, 1, 3],
  [0, 10, 2, 0.5],
  [0, -10, 2, 0.5],
].map(([x, z, w, h]) => ({ x, z, w, h }));
