import type { ExternalLink } from './profile'

export interface Publication {
  authors: string
  year: number | 'under review'
  title: string
  venue: string
  // Volume, issue and pages, shown after the journal name.
  details?: string
  links: ExternalLink[]
}

const doi = (id: string): ExternalLink => ({ label: 'DOI', href: `https://doi.org/${id}` })

export const softwarePublications: Publication[] = [
  {
    authors:
      'Demetriou, I., Attaheri, A., Bingham, T., Duckett, W., Bridge, L., Raykov, P., Tsvetanov, K. A., Correia, M. M., Apšvalka, D., Crespo-García, M., Campbell, K., Morcom, A., Mitchell, D. J., Rowe, J., Wolpe, N., Henderson, S. E., Cam-CAN, & Henson, R.',
    year: 2026,
    title:
      'The Cambridge Centre for Ageing and Neuroscience (Cam-CAN) longitudinal study protocol: Phase 4 (“Enrichment”) and Phase 5 (“Rescan”)',
    venue: 'Exploration of Neuroscience',
    details: '5, 1006138',
    links: [doi('10.37349/en.2026.1006138')],
  },
  {
    authors: 'de Leeuw, J. R., Gilbert, R. A., & Luchterhandt, B.',
    year: 2023,
    title: 'jsPsych: Enabling an open-source collaborative ecosystem of behavioral experiments',
    venue: 'Journal of Open Source Software',
    details: '8(85), 5351',
    links: [doi('10.21105/joss.05351')],
  },
  {
    authors: 'de Leeuw, J. R., Gilbert, R. A., Petrov, N., & Luchterhandt, B.',
    year: 2023,
    title: 'Simulating behavior to help researchers build experiments',
    venue: 'Behavior Research Methods',
    details: '55, 1863–1873',
    links: [doi('10.3758/s13428-022-01899-0'), { label: 'PsyArXiv', href: 'https://psyarxiv.com/mq345' }],
  },
  {
    authors: 'Gilbert, R. A., & Rodd, J. M.',
    year: 2022,
    title: 'Dominance norms and data for spoken ambiguous words in British English',
    venue: 'Journal of Cognition',
    details: '5(1), 4',
    links: [
      doi('10.5334/joc.194'),
      { label: 'PsyArXiv', href: 'https://psyarxiv.com/qxzcu' },
      { label: 'OSF', href: 'https://osf.io/uy47w/' },
    ],
  },
]

