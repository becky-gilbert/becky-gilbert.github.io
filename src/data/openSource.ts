import type { ExternalLink } from './profile'

export interface Project {
  name: string
  role: string
  years: string
  description: string
  links: ExternalLink[]
}

export const openSourceSummary =
  '430+ merged pull requests across 14 open-source research software repositories since 2018.'

export const projects: Project[] = [
  {
    name: 'Children Helping Science (Lookit)',
    role: 'Lead developer',
    years: '2022 to present',
    description:
      "370+ merged pull requests across the platform's repositories: the Django backend, the lookit-jspsych packages, the original Ember experiment runner, the researcher documentation and the Kubernetes deployment.",
    links: [
      { label: 'github.com/lookit', href: 'https://github.com/lookit' },
      { label: 'childrenhelpingscience.com', href: 'https://childrenhelpingscience.com/' },
    ],
  },
  {
    name: 'jsPsych',
    role: 'Core developer and maintainer',
    years: '2018 to present',
    description:
      'Over 550 commits and 40+ merged pull requests to the core library, plus 240+ issue and pull request discussions. Created the survey plugin in 2021 and rewrote it on SurveyJS in 2024; added image and video hotspot plugins to jspsych-contrib in 2026.',
    links: [
      { label: 'jspsych/jsPsych', href: 'https://github.com/jspsych/jsPsych' },
      { label: 'jspsych.org', href: 'https://www.jspsych.org/' },
    ],
  },
  {
    name: 'Pushkin',
    role: 'Developer',
    years: '2026',
    // What I did is under Work, so this just says what the project is.
    description: 'An open-source platform for building and running large-scale online experiments.',
    links: [{ label: 'pushkin-consortium/pushkin', href: 'https://github.com/pushkin-consortium/pushkin' }],
  },
  {
    name: 'Browser timing and media recording',
    role: 'Author',
    years: '2018 to 2025',
    description:
      'Display-duration tests and refresh-rate analysis using requestAnimationFrame, tests of MediaRecorder onset latency (both with the de Leeuw lab), and audio recording for a community jsPsych voice-response plugin.',
    links: [
      { label: 'js-display-durations', href: 'https://github.com/vassar-cogscilab/js-display-durations' },
      { label: 'media-recorder-latency', href: 'https://github.com/jodeleeuw/media-recorder-latency' },
      { label: 'plugin-voice-response', href: 'https://github.com/teonbrooks/plugin-voice-response/pull/2' },
    ],
  },
]

export interface CodeSample {
  repo: string
  number: number
  title: string
  href: string
}

export const codeSamples: CodeSample[] = [
  {
    repo: 'lookit-jspsych',
    number: 29,
    title: 'Webcam recording with direct upload to S3',
    href: 'https://github.com/lookit/lookit-jspsych/pull/29',
  },
  {
    repo: 'ember-lookit-frameplayer',
    number: 349,
    title: 'Replacing a third-party video service with RecordRTC',
    href: 'https://github.com/lookit/ember-lookit-frameplayer/pull/349',
  },
  {
    repo: 'lookit-api',
    number: 1737,
    title: 'Streaming ZIP export for bulk video downloads',
    href: 'https://github.com/lookit/lookit-api/pull/1737',
  },
  {
    repo: 'jsPsych',
    number: 2078,
    title: 'jsPsych 7: plugins converted to ES6 classes',
    href: 'https://github.com/jspsych/jsPsych/pull/2078',
  },
  {
    repo: 'jsPsych',
    number: 3204,
    title: 'Survey plugin rewrite on SurveyJS',
    href: 'https://github.com/jspsych/jsPsych/pull/3204',
  },
  {
    repo: 'js-display-durations',
    number: 1,
    title: 'Display-duration timing tests',
    href: 'https://github.com/vassar-cogscilab/js-display-durations/pull/1',
  },
]
