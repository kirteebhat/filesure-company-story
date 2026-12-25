import type { Unit } from '../../data/models'

/** Power of ten that turns one unit into rupees. */
const exponent: Record<Unit, number> = { rupees: 0, lakhs: 5, crores: 7 }

/**
 * Converts a filed value to integer rupees by moving the decimal point in its text,
 * so no floating-point multiplication happens (0.77 × 100000 is not exactly 77000 in binary).
 * Returns null instead of rounding when the value cannot be a whole number of rupees.
 */
export function toRupees(value: number, unit: Unit): number | null {
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(value))
  if (!match) return null
  const [, sign, whole, fraction = ''] = match
  if (fraction.length > exponent[unit]) return null
  const rupees = Number(whole + fraction.padEnd(exponent[unit], '0'))
  if (!Number.isSafeInteger(rupees)) return null
  return sign && rupees !== 0 ? -rupees : rupees
}
