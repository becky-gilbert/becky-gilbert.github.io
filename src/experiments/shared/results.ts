// Reads a run's answers back out of jsPsych, and does the sums the debriefs need.

import type { JsPsych } from 'jspsych'
import { responses } from './run'

/** One scored trial. */
export interface Result {
  trial: number
  /** The trial's condition, e.g. "congruent". */
  condition: string
  /** Response time in ms, or null when there was no answer in time. */
  rt: number | null
  correct: boolean
}

/**
 * This run's scored trials, in order. `conditionField` names the data field
 * that holds each trial's condition, e.g. "congruency".
 */
export function readResults(jsPsych: JsPsych, conditionField: string): Result[] {
  return responses(jsPsych)
    .values()
    .map((d, i) => ({ trial: i + 1, condition: d[conditionField], rt: d.rt, correct: d.correct }))
}

export const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null)

/** The mean response time for one condition, from correct answers only. */
export function meanRt(results: Result[], condition: string): number | null {
  return mean(results.flatMap((r) => (r.condition === condition && r.correct && r.rt !== null ? [r.rt] : [])))
}

export const formatMs = (ms: number | null) => (ms === null ? 'n/a' : `${Math.round(ms)} ms`)
