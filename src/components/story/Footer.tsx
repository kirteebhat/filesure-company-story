import { fictionalNote } from '../../data/filings'

export function Footer() {
  return (
    <footer className="bg-footer text-footer-text">
      <div className="container-story py-10">
        <p className="t-subtitle text-footer-strong!">{fictionalNote}</p>
        <p className="t-small mt-2 max-w-(--width-reading)">
          This is a take-home project built for FileSure’s hiring process. It is not an official FileSure page and should not be used for any decision about a real company.
        </p>
        <p className="t-small mt-4">
          <a href="https://careers.filesure.in/public/data/filings.json" className="hit-area text-footer-strong! underline">
            Source data (JSON)
          </a>
        </p>
      </div>
    </footer>
  )
}