export const researchPublications: Publication[] = [
  {
    authors:
      'MacGregor, L. J., Peters, F., Gilbert, R. A., Chen, J. Z., Attaheri, A., Rodd, J. M., & Davis, M. H.',
    year: 'under review',
    title: 'Domain-general cognition contributes to semantically challenging speech comprehension',
    venue: 'Language, Cognition and Neuroscience',
    links: [{ label: 'PsyArXiv', href: 'https://osf.io/preprints/psyarxiv/hpyrw_v1' }],
  },
  {
    authors: 'Byrne, E. M., Gilbert, R. A., Kievit, R., & Holmes, J.',
    year: 2024,
    title:
      'Evidence for separate backward recall and n-back working memory factors: A large-scale latent variable analysis',
    venue: 'Memory',
    details: '32(9), 1182–1198',
    links: [
      doi('10.1080/09658211.2024.2393388'),
      { label: 'PsyArXiv', href: 'https://psyarxiv.com/bkja7/' },
      { label: 'OSF', href: 'https://osf.io/9qarp/' },
    ],
  },
  {
    authors: 'Smith, H. J., Gilbert, R. A., & Davis, M. H.',
    year: 2024,
    title:
      'Can speech perception deficits cause phonological impairments? Evidence from short-term memory for ambiguous speech',
    venue: 'Journal of Experimental Psychology: General',
    details: '153(4), 957–981',
    links: [doi('10.1037/xge0001522'), { label: 'OSF', href: 'https://osf.io/wc3gn/' }],
  },
  {
    authors: 'Zoefel, B., Gilbert, R. A., & Davis, M. H.',
    year: 2023,
    title: 'Intelligibility improves perception of timing changes in speech',
    venue: 'PLoS ONE',
    details: '18(1), e0279024',
    links: [
      doi('10.1371/journal.pone.0279024'),
      { label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2022.05.18.492430v2' },
    ],
  },
  {
    authors:
      'MacGregor, L. J., Gilbert, R. A., Balewski, Z., Mitchell, D. J., Erzinçlioğlu, S. W., Rodd, J. M., Duncan, J., Fedorenko, E., & Davis, M. H.',
    year: 2022,
    title:
      'Causal contributions of the domain-general (Multiple Demand) and the language-selective brain networks to perceptual and semantic challenges in speech comprehension',
    venue: 'Neurobiology of Language',
    details: '3(4), 665–698',
    links: [
      doi('10.1162/nol_a_00081'),
      { label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2022.04.12.487989v1' },
      { label: 'OSF', href: 'https://osf.io/fm67z/' },
    ],
  },
  {
    authors: 'Gilbert, R. A., Davis, M. H., Gaskell, M. G., & Rodd, J. M.',
    year: 2021,
    title: 'The relationship between sentence comprehension and lexical-semantic retuning',
    venue: 'Journal of Memory and Language',
    details: '116, 104188',
    links: [
      doi('10.1016/j.jml.2020.104188'),
      { label: 'PsyArXiv', href: 'https://psyarxiv.com/qvaud/' },
      { label: 'OSF', href: 'https://osf.io/t9q6v/' },
    ],
  },
  {
    authors: 'Wang, Y. C., Sohoglu, E., Gilbert, R. A., Henson, R. N., & Davis, M. H.',
    year: 2021,
    title:
      'Predictive neural computations support spoken word recognition: Evidence from MEG and competitor priming',
    venue: 'Journal of Neuroscience',
    details: '41(32), 6919–6932',
    links: [
      doi('10.1523/JNEUROSCI.1685-20.2021'),
      { label: 'bioRxiv', href: 'https://www.biorxiv.org/content/10.1101/2020.07.01.182717v1' },
    ],
  },
  {
    authors: 'MacGregor, L. J., Rodd, J. M., Gilbert, R. A., Hauk, O., Sohoglu, E., & Davis, M. H.',
    year: 2020,
    title: 'The neural time course of semantic ambiguity resolution in speech comprehension',
    venue: 'Journal of Cognitive Neuroscience',
    details: '32(3), 403–425',
    links: [doi('10.1162/jocn_a_01493')],
  },
  {
    authors: 'Gilbert, R. A., Davis, M. H., Gaskell, M. G., & Rodd, J. M.',
    year: 2018,
    title: 'Listeners and readers generalize their experience with word meanings across modalities',
    venue: 'Journal of Experimental Psychology: Learning, Memory, and Cognition',
    details: '44(10), 1533–1561',
    links: [doi('10.1037/xlm0000532')],
  },
  {
    authors: 'Betts, H. N., Gilbert, R. A., Cai, Z. G., Okedara, Z. B., & Rodd, J. M.',
    year: 2018,
    title:
      'Retuning of lexical-semantic representations: Repetition and spacing effects in word-meaning priming',
    venue: 'Journal of Experimental Psychology: Learning, Memory, and Cognition',
    details: '44(7), 1130–1150',
    links: [doi('10.1037/xlm0000507')],
  },
  {
    authors: 'Cai, Z. G., Gilbert, R. A., Davis, M. H., Gaskell, M. G., Farrar, L., Adler, S., & Rodd, J. M.',
    year: 2017,
    title:
      'Accent modulates access to word meaning: Evidence for a speaker-model account of spoken word recognition',
    venue: 'Cognitive Psychology',
    details: '98, 73–101',
    links: [doi('10.1016/j.cogpsych.2017.08.003')],
  },
  {
    authors: 'Gilbert, R. A., Hitch, G. J., & Hartley, T.',
    year: 2017,
    title: 'Temporal precision and the capacity of auditory–verbal short-term memory',
    venue: 'Quarterly Journal of Experimental Psychology',
    details: '70(12), 2403–2418',
    links: [doi('10.1080/17470218.2016.1239749')],
  },
]

export interface Talk {
  citation: string
  links?: ExternalLink[]
}

const file = (name: string): string => `${import.meta.env.BASE_URL}files/${name}`

export const methodsTalks: Talk[] = [
  {
    citation:
      'Gilbert, R. A. (2020, November). Recent developments in web-based experiments: Headphone tests, audio recording, and more! Talk at the MRC Cognition and Brain Sciences Unit Cambridge Methods Day (virtual).',
  },
  {
    citation:
      'Gilbert, R. A. (2017, December). Methods for creating web-based experiments. Talk at Cambridge Methods in Cognitive Neuroscience (CaMeCoN), MRC Cognition and Brain Sciences Unit, University of Cambridge.',
  },
  {
    citation:
      'Gilbert, R. A. (2017, August). Methods for online data collection, Part I. Talk at the Project Presentation Meeting, MRC Cognition and Brain Sciences Unit, University of Cambridge.',
  },
]

export const conferenceTalks: Talk[] = [
  {
    citation:
      'MacGregor, L. J., Peters, F., Gilbert, R. A., & Davis, M. H. (2022, November). Vocabulary knowledge and non-verbal IQ predict successful comprehension of ambiguous sentences. Poster at the Cambridge Language Sciences Annual Symposium, University of Cambridge.',
    links: [doi('10.33774/coe-2022-pclzl')],
  },
  {
    citation:
      'MacGregor, L. J., Gilbert, R. A., Balewski, Z., Mitchell, D., Erzinçlioğlu, S. W., Rodd, J. M., Duncan, J., Fedorenko, E., & Davis, M. H. (2020, November). Updating ambiguous word meanings: A role for the language-selective fronto-temporal network. Poster at the Cambridge Language Sciences Symposium: Future Directions in Language Research, University of Cambridge.',
    links: [doi('10.33774/coe-2020-bdfpq-v2')],
  },
  {
    citation:
      'MacGregor, L. J., Gilbert, R. A., Balewski, Z., Mitchell, D. J., Erzinçlioğlu, S. W., Rodd, J. M., Duncan, J., Fedorenko, E., & Davis, M. H. (2020, October). The causal role of language-specific regions in contextual updating of ambiguous word meanings. Poster at the Society for the Neurobiology of Language meeting (virtual).',
  },
  {
    citation:
      'Wang, Y. C., Sohoglu, E., Gilbert, R. A., Henson, R., & Davis, M. H. (2019, July). Neural computations of prediction error can explain MEG responses during recognition of spoken words and pseudowords. Talk at the Experimental Psychology Society meeting, Bournemouth University.',
  },
  {
    citation:
      'Gilbert, R. A., Davis, M. H., Gaskell, M. G., & Rodd, J. M. (2017, September). Sentence-level learning mechanisms support lexical-semantic retuning during ambiguity resolution. Talk at Architectures and Mechanisms of Language Processing (AMLaP), Lancaster University.',
  },
  {
    citation:
      'Rodd, J. M., Gilbert, R. A., & Betts, H. N. (2017, July). The role of learning mechanisms in understanding spoken words. Talk at the Cognitive Science Society meeting, London.',
    links: [{ label: 'PDF', href: 'https://mindmodeling.org/cogsci2017/papers/0286/paper0286.pdf' }],
  },
  {
    citation:
      'Gilbert, R. A., Davis, M. H., Gaskell, M. G., & Rodd, J. M. (2017, July). Generalisation of recent word meaning experience across modalities: How we avoid barking up the wrong tree. Talk at the Experimental Psychology Society meeting, University of Reading.',
  },
  {
    citation:
      'Gilbert, R. A., Betts, H. N., Jose, R., & Rodd, J. M. (2017, January). New UK-based dominance norms for ambiguous words. Poster at the Experimental Psychology Society meeting, University College London.',
    links: [{ label: 'Poster PDF', href: file('gilbert_eps_poster_final.pdf') }],
  },
  {
    citation:
      'Gilbert, R. A., Hitch, G. J., & Hartley, T. (2016, July). Temporal precision in short-term memory for spoken word sequences. Talk at the Experimental Psychology Society meeting, University of Oxford.',
  },
  {
    citation:
      'Rodd, J. M., Gilbert, R. A., Warren, J. E., & Davis, M. H. (2016, July). Comparing error-driven and associative accounts of word-meaning priming. Talk at the Experimental Psychology Society meeting, University of Oxford.',
  },
  {
    citation:
      'Gilbert, R. A., Cai, Z. G., Warren, J. E., Davis, M. H., & Rodd, J. M. (2016, May). Effects of disambiguating context positioning on ambiguous word-meaning priming. Poster at the International Meeting of the Psychonomic Society, Granada, Spain.',
    links: [{ label: 'Poster PDF', href: file('gilbert_psychonomics2016_poster_reformat.pdf') }],
  },
  {
    citation:
      'Gilbert, R. A., Hitch, G. J., & Hartley, T. (2013, September). Individual differences in auditory-verbal STM span and rehearsal timing. Talk at the BPS Cognitive and Developmental Section Conference, University of Reading.',
  },
  {
    citation:
      'Gilbert, R. A., Hitch, G. J., & Hartley, T. (2013, June). Auditory-verbal short-term memory span and rehearsal timing in adults with dyslexia. Poster at the Language in Developmental and Acquired Disorders Satellite Meeting, Royal Society at Chicheley Hall, UK.',
    links: [{ label: 'Poster PDF', href: file('beckygilbert_rsmtg_june2013.pdf') }],
  },
  {
    citation:
      'Gilbert, R. A., Hitch, G. J., & Hartley, T. (2012, June). Temporal properties of rehearsal in auditory-verbal short-term memory. Poster at the SNF Summer School in Computational Modelling, Bergün, Switzerland.',
  },
  {
    citation:
      'Gilbert, R. A., Hitch, G. J., & Hartley, T. (2011, December). Measuring the accuracy for retaining timing information in auditory-verbal STM. Talk at the Greater Yorkshire Memory Meeting, Newcastle University.',
  },
]

export const invitedTalks =
  'Invited departmental and lab-group talks: University of Bristol (2016); UCL Institute of Cognitive Neuroscience (2015); MRC Cognition and Brain Sciences Unit (2014, 2017); Newcastle University (2014); University of York (2013, 2017); Greater Yorkshire Memory Meeting, University of Leeds (2010).'

export const funding: { title: string; amount: string; years: string; detail: string }[] = [
  {
    title: 'Mozilla Open Source Support (MOSS) Mission Partners Award',
    amount: '$65,813',
    years: '2020 to 2022',
    detail:
      'Development of the jsPsych JavaScript library. Co-wrote the proposal with Dr Josh de Leeuw (lead), Vassar College; funded my role as jsPsych developer.',
  },
  {
    title: 'Experimental Psychology Society Small Grant',
    amount: '£3,500',
    years: '2018 to 2019',
    detail:
      '“Is sequencing information in short-term memory mediated by temporal precision?” Co-investigator with Dr Tom Hartley and Prof. Graham Hitch, University of York.',
  },
]
