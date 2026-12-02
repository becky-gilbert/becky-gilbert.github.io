import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { profile } from '../../data/profile'
import { demos, type Demo } from '../../experiments/demos'
import type { DemoRun } from '../../experiments/shared/run'
import { DemoPicker } from './DemoPicker'
import './Hero.css'

// The opening screen works like an experiment: a fixation cross, then a
// stimulus (my name). Visitors can run a short demo experiment right here.
//
// The demos are jsPsych experiments in src/experiments, listed in demos.ts.
// This component only gives the chosen one an element to draw into, and
// starts and stops it.
export function Hero() {
  // The demo running now, or null on the intro screen.
  const [active, setActive] = useState<Demo | null>(null)
  // The last demo run, if any. State, not a ref, because the intro's class
  // and which button gets startRef depend on it when rendering.
  const [lastRun, setLastRun] = useState<string | null>(null)
  // Refs hold values that survive re-renders without causing one.
  const displayRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<HTMLButtonElement>(null)
  const runRef = useRef<DemoRun | null>(null)

  const startDemo = async (demo: Demo) => {
    // State updates normally wait until this handler returns. flushSync puts
    // the empty experiment element on the page now, so jsPsych can use it.
    flushSync(() => {
      setActive(demo)
      setLastRun(demo.id)
    })
    // load() fetches jsPsych and this demo only now, the first time it's needed.
    const { start } = await demo.load()
    const displayElement = displayRef.current
    if (!displayElement) return
    runRef.current = start({
      displayElement,
      onExit: () => {
        runRef.current = null
        setActive(null)
      },
    })
  }

  // Back on the intro screen after a run, return focus to the button that
  // started it. The debrief can be taller than the screen, so this also
  // scrolls that button back into view if the visitor had scrolled down.
  useEffect(() => {
    if (!active && lastRun) startRef.current?.focus()
  }, [active, lastRun])

  // If the hero is ever removed mid-run, stop jsPsych too.
  useEffect(() => () => runRef.current?.stop(), [])

  const readMore = (
    <a className="btn btn--ghost" href="#about">
      Read about my work
    </a>
  )

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero__stage">
        {/* JSX conditionals: render one screen or the other. */}
        {active ? (
          <>
            <h1 className="visually-hidden">{profile.nameWithTitle}</h1>
            {/* jsPsych fills this element. React renders it empty and leaves its contents alone. */}
            <div ref={displayRef} />
          </>
        ) : (
          // The opening animation plays once. Coming back from a run skips it.
          <div className={lastRun ? 'intro intro--back' : 'intro'}>
            <span className="intro__fixation" aria-hidden="true">
              +
            </span>
            <h1 className="intro__name">{profile.nameWithTitle}</h1>
            <p className="intro__tagline">{profile.tagline}</p>
            {demos.length === 1 ? (
              // One demo: a single button, with its description underneath.
              <>
                <div className="hero__actions intro__actions">
                  <button ref={startRef} type="button" className="btn btn--primary" onClick={() => void startDemo(demos[0])}>
                    Try a {demos[0].seconds}-second experiment
                  </button>
                  {readMore}
                </div>
                <p className="hero__note intro__note">{demos[0].description}</p>
              </>
            ) : (
              // Two or more: a card for each.
              <>
                <div className="intro__demos">
                  <DemoPicker demos={demos} lastRun={lastRun} startRef={startRef} onStart={(demo) => void startDemo(demo)} />
                </div>
                <div className="hero__actions intro__actions">{readMore}</div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
