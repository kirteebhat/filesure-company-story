import { Component, type ReactNode } from 'react'

/* Last resort: if anything fails to draw, say so and point at the source instead of going blank. */
export class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main role="alert" className="container-reading py-16">
        <h1 className="t-title">This page could not be shown</h1>
        <p className="mt-3">
          Something went wrong while drawing it. You can still read the <a href="https://careers.filesure.in/public/data/filings.json" className="underline">source data</a>.
        </p>
      </main>
    )
  }
}
