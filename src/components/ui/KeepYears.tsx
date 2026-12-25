/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen. */
export function KeepYears({ text }: { text: string }) {
  return text.split(/(\d{4}-\d{2})/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
