/** A year is unusual when its revenue differs from its neighbours by at least this factor. */
export const SCALE_FACTOR = 10

export type ScalePoint = { year: string; revenue: number | null }
export type ScaleOutlier = { year: string; direction: 'far-below' | 'far-above'; neighbours: string[] }

const compare = (value: number, other: number) => (value * SCALE_FACTOR <= other ? 'far-below' : value >= other * SCALE_FACTOR ? 'far-above' : null)

/**
 * Looks for revenue out of scale with the reported years around it. Zero and negative values
 * have no meaningful ratio and are left to other rules.
 * Years with a neighbour on both sides must differ from both, in the same direction.
 * The first and last years are then compared with their nearest neighbour not already flagged.
 */
export function findScaleOutliers(points: readonly ScalePoint[]): ScaleOutlier[] {
  const reported = points.filter((p): p is { year: string; revenue: number } => p.revenue !== null && p.revenue > 0)
  const outliers: ScaleOutlier[] = []

  for (let i = 1; i < reported.length - 1; i++) {
    const [before, here, after] = [reported[i - 1]!, reported[i]!, reported[i + 1]!]
    const direction = compare(here.revenue, before.revenue)
    if (direction && direction === compare(here.revenue, after.revenue)) outliers.push({ year: here.year, direction, neighbours: [before.year, after.year] })
  }

  if (reported.length > 2) {
    const flagged = new Set(outliers.map((o) => o.year))
    for (const [edge, others] of [[reported[0]!, reported.slice(1)], [reported.at(-1)!, reported.slice(0, -1).reverse()]] as const) {
      const neighbour = others.find((p) => !flagged.has(p.year))
      const direction = neighbour && compare(edge.revenue, neighbour.revenue)
      if (direction) outliers.push({ year: edge.year, direction, neighbours: [neighbour.year] })
    }
  }
  return outliers
}
