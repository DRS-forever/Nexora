export interface ResponsiblePillar {
  id: string;
  title: string;
  summary: string;
  corePrinciple: string;
  builderChecklist: string[];
  citizenTip: string;
  referenceStandard: string;
}

export const RESPONSIBLE_AI_PILLARS: ResponsiblePillar[] = [
  {
    id: 'safety',
    title: 'Safety & Reliability',
    summary:
      'AI systems must perform dependably under real-world conditions, handle unexpected inputs gracefully, and fail safely without harming people.',
    corePrinciple:
      'Rigorous pre-deployment stress testing, clear uncertainty thresholds, and immediate fallback paths prevent overconfident errors in critical workflows.',
    builderChecklist: [
      'Test models across edge cases, noisy environments, and adversarial inputs before launch.',
      'Surface confidence indicators and route uncertain cases to human specialists.',
      'Maintain rapid rollback and kill-switch mechanisms for high-impact deployments.',
    ],
    citizenTip:
      'Treat automated recommendations in health, finance, or navigation as helpful guidance—not unquestionable commands.',
    referenceStandard: 'EU AI Act Risk-Based Safeguards (2024) & NIST AI Risk Management Framework',
  },
  {
    id: 'privacy',
    title: 'Privacy & Data Stewardship',
    summary:
      'Intelligent tools should respect personal boundaries by collecting only essential data, encrypting records, and favoring on-device processing.',
    corePrinciple:
      'Privacy by design means individuals stay informed about what information is gathered, why it is used, and how to delete or opt out.',
    builderChecklist: [
      'Apply data minimization and remove personally identifiable details before model training.',
      'Use differential privacy or federated learning so personal files stay on user devices.',
      'Provide clear, plain-language consent controls without dark patterns.',
    ],
    citizenTip:
      'Avoid pasting sensitive medical IDs, financial passwords, or private student records into unverified public chat tools.',
    referenceStandard: 'UNESCO Recommendation on AI Ethics (2021) — Right to Privacy & Data Protection',
  },
  {
    id: 'fairness',
    title: 'Fairness & Inclusion',
    summary:
      'AI must work reliably for people across languages, accents, skin tones, ages, abilities, and geographic regions—not just narrow test groups.',
    corePrinciple:
      'Disaggregated testing measures error rates across communities so hidden disparities are corrected rather than scaled.',
    builderChecklist: [
      'Audit training datasets for representation gaps before releasing models.',
      'Measure accuracy separately across demographic groups and accessibility needs.',
      'Provide accessible alternatives when automated screening does not suit an individual.',
    ],
    citizenTip:
      'Ask whether an automated tool used in hiring, education, or healthcare has been tested on diverse populations.',
    referenceStandard: 'OECD AI Principles (2019) — Inclusive Growth & Human-Centered Values',
  },
  {
    id: 'misinformation',
    title: 'Misinformation Defense',
    summary:
      'As synthetic media and fluent text become easier to generate, clear provenance, source citations, and critical literacy protect public trust.',
    corePrinciple:
      'Honest systems distinguish verified evidence from generated guesses and label synthetic audio, images, or video transparently.',
    builderChecklist: [
      'Attach verifiable source links when summarizing factual or educational material.',
      'Embed provenance metadata and visible disclosures on synthetic media.',
      'Design interfaces that encourage source verification rather than passive acceptance.',
    ],
    citizenTip:
      'Check original reporting, institutional sources, and metadata before sharing dramatic images or quotes online.',
    referenceStandard: 'UNESCO Guidance for Generative AI in Education & Information Integrity (2023)',
  },
  {
    id: 'supervision',
    title: 'Human Supervision & Accountability',
    summary:
      'Meaningful human oversight ensures people—not opaque software—remain responsible for consequential decisions affecting rights, health, and learning.',
    corePrinciple:
      'Humans must retain authority to question, override, and appeal automated outputs, backed by clear organizational accountability.',
    builderChecklist: [
      'Keep qualified human reviewers in the loop for clinical, educational, and legal decisions.',
      'Log decision factors so outcomes can be audited and explained clearly.',
      'Publish plain-language channels for users to contest errors or request human review.',
    ],
    citizenTip:
      'You always have the right to ask how an automated decision was reached and request human review when stakes matter.',
    referenceStandard: 'WHO Ethics & Governance of AI for Health (2021) — Protecting Human Autonomy',
  },
];
