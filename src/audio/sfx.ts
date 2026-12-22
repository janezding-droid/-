let ctx: AudioContext;
const last: Record<string, number> = {};
export function unlock() {
  ctx ??= new AudioContext();
  ctx.resume();
}
const tones: Record<string, number[]> = {
  swing: [137, 70],
  warn: [320, 460],
  guard: [200],
  hit: [91, 49],
  burst: [186, 66, 39],
  crit: [570, 90],
  counter: [900, 180],
  kill: [493, 622, 740],
  parry: [1240, 2130, 3320],
  rare: [784, 988, 1175, 1568],
  loot: [587, 784],
  bank: [392, 494, 587, 784, 988],
  ult: [82, 123, 164, 330],
};
export function play(k: string) {
  if (!ctx || !tones[k] || ctx.currentTime - (last[k] ?? -1) < 0.055) return;
  last[k] = ctx.currentTime;
  tones[k].forEach((v, j) => {
    const o = ctx.createOscillator(),
      a = ctx.createGain(),
      t =
        ctx.currentTime + j * (k === "parry" ? 0.006 : v < 200 ? 0.017 : 0.062);
    o.type = v < 200 ? "triangle" : "sine";
    o.frequency.value = v;
    o.frequency.exponentialRampToValueAtTime(
      v * (v < 200 ? 0.3 : 0.99),
      t + 0.12,
    );
    a.gain.setValueAtTime(0.0001, t);
    a.gain.exponentialRampToValueAtTime(0.095, t + 0.004);
    a.gain.exponentialRampToValueAtTime(
      0.0001,
      t + (k === "parry" ? 0.44 : 0.2),
    );
    o.connect(a).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.5);
  });
}
