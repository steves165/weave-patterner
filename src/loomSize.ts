import type { Draft } from './weave'

/** The allowed range of a number field, for its helper text: "2–128". */
export const rangeText = (min: number, max: number) => `${min}–${max}`

/**
 * What a number field commits when typed text is entered: the whole number, held to `min`…`max`, and a note when it
 * had to be moved there, such as "Max 128 shafts — set to 128". Empty or non-numeric text keeps `current`, so
 * clearing a field and leaving it doesn't shrink the loom to its minimum.
 */
export function commitNumber(
  text: string,
  current: number,
  min: number,
  max: number,
  unit?: string,
): { value: number; note: string | null } {
  const typed = Number(text)
  if (text.trim() === '' || !Number.isFinite(typed)) return { value: current, note: null }
  const n = Math.round(typed)
  const what = unit ? ` ${unit}` : ''
  if (n > max) return { value: max, note: `Max ${max}${what} — set to ${max}` }
  if (n < min) return { value: min, note: `Min ${min}${what} — set to ${min}` }
  return { value: n, note: null }
}

const span = (from: number, to: number) => (from === to ? `${from}` : `${from}–${to}`)
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

/**
 * What fewer shafts or treadles would take out of the draft, for a message after the change: ends threaded on the
 * shafts that go, and picks using the treadles (or, in a lift plan, shafts) that go. Null when nothing is lost.
 */
export function resizeLoss(d: Draft, dims: { shafts?: number; treadles?: number }, liftplan = false): string | null {
  const notes: string[] = []
  const shafts = dims.shafts ?? d.shafts
  const treadles = dims.treadles ?? d.treadles
  const unthreaded = d.threading.filter((s) => s >= shafts).length
  if (unthreaded > 0) notes.push(`${count(unthreaded, 'end')} on shafts ${span(shafts + 1, d.shafts)} now unthreaded`)
  const lost = d.treadling.filter((row) => row.some((on, t) => on && t >= treadles)).length
  const gone = span(treadles + 1, d.treadles)
  if (lost > 0)
    notes.push(
      liftplan
        ? `${count(lost, 'pick')} no longer lift shafts ${gone}`
        : `${count(lost, 'pick')} lost treadles ${gone}`,
    )
  return notes.length > 0 ? notes.join('; ') : null
}
