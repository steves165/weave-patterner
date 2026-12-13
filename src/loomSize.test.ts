import { describe, expect, it } from 'vitest'
import { commitNumber, rangeText, resizeLoss } from './loomSize'
import { greenBlocks } from './testUtils'
import { defaultDraft } from './weave'

describe('commitNumber', () => {
  it('commits whole numbers in range as they are, rounding', () => {
    expect(commitNumber('8', 4, 2, 128, 'shafts')).toEqual({ value: 8, note: null })
    expect(commitNumber('7.6', 4, 2, 128, 'shafts')).toEqual({ value: 8, note: null })
    expect(commitNumber('128', 4, 2, 128, 'shafts')).toEqual({ value: 128, note: null })
  })

  it('says when it holds a number to the limits', () => {
    expect(commitNumber('999', 4, 2, 128, 'shafts')).toEqual({ value: 128, note: 'Max 128 shafts — set to 128' })
    expect(commitNumber('0', 4, 2, 128, 'shafts')).toEqual({ value: 2, note: 'Min 2 shafts — set to 2' })
    expect(commitNumber('-3', 32, 4, 2048, 'picks')).toEqual({ value: 4, note: 'Min 4 picks — set to 4' })
    expect(commitNumber('60', 0, 0, 50)).toEqual({ value: 50, note: 'Max 50 — set to 50' })
  })

  it('keeps the current value for empty or non-numeric text, rather than the minimum', () => {
    expect(commitNumber('', 8, 2, 128, 'shafts')).toEqual({ value: 8, note: null })
    expect(commitNumber('  ', 8, 2, 128, 'shafts')).toEqual({ value: 8, note: null })
    expect(commitNumber('abc', 8, 2, 128, 'shafts')).toEqual({ value: 8, note: null })
  })

  it('writes the range with an en dash', () => {
    expect(rangeText(2, 128)).toBe('2–128')
  })
})

describe('resizeLoss', () => {
  it('counts ends threaded on shafts that go, and picks on treadles that go', () => {
    const d = defaultDraft()
    const onHigh = d.threading.filter((s) => s >= 2).length
    const pressed = d.treadling.filter((row) => row.some((on, t) => on && t >= 2)).length
    expect(onHigh).toBeGreaterThan(0)
    expect(resizeLoss(d, { shafts: 2 })).toBe(`${onHigh} ends on shafts 3–4 now unthreaded`)
    expect(resizeLoss(d, { treadles: 2 })).toBe(`${pressed} picks lost treadles 3–4`)
    expect(resizeLoss(d, { shafts: 3, treadles: 3 }, true)).toMatch(
      /ends? on shafts 4 now unthreaded; \d+ picks? no longer lift shafts 4$/,
    )
  })

  it('says nothing when the loom grows or nothing used what goes', () => {
    expect(resizeLoss(greenBlocks(), { shafts: 8 })).toBeNull()
    const d = defaultDraft()
    d.threading = d.threading.map(() => 0)
    expect(resizeLoss(d, { shafts: 2 })).toBeNull()
  })
})
