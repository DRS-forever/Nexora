export type GlossaryCategory =
  | 'All'
  | 'Foundations'
  | 'Learning & Models'
  | 'Everyday Impact'
  | 'Responsible AI';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: Exclude<GlossaryCategory, 'All'>;
  shortDefinition: string;
  plainAnalogy: string;
  everydayExample: string;
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'All',
  'Foundations',
  'Learning & Models',
  'Everyday Impact',
  'Responsible AI',
];

export const AI_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'artificial-intelligence',
    term: 'Artificial Intelligence (AI)',
    category: 'Foundations',
    shortDefinition:
      'Software systems designed to perform tasks that typically require human-like pattern recognition, reasoning, language understanding, or perception.',
    plainAnalogy:
      'Like a specialized research assistant that spots patterns across thousands of examples far faster than a person, while relying on humans to set goals.',
    everydayExample:
      'Automatic speech captioning during a live video lecture or smart route suggestions around highway closures.',
  },
  {
    id: 'machine-learning',
    term: 'Machine Learning (ML)',
    category: 'Learning & Models',
    shortDefinition:
      'A branch of AI where computers learn patterns directly from examples instead of following hand-written if-then rules for every scenario.',
    plainAnalogy:
      'Like learning to recognize oak trees by looking at hundreds of leaf photos rather than memorizing a rigid geometric checklist.',
    everydayExample:
      'Email spam filters that adapt to new scam phrasing based on patterns seen across millions of messages.',
  },
  {
    id: 'neural-network',
    term: 'Neural Network',
    category: 'Learning & Models',
    shortDefinition:
      'A mathematical system of interconnected layers of weighted nodes inspired loosely by how biological neurons pass signals.',
    plainAnalogy:
      'Like a relay team where each layer detects simple clues—edges, then shapes, then whole objects—before passing a summary forward.',
    everydayExample:
      'Optical character recognition reading handwritten street numbers on mailed envelopes.',
  },
  {
    id: 'large-language-model',
    term: 'Large Language Model (LLM)',
    category: 'Learning & Models',
    shortDefinition:
      'A neural network trained on vast text collections to predict, summarize, translate, and converse in natural human language.',
    plainAnalogy:
      'Like an extraordinarily well-read autocomplete engine that understands context across paragraphs, though it still needs fact-checking.',
    everydayExample:
      'Interactive study coaches that explain a physics concept in simpler terms or translate patient discharge notes.',
  },
  {
    id: 'computer-vision',
    term: 'Computer Vision',
    category: 'Everyday Impact',
    shortDefinition:
      'AI techniques that enable computers to interpret and extract meaningful information from digital images, medical scans, or video streams.',
    plainAnalogy:
      'Giving a camera the ability to read labels, spot obstacles, or highlight anomalies rather than merely storing pixels.',
    everydayExample:
      'Smartphone apps that read printed restaurant menus aloud for people with low vision.',
  },
  {
    id: 'natural-language-processing',
    term: 'Natural Language Processing (NLP)',
    category: 'Foundations',
    shortDefinition:
      'The field of computing focused on helping machines parse, translate, summarize, and generate spoken or written human language.',
    plainAnalogy:
      'Acting as a bridge between messy, nuanced human phrasing and structured digital search or translation.',
    everydayExample:
      'Real-time multilingual captions helping international classrooms follow the same presentation.',
  },
  {
    id: 'training-data',
    term: 'Training Data',
    category: 'Foundations',
    shortDefinition:
      'The curated examples—text, images, sensor readings, or audio—used to teach a machine learning model how to make predictions.',
    plainAnalogy:
      'The textbooks and practice problems a student studies; if the textbook is incomplete or skewed, the student learns blind spots too.',
    everydayExample:
      'Decades of historical atmospheric pressure maps used to train weather forecasting models.',
  },
  {
    id: 'inference',
    term: 'Inference',
    category: 'Learning & Models',
    shortDefinition:
      'The stage where an already-trained AI model applies what it learned to new, real-world inputs to produce a prediction or answer.',
    plainAnalogy:
      'If training is studying for an exam, inference is taking the test in real time.',
    everydayExample:
      'Your phone filtering wind noise during a call in milliseconds using an on-device audio model.',
  },
  {
    id: 'sensor-fusion',
    term: 'Sensor Fusion',
    category: 'Everyday Impact',
    shortDefinition:
      'Combining data from multiple distinct sensors—such as cameras, radar, and soil probes—to form a more reliable picture than any single sensor alone.',
    plainAnalogy:
      'Using both sight and hearing when crossing a busy street in foggy weather.',
    everydayExample:
      'Driver-assistance braking systems cross-checking optical camera frames with radar distance readings in rain.',
  },
  {
    id: 'human-in-the-loop',
    term: 'Human-in-the-Loop (HITL)',
    category: 'Responsible AI',
    shortDefinition:
      'A system design where qualified humans actively supervise, verify, correct, or approve AI recommendations before consequential actions occur.',
    plainAnalogy:
      'An airplane autopilot assisting the pilot during cruise while the pilot retains command during takeoff, weather shifts, and landing.',
    everydayExample:
      'A radiologist reviewing scans flagged by an AI triage queue before making any clinical diagnosis.',
  },
  {
    id: 'algorithmic-bias',
    term: 'Algorithmic Bias',
    category: 'Responsible AI',
    shortDefinition:
      'Systematic, repeatable errors in an AI system that create unfair outcomes for specific groups, often stemming from unrepresentative training data.',
    plainAnalogy:
      'A voice assistant trained mostly on one regional accent struggling to understand speakers from other communities.',
    everydayExample:
      'Auditing speech recognition tools across diverse accents and age groups to equalize transcription accuracy.',
  },
  {
    id: 'explainability',
    term: 'Explainability (XAI)',
    category: 'Responsible AI',
    shortDefinition:
      'Methods that make an AI model’s reasoning and contributing factors understandable to human operators and affected individuals.',
    plainAnalogy:
      'Showing the step-by-step math on a homework sheet rather than writing only a final number.',
    everydayExample:
      'A medical triage tool highlighting the exact region of an X-ray that triggered a priority flag.',
  },
  {
    id: 'differential-privacy',
    term: 'Differential Privacy',
    category: 'Responsible AI',
    shortDefinition:
      'A mathematical technique that adds calibrated statistical noise so aggregate trends can be studied without revealing any individual person’s record.',
    plainAnalogy:
      'Understanding the average height of a neighborhood without ever being able to identify any single resident’s measurement.',
    everydayExample:
      'City transit planners studying regional commute patterns from mobility apps without tracking individual travelers.',
  },
  {
    id: 'hallucination',
    term: 'Model Hallucination',
    category: 'Foundations',
    shortDefinition:
      'When a generative AI model produces fluent, confident-sounding statements or citations that are factually incorrect or invented.',
    plainAnalogy:
      'Someone smoothly improvising an answer to avoid saying "I do not know."',
    everydayExample:
      'Why educational AI tools ground answers in verified textbooks and encourage learners to check primary sources.',
  },
];

export function filterGlossaryTerms(
  terms: GlossaryTerm[],
  query: string,
  category: GlossaryCategory,
): GlossaryTerm[] {
  const normalizedQuery = query.trim().toLowerCase();

  return terms
    .filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      if (!matchesCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        item.term.toLowerCase().includes(normalizedQuery) ||
        item.shortDefinition.toLowerCase().includes(normalizedQuery) ||
        item.plainAnalogy.toLowerCase().includes(normalizedQuery) ||
        item.everydayExample.toLowerCase().includes(normalizedQuery)
      );
    })
    .sort((a, b) => a.term.localeCompare(b.term));
}
