/** 多層合成音效：濾波白噪音衝擊層＋低頻重擊層＋非諧和金屬共鳴層，經距離低通、方位與殘響。
 *  若 public/assets/audio/<名稱>.ogg 存在並列於 samples，會優先播放採樣。 */
let ctx: AudioContext | undefined, master: GainNode, wet: GainNode, music: GainNode, white: AudioBuffer, shaper: WaveShaperNode, off = false;
const last: Record<string, number> = {}, samples: Record<string, AudioBuffer> = {};
export function unlock() {
  if (!ctx) {
    ctx = new AudioContext(); const n = ctx.sampleRate; master = ctx.createGain(); master.gain.value = 0.85;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 5; lim.attack.value = 0.002; lim.release.value = 0.16; master.connect(lim).connect(ctx.destination);
    white = ctx.createBuffer(1, n * 2, n); const d = white.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = ctx.createBuffer(2, n * 1.5, n); for (const c of [0, 1]) { const a = ir.getChannelData(c); let l = 0; for (let i = 0; i < a.length; i++) { l += (Math.random() * 2 - 1 - l) * 0.42; a[i] = l * Math.pow(1 - i / a.length, 3.4) * (i < n * 0.012 ? 0 : 1); } }
    const cv = ctx.createConvolver(); cv.buffer = ir; wet = ctx.createGain(); wet.gain.value = 0.42; wet.connect(cv).connect(master);
    shaper = ctx.createWaveShaper(); const k = new Float32Array(512); for (let i = 0; i < 512; i++) { const x = i / 256 - 1; k[i] = Math.tanh(x * 2.6); } shaper.curve = k; music = ctx.createGain(); music.gain.value = 0.5; music.connect(master);
    fetch("./assets/audio/index.json").then((r) => (r.ok ? r.json() : [])).then((l: string[]) => { for (const f of l) fetch("./assets/audio/" + f).then((r) => r.arrayBuffer()).then((b) => ctx!.decodeAudioData(b)).then((b) => (samples[f.replace(/\.\w+$/, "")] = b)); }).catch(() => {});
  }
  ctx.resume();
}
type O = { t: number; g: number; out: AudioNode };
/** 衝擊層：帶通／低通噪音掃頻 */
function N(o: O, type: BiquadFilterType, f0: number, f1: number, q: number, d: number, g: number, at = 0, a = 0.002) {
  const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), v = ctx!.createGain(), t = o.t + at; s.buffer = white; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g * o.g, t + a); v.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f).connect(v).connect(o.out); s.start(t, Math.random()); s.stop(t + d + 0.02);
}
/** 重擊層：下滑低頻，經飽和增加泛音 */
function B(o: O, f0: number, f1: number, d: number, g: number, at = 0, type: OscillatorType = "sine") {
  const s = ctx!.createOscillator(), v = ctx!.createGain(), t = o.t + at, h = ctx!.createWaveShaper(); h.curve = shaper.curve; s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + d * 0.7); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g * o.g, t + 0.004); v.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(h).connect(v).connect(o.out); s.start(t); s.stop(t + d + 0.02);
}
/** 共鳴層：非整數倍泛音，各自衰減並輕微失諧 */
function M(o: O, f: number, r: number[], d: number, g: number, at = 0, mod = 0) {
  r.forEach((k, i) => { const s = ctx!.createOscillator(), v = ctx!.createGain(), t = o.t + at, e = d / (1 + i * 0.45); s.type = i % 2 ? "triangle" : "sine"; s.frequency.setValueAtTime(f * k * (1 + (Math.random() - 0.5) * 0.012), t); if (mod) s.frequency.exponentialRampToValueAtTime(f * k * mod, t + e); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime((g * o.g) / (1 + i * 0.7), t + 0.003); v.gain.exponentialRampToValueAtTime(0.0001, t + e); s.connect(v).connect(o.out); s.start(t); s.stop(t + e + 0.02); });
}
const steel = [1, 2.76, 5.4, 8.93], bronze = [0.5, 1, 1.19, 1.56, 2, 2.74, 3.76], glass = [1, 2.32, 4.25, 6.63], rock = [1, 1.37, 1.83];
const S: Record<string, (o: O) => void> = {
  swing_blade: (o) => { N(o, "bandpass", 700, 3600, 1.6, 0.17, 0.5, 0.03, 0.06); N(o, "highpass", 5200, 8200, 0.7, 0.11, 0.12, 0.06, 0.03); M(o, 2100, [1, 1.5], 0.18, 0.025, 0.05); },
  swing_mace: (o) => { N(o, "bandpass", 260, 1100, 1.2, 0.32, 0.75, 0.05, 0.12); for (let i = 0; i < 5; i++) M(o, 1500 + Math.random() * 900, steel, 0.07, 0.035, i * 0.045); B(o, 90, 60, 0.25, 0.2, 0.08); },
  swing_crossbow: (o) => N(o, "bandpass", 2400, 1800, 3, 0.03, 0.1), swing_boulder: (o) => { N(o, "lowpass", 300, 900, 1, 0.16, 0.4, 0, 0.1); M(o, 320, rock, 0.12, 0.05); }, swing_bell: (o) => N(o, "bandpass", 500, 1300, 1.4, 0.13, 0.3, 0, 0.06), swing_halo: (o) => N(o, "highpass", 3000, 6000, 1, 0.05, 0.08),
  fire_crossbow: (o) => { N(o, "highpass", 2600, 1200, 0.7, 0.07, 0.75); B(o, 210, 48, 0.2, 0.75); M(o, 880, steel, 0.16, 0.1); N(o, "bandpass", 1500, 420, 1.5, 0.28, 0.3, 0.012); M(o, 1900, [1, 1.4], 0.04, 0.1, 0.42); N(o, "bandpass", 1800, 2600, 4, 0.07, 0.22, 0.56); },
  fire_boulder: (o) => { B(o, 150, 34, 0.42, 1); N(o, "lowpass", 1400, 130, 0.8, 0.4, 0.95); M(o, 210, rock, 0.25, 0.16); N(o, "highpass", 3200, 900, 0.5, 0.09, 0.3); },
  fire_bell: (o) => { M(o, 392, bronze, 0.7, 0.12); N(o, "bandpass", 1900, 700, 2, 0.13, 0.25); B(o, 130, 72, 0.2, 0.3); }, fire_halo: (o) => { M(o, 1240, glass, 0.13, 0.08, 0, 1.4); N(o, "bandpass", 4200, 2100, 2.5, 0.09, 0.3); B(o, 190, 90, 0.07, 0.25); },
  fire_heavy: (o) => { B(o, 180, 30, 0.6, 1.2); N(o, "lowpass", 5200, 160, 0.8, 0.55, 1.1); N(o, "highpass", 3800, 1400, 0.7, 0.12, 0.7); M(o, 520, steel, 0.5, 0.16, 0, 0.7); },
  impact_blade: (o) => { N(o, "highpass", 3400, 1600, 0.8, 0.09, 0.75); N(o, "lowpass", 900, 180, 1, 0.14, 0.8); B(o, 170, 52, 0.15, 0.7); M(o, 1700, steel, 0.22, 0.08); }, impact_mace: (o) => { B(o, 130, 32, 0.36, 1.3); N(o, "lowpass", 1600, 140, 0.9, 0.26, 1.1); M(o, 430, steel, 0.42, 0.17); N(o, "highpass", 2800, 1500, 0.7, 0.06, 0.6); },
  impact_crossbow: (o) => { N(o, "bandpass", 2600, 700, 1.1, 0.1, 0.8); B(o, 190, 55, 0.15, 0.7); M(o, 1250, steel, 0.12, 0.08); }, impact_boulder: (o) => { B(o, 120, 30, 0.4, 1.2); N(o, "lowpass", 2200, 150, 0.7, 0.36, 1.1); for (let i = 0; i < 5; i++) M(o, 260 + Math.random() * 380, rock, 0.08, 0.08, 0.03 + i * 0.045); },
  impact_bell: (o) => { M(o, 330, bronze, 0.6, 0.12); N(o, "lowpass", 1300, 220, 1, 0.13, 0.7); B(o, 150, 60, 0.18, 0.6); }, impact_halo: (o) => { N(o, "highpass", 3800, 2200, 0.9, 0.06, 0.5); M(o, 1500, glass, 0.12, 0.07); B(o, 220, 90, 0.08, 0.45); }, impact_energy: (o) => { N(o, "bandpass", 1700, 320, 0.9, 0.22, 0.9); B(o, 150, 40, 0.26, 0.9); M(o, 620, glass, 0.28, 0.08, 0, 0.6); }, impact_wall: (o) => { N(o, "bandpass", 1500, 520, 0.8, 0.11, 0.6); M(o, 540, rock, 0.07, 0.09); B(o, 120, 60, 0.09, 0.3); },
  charge: (o) => { N(o, "bandpass", 300, 2600, 3, 0.4, 0.3, 0, 0.3); M(o, 180, [1, 1.5, 2.02], 0.42, 0.06, 0, 2.2); },
  cast_0Q: (o) => { for (const a of [0, 0.05]) N(o, "bandpass", 900, 5200, 1.4, 0.16, 0.8, a, 0.04); N(o, "highpass", 5000, 2400, 0.6, 0.1, 0.8, 0.09); B(o, 160, 45, 0.24, 0.6, 0.07); }, cast_0E: (o) => { N(o, "bandpass", 2600, 1500, 5, 0.6, 0.35, 0, 0.03); M(o, 1500, steel, 0.55, 0.08); }, cast_0R: (o) => { for (const a of [0, 0.24]) { N(o, "bandpass", 500, 4200, 0.9, 0.3, 1.1, a, 0.05); B(o, 140, 36, 0.4, 0.9, a + 0.03); M(o, 760, steel, 0.6, 0.09, a); } },
  cast_1Q: (o) => { for (let i = 0; i < 6; i++) { M(o, 900 + i * 130, steel, 0.4, 0.06, i * 0.05); N(o, "highpass", 4200, 3000, 1, 0.05, 0.25, i * 0.05); } B(o, 110, 55, 0.4, 0.5); }, cast_1E: (o) => { B(o, 95, 38, 1.1, 1); N(o, "lowpass", 700, 220, 1.4, 1.2, 1.1, 0, 0.05); M(o, 250, steel, 0.5, 0.14); }, cast_1R: (o) => { B(o, 120, 24, 1.1, 1.5); N(o, "lowpass", 3400, 90, 0.7, 0.9, 1.4); N(o, "highpass", 2600, 900, 0.6, 0.1, 0.8); M(o, 190, bronze, 1.4, 0.16); },
  cast_2Q: (o) => { for (let i = 0; i < 4; i++) { M(o, 700 + i * 160, steel, 0.09, 0.1, i * 0.07); N(o, "bandpass", 2200, 1400, 3, 0.04, 0.4, i * 0.07); } B(o, 140, 60, 0.18, 0.7, 0.26); }, cast_2E: (o) => { N(o, "bandpass", 420, 900, 1.2, 0.25, 0.5, 0, 0.1); M(o, 240, bronze, 0.3, 0.1, 0.16); B(o, 110, 55, 0.2, 0.6, 0.18); }, cast_2R: (o) => S.fire_heavy(o),
  cast_3Q: (o) => { B(o, 100, 28, 0.7, 1.3); N(o, "lowpass", 1700, 130, 0.8, 0.7, 1.2); for (let i = 0; i < 9; i++) M(o, 180 + Math.random() * 320, rock, 0.1, 0.09, 0.04 + i * 0.05); }, cast_3E: (o) => { B(o, 80, 34, 1.6, 0.9); N(o, "lowpass", 480, 240, 2.2, 1.7, 1, 0, 0.04); N(o, "bandpass", 1300, 700, 0.8, 1.3, 0.28); }, cast_3R: (o) => { for (let i = 0; i < 5; i++) { M(o, 1100 + Math.random() * 700, steel, 0.24, 0.07, i * 0.5); N(o, "highpass", 3400, 1800, 0.8, 0.09, 0.5, i * 0.5); B(o, 120, 40, 0.28, 0.8, i * 0.5); } },
  cast_4Q: (o) => { for (let i = 0; i < 7; i++) M(o, 1300 + (i % 3) * 420, steel, 0.12, 0.06, i * 0.045); M(o, 260, bronze, 1, 0.08); N(o, "bandpass", 2600, 500, 2, 0.5, 0.4); }, cast_4E: (o) => { for (const [i, f] of [262, 294, 392].entries()) { M(o, f, bronze, 1.1, 0.13 + i * 0.03, i * 0.24); N(o, "bandpass", 900, 300, 1, 0.24, 0.5, i * 0.24); B(o, 130, 58, 0.3, 0.6, i * 0.24); } }, cast_4R: (o) => { B(o, 46, 30, 3.2, 1.1, 0, "triangle"); N(o, "lowpass", 180, 900, 5, 3.3, 0.7, 0, 2.6); M(o, 110, [1, 1.06, 1.5], 3, 0.09, 0, 0.6); N(o, "lowpass", 5000, 120, 0.7, 0.6, 1.2, 3.45); B(o, 150, 26, 0.8, 1.3, 3.45); },
  cast_5Q: (o) => { M(o, 523, [1, 1.26, 1.5, 2], 1.3, 0.07); N(o, "bandpass", 500, 1500, 1, 0.45, 0.45, 0, 0.12); B(o, 120, 70, 0.3, 0.4); }, cast_5E: (o) => { M(o, 440, glass, 0.9, 0.08, 0, 1.12); N(o, "bandpass", 3000, 600, 1.4, 0.45, 0.6); B(o, 140, 50, 0.35, 0.7); }, cast_5R: (o) => { M(o, 330, [1, 1.5, 2.01, 3.02], 2.6, 0.07); for (let i = 0; i < 9; i++) { N(o, "bandpass", 3600, 3200, 8, 0.03, 0.5, i * 0.36); M(o, 1800, [1, 2.4], 0.05, 0.03, i * 0.36); } B(o, 90, 44, 0.6, 0.7); },
  boom: (o) => { B(o, 130, 24, 0.95, 1.6); N(o, "lowpass", 6500, 80, 0.7, 0.95, 1.7); N(o, "highpass", 2400, 700, 0.6, 0.12, 0.9); N(o, "bandpass", 700, 240, 0.7, 1.3, 0.4, 0.08); }, ricochet: (o) => { M(o, 1900, steel, 0.4, 0.09, 0, 0.72); N(o, "highpass", 4200, 2800, 1, 0.05, 0.4); },
  parry: (o) => { N(o, "highpass", 3000, 6500, 0.8, 0.06, 1); M(o, 1180, [1, 1.51, 2.76, 4.07, 5.4], 1.1, 0.15); M(o, 1187, steel, 0.8, 0.09); B(o, 230, 60, 0.2, 0.8); }, guard: (o) => { M(o, 620, steel, 0.16, 0.09); N(o, "bandpass", 1400, 2300, 1.6, 0.09, 0.3); }, dash: (o) => { N(o, "bandpass", 420, 1900, 0.9, 0.24, 0.8, 0, 0.05); B(o, 120, 62, 0.13, 0.35); },
  hurt: (o) => { N(o, "lowpass", 900, 150, 1, 0.18, 1); B(o, 110, 38, 0.24, 1); M(o, 340, rock, 0.08, 0.07); }, confirm: (o) => { N(o, "bandpass", 3200, 2400, 4, 0.035, 0.5); M(o, 1500, [1, 1.5], 0.05, 0.055); }, headshot: (o) => { M(o, 2100, glass, 0.3, 0.1); N(o, "highpass", 5000, 3500, 1, 0.05, 0.5); B(o, 210, 80, 0.09, 0.4); },
  kill: (o) => { M(o, 587, [1, 1.5, 2, 3], 0.55, 0.08); M(o, 880, [1, 1.5, 2], 0.7, 0.07, 0.09); B(o, 140, 42, 0.36, 0.8); N(o, "highpass", 4200, 1800, 0.7, 0.13, 0.4); }, kill_world: (o) => { N(o, "bandpass", 1300, 200, 1, 0.55, 0.5); M(o, 480, glass, 0.6, 0.06, 0, 0.4); },
  loot: (o) => { M(o, 784, glass, 0.35, 0.07); M(o, 1175, glass, 0.4, 0.06, 0.07); N(o, "highpass", 6000, 5000, 1, 0.07, 0.15); }, rare: (o) => [784, 988, 1175, 1568].forEach((f, i) => M(o, f, glass, 0.6, 0.07, i * 0.07)), bank: (o) => { [392, 494, 587, 784].forEach((f, i) => M(o, f, [1, 2, 3.01], 1, 0.075, i * 0.075)); B(o, 98, 49, 0.6, 0.6); N(o, "highpass", 5000, 7000, 0.8, 0.5, 0.12, 0.1, 0.2); }, med: (o) => { M(o, 523, [1, 1.5, 2], 0.5, 0.07); M(o, 784, [1, 2], 0.6, 0.06, 0.1); },
  alarm: (o) => { for (const a of [0, 0.17]) { M(o, 415, [1, 1.41, 2], 0.15, 0.09, a); N(o, "bandpass", 830, 830, 8, 0.12, 0.3, a); } }, rotate: (o) => { M(o, 494, [1, 1.5, 2], 0.4, 0.06); M(o, 370, [1, 1.5, 2], 0.6, 0.06, 0.15); }, start: (o) => { B(o, 65, 62, 1.2, 0.8, 0, "sawtooth"); M(o, 131, bronze, 1.8, 0.12); N(o, "lowpass", 2500, 300, 1, 0.6, 0.6); }, over: (o) => { M(o, 196, bronze, 2.2, 0.14); B(o, 98, 49, 1, 0.6); },
  ready: (o) => { M(o, 988, [1, 2.01], 0.22, 0.045); M(o, 1319, [1, 2.01], 0.26, 0.04, 0.05); }, ui: (o) => { N(o, "bandpass", 2600, 1900, 5, 0.03, 0.4); M(o, 660, [1, 2], 0.05, 0.04); }, pick: (o) => { M(o, 659, [1, 1.5, 2], 0.4, 0.07); N(o, "highpass", 4500, 6500, 1, 0.14, 0.18); B(o, 160, 80, 0.12, 0.4); },
  step_stone: (o) => { N(o, "bandpass", 850 + Math.random() * 260, 420, 1.1, 0.075, 0.42); B(o, 95, 55, 0.07, 0.3); N(o, "highpass", 3600, 2600, 0.8, 0.03, 0.09, 0.012); }, step_metal: (o) => { M(o, 260 + Math.random() * 50, steel, 0.13, 0.055); N(o, "bandpass", 1300, 600, 1.3, 0.06, 0.38); B(o, 110, 62, 0.07, 0.28); }, step_wet: (o) => { N(o, "bandpass", 620, 1700, 1.6, 0.11, 0.36); B(o, 90, 55, 0.07, 0.3); }, step_soft: (o) => N(o, "lowpass", 700, 240, 0.8, 0.1, 0.42), land: (o) => { B(o, 100, 36, 0.2, 0.85); N(o, "lowpass", 1100, 170, 0.8, 0.17, 0.75); }, jump: (o) => N(o, "bandpass", 340, 760, 1, 0.13, 0.3, 0, 0.04),
};
for (let i = 0; i < 6; i++) S["ult_" + i] = (o) => { const f = [110, 82, 98, 73, 65, 131][i]; B(o, f * 0.5, f * 0.75, 0.75, 0.9, 0, "sawtooth"); N(o, "bandpass", 220, 4200, 1.2, 0.72, 0.7, 0, 0.62); M(o, f * 2, i === 4 ? bronze : [1, 1.5, 2.01, 3], 1, 0.1, 0, 1.5); N(o, "highpass", 2800, 5500, 0.8, 0.1, 0.5); };
export function voice(k: string, gain = 1, pan = 0, distance = 0) {
  if (!ctx || off || gain < 0.02 || !S[k] || ctx.currentTime - (last[k] ?? -1) < 0.035) return;
  last[k] = ctx.currentTime;
  const v = ctx.createGain(), lp = ctx.createBiquadFilter(), p = ctx.createStereoPanner(), send = ctx.createGain(); v.gain.value = 0.62; lp.type = "lowpass"; lp.frequency.value = Math.max(900, 17000 * Math.exp(-distance / 17)); p.pan.value = Math.max(-0.92, Math.min(0.92, pan)); send.gain.value = Math.min(0.75, 0.14 + distance / 55);
  v.connect(lp).connect(p); p.connect(master); p.connect(send).connect(wet);
  const t = ctx.currentTime + 0.004 + Math.min(0.1, distance / 340);
  if (samples[k]) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = samples[k]; s.playbackRate.value = 0.96 + Math.random() * 0.08; g.gain.value = gain; s.connect(g).connect(v); s.start(t); } else S[k]({ t, g: gain, out: v });
  setTimeout(() => { p.disconnect(); send.disconnect(); }, 6000);
}
export const play = (k: string, gain = 1) => voice(k, gain, 0, 0);
export const names = Object.keys(S);
// ── 動態音樂：以預排節拍器推進，依大廳／對戰／殘局切換密度
let next = 0, beat = 0; const roots = [55, 55, 65.4, 49], scale = [1, 1.2, 1.5, 1.8, 2, 2.4, 3];
export function ambience(lobby: boolean, tension: number) {
  if (!ctx || ctx.state !== "running" || off) return;
  const t = ctx.currentTime; if (next < t - 0.5) next = t + 0.05;
  const len = lobby ? 0.3 : 0.254 - tension * 0.03;
  while (next < t + 0.12) {
    const o: O = { t: next, g: lobby ? 0.55 : 0.34 + tension * 0.3, out: music }, b = beat % 16, bar = Math.floor(beat / 16), r = roots[bar % 4];
    if (b === 0) for (const k of [1, 1.5, 2.4]) pad(o, r * 2 * k, len * 16, 0.05);
    if (!lobby || bar % 2) { if (b % 8 === 0) B(o, 88, 38, 0.24, 0.6); if (b % 8 === 4) N(o, "bandpass", 1500, 900, 1, 0.09, 0.2); if (b % 4 === 2) N(o, "highpass", 7000, 6000, 1, 0.03, 0.08); }
    if (tension > 0.5) { if (b % 2 === 0) N(o, "highpass", 8000, 7000, 1, 0.025, 0.1); if (b === 6 || b === 11) B(o, 88, 38, 0.2, 0.6); if (b % 2) B(o, r * 2, r * 2, 0.1, 0.2, 0, "sawtooth"); }
    if ((beat * 7 + bar * 3) % (lobby ? 5 : 7) === 0) M(o, r * 8 * scale[(beat * 5 + bar) % 7], [1, 2.01], 0.5, 0.022);
    if (b % 4 === 0) B(o, r, r, len * 2.6, 0.3, 0, "triangle");
    beat++; next += len;
  }
}
function pad(o: O, f: number, d: number, g: number) { for (const k of [0.996, 1.004]) { const s = ctx!.createOscillator(), l = ctx!.createBiquadFilter(), v = ctx!.createGain(); s.type = "sawtooth"; s.frequency.value = f * k; l.type = "lowpass"; l.frequency.setValueAtTime(260, o.t); l.frequency.linearRampToValueAtTime(760, o.t + d * 0.5); l.frequency.linearRampToValueAtTime(280, o.t + d); v.gain.setValueAtTime(0.0001, o.t); v.gain.linearRampToValueAtTime(g * o.g, o.t + d * 0.3); v.gain.linearRampToValueAtTime(0.0001, o.t + d * 1.05); s.connect(l).connect(v).connect(o.out); s.start(o.t); s.stop(o.t + d * 1.06); } }
export function mute() { off = !off; if (ctx) master.gain.value = off ? 0 : 0.85; return off; }
