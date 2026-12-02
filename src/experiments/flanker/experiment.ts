// A short arrow flanker task (Eriksen & Eriksen, 1974), written in jsPsych.
//
// The shared code in ../shared does most of the work: runDemo() runs it,
// choiceTrials() builds each trial's screens, and debriefTrial() shows the
// results. This file only says what's particular to the flanker task.

import { choiceTrials, type Choice } from '../shared/choiceTrials'
import { debriefTrial } from '../shared/debrief'
import { readResults } from '../shared/results'
import { runDemo, type StartDemo } from '../shared/run'
import { arrow, arrows, debrief } from './screens'
import type { Congruency, Direction } from './summary'
import './flanker.css'

const REPEATS = 3 // each of the four conditions below, so 12 trials

const CONDITIONS: { target: Direction; congruency: Congruency }[] = [
  { target: 'left', congruency: 'congruent' },
  { target: 'left', congruency: 'incongruent' },
  { target: 'right', congruency: 'congruent' },
  { target: 'right', congruency: 'incongruent' },
]

const CHOICES: Choice[] = [
  { value: 'left', label: 'Left', keys: ['f', 'ArrowLeft'], icon: arrow('left') },
  { value: 'right', label: 'Right', keys: ['j', 'ArrowRight'], icon: arrow('right') },
]

// The site's demo list (src/experiments/demos.ts) loads this file and calls start().
export const start: StartDemo = (options) =>
  runDemo(options, {
    id: 'flanker',
    trialCount: CONDITIONS.length * REPEATS,
    timeline: (demo) => {
      const { jsPsych } = demo

      // Fixation, arrows, then feedback. The timings are choiceTrials()'s
      // defaults: 500 ms fixation, 2.5 s to answer, 600 ms feedback.
      const screens = choiceTrials(demo, {
        choices: CHOICES,
        instruction: 'Which way is the middle arrow pointing?',
        stimulus: () =>
          arrows(jsPsych.evaluateTimelineVariable('target'), jsPsych.evaluateTimelineVariable('congruency')),
        answer: jsPsych.timelineVariable('target'),
        data: { congruency: jsPsych.timelineVariable('congruency') },
        wrongText: 'Wrong way',
      })

      // timeline_variables runs the three screens once per condition, and
      // fixed-repetitions repeats each condition REPEATS times in a random order.
      const trials = {
        timeline: screens,
        timeline_variables: CONDITIONS,
        // `as const` keeps the type as the exact string jsPsych expects, not any string.
        sample: { type: 'fixed-repetitions' as const, size: REPEATS },
      }

      return [trials, debriefTrial(demo, () => debrief(readResults(jsPsych, 'congruency')))]
    },
  })
