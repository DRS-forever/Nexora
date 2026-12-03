export interface MythFactItem {
  id: string;
  category: string;
  myth: string;
  fact: string;
  whyItMatters: string;
}

export const AI_MYTHS_VS_FACTS: MythFactItem[] = [
  {
    id: 'myth-thinking',
    category: 'Foundations',
    myth: 'AI understands, thinks, and feels emotions just like a human brain.',
    fact: 'AI systems recognize statistical patterns in data—they do not possess consciousness, personal beliefs, or lived empathy.',
    whyItMatters:
      'Recognizing AI as a mathematical tool helps people avoid treating fluent outputs as infallible human wisdom.',
  },
  {
    id: 'myth-bias',
    category: 'Fairness',
    myth: 'Because computers use math, AI decisions are automatically neutral and bias-free.',
    fact: 'Models learn from human-created historical data; if past records reflect unequal access or blind spots, AI can repeat or amplify them.',
    whyItMatters:
      'Independent fairness audits and diverse testing datasets are essential before deploying AI in schools, clinics, or hiring.',
  },
  {
    id: 'myth-replace',
    category: 'Human Work',
    myth: 'AI in classrooms and hospitals is meant to replace teachers and doctors.',
    fact: 'Effective AI serves as a supportive assistant—handling repetitive sorting or adaptive drills so humans can focus on care, judgment, and mentorship.',
    whyItMatters:
      'Human-in-the-loop design keeps accountability, ethics, and personal connection at the center of vital services.',
  },
  {
    id: 'myth-hallucination',
    category: 'Accuracy',
    myth: 'If a language model writes with confident grammar, every fact and citation is true.',
    fact: 'Generative models predict probable text sequences and can occasionally "hallucinate" plausible-sounding but false details.',
    whyItMatters:
      'Always verify important medical, legal, or academic claims against trusted primary sources.',
  },
  {
    id: 'myth-privacy',
    category: 'Privacy',
    myth: 'All helpful AI features require uploading your personal data to distant cloud servers.',
    fact: 'Many modern speech, translation, and accessibility models run directly on smartphones ("on-device inference") without sending raw audio or photos away.',
    whyItMatters:
      'Data minimization and local processing let people benefit from intelligence without surrendering privacy.',
  },
  {
    id: 'myth-complexity',
    category: 'Literacy',
    myth: 'You need an advanced computer science degree to understand how AI affects your life.',
    fact: 'Core AI principles—training data, pattern prediction, bias, and human oversight—can be understood clearly through everyday analogies.',
    whyItMatters:
      'Broad public AI literacy empowers citizens, parents, and students to ask informed questions and shape better technology.',
  },
];
