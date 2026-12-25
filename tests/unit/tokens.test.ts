import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8')
// First declaration wins: later blocks are media overrides and the Tailwind mapping.
const vars = new Map<string, string>()
for (const [, name, value] of css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)) {
  if (!vars.has(name!)) vars.set(name!, value!.trim())
}
const resolve = (name: string): string => {
  const value = vars.get(name)
  if (!value) throw new Error(`missing token ${name}`)
  const reference = /^var\((--[\w-]+)\)$/.exec(value)
  return reference ? resolve(reference[1]!) : value
}
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: string, b: string) => {
  const [high, low] = [luminance(resolve(a)), luminance(resolve(b))].sort((x, y) => y - x)
  return (high! + 0.05) / (low! + 0.05)
}

const text: Array<[string, string]> = [
  ['--color-text', '--color-page'],
  ['--color-text-body', '--color-surface'],
  ['--color-text-muted', '--color-page'],
  ['--color-text-muted', '--color-surface'],
  ['--color-text-body', '--color-surface-strong'],
  ['--color-action', '--color-page'],
  ['--color-action', '--color-action-soft'],
  ['--color-text-muted', '--color-action-soft'],
  ['--color-check', '--color-action-soft'],
  ['--color-page', '--color-action'],
  ['--color-page', '--color-action-press'],
  ['--color-check', '--color-check-soft'],
  ['--color-error', '--color-error-soft'],
  ['--color-success', '--color-success-soft'],
  ['--color-footer-text', '--color-footer'],
]
const marks = ['--color-revenue', '--color-profit', '--color-loss', '--color-flag', '--color-brand']

describe('token contrast (WCAG 2.2 AA)', () => {
  it.each(text)('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
  })
  it.each(marks)('%s on white is at least 3:1 (chart marks and focus)', (mark) => {
    expect(contrast(mark, '--color-page')).toBeGreaterThanOrEqual(3)
  })
})
