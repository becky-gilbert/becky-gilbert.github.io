// The demos on the opening screen. Each is a jsPsych experiment in its own
// folder here, whose experiment.ts exports a start() function.
//
// With one demo, the opening screen shows a single "Try a 20-second
// experiment" button. With two or more, it shows a card for each, in this
// order. To add one, see "Adding a demo" in the README.

// A type-only import is removed from the built code, so this file doesn't
// pull jsPsych into the main bundle. Only load() below does that.
import type { StartDemo } from './shared/run'

export interface Demo {
  /** The demo's folder name. It's also the start of its data file's name. */
  id: string
  /** The card's title. */
  name: string
  /** A sentence or two on what the visitor will do. */
  description: string
  /** Roughly how long one run takes. */
  seconds: number
  /**
   * Loads the demo's code. import() fetches jsPsych and the demo only when
   * someone starts it, and Vite puts each demo in its own file.
   */
  load: () => Promise<{ start: StartDemo }>
}

export const demos: Demo[] = [
  {
    id: 'flanker',
    name: 'Flanker task',
    description: 'Twelve quick trials, built with jsPsych. Each time, choose which way the middle arrow points.',
    seconds: 20,
    load: () => import('./flanker/experiment'),
  },
]
