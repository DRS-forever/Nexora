export interface VerifiableMilestone {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  context: string;
  source: string;
}

export const VERIFIED_MILESTONES: VerifiableMilestone[] = [
  {
    id: 'unesco-states',
    targetNumber: 193,
    suffix: '',
    label: 'UNESCO Member States',
    context: 'Adopted the first global Recommendation on the Ethics of AI in November 2021.',
    source: 'UNESCO, 2021',
  },
  {
    id: 'oecd-year',
    targetNumber: 2019,
    suffix: '',
    label: 'OECD AI Principles',
    context: 'Year the first intergovernmental standards for trustworthy AI were adopted.',
    source: 'OECD, 2019',
  },
  {
    id: 'eu-tiers',
    targetNumber: 4,
    suffix: ' Tiers',
    label: 'Risk-Based Safeguard Levels',
    context: 'Unacceptable, High, Limited, and Minimal risk tiers defined in the EU AI Act.',
    source: 'European Parliament, 2024',
  },
  {
    id: 'itu-offline',
    targetNumber: 2.6,
    suffix: 'B',
    label: 'People Still Offline',
    context: 'Global connectivity gap in 2023—highlighting why accessible AI design matters.',
    source: 'ITU Facts & Figures, 2023',
  },
];

export interface PipelineScenario {
  id: string;
  domain: string;
  title: string;
  steps: {
    stage: string;
    detail: string;
    role: 'System' | 'Safeguard' | 'Human';
  }[];
}

export const PIPELINE_SCENARIOS: PipelineScenario[] = [
  {
    id: 'edu-flow',
    domain: 'Education',
    title: 'Adaptive Study Coach',
    steps: [
      {
        stage: '1. Learning Signal',
        detail: 'Student solves practice fractions and pauses on denominator steps.',
        role: 'System',
      },
      {
        stage: '2. Pattern Analysis',
        detail: 'Diagnostic model identifies which prerequisite rule needs reinforcement.',
        role: 'System',
      },
      {
        stage: '3. Guardrail Check',
        detail: 'System offers a Socratic hint instead of revealing the final answer.',
        role: 'Safeguard',
      },
      {
        stage: '4. Educator Review',
        detail: 'Teacher sees class progress insights and tailors live workshop time.',
        role: 'Human',
      },
    ],
  },
  {
    id: 'health-flow',
    domain: 'Healthcare',
    title: 'Clinical Imaging Triage',
    steps: [
      {
        stage: '1. Diagnostic Input',
        detail: 'De-identified retinal scan enters the secure hospital imaging queue.',
        role: 'System',
      },
      {
        stage: '2. Feature Detection',
        detail: 'Vision model highlights subtle vascular patterns and computes confidence.',
        role: 'System',
      },
      {
        stage: '3. Uncertainty Threshold',
        detail: 'Low-confidence or complex scans are flagged immediately for priority review.',
        role: 'Safeguard',
      },
      {
        stage: '4. Physician Diagnosis',
        detail: 'Specialist integrates scan findings with patient history to decide care.',
        role: 'Human',
      },
    ],
  },
  {
    id: 'env-flow',
    domain: 'Environment',
    title: 'Precision Water & Climate Alert',
    steps: [
      {
        stage: '1. Multi-Sensor Input',
        detail: 'Soil probes and orbital imagery stream moisture and weather telemetry.',
        role: 'System',
      },
      {
        stage: '2. Evapotranspiration Model',
        detail: 'Forecasts crop water demand for the next 72 hours across field zones.',
        role: 'System',
      },
      {
        stage: '3. Resource Conservation',
        detail: 'Bounds irrigation recommendations to avoid aquifer depletion and runoff.',
        role: 'Safeguard',
      },
      {
        stage: '4. Farmer Decision',
        detail: 'Grower reviews zone guidance and approves targeted drip schedules.',
        role: 'Human',
      },
    ],
  },
  {
    id: 'trans-flow',
    domain: 'Transportation',
    title: 'Emergency Corridor Priority',
    steps: [
      {
        stage: '1. Intersection Telemetry',
        detail: 'Roadside sensors detect approaching ambulance and cross-street queues.',
        role: 'System',
      },
      {
        stage: '2. Signal Optimization',
        detail: 'Traffic model calculates safe green-wave timing along the route.',
        role: 'System',
      },
      {
        stage: '3. Pedestrian Safety Lock',
        detail: 'Minimum crosswalk clearance timers remain enforced before phase shifts.',
        role: 'Safeguard',
      },
      {
        stage: '4. Traffic Center Oversight',
        detail: 'Municipal operators monitor corridor flow and retain manual override.',
        role: 'Human',
      },
    ],
  },
];
