import { describe, expect, it } from 'vitest'
import { decodeHash, opensElsewhere } from '../../src/lib/links'

const plainClick = { button: 0, ctrlKey: false, metaKey: false, shiftKey: false, altKey: false }

describe('in-page links', () => {
  it('leaves clicks meant for another tab or window to the browser', () => {
    expect(opensElsewhere(plainClick)).toBe(false)
    for (const key of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey']) expect(opensElsewhere({ ...plainClick, [key]: true })).toBe(true)
    expect(opensElsewhere({ ...plainClick, button: 1 })).toBe(true)
  })

  it('reads an encoded address, and keeps one that cannot be decoded', () => {
    expect(decodeHash('#filing-S%2012%2F04%20%C3%A9')).toBe('#filing-S 12/04 é')
    expect(decodeHash('#filing-S1204')).toBe('#filing-S1204')
    expect(decodeHash('#filing-%')).toBe('#filing-%')
  })
})
