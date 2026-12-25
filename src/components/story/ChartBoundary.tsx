import { Component, type ReactNode } from 'react'
import { FiguresTable } from './FiguresTable'

export class ChartBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert">
        <p className="mb-3 text-ink">The chart could not load. Here are the figures.</p>
        <FiguresTable />
      </div>
    )
  }
}
