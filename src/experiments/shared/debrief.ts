// The last screen of every demo: the result, a chart, a few numbers, buttons
// to run it again or close it, and a link to download the data.
// debriefTrial() makes the jsPsych trial; the demo only says what to show.

import HtmlButtonResponsePlugin from '@jspsych/plugin-html-button-response'
import { DEBRIEF, type DemoContext } from './run'

export interface DebriefContent {
  /** The big number at the top and what it is, e.g. { value: '+48 ms', label: 'your flanker effect' }. Optional. */
  headline?: { value: string; label: string }
  /** A sentence or two about the result. */
  explanation: string
  /** HTML for a chart, such as rtPlot() makes. Optional. */
  chart?: string
  /** A few labelled numbers, e.g. { label: 'Correct', value: '11 of 12' }. */
  stats: { label: string; value: string }[]
}

/** The debrief trial. `content` is called when it starts, so it can read this run's data. */
export function debriefTrial(demo: DemoContext, content: () => DebriefContent) {
  const { jsPsych } = demo
  return {
    type: HtmlButtonResponsePlugin,
    stimulus: () => debriefScreen(content()),
    // runDemo() starts again when the answer is the first button.
    choices: ['Run it again', 'Close'],
    button_layout: 'flex',
    button_html: (choice: string, index: number) =>
      `<button type="button" class="btn ${index === 0 ? 'btn--primary' : 'btn--ghost'}">${choice}</button>`,
    prompt: notes(jsPsych.version()),
    data: { task: DEBRIEF },
    // Move focus to the title, so screen readers start reading from the top.
    on_load: () => {
      jsPsych.getDisplayElement().querySelector<HTMLElement>('.demo-debrief__title')?.focus()
    },
  }
}

function debriefScreen({ headline, explanation, chart = '', stats }: DebriefContent): string {
  const top = headline
    ? `<p class="demo-debrief__headline">
        <span class="demo-debrief__number">${headline.value}</span>
        <span>${headline.label}</span>
      </p>`
    : ''
  const list = stats.map((s) => `<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join('')
  return `<div class="demo-debrief">
    <h2 class="demo-debrief__title" tabindex="-1">Thanks for taking part</h2>
    ${top}
    <p class="demo-debrief__explain">${explanation}</p>
    ${chart}
    <dl class="demo-stats">${list}</dl>
  </div>`
}

/** Shown under the buttons, using the plugin's `prompt` parameter. */
function notes(jsPsychVersion: string): string {
  return `<p class="demo-note"><button type="button" class="demo-link" data-demo="download">Download your data (CSV)</button></p>
  <p class="demo-note">This experiment runs on <a href="https://www.jspsych.org/">jsPsych</a> ${jsPsychVersion}, the open-source library I help maintain.</p>`
}
