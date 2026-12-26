import { formatInrShort } from '../../lib/format'

/** A short rupee amount that keeps its unit beside it, and lets them part only when very large text leaves no room. */
export const Amount = ({ rupees }: { rupees: number }) => (
  <span className="inline-block whitespace-nowrap max-[14rem]:whitespace-normal">{formatInrShort(rupees).replace('\u00a0', ' ')}</span>
)
