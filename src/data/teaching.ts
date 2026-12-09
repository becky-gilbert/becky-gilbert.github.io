import type { ExternalLink } from './profile'

export interface Activity {
  title: string
  years: string
  detail?: string
  link?: ExternalLink
}

export const teachingGroups: { heading: string; items: Activity[] }[] = [
  {
    heading: 'Workshops and researcher support',
    items: [
      {
        title: 'Moving Research Online workshop series: organizer and instructor',
        years: '2020',
        detail: '“Intro to jsPsych” and “Advanced jsPsych” sessions.',
        link: { label: 'Watch the recordings', href: 'https://www.youtube.com/c/MovingResearchOnline' },
      },
      {
        title: 'MRC Cognition and Brain Sciences Unit: organizer and instructor',
        years: '2018',
        detail: '“Introduction to JavaScript/jsPsych” and “JATOS for web-based experiments”.',
      },
      {
        title: 'Children Helping Science: researcher and participant support',
        years: '2022 to present',
        detail: 'Helping researchers build and debug studies, and maintaining the researcher documentation.',
      },
      {
        title: 'jsPsych GitHub Discussions forum: researcher support',
        years: '2020 to present',
        detail: 'Replied in 420+ discussions, with 200+ replies accepted as answers.',
      },
    ],
  },
  {
    heading: 'University teaching',
    items: [
      {
        title: 'Invited Lecturer, Special Research Methods in Cognitive Psychology, University College London',
        years: '2016',
      },
      { title: 'Visiting Lecturer, Department of Psychology, York St John University', years: '2014' },
      { title: 'Postgraduate Teaching Assistant, Department of Psychology, University of York', years: '2010 to 2014' },
      { title: 'Teaching Assistant, Psychology, University of Minnesota Morris', years: '2005 to 2006' },
    ],
  },
  {
    heading: 'Service and community',
    items: [
      {
        title: 'Ad hoc reviewer, Behavior Research Methods and Journal of Memory and Language',
        years: 'ongoing',
      },
      { title: 'Member, United States Research Software Engineer Association (US-RSE)', years: '2022 to present' },
      {
        title: 'Invited participant, Maintainer Summit, GitHub Universe',
        years: '2022',
        detail: "A workshop on common maintainer problems, with feedback to GitHub's product teams.",
      },
      { title: 'Author of the jsPsych Code of Conduct', years: '2019' },
      { title: 'Web-based experiment management committee, MRC CBU', years: '2017 to 2022' },
    ],
  },
]
