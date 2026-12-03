export type TabooEntryKind = 'Questions' | 'Social Stigma' | 'Assumptions';

export interface FalseTabooItem {
  id: string;
  kind: TabooEntryKind;
  topicArea: string;
  tabooStatement: string;
  thoughtfulContext: string;
  practicalEvidence: string;
  constructiveTakeaway: string;
}

export const FALSE_TABOO_ENTRIES: FalseTabooItem[] = [
  {
    id: 'taboo-assistive-tools',
    kind: 'Social Stigma',
    topicArea: 'Accessibility & Dignity',
    tabooStatement:
      '“Using screen readers, voice captions, or writing clarity tools makes someone less capable or less independent.”',
    thoughtfulContext:
      'Social stigma often treats invisible or visible accommodations as shortcuts, when in reality standard interfaces were simply designed around narrow sensory defaults.',
    practicalEvidence:
      'Just as prescription glasses remove refractive barriers, closed captions, speech-to-text, and structured reading tools consistently unlock full academic and workplace participation—benefiting both disabled and non-disabled users (the "curb-cut effect").',
    constructiveTakeaway:
      'Measure capability by ideas, problem-solving, and integrity—not by whether someone reads visually, audibly, or with assistive support.',
  },
  {
    id: 'taboo-beginner-questions',
    kind: 'Questions',
    topicArea: 'Lifelong Learning & Tech Literacy',
    tabooStatement:
      '“Is it embarrassing to ask basic questions about cybersecurity, privacy settings, or AI later in school or my career?”',
    thoughtfulContext:
      'Many people stay silent about unfamiliar digital systems out of fear of looking outdated, even though interfaces and threat tactics shift rapidly.',
    practicalEvidence:
      'Organizations with high psychological safety—where beginners and senior staff alike ask direct clarification questions—report significantly fewer preventable security misconfigurations and faster cross-team upskilling.',
    constructiveTakeaway:
      'Asking clear foundational questions is one of the fastest ways to spot blind spots before they become real mistakes.',
  },
  {
    id: 'taboo-daylight-rest',
    kind: 'Social Stigma',
    topicArea: 'Focus, Rest & Wellbeing',
    tabooStatement:
      '“Stepping outside for 15 minutes at midday or turning off notifications 30 minutes before bed means you lack dedication.”',
    thoughtfulContext:
      'Hustle norms often equate constant availability and eye strain with commitment, discouraging deliberate recovery.',
    practicalEvidence:
      'Circadian and cognitive research shows brief outdoor daylight exposure and reduced pre-sleep blue light improve sleep latency, daytime vigilance, and sustained working memory—supporting higher-quality work over months.',
    constructiveTakeaway:
      'Protected recovery is not the opposite of ambition; it is the biological infrastructure that keeps long projects alive.',
  },
  {
    id: 'taboo-digital-security',
    kind: 'Assumptions',
    topicArea: 'Cyber Hygiene & Safety',
    tabooStatement:
      '“Only software engineers can protect themselves online—everyday users cannot spot phishing or privacy leaks anyway.”',
    thoughtfulContext:
      'Technical jargon can make digital safety feel intimidating, pushing people into resignation ("my data is already out there").',
    practicalEvidence:
      'Public cybersecurity advisories (such as CISA and NCSC guidance) consistently find that enabling multi-factor authentication, using unique passphrases, and pausing before urgent link requests block the vast majority of routine account takeovers.',
    constructiveTakeaway:
      'Practical digital safety relies mostly on repeatable everyday habits rather than advanced coding skills.',
  },
  {
    id: 'taboo-project-pivots',
    kind: 'Questions',
    topicArea: 'Creative & Engineering Resilience',
    tabooStatement:
      '“If an ambitious project stalls or requires rethinking the approach halfway through, does that mean I failed?”',
    thoughtfulContext:
      'Visible success stories rarely show the discarded drafts, broken prototypes, and revised plans underneath.',
    practicalEvidence:
      'In both scientific research and software engineering, early iterations reveal real-world constraints that cannot be seen on paper. Documenting what failed narrows the solution space for the successful version.',
    constructiveTakeaway:
      'Changing strategy with evidence is adaptation, not defeat—staying curious keeps momentum intact.',
  },
  {
    id: 'taboo-cognitive-offloading',
    kind: 'Assumptions',
    topicArea: 'Memory & Structured Habits',
    tabooStatement:
      '“Relying on checklists, habit trackers, or external notes weakens natural thinking ability.”',
    thoughtfulContext:
      'People sometimes assume remembering everything unassisted proves mental sharpness.',
    practicalEvidence:
      'Cognitive psychology demonstrates that externalizing routine tracking (checklists, calendars, medication or hydration reminders) frees limited working memory for deeper analytical reasoning and reduces decision fatigue—which is why aviation and surgical teams require written checklists.',
    constructiveTakeaway:
      'Smart external routines protect attention for the creative and human judgment tasks that actually need you.',
  },
];
