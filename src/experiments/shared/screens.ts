// HTML for the trial screens every demo shares. jsPsych plugins take their
// stimuli as HTML strings, so these functions return strings. None of the
// text comes from visitors, so nothing here needs escaping.

import type { Choice } from './choiceTrials'

export const fixationCross = '<span class="demo-fixation" aria-hidden="true">+</span>'

export const stopButton =
  '<button type="button" class="demo-stop" data-demo="stop">Stop the experiment</button>'

/**
 * Every trial screen has the same frame, so only the middle changes between
 * fixation, stimulus and feedback. `keyHints` shows which keys to press, and
 * is empty on touch screens, where the plugin adds real buttons instead.
 */
export function trialScreen(middle: string, instruction: string, keyHints: string): string {
  return `<div class="demo-trial">
    <div class="demo-display">${middle}</div>
    <p class="demo-instruction">${instruction}</p>
    ${keyHints}
  </div>`
}

const icon = (choice: Choice) => (choice.icon ? `<span class="demo-key__icon">${choice.icon}</span>` : '')
const keyName = (key: string) => (key.length === 1 ? key.toUpperCase() : key)

/** A keycap for each choice, showing the first of its keys. */
export function keyHints(choices: Choice[]): string {
  const keycap = (choice: Choice) =>
    `<span class="demo-key">${icon(choice)}<span class="demo-key__label">${choice.label}<kbd>${keyName(choice.keys[0])}</kbd></span></span>`
  return `<div class="demo-keys" aria-hidden="true">${choices.map(keycap).join('')}</div>`
}

/** A real button for one choice, for touch screens. */
export function choiceButton(choice: Choice, enabled: boolean): string {
  return `<button type="button" class="demo-key"${enabled ? '' : ' disabled'}>${icon(choice)}<span class="demo-key__label">${choice.label}</span></button>`
}

/** Shown after each answer: the response time if it was right. */
export function feedback(answered: boolean, correct: boolean, rt: number | null, wrongText: string): string {
  if (!answered) return '<p class="demo-feedback demo-feedback--timeout">Too slow</p>'
  if (!correct) return `<p class="demo-feedback demo-feedback--wrong">${wrongText}</p>`
  return `<p class="demo-feedback demo-feedback--correct">${rt} ms</p>`
}
