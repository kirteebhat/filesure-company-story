/* Stops a year label such as "2020-21" from breaking across two lines at its hyphen, and an amount from
   parting from its minus sign, which would make a loss read as a profit. */
export function KeepYears({ text }: { text: string }) {
  return text.split(/(\d{4}-\d{2}|−₹?\d[\d,.]*)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
