let ctx: AudioContext;
const last: Record<string, number> = {};
export function unlock() {
  ctx ??= new AudioContext();
  ctx.resume();
}
const tones: Record<string, number[]> = {
  swing: [137, 70],
  confirm: [1120, 760],
  ready: [552, 825],
  hurt: [83, 51],
  alarm: [427, 319, 427],
  ui: [620],
  dash: [223, 123],
  step: [76],
  pulse: [58, 39],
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
export function play(k: string, gain = 1, pan = 0) {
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
    a.gain.exponentialRampToValueAtTime(0.089 * gain, t + 0.004);
    a.gain.exponentialRampToValueAtTime(
      0.0001,
      t + (k === "parry" ? 0.44 : 0.2),
    );
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    o.connect(a).connect(stereo).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.5);
  });
}
let beat = 0,
  notes = 0,
  step = 0;
export function ambience(
  dt: number,
  lobby: boolean,
  urgent: boolean,
  running: boolean,
) {
  if (!ctx || ctx.state !== "running") return;
  beat -= dt;
  step -= dt;
  if (beat <= 0) {
    beat = lobby ? 0.58 : urgent ? 0.34 : 0.64;
    if (lobby || urgent) {
      play("pulse", urgent ? 0.58 : 0.37);
      if (lobby) {
        tones.pad = [[110, 165], [147], [131, 196], [98, 147]][
          Math.floor(notes++ / 2) % 4
        ];
        play("pad", 0.21);
      }
    }
  }
  if (running && step <= 0) {
    play("step", 0.44);
    step = 0.26;
  }
}
export function mute() {
  if (!ctx) return;
  if (ctx.state === "running") ctx.suspend();
  else ctx.resume();
}
