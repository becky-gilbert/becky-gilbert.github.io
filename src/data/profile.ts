// Everything about "who I am" lives here, so you can update the site's text
// without touching any component code.

export interface ExternalLink {
  label: string
  href: string
}

export const profile = {
  name: 'Becky Gilbert',
  // The big heading on the opening screen. Everywhere else uses `name`.
  nameWithTitle: 'Becky Gilbert, Ph.D.',
  role: 'Research software engineer',
  tagline:
    'I design and build software tools that help researchers run behavioral experiments online.',
  email: 'beckyannegilbert@gmail.com',
  // Files in /public are served from the site root. BASE_URL is "/" for a
  // custom domain, but using it keeps paths working if that ever changes.
  photo: `${import.meta.env.BASE_URL}images/becky-gilbert.jpg`,
  links: [
    { label: 'GitHub', href: 'https://github.com/becky-gilbert' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/becky-gilbert-phd-b6a272b9/' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0003-4574-7792' },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=SS-Rq8QAAAAJ&hl=en',
    },
  ] satisfies ExternalLink[],
}

// The About text, taken from my LinkedIn profile.
export const about = {
  intro: [
    "I'm a research software engineer with a PhD in cognitive psychology and more than a decade of experience building web-based experiments. I'm the senior developer at Children Helping Science (CHS, also known as Lookit), an open-source platform where researchers host child development studies and families take part from home. Since I joined in 2022, the number of labs using CHS each year has more than tripled, and nearly 18,000 children from 89 countries have taken part in its studies. I'm also a long-time contributor to and maintainer of jsPsych, a widely used JavaScript library for browser-based experiments.",
  ],
  focusIntro: 'I work on interesting, challenging software problems in research:',
  focus: [
    'Browser-based data collection: stimulus and response timing, webcam recording, and new ways to collect lab-quality data online',
    'A Django/PostgreSQL platform on Kubernetes (GCP), with a Celery/RabbitMQ task queue and webcam video stored in AWS S3',
    "TypeScript packages on npm, including CHS's jsPsych integration and custom plugins and extensions",
    'Features for researchers and families: participant recruitment, data exports, user interfaces, and documentation',
    'Testing, CI/CD (GitHub Actions, GCP Cloud Build), code monitoring (Sentry), and code review to ensure that our tools are highly dependable',
  ],
  outro: [
    "Highlights include building CHS's own webcam recording pipeline (43,500+ sessions recorded so far) and its jsPsych study type (over 7,800 responses from 2,255 children), helping rebuild jsPsych for version 7, co-authoring the jsPsych paper in the Journal of Open Source Software, and 430+ merged pull requests across 14 open-source research software repositories.",
    'Before moving from research to software full time, I was an investigator scientist at the MRC Cognition and Brain Sciences Unit (University of Cambridge) and a postdoc at UCL, running web-based studies of speech perception and language comprehension. Having worked on both sides of online research, I know what researchers need from their tools, and I enjoy helping people with every level of technical experience.',
    "I care deeply about research software that's open, well-tested and well-documented, that makes a real impact, and that is kind to its users and contributors.",
  ],
  contact:
    "If you work on online studies, research infrastructure, or open-source science tools, I'd love to connect!",
}
