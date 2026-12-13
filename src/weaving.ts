import { isLayered, type LayerMap, layerMap, pickLayers } from './layers'
import { computeDrawdown, type Draft } from './weave'

/** What to do for one pick (0-based), with 1-based treadle and shaft numbers for display. */
export function pickInfo(d: Draft, pick: number) {
  const row = d.treadling[pick]
  const treadles = row.flatMap((on, t) => (on ? [t + 1] : []))
  const shafts = Array.from({ length: d.shafts }, (_, s) => s).filter((s) => row.some((on, t) => on && d.tieup[s][t]))
  return { treadles, shafts: shafts.map((s) => s + 1), color: d.weftColors[pick] }
}

/** Where the weaver has got to: pick within the draft and how many full repeats are done. */
export interface Progress {
  pick: number
  repeat: number
}

export function step({ pick, repeat }: Progress, picks: number, delta: 1 | -1): Progress {
  const next = pick + delta
  if (next >= picks) return { pick: 0, repeat: repeat + 1 }
  if (next < 0) return repeat > 0 ? { pick: picks - 1, repeat: repeat - 1 } : { pick: 0, repeat: 0 }
  return { pick: next, repeat }
}

const key = (name: string) => `weave-progress:${name}`

/** Progress is remembered per pattern name in this browser. Storage can be unavailable, so failures are ignored. */
export function loadProgress(name: string, picks: number): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(key(name)) ?? 'null') as Progress | null
    if (p && Number.isInteger(p.pick) && Number.isInteger(p.repeat) && p.pick >= 0 && p.pick < picks && p.repeat >= 0)
      return p
  } catch {
    // fall through to the start
  }
  return { pick: 0, repeat: 0 }
}

export function saveProgress(name: string, progress: Progress) {
  try {
    localStorage.setItem(key(name), JSON.stringify(progress))
  } catch {
    // progress just won't be remembered
  }
}

/** True when this pick's weft differs from the one before (wrapping round to the last pick for pick 1). */
export const weftChanges = (d: Draft, pick: number) =>
  d.picks > 1 && d.weftColors[pick].toLowerCase() !== d.weftColors[(pick - 1 + d.picks) % d.picks].toLowerCase()

/**
 * What to do for one end (0-based) when threading: its shaft (1-based, or null if it's left empty), its colour, and
 * which heddle that is on its shaft counting from end 1, so a threader can check their place.
 */
export function endInfo(d: Draft, end: number) {
  const shaft = d.threading[end]
  const heddle = shaft < 0 ? null : d.threading.slice(0, end + 1).filter((s) => s === shaft).length
  return { shaft: shaft < 0 ? null : shaft + 1, heddle, color: d.warpColors[end] }
}

/** Heddles needed on each shaft (1-based shafts as indices 0..shafts-1). */
export const heddleCounts = (d: Draft) =>
  Array.from({ length: d.shafts }, (_, s) => d.threading.filter((t) => t === s).length)

const threadKey = (name: string) => `thread-progress:${name}`

/** Which end the threader has reached, remembered per pattern in this browser. */
export function loadThreadProgress(name: string, ends: number): number {
  try {
    const n = JSON.parse(localStorage.getItem(threadKey(name)) ?? 'null')
    if (Number.isInteger(n) && n >= 0 && n < ends) return n
  } catch {
    // fall through to the start
  }
  return 0
}

export function saveThreadProgress(name: string, end: number) {
  try {
    localStorage.setItem(threadKey(name), JSON.stringify(end))
  } catch {
    // progress just won't be remembered
  }
}

/**
 * How well one side's layer map fits a cloth that really weaves in two layers: the share of crossings where it puts
 * an upper end over a lower pick, and a lower end under an upper pick, and what share of each go the wrong way. In
 * true double cloth the layers never cross like that, except where stitching ties them together, which goes one way
 * only; single-layer twills and block weaves (rosepath, bird's eye, overshot) have lift rates that look layered but
 * cross both ways.
 */
function layerFit(map: LayerMap, drawdown: boolean[][], side: 'face' | 'back') {
  let over = 0
  let overWrong = 0
  let under = 0
  let underWrong = 0
  drawdown.forEach((row, p) => {
    row.forEach((v, e) => {
      // From the back, a lifted end is underneath.
      const up = (side === 'face') === v
      const lowerEnd = map.lowerEnd[p][e]
      const lowerPick = map.lowerPick[p][e]
      if (!lowerEnd && lowerPick) {
        over++
        if (!up) overWrong++
      } else if (lowerEnd && !lowerPick) {
        under++
        if (up) underWrong++
      }
    })
  })
  const n = drawdown.length * (drawdown[0]?.length ?? 0)
  return { over: over / n, under: under / n, overWrong: overWrong / over, underWrong: underWrong / under }
}

/** Each layer covers about a quarter of the crossings in this way; much less and it's a few odd threads. */
const MIN_SHARE = 0.15
/**
 * Crossings that may go the wrong way in the clean direction: next to none (the layer map can slip a thread where
 * blocks meet). The other direction is left free, since stitching every pick can tie down most of a layer.
 */
const CLEAN = 0.005

/** Whether both sides' layer maps fit two layers that really separate; see `layerFit`. */
function separates(face: LayerMap, back: LayerMap, drawdown: boolean[][]) {
  if (!isLayered(face, back)) return false
  return (
    [
      ['face', face],
      ['back', back],
    ] as const
  ).every(([side, map]) => {
    const fit = layerFit(map, drawdown, side)
    return fit.over >= MIN_SHARE && fit.under >= MIN_SHARE && Math.min(fit.overWrong, fit.underWrong) <= CLEAN
  })
}

/** Whether a draft really weaves in two layers (double cloth, tubes, double width, stitched or block double cloth). */
export function weavesInLayers(d: Draft): boolean {
  const drawdown = computeDrawdown(d)
  return separates(layerMap(d, 'face', drawdown), layerMap(d, 'back', drawdown), drawdown)
}

/**
 * For weaving mode: which layer each pick weaves (see `pickLayers`), or nothing for single-layer cloth, even where
 * its lift rates look layered (herringbone, rosepath, bird's eye).
 */
export function layerGuide(d: Draft): ReturnType<typeof pickLayers> {
  const drawdown = computeDrawdown(d)
  const face = layerMap(d, 'face', drawdown)
  const back = layerMap(d, 'back', drawdown)
  return separates(face, back, drawdown) ? pickLayers(face, back) : []
}
