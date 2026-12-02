// Everything a demo needs around its trials: starting jsPsych in the element
// the page provides, the Stop button and Escape key, the data download, "Run
// it again", and tidying up at the end. A demo calls runDemo() with its
// timeline and gets all of that.
//
// Like everything in src/experiments, this is plain jsPsych and TypeScript
// with no React. The site's Hero component gives a demo an empty element and
// calls its start function; the same code would run on any page with jsPsych.

import { initJsPsych, type JsPsych } from 'jspsych'
import './demo.css'

/** What the page passes to a demo's start function. */
export interface DemoOptions {
  /** An empty element for jsPsych to draw into. */
  displayElement: HTMLElement
  /** Called when the visitor stops the demo or closes the debrief. */
  onExit: () => void
}

/** What a demo's start function gives back to the page. */
export interface DemoRun {
  /** Stop straight away without calling onExit, e.g. when the page removes the element. */
  stop: () => void
}

/** Each demo's experiment.ts exports a function of this type, named `start`. */
export type StartDemo = (options: DemoOptions) => DemoRun

/** A jsPsych timeline. jsPsych doesn't export this type by name, so it's taken from run(). */
export type Timeline = Parameters<JsPsych['run']>[0]

/** Handed to a demo's timeline function, and passed on to the shared trial builders. */
export interface DemoContext {
  jsPsych: JsPsych
  /** Touch screens get on-screen buttons. Everything else uses the keyboard. */
  touch: boolean
  /** How many scored trials one run has. */
  trialCount: number
}

export interface DemoSetup {
  /** A short name with no spaces. It names the data file, e.g. "flanker-data.csv". */
  id: string
  /** How many scored trials one run has, for the progress bar's "Trial 3 of 12". */
  trialCount: number
  /** Builds the timeline for one run. It should end with debriefTrial(). */
  timeline: (demo: DemoContext) => Timeline
}

// Every trial saves a `task` label in its data. Two labels matter here: the
// scored trials are the ones in the download, and the answer on the debrief
// decides whether to run again.
export const RESPONSE = 'response'
export const DEBRIEF = 'debrief'

/** The data from this run's scored trials. */
export const responses = (jsPsych: JsPsych) => jsPsych.data.get().filter({ task: RESPONSE })

/** Moves the progress bar on to the next trial. Call it as each trial starts. */
export function showProgress({ jsPsych, trialCount }: DemoContext) {
  if (jsPsych.progressBar) jsPsych.progressBar.progress = responses(jsPsych).count() / trialCount
}

export function runDemo({ displayElement, onExit }: DemoOptions, setup: DemoSetup): DemoRun {
  const touch = window.matchMedia('(pointer: coarse)').matches
  const { id, trialCount } = setup
  let jsPsych: JsPsych | undefined
  let leaving = false // the visitor pressed Stop or Escape
  let cancelled = false // the page called stop()

  // "demo" brings in the shared styles. "demo--flanker" (and so on) lets a
  // demo's own CSS reach its screens, if it needs to.
  displayElement.classList.add('demo', `demo--${id}`)

  // Stop and Download are plain buttons inside jsPsych's HTML, so one listener
  // on the container handles them, whichever trial drew them.
  const onClick = (event: MouseEvent) => {
    const action = (event.target as Element).closest<HTMLElement>('[data-demo]')?.dataset.demo
    if (action === 'stop') leave()
    if (action === 'download') downloadData()
  }
  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') leave()
  }
  displayElement.addEventListener('click', onClick)
  displayElement.addEventListener('keydown', onKeydown)

  function leave() {
    leaving = true
    jsPsych?.abortExperiment()
  }

  function downloadData() {
    // jsPsych can save its own data. Leave out the stimulus HTML to keep the file readable.
    if (jsPsych) responses(jsPsych).ignore('stimulus').localSave('csv', `${id}-data.csv`)
  }

  function finish() {
    displayElement.removeEventListener('click', onClick)
    displayElement.removeEventListener('keydown', onKeydown)
    displayElement.replaceChildren()
  }

  // Each run is a fresh jsPsych experiment, so "Run it again" starts with clean data.
  async function run() {
    displayElement.replaceChildren()
    jsPsych = initJsPsych({
      display_element: displayElement,
      show_progress_bar: true,
      auto_update_progress_bar: false,
      message_progress_bar: (progress: number) =>
        `Trial ${Math.min(Math.round(progress * trialCount) + 1, trialCount)} of ${trialCount}`,
    })
    await jsPsych.run(setup.timeline({ jsPsych, touch, trialCount }))
    if (cancelled) return

    // The debrief's first button is "Run it again".
    const last = jsPsych.data.get().last(1).values()[0]
    if (!leaving && last?.task === DEBRIEF && last.response === 0) {
      await run()
    } else {
      finish()
      onExit()
    }
  }

  void run()

  return {
    stop() {
      cancelled = true
      jsPsych?.abortExperiment()
      finish()
    },
  }
}
