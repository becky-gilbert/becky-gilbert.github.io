export interface Role {
  start: number
  end: number | 'present'
  title: string
  org: string
  detail?: string
  points?: string[]
}

// Newest first. The timeline colours each entry by its start year.
export const roles: Role[] = [
  {
    start: 2022,
    end: 'present',
    title: 'Senior Software Developer',
    org: 'Children Helping Science (Lookit)',
    detail:
      'Science and Technology Futures, Inc. (nonprofit) since July 2026; Massachusetts Institute of Technology, 2022 to June 2026. Remote.',
    points: [
      'Lead developer and maintainer of the CHS platform: a Django/PostgreSQL application with a Celery/RabbitMQ task queue, containerized with Docker and deployed on Kubernetes (Google Cloud), with participant video in AWS S3 processed through Lambda webhooks.',
      'Designed and built the jsPsych study type and the open-source lookit-jspsych packages: webcam and audio recording with direct upload to S3, camera and microphone checks, recorded video consent and assent, surveys, and exit handling.',
      "Replaced the platform's third-party webcam service with an in-house RecordRTC and S3 pipeline, which has recorded more than 43,500 sessions.",
      "Built researcher data tools, including streaming ZIP export for large video downloads and recovery of incomplete uploads, and scoped the platform's 2026 move from MIT to a nonprofit.",
    ],
  },
  {
    start: 2026,
    end: 2026,
    title: 'Developer, Pushkin',
    org: 'MGH Institute of Health Professions',
    detail: 'With Dr Josh Hartshorne. Remote.',
    points: [
      'Fixed continuous integration and end-to-end tests, and improved error handling in the CLI and Docker builds, for Pushkin, an open-source platform for building and running large-scale online experiments.',
    ],
  },
  {
    start: 2020,
    end: 2022,
    title: 'JavaScript Developer, jsPsych',
    org: 'Vassar College',
    detail: 'Remote. Funded by a Mozilla Open Source Support (MOSS) award.',
    points: [
      'Core developer for jsPsych 6.2 through 7.0, including the move to a modular architecture of ES6 classes published as npm packages, and the migration documentation.',
      'Added the preload plugin, timeline event hooks, standardized response data, updated keyboard handling and a CORS-safe mode for running experiments from local files; created the survey plugin.',
      'Expanded the Jest test suite, reviewed pull requests, triaged issues and answered questions on GitHub Discussions.',
    ],
  },
  {
    start: 2017,
    end: 2022,
    title: 'Investigator Scientist',
    org: 'MRC Cognition and Brain Sciences Unit, University of Cambridge',
    detail: 'Supervisor: Dr Matt Davis. Remote since November 2019.',
    points: [
      "Built the Unit's in-house web experiment platform from scratch: a JATOS server on a virtual machine behind an Nginx reverse proxy.",
      'Programmed the online cognitive tests for home testing in Phase 4 of the Cambridge Centre for Ageing and Neuroscience (Cam-CAN) study of adults aged 18 to 96.',
      'Provided web experiment development and consultation across the Unit; led research on speech perception and comprehension and co-supervised PhD students.',
    ],
  },
  {
    start: 2015,
    end: 2017,
    title: 'Postdoctoral Research Associate',
    org: 'Experimental Psychology, University College London',
    detail: 'Supervisor: Prof. Jenni Rodd.',
    points: [
      'Led research on learning mechanisms in resolving semantic ambiguity, using web-based experiments with large online samples; co-supervised Master’s and PhD students.',
    ],
  },
  {
    start: 2010,
    end: 2015,
    title: 'PhD, Psychology',
    org: 'University of York',
    detail:
      'Thesis: Temporal properties of rehearsal in auditory-verbal short-term memory. Advisors: Dr Tom Hartley and Prof. Graham Hitch.',
  },
]

export const earlier: Role[] = [
  { start: 2010, end: 2011, title: 'EEG Lab Technician', org: 'Department of Psychology, University of York' },
  {
    start: 2008,
    end: 2010,
    title: 'Psychophysiologist',
    org: 'Minnesota Center for Twin and Family Research, University of Minnesota',
  },
  { start: 2003, end: 2006, title: 'BA, Psychology', org: 'University of Minnesota Morris' },
]

export const skills: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Python, TypeScript/JavaScript, SQL, R, HTML/CSS, MATLAB' },
  {
    group: 'Web and research frameworks',
    items: 'Django, Node.js, jsPsych, JATOS, SurveyJS, Bootstrap, MediaRecorder/RecordRTC, Ember.js',
  },
  {
    group: 'Data and infrastructure',
    items:
      'PostgreSQL, MySQL, Celery/RabbitMQ, Docker, Kubernetes (GKE), Google Cloud Build, AWS S3 and Lambda, Nginx, Linux',
  },
  {
    group: 'Engineering practice',
    items:
      'Code review, CI/CD (GitHub Actions, Cloud Build, CircleCI), Jest and Django tests, npm monorepos (Changesets, Rollup), MkDocs, Sentry',
  },
  {
    group: 'Research methods',
    items:
      'Web-based experiment design, display and response timing, webcam and audio recording, EEG/MEG, statistics in R (tidyverse, lme4, brms)',
  },
]
