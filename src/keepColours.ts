/**
 * "Keep my colours": a choice, remembered in this browser, to keep the warp and weft colours you have when a pattern
 * comes in from somewhere else (a saved pattern, a preset, a block from the store, a new pattern), so only its weave
 * changes.
 */
import { useSyncExternalStore } from 'react'
import type { Draft } from './weave'

export const KEEP_COLOURS_KEY = 'weave-keep-colours'

const listeners = new Set<() => void>()

/** Whether colours are kept, as last chosen (off unless chosen). */
export function keepingColours(): boolean {
  try {
    return localStorage.getItem(KEEP_COLOURS_KEY) === '1'
  } catch {
    return false
  }
}

/** Remembers the choice and tells everything showing it. */
export function setKeepingColours(on: boolean): void {
  try {
    if (on) localStorage.setItem(KEEP_COLOURS_KEY, '1')
    else localStorage.removeItem(KEEP_COLOURS_KEY)
  } catch {
    // just not remembered
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** The choice and a way to change it, kept in step everywhere it's shown. */
export function useKeepColours(): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, keepingColours, () => false)
  return [on, setKeepingColours]
}

/** `colours` repeated (from the one at `start`) to make `n`. */
export function repeatColours(colours: string[], n: number, start = 0): string[] {
  if (!colours.length) return []
  return Array.from({ length: n }, (_, i) => colours[(start + i) % colours.length])
}

/**
 * `next` in the colours of `current`: its warp and weft colours repeated across `next`'s ends and picks. A stripe
 * remembered on `current` stays when that side is the same length; `next`'s own stripes go, as do its blocks'
 * claims on the weft colours, so the weft stays yours.
 */
export function withColoursOf(next: Draft, current: Draft): Draft {
  const { stripes: _, blocks, ...rest } = next
  const stripes = {
    ...(current.stripes?.warp && current.ends === next.ends ? { warp: current.stripes.warp } : {}),
    ...(current.stripes?.weft && current.picks === next.picks ? { weft: current.stripes.weft } : {}),
  }
  const ownBlocks = blocks?.map((b) => {
    if (!b.weave?.weft) return b
    const { weft: __, ...weave } = b.weave
    return { ...b, weave }
  })
  return {
    ...rest,
    warpColors: repeatColours(current.warpColors, next.ends),
    weftColors: repeatColours(current.weftColors, next.picks),
    ...(ownBlocks ? { blocks: ownBlocks } : {}),
    ...(stripes.warp || stripes.weft ? { stripes } : {}),
  }
}
