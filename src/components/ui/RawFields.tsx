/** A filing record exactly as it appears in the source file. */
export function RawFields({ record }: { record: object }) {
  return (
    <dl className="mt-2 grid grid-cols-[minmax(0,max-content)_minmax(6ch,1fr)] gap-x-4 gap-y-1 text-xs">
      {Object.entries(record).map(([key, value]) => (
        <div key={key} className="col-span-2 grid grid-cols-subgrid">
          <dt className="font-mono wrap-anywhere text-muted" translate="no">
            {key}
          </dt>
          <dd className="font-mono wrap-anywhere text-ink">{JSON.stringify(value)}</dd>
        </div>
      ))}
    </dl>
  )
}
