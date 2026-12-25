export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex h-15 items-center gap-3">
        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto" />
        <span aria-hidden="true" className="h-5 w-px bg-line" />
        <span className="t-small font-medium text-ink">Company story</span>
      </div>
    </header>
  )
}
