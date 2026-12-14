import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PRESETS } from './colors'
import { addBlock, presetIntoBlock } from './endBlocks'
import { KEEP_COLOURS_KEY, keepingColours, repeatColours, setKeepingColours, withColoursOf } from './keepColours'
import { type Draft, defaultDraft, resizeDraft } from './weave'

describe('keep my colours', () => {
  let stored: Record<string, string>
  beforeEach(() => {
    stored = {}
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => stored[k] ?? null,
      setItem: (k: string, v: string) => {
        stored[k] = v
      },
      removeItem: (k: string) => {
        delete stored[k]
      },
    })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('is off until chosen, and remembers the choice', () => {
    expect(keepingColours()).toBe(false)
    setKeepingColours(true)
    expect(stored[KEEP_COLOURS_KEY]).toBe('1')
    expect(keepingColours()).toBe(true)
    setKeepingColours(false)
    expect(stored[KEEP_COLOURS_KEY]).toBeUndefined()
    expect(keepingColours()).toBe(false)
  })

  it('is just off when the browser storage is unavailable', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {
        throw new Error('blocked')
      },
      removeItem: () => {
        throw new Error('blocked')
      },
    })
    expect(keepingColours()).toBe(false)
    expect(() => setKeepingColours(true)).not.toThrow()
  })

  it('repeats a colour sequence to any length, from any point', () => {
    expect(repeatColours(['a', 'b', 'c'], 7)).toEqual(['a', 'b', 'c', 'a', 'b', 'c', 'a'])
    expect(repeatColours(['a', 'b', 'c'], 4, 2)).toEqual(['c', 'a', 'b', 'c'])
    expect(repeatColours([], 3)).toEqual([])
  })
})

describe('a pattern in your colours', () => {
  const striped = (): Draft => {
    const d = defaultDraft()
    return {
      ...d,
      warpColors: d.warpColors.map((_, i) => (i % 3 === 0 ? '#111111' : '#eeeeee')),
      weftColors: d.weftColors.map((_, i) => (i % 2 ? '#aa0000' : '#00aa00')),
    }
  }

  it('keeps the weave of the new pattern and carries your colours across it', () => {
    const mine = striped()
    const gingham = PRESETS.find((p) => p.name === 'Gingham')?.build('#000000', '#ffffff', '#ff0000')
    if (!gingham) throw new Error('no gingham')
    const next = withColoursOf(gingham, mine)
    expect(next.threading).toEqual(gingham.threading)
    expect(next.tieup).toEqual(gingham.tieup)
    expect(next.treadling).toEqual(gingham.treadling)
    expect(next.warpColors).toEqual(repeatColours(mine.warpColors, gingham.ends))
    expect(next.weftColors).toEqual(repeatColours(mine.weftColors, gingham.picks))
  })

  it('carries a sequence on across a bigger pattern', () => {
    const bigger = resizeDraft(defaultDraft(), { ends: 40, picks: 36 })
    const next = withColoursOf(bigger, striped())
    expect(next.warpColors).toHaveLength(40)
    // End 33 starts the 32-end sequence again: end 1's colour.
    expect(next.warpColors[32]).toBe('#111111')
    expect(next.weftColors).toHaveLength(36)
  })

  it("keeps your remembered stripes when that side is the same length, and drops the pattern's own", () => {
    const stripe = { runs: [{ color: '#111111', count: 1 }], from: 1, to: 32 }
    const mine = { ...striped(), stripes: { warp: stripe, weft: stripe } }
    const theirs = { ...resizeDraft(defaultDraft(), { picks: 40 }), stripes: { warp: { ...stripe, from: 2 } } }
    const next = withColoursOf(theirs, mine)
    expect(next.stripes).toEqual({ warp: stripe })
    expect(withColoursOf(resizeDraft(defaultDraft(), { ends: 8, picks: 8 }), mine).stripes).toBeUndefined()
  })

  it("stops the pattern's blocks taking over the weft colours", () => {
    const preset = PRESETS[0].build('#000000', '#ffffff', '#ff0000')
    const woven = presetIntoBlock(addBlock(defaultDraft(), 0, 7, 'A'), 0, preset, { name: 'P' })
    expect(woven.blocks?.[0].weave?.weft).toBe(true)
    const next = withColoursOf(woven, striped())
    expect(next.blocks?.[0].weave?.weft).toBeUndefined()
    expect(next.blocks?.[0].weave?.name).toBe('P')
    expect(next.weftColors).toEqual(striped().weftColors.slice(0, next.picks))
  })
})
