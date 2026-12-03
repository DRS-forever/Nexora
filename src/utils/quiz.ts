export interface QuizQuestion {
  id: string;
  domain: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSummary {
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  tierLabel: string;
  tierGuidance: string;
}

export const AI_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-edu',
    domain: 'AI in Education',
    prompt: 'How do well-designed AI tutoring systems best support students without replacing teachers?',
    options: [
      'By adapting explanations and offering step-by-step hints while teachers guide mentorship and grading',
      'By automatically issuing final school diplomas without educator review',
      'By eliminating classroom collaboration in favor of silent memorization',
      'By hiding learning progress reports from instructors',
    ],
    correctIndex: 0,
    explanation:
      'Effective educational AI personalizes practice pacing and offers Socratic hints, freeing teachers to focus on mentoring, discussion, and nuanced assessment.',
  },
  {
    id: 'q2-health',
    domain: 'AI in Healthcare',
    prompt: 'What is the proper role of AI screening tools in medical imaging such as radiology or retinal scans?',
    options: [
      'Replacing licensed physicians for final treatment prescriptions',
      'Flagging subtle patterns and prioritizing urgent scans for specialist review',
      'Sharing unencrypted patient records publicly to speed up research',
      'Skipping laboratory validation for newly proposed molecules',
    ],
    correctIndex: 1,
    explanation:
      'Clinical AI serves as decision support—highlighting regions of interest and triaging urgent scans while licensed physicians confirm diagnoses and treatment.',
  },
  {
    id: 'q3-daily',
    domain: 'AI in Daily Life',
    prompt: 'Which everyday AI capability directly expands independence for people who are blind, deaf, or hard of hearing?',
    options: [
      'Opaque engagement algorithms designed to maximize screen time',
      'Real-time speech captioning, audio descriptions, and local text-to-speech reading',
      'Mandatory cloud uploads of private home conversations',
      'Complex command-line interfaces without screen-reader labels',
    ],
    correctIndex: 1,
    explanation:
      'Real-time captions, optical text reading, and scene descriptions turn smartphones into practical accessibility companions.',
  },
  {
    id: 'q4-env',
    domain: 'AI in Environment',
    prompt: 'How does precision agriculture use AI sensors and satellite imagery to protect the environment?',
    options: [
      'By applying maximum water and fertilizer uniformly across every acre',
      'By forecasting soil moisture and plant stress to target water and nutrients only where needed',
      'By replacing weather stations with guesswork',
      'By disabling local farmer control over irrigation systems',
    ],
    correctIndex: 1,
    explanation:
      'Targeted irrigation and early stress detection conserve freshwater and reduce excess fertilizer runoff into waterways.',
  },
  {
    id: 'q5-trans',
    domain: 'AI in Transportation',
    prompt: 'In adaptive urban traffic systems, what safeguard must always remain in place alongside signal optimization?',
    options: [
      'Removing crosswalk signals to speed up motor vehicles',
      'Enforcing minimum pedestrian crossing times and human traffic-center oversight',
      'Disabling emergency-vehicle priority lanes',
      'Allowing unverified software updates without safety testing',
    ],
    correctIndex: 1,
    explanation:
      'Responsible traffic management optimizes flow and emergency corridors while strictly preserving pedestrian clearance timers and human override.',
  },
  {
    id: 'q6-resp-privacy',
    domain: 'Responsible AI',
    prompt: 'What does "data minimization" mean when building privacy-respecting AI applications?',
    options: [
      'Collecting every possible personal detail just in case it helps later',
      'Gathering only the data strictly needed for the task and processing locally when feasible',
      'Deleting all security logs so breaches cannot be traced',
      'Selling user inputs to third-party brokers to fund computing costs',
    ],
    correctIndex: 1,
    explanation:
      'Data minimization reduces privacy risk by limiting collection to essential fields, anonymizing metrics, and running inference on-device whenever possible.',
  },
  {
    id: 'q7-resp-fairness',
    domain: 'Responsible AI',
    prompt: 'Why is auditing an AI model across diverse demographic groups essential before deployment?',
    options: [
      'To ensure the model looks impressive in marketing slides',
      'Because biased or unrepresentative training data can produce unequal error rates for different groups',
      'Because machine learning models automatically fix historical bias on their own',
      'To increase power consumption during model inference',
    ],
    correctIndex: 1,
    explanation:
      'AI systems learn patterns from historical data; subgroup audits reveal blind spots early so teams can rebalance data and safeguard fairness.',
  },
  {
    id: 'q8-global',
    domain: 'Global Standards',
    prompt: 'Which milestone in November 2021 established the first global normative framework on the ethics of AI?',
    options: [
      'The UNESCO Recommendation on the Ethics of AI adopted by 193 Member States',
      'A private memorandum signed by three software startups',
      'An automated bot voting on social media trends',
      'The invention of the mechanical typewriter',
    ],
    correctIndex: 0,
    explanation:
      'All 193 UNESCO Member States adopted the Recommendation on the Ethics of Artificial Intelligence in November 2021 to anchor AI in human rights and transparency.',
  },
];

export function evaluateAnswer(question: QuizQuestion, selectedIndex: number): boolean {
  if (selectedIndex < 0 || selectedIndex >= question.options.length) {
    return false;
  }
  return selectedIndex === question.correctIndex;
}

export function getMasteryTier(percentage: number): { label: string; guidance: string } {
  if (percentage >= 85) {
    return {
      label: 'AI Literacy Champion',
      guidance:
        'You have a strong grasp of how AI works across human domains and why human oversight, privacy, and fairness matter.',
    };
  }
  if (percentage >= 60) {
    return {
      label: 'Informed Explorer',
      guidance:
        'Solid foundation across everyday AI applications. Review the Responsible AI cards and Glossary to sharpen edge-case concepts.',
    };
  }
  return {
    label: 'Curious Beginner',
    guidance:
      'Great starting point. Explore the 6 Domain Knowledge Cards and Beginner Glossary below, then retake the quiz to test your progress.',
  };
}

export function calculateQuizSummary(
  questions: QuizQuestion[],
  answers: Record<string, number>,
): QuizSummary {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      totalQuestions: 0,
      correctCount: 0,
      percentage: 0,
      tierLabel: 'Curious Beginner',
      tierGuidance: 'No quiz questions loaded.',
    };
  }

  let correctCount = 0;
  for (const question of questions) {
    const chosen = answers[question.id];
    if (typeof chosen === 'number' && evaluateAnswer(question, chosen)) {
      correctCount += 1;
    }
  }

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const tier = getMasteryTier(percentage);

  return {
    totalQuestions,
    correctCount,
    percentage,
    tierLabel: tier.label,
    tierGuidance: tier.guidance,
  };
}
