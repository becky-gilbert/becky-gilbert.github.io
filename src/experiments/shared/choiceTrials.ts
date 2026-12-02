// The usual response-time trial, as three screens: a fixation cross, then
// the stimulus, which the visitor answers by pressing a key (or tapping a
// button on a touch screen), then feedback. choiceTrials() builds those
// screens for any demo where each answer is one of a few choices.
//
// It returns one trial's screens. Put them in a timeline with
// timeline_variables to run them once per condition, as the flanker demo does.

import HtmlButtonResponsePlugin from '@jspsych/plugin-html-button-response'
import HtmlKeyboardResponsePlugin from '@jspsych/plugin-html-keyboard-response'
import { RESPONSE, responses, showProgress, type DemoContext } from './run'
import * as screens from './screens'

/** One answer the visitor can give. */
export interface Choice {
  /** Saved in the data as the visitor's answer, e.g. "left". */
  value: string
  /** Shown on the key hint or button, e.g. "Left". */
  label: string
  /** Keys that give this answer, e.g. ['f', 'ArrowLeft']. The key hint shows the first one. */
  keys: string[]
  /** HTML drawn above the label, e.g. an arrow. Optional. */
  icon?: string
}

export interface ChoiceTrialOptions {
  choices: Choice[]
  /** The question under the stimulus, e.g. "Which way is the middle arrow pointing?" */
  instruction: string
  /** This trial's stimulus as HTML. It's called as the trial starts, so it can read timeline variables. */
  stimulus: () => string
  /** The value of the right choice, usually jsPsych.timelineVariable('...'). */
  answer: unknown
  /** Anything else to save with each answer, e.g. the condition. */
  data?: Record<string, unknown>
  /** Feedback for a wrong answer. Defaults to "Wrong". */
  wrongText?: string
  fixationMs?: number
  responseMs?: number
  feedbackMs?: number
}

export function choiceTrials(demo: DemoContext, options: ChoiceTrialOptions) {
  const { jsPsych, touch } = demo
  const { choices, fixationMs = 500, responseMs = 2500, feedbackMs = 600 } = options
  const hints = touch ? '' : screens.keyHints(choices)
  const frame = (middle: string) => screens.trialScreen(middle, options.instruction, hints)

  // How the visitor answers. The fixation and feedback screens show the same
  // buttons, switched off, so nothing moves around between screens.
  const answerWith = (enabled: boolean) =>
    touch
      ? {
          type: HtmlButtonResponsePlugin,
          choices: choices.map((c) => c.value),
          button_html: (_choice: string, index: number) => screens.choiceButton(choices[index], enabled),
          button_layout: 'flex',
          response_ends_trial: enabled,
        }
      : {
          type: HtmlKeyboardResponsePlugin,
          choices: enabled ? choices.flatMap((c) => c.keys) : 'NO_KEYS',
        }

  // Turn the plugin's response (a button number or a key) into a choice's value.
  const choiceFrom = (response: unknown): string | null => {
    if (typeof response === 'number') return choices[response]?.value ?? null
    if (typeof response !== 'string') return null
    const key = response.toLowerCase()
    return choices.find((c) => c.keys.some((k) => k.toLowerCase() === key))?.value ?? null
  }

  const fixation = {
    ...answerWith(false),
    stimulus: frame(screens.fixationCross),
    prompt: screens.stopButton,
    trial_duration: fixationMs,
    data: { task: 'fixation' },
    // Each trial starts here, so this is where the progress bar moves on.
    on_start: () => showProgress(demo),
  }

  const stimulus = {
    ...answerWith(true),
    // A function, so jsPsych works out the HTML when the trial starts.
    stimulus: () => frame(options.stimulus()),
    prompt: screens.stopButton,
    trial_duration: responseMs,
    data: { task: RESPONSE, answer: options.answer, ...options.data },
    // Add the choice made, and whether it was right, to this trial's data.
    on_finish: (data: Record<string, unknown>) => {
      data.choice = choiceFrom(data.response)
      data.correct = data.choice === data.answer
    },
  }

  const feedback = {
    ...answerWith(false),
    stimulus: () => {
      const last = responses(jsPsych).last(1).values()[0]
      return frame(screens.feedback(last.choice !== null, last.correct, last.rt, options.wrongText ?? 'Wrong'))
    },
    prompt: screens.stopButton,
    trial_duration: feedbackMs,
    data: { task: 'feedback' },
  }

  return [fixation, stimulus, feedback]
}
