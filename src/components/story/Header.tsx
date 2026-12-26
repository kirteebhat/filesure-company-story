export function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex min-h-15 flex-wrap items-center gap-x-3 gap-y-1 py-2">
        <img src="/filesure-logo.png" alt="FileSure" width={164} height={24} className="h-6 w-auto max-w-full object-contain object-left" />
        <span aria-hidden="true" className="h-5 w-px bg-line" />
        <span className="t-small font-medium text-ink">Company story</span>
      </div>
    </header>
  )
}
