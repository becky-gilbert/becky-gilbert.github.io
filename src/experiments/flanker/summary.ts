// Turns the results from one run into the numbers shown on the debrief.

import { meanRt, type Result } from '../shared/results'

export type Direction = 'left' | 'right'
export type Congruency = 'congruent' | 'incongruent'

export interface Summary {
  congruentRt: number | null
  incongruentRt: number | null
  /** How much slower the opposite-arrow trials were, in ms. */
  effect: number | null
  correct: number
  total: number
}

/** Mean reaction times use correct answers only, as in most flanker studies. */
export function summarize(results: Result[]): Summary {
  const congruentRt = meanRt(results, 'congruent')
  const incongruentRt = meanRt(results, 'incongruent')
  return {
    congruentRt,
    incongruentRt,
    effect: congruentRt !== null && incongruentRt !== null ? incongruentRt - congruentRt : null,
    correct: results.filter((r) => r.correct).length,
    total: results.length,
  }
}
