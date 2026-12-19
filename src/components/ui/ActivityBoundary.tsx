import { Component, Fragment, type ReactNode } from 'react'
import { clearState } from '../../activity-kit/store'
import { TuniStage } from './TuniStage'

/** A lazy chunk that didn't arrive (offline, or the site was updated since the page opened). */
const isChunkError = (e: unknown) =>
  e instanceof Error &&
  (e.name === 'ChunkLoadError' || /dynamically imported module|module script failed|loading (css )?chunk/i.test(e.message))

type Props = { slug: string; children: ReactNode }
type State = { failed: boolean; chunk: boolean; tries: number }

/** If an activity fails to load or crashes, say so kindly and offer a way back in instead of a blank page. */
export class ActivityBoundary extends Component<Props, State> {
  state: State = { failed: false, chunk: false, tries: 0 }

  static getDerivedStateFromError(error: unknown): Partial<State> {
    return { failed: true, chunk: isChunkError(error) }
  }

  /** Forget this activity's saved answers (a bad save is the usual cause of a crash), then mount it again. */
  startFresh = () => {
    clearState(this.props.slug)
    this.setState((s) => ({ failed: false, chunk: false, tries: s.tries + 1 }))
  }

  render() {
    const { failed, chunk, tries } = this.state
    if (!failed) return <Fragment key={tries}>{this.props.children}</Fragment>
    return (
      <div role="alert" className="card flex flex-col items-center px-6 py-12 text-center sm:py-16">
        <TuniStage mood="wrong" size={140} />
        {chunk ? (
          <>
            <p className="mt-5 text-h3">The activity didn't load.</p>
            <p className="mt-2 max-w-md font-semibold text-ink-muted">Check your internet connection and try again. Anything you had already done is still saved in this browser.</p>
          </>
        ) : (
          <>
            <p className="mt-5 text-h3">This activity hit a snag.</p>
            <p className="mt-2 max-w-md font-semibold text-ink-muted">Try again. If it keeps happening, start fresh.</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Try again
          </button>
          {!chunk && (
            <button type="button" className="btn btn-outline" onClick={this.startFresh}>
              Start fresh
            </button>
          )}
        </div>
      </div>
    )
  }
}
