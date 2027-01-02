import { NextBar, Stage, StepHeader } from '../../activity-kit'
import { JOBS } from './content'
import { Scene } from './Scene'
import type { StepProps } from './state'

export function Start({ go }: StepProps) {
  return (
    <>
      <StepHeader title="Can you pick the right AI for the job?">Six people need an app. Choose which kind of AI to build, then run it and see if it works.</StepHeader>
      <Stage>
        <div aria-hidden className="mx-auto grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
          {JOBS.map((j) => (
            <Scene key={j.id} job={j.id} />
          ))}
        </div>
        <p className="mt-4 text-center text-[1rem] font-semibold">The apps here are pretend. No real AI runs on this page.</p>
      </Stage>
      <NextBar onNext={() => go(1)} nextLabel="Start" />
    </>
  )
}
