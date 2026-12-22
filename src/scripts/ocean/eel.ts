/* =============================================================
   Eel: 「トップに戻る」ボタンのウナギ（上から見た図、頭が真上）
   - 背骨の曲線に太さを付けて外形を作る。絵柄はマンタと同じ線画
   - 頭はほぼ揺れず、尾に向かって大きくなる波が後ろへ流れる
   ============================================================= */

export const EEL_VIEW = { w: 56, h: 112 }

const TOP = 4
const LENGTH = 102
const STEPS = 40

type P = [number, number]

const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** 0 → 1 に立ち上がる四分円。鼻先と尾の先を丸く閉じるのに使う */
const round = (t: number) => Math.sqrt(1 - (1 - Math.max(0, Math.min(1, t))) ** 2)

/** 背骨上の点。s は 0（鼻先）〜 1（尾の先） */
function spine(s: number, phase: number): P {
  const amp = 0.5 + 11.5 * smooth(0.1, 0.8, s)
  return [EEL_VIEW.w / 2 + amp * Math.sin(s * 8 - phase), TOP + LENGTH * s]
}

/** 体の半分の太さ：丸い鼻先 → ほぼ一定の長い胴 → 尾へゆるやかに細く */
const halfWidth = (s: number) =>
  7.2 * round(s / 0.1) * (1 - 0.66 * smooth(0.35, 0.97, s)) * round((0.97 - s) / 0.03)

export type EelShape = { body: string; fin: string; pectorals: string; eyes: [P, P] }

/** phase を増やすと波が頭から尾へ流れる */
export function eelShape(phase: number): EelShape {
  /** 背骨から左右に d だけ離れた点（正 = 右） */
  const at = (s: number, d: number): P => {
    const a = spine(s - 0.004, phase), b = spine(s + 0.004, phase)
    const dx = b[0] - a[0], dy = b[1] - a[1]
    const n = Math.hypot(dx, dy)
    const [x, y] = spine(s, phase)
    return [x + (dy / n) * d, y - (dx / n) * d]
  }
  const p = (s: number, d: number) => at(s, d).map((v) => v.toFixed(1)).join(' ')

  /** from から to まで片側をなぞる。両端の丸みがつぶれないよう端ほど点を細かく取る */
  const edge = (from: number, to: number, width: (s: number) => number) =>
    Array.from({ length: STEPS + 1 }, (_, i) => {
      const s = from + ((to - from) * (1 - Math.cos((Math.PI * i) / STEPS))) / 2
      return p(s, width(s))
    })
  const outline = (right: string[], left: string[]) => `M${[...right, ...left.reverse()].join('L')}Z`

  // 背びれ → 尾びれ → 尻びれが一続きになった、ウナギらしい帯状のひれ
  const finWidth = (start: number) => (s: number) =>
    (halfWidth(Math.min(s, 0.93)) + 3.8 * smooth(start, start + 0.16, s)) * round((1 - s) / 0.09)

  // 胸びれ：頭の後ろに小さく、後ろ向きに流れる
  const pectoral = (k: 1 | -1) =>
    `M${p(0.2, k * 6)}C${p(0.21, k * 11)} ${p(0.27, k * 13)} ${p(0.315, k * 11.5)}C${p(0.3, k * 8.5)} ${p(0.285, k * 7)} ${p(0.27, k * 6)}Z`

  return {
    body: outline(edge(0, 0.97, halfWidth), edge(0, 0.97, (s) => -halfWidth(s))),
    fin: outline(edge(0.32, 1, finWidth(0.32)), edge(0.52, 1, (s) => -finWidth(0.52)(s))),
    pectorals: pectoral(1) + pectoral(-1),
    eyes: [at(0.085, 4), at(0.085, -4)],
  }
}
