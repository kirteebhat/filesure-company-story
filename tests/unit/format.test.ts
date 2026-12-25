import { describe, expect, it } from 'vitest'
import { formatDate, formatInrExact, formatInrShort } from '../../src/lib/format'

const plain = (text: string) => text.replace(/\u00a0/g, ' ')

describe('money and dates', () => {
  it('uses lakh and crore', () => {
    expect(plain(formatInrShort(112_460_000))).toBe('₹11.25 crore')
    expect(plain(formatInrShort(1_840_000))).toBe('₹18.4 lakh')
    expect(plain(formatInrShort(-2_260_000))).toBe('−₹22.6 lakh')
    expect(plain(formatInrShort(77_000))).toBe('₹77,000')
    expect(plain(formatInrShort(0))).toBe('₹0')
  })
  it('groups digits the Indian way', () => {
    expect(formatInrExact(112_460_000)).toBe('₹11,24,60,000')
    expect(formatInrExact(-310_000)).toBe('−₹3,10,000')
  })
  it('writes dates without ambiguity', () => {
    expect(formatDate('2019-10-29')).toBe('29 Oct 2019')
  })
})
