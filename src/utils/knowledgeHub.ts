export type KnowledgeCategory =
  | 'All'
  | 'AI Foundations'
  | 'How Models Learn'
  | 'Everyday Applications'
  | 'Safety & Ethics';

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: Exclude<KnowledgeCategory, 'All'>;
  readingTime: string;
  beginnerSummary: string;
  keyTakeaway: string;
  realLifeConnection: string;
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'All',
  'AI Foundations',
  'How Models Learn',
  'Everyday Applications',
  'Safety & Ethics',
];

export const KNOWLEDGE_HUB_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'hub-what-is-ai',
    title: 'What Artificial Intelligence Actually Means',
    category: 'AI Foundations',
    readingTime: '2 min guide',
    beginnerSummary:
      'Instead of following rigid step-by-step instructions written by a programmer for every possible case, modern AI learns patterns from examples so it can recognize speech, images, and trends.',
    keyTakeaway:
      'Think of AI as specialized pattern recognition software—not a conscious mind.',
    realLifeConnection:
      'Powering live video captions, spam filtering, and smart route adjustments.',
  },
  {
    id: 'hub-how-training-works',
    title: 'How Models Learn From Examples Without Memorizing',
    category: 'How Models Learn',
    readingTime: '3 min guide',
    beginnerSummary:
      'During training, a model compares its guesses against known answers and adjusts millions of tiny numerical weights until its predictions become accurate on brand-new inputs.',
    keyTakeaway:
      'A good model generalizes patterns to unseen situations rather than copying old examples.',
    realLifeConnection:
      'Helping meteorological models spot storm pressure patterns across new satellite feeds.',
  },
  {
    id: 'hub-llm-basics',
    title: 'Inside Language Models & Why Fact-Checking Matters',
    category: 'How Models Learn',
    readingTime: '3 min guide',
    beginnerSummary:
      'Large language models predict the next helpful token in context after studying vast text collections. Because they optimize for fluent likelihood, they can still invent plausible mistakes.',
    keyTakeaway:
      'Fluency is not the same as verified truth—pair language tools with primary sources.',
    realLifeConnection:
      'Drafting study outlines or translating school notices while humans verify key facts.',
  },
  {
    id: 'hub-accessibility-first',
    title: 'Why Accessibility Is One of AI’s Highest-Value Uses',
    category: 'Everyday Applications',
    readingTime: '2 min guide',
    beginnerSummary:
      'Speech-to-text, visual label reading, and plain-language simplification immediately remove daily barriers for millions of people with visual, hearing, or cognitive differences.',
    keyTakeaway:
      'Inclusive AI design turns everyday smartphones into practical independence tools.',
    realLifeConnection:
      'Reading printed prescription instructions aloud or captioning live community events.',
  },
  {
    id: 'hub-on-device-privacy',
    title: 'Cloud vs. On-Device AI: Protecting Personal Privacy',
    category: 'Safety & Ethics',
    readingTime: '3 min guide',
    beginnerSummary:
      'Lightweight neural networks can now run directly on phone and laptop chips, keeping sensitive voice recordings, photos, and health notes off external servers.',
    keyTakeaway:
      'Running inference locally reduces privacy exposure and improves offline speed.',
    realLifeConnection:
      'Call noise cancellation and camera text reading that work without uploading raw files.',
  },
  {
    id: 'hub-human-in-the-loop',
    title: 'The Human-in-the-Loop Principle Explained',
    category: 'Safety & Ethics',
    readingTime: '2 min guide',
    beginnerSummary:
      'High-stakes fields like medicine, education, and municipal transit perform best when AI surfaces patterns quickly while trained humans inspect context and make final calls.',
    keyTakeaway:
      'Speed belongs to software; judgment, empathy, and accountability belong to people.',
    realLifeConnection:
      'Radiologists reviewing prioritized scans and teachers guiding personalized study plans.',
  },
];

export function filterKnowledgeArticles(
  articles: KnowledgeArticle[],
  query: string,
  category: KnowledgeCategory,
): KnowledgeArticle[] {
  const normalized = query.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      article.title.toLowerCase().includes(normalized) ||
      article.beginnerSummary.toLowerCase().includes(normalized) ||
      article.keyTakeaway.toLowerCase().includes(normalized) ||
      article.realLifeConnection.toLowerCase().includes(normalized)
    );
  });
}
