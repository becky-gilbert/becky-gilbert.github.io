import type { RefObject } from 'react'
import type { Demo } from '../../experiments/demos'
import './DemoPicker.css'

// Props are a component's inputs, like a function's parameters. TypeScript
// checks that whoever uses <DemoPicker> passes all of these.
interface DemoPickerProps {
  demos: Demo[]
  /** The id of the demo that just finished, if any. Its card gets `startRef`. */
  lastRun: string | null
  /** Lets the hero move focus back to the card the visitor came from. */
  startRef: RefObject<HTMLButtonElement | null>
  onStart: (demo: Demo) => void
}

// A card for each demo. The hero shows this once there's more than one demo.
export function DemoPicker({ demos, lastRun, startRef, onStart }: DemoPickerProps) {
  return (
    <div className="picker">
      <h2 className="picker__title">Try an experiment</h2>
      <ul className="picker__list">
        {/* A list needs a key on each item, so React can tell them apart between renders. */}
        {demos.map((demo) => (
          <li key={demo.id} className="picker__card">
            <h3 className="picker__name">
              {/* The button is the card's name, and its click area covers the whole card (see the CSS). */}
              <button
                // In React 19, ref is an ordinary prop, so a parent can hand one down like this.
                ref={demo.id === lastRun ? startRef : undefined}
                type="button"
                className="picker__button"
                aria-describedby={`demo-${demo.id}-about`}
                onClick={() => onStart(demo)}
              >
                {demo.name}
              </button>
            </h3>
            <p id={`demo-${demo.id}-about`} className="picker__about">
              {demo.description}
            </p>
            <p className="picker__time">About {demo.seconds} seconds</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
