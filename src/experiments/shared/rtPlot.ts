// A dot plot of every response time, one row per condition, with each
// condition's mean marked. Drawn as an SVG string so it can sit inside a
// jsPsych stimulus. Any number of rows works; the chart grows to fit.

import { meanRt, type Result } from './results'

export interface PlotRow {
  /** Which trials go in this row, matching Result.condition. */
  condition: string
  /** Shown at the left of the row. Keep it short. */
  label: string
  /** The dots' fill. Leave it out to use pink and black in turn. */
  fill?: string
}

// Every dot has a black outline: pink alone is too close to the grey stage's
// lightness to stand out.
const FILLS = ['var(--accent)', 'var(--on-stage)']

// The average: a black line drawn over a wider grey one, so it stays visible
// where it crosses black dots.
const meanMarker = (x: number, y: number) => {
  const ends = `x1="${x}" x2="${x}" y1="${y - 18}" y2="${y + 18}"`
  return `<line class="demo-plot__mean-edge" ${ends}/><line class="demo-plot__mean" ${ends}/>`
}

const W = 420
const MARGIN = { left: 78, right: 14, top: 14, bottom: 34 }
const rowY = (i: number) => 40 + i * 48

export function rtPlot(results: Result[], rows: PlotRow[]): string {
  const rts = results.flatMap((r) => (r.rt === null ? [] : [r.rt]))
  if (rts.length === 0 || rows.length === 0) return ''

  // Room under the last row for the axis.
  const H = rowY(rows.length - 1) + 62
  // Round the axis out to whole hundreds of milliseconds.
  const lo = Math.floor(Math.min(...rts) / 100) * 100
  const hi = Math.max(Math.ceil(Math.max(...rts) / 100) * 100, lo + 300)
  const step = hi - lo > 1200 ? 500 : hi - lo > 600 ? 200 : 100
  const ticks = Array.from({ length: Math.floor((hi - lo) / step) + 1 }, (_, i) => lo + i * step)
  const x = (ms: number) => MARGIN.left + ((ms - lo) / (hi - lo)) * (W - MARGIN.left - MARGIN.right)
  const axisY = H - MARGIN.bottom + 8

  const means = rows.map((row) => meanRt(results, row.condition))
  const description = rows
    .map((row, i) => `${row.label}: ${means[i] === null ? 'no correct answers' : `mean ${Math.round(means[i])} ms`}`)
    .join('. ')

  const grid = ticks
    .map(
      (t) => `<line class="demo-plot__grid" x1="${x(t)}" x2="${x(t)}" y1="${MARGIN.top}" y2="${axisY - 8}"/>
      <text class="demo-plot__tick" x="${x(t)}" y="${axisY + 14}" text-anchor="middle">${t}</text>`,
    )
    .join('')

  const plotted = rows
    .map((row, i) => {
      const y = rowY(i)
      const fill = row.fill ?? FILLS[i % FILLS.length]
      const dots = results
        .filter((r) => r.condition === row.condition && r.rt !== null)
        .map(
          (r, j) =>
            `<circle cx="${x(r.rt as number)}" cy="${y + ((j % 3) - 1) * 7}" r="6" fill="${r.correct ? fill : 'none'}" stroke="var(--on-stage)" stroke-width="2"><title>Trial ${r.trial}: ${r.rt} ms${r.correct ? '' : ', wrong answer'}</title></circle>`,
        )
        .join('')
      const m = means[i]
      const meanLine = m === null ? '' : meanMarker(x(m), y)
      return `<text class="demo-plot__label" x="${MARGIN.left - 14}" y="${y + 5}" text-anchor="end">${row.label}</text>${dots}${meanLine}`
    })
    .join('')

  return `<figure class="demo-plot">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Your reaction times. ${description}.">${grid}${plotted}</svg>
    <figcaption>Reaction time in milliseconds. Each dot is one trial; hollow dots are wrong answers. The thick black line is your average for correct answers.</figcaption>
  </figure>`
}
