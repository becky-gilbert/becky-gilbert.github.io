// The parts of the flanker task's screens that other demos don't share: the
// arrows, and what its debrief says. The rest of each screen comes from
// ../shared. None of the text comes from visitors, so nothing needs escaping.

import type { DebriefContent } from '../shared/debrief'
import { formatMs, type Result } from '../shared/results'
import { rtPlot } from '../shared/rtPlot'
import { summarize, type Congruency, type Direction } from './summary'

const opposite = (d: Direction): Direction => (d === 'left' ? 'right' : 'left')

/** One arrow. Right-pointing arrows are the same drawing, flipped in CSS. */
export function arrow(direction: Direction): string {
  return `<svg class="flanker-arrow flanker-arrow--${direction}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M41 24H9M22 10.5 8.5 24 22 37.5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}

/** The stimulus: the target arrow with two flankers on each side. */
export function arrows(target: Direction, congruency: Congruency): string {
  const flanker = congruency === 'congruent' ? target : opposite(target)
  const row = [flanker, flanker, target, flanker, flanker].map(arrow).join('')
  return `<div class="flanker-arrows" role="img" aria-label="Five arrows">${row}</div>`
}

/** What the shared debrief screen shows after a flanker run. */
export function debrief(results: Result[]): DebriefContent {
  const summary = summarize(results)
  const chart = rtPlot(results, [
    { condition: 'congruent', label: 'Matching' },
    { condition: 'incongruent', label: 'Opposite' },
  ])
  const stats = [
    { label: 'Matching arrows', value: formatMs(summary.congruentRt) },
    { label: 'Opposite arrows', value: formatMs(summary.incongruentRt) },
    { label: 'Correct', value: `${summary.correct} of ${summary.total}` },
  ]

  const { effect } = summary
  if (effect === null) {
    return {
      explanation:
        'There weren’t enough correct answers to compare the two kinds of trial. Run it again to see your flanker effect.',
      chart,
      stats,
    }
  }

  const size = Math.abs(Math.round(effect))
  return {
    headline: { value: `${effect >= 0 ? '+' : '−'}${size} ms`, label: 'your flanker effect' },
    explanation: `You were ${size} ms ${effect >= 0 ? 'slower' : 'faster'} when the outer arrows pointed the opposite way. Most people are slower, because attention can’t completely ignore the arrows around the target.`,
    chart,
    stats,
  }
}
