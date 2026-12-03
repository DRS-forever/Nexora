export interface KnowledgeCardItem {
  id: string;
  focusArea: string;
  title: string;
  summary: string;
  howItWorks: string;
  humanBenefit: string;
  humanSafeguard: string;
}

export interface DomainSectionData {
  id: string;
  index: string;
  shortName: string;
  title: string;
  subtitle: string;
  accentHex: string;
  accentLabel: string;
  highlights: string[];
  description: string;
  factualContext: {
    statement: string;
    source: string;
  };
  showcaseImage?: string;
  showcaseAlt?: string;
  cards: KnowledgeCardItem[];
}

export const AI_DOMAINS: DomainSectionData[] = [
  {
    id: 'education',
    index: '01',
    shortName: 'Education',
    title: 'AI in Education',
    subtitle: 'Personalized learning, AI tutors, and inclusive accessibility.',
    accentHex: '#38BDF8',
    accentLabel: 'Sky Cyan',
    highlights: ['Personalized Learning', 'AI Tutors', 'Accessibility'],
    description:
      'Adaptive learning systems adjust lesson pacing, practice difficulty, and explanations to match each student’s strengths while giving teachers clearer insight into where support is needed.',
    factualContext: {
      statement:
        'UNESCO’s Guidance for Generative AI in Education and Research (2023) emphasizes human-centered adoption that protects student agency and teacher mentorship.',
      source: 'UNESCO Education Sector, 2023',
    },
    showcaseImage: '/src/assets/images/showcase_human_learning_1795878419315.jpg',
    showcaseAlt: 'Learner interacting with a clean holographic geometric model at a dark blue architectural desk',
    cards: [
      {
        id: 'edu-personalized',
        focusArea: 'Personalized Learning',
        title: 'Adaptive Pacing Without Left-Behind Gaps',
        summary:
          'Diagnostic exercises identify specific concepts a learner finds challenging and offer targeted practice before advancing.',
        howItWorks:
          'Mastery-tracking algorithms analyze response patterns across topics and sequence review problems at the right difficulty level.',
        humanBenefit:
          'Students build confidence at their own pace, while educators receive structured summaries to guide one-on-one instruction.',
        humanSafeguard:
          'Teachers remain the final decision-makers on grades, curriculum pacing, and emotional encouragement.',
      },
      {
        id: 'edu-tutors',
        focusArea: 'AI Tutors',
        title: 'Step-by-Step Socratic Study Support',
        summary:
          'Interactive tutoring assistants guide learners through problem steps with hints and explanations instead of simply handing out answers.',
        howItWorks:
          'Language models grounded in vetted curriculum materials break complex questions into smaller reasoning prompts tailored to the learner’s question.',
        humanBenefit:
          'Provides late-evening homework guidance and multilingual explanations for students who lack private tutoring access.',
        humanSafeguard:
          'Well-designed educational tools cite source material, avoid fabricating references, and encourage verification with instructors.',
      },
      {
        id: 'edu-accessibility',
        focusArea: 'Accessibility',
        title: 'Real-Time Captions, Speech, and Translation',
        summary:
          'Speech recognition and optical reading tools make lectures and textbooks accessible to deaf, hard-of-hearing, blind, and multilingual learners.',
        howItWorks:
          'Automatic speech recognition transcribes live spoken instruction while neural text-to-speech and screen-reader descriptions interpret visual diagrams.',
        humanBenefit:
          'Lowers language and sensory barriers so diverse classrooms can participate simultaneously in shared discussions.',
        humanSafeguard:
          'Human caption editors and accessibility coordinators review technical terminology and specialized academic notation.',
      },
    ],
  },
  {
    id: 'healthcare',
    index: '02',
    shortName: 'Healthcare',
    title: 'AI in Healthcare',
    subtitle: 'Medical research, early detection support, and healthcare innovation.',
    accentHex: '#22D3EE',
    accentLabel: 'Electric Cyan',
    highlights: ['Medical Research', 'Early Detection Support', 'Healthcare Innovation'],
    description:
      'In clinical settings and biomedical laboratories, machine learning helps researchers model molecular structures, prioritize urgent scans, and streamline administrative documentation.',
    factualContext: {
      statement:
        'The World Health Organization (WHO) outlines six core ethical principles for AI in health, prioritizing patient safety, transparency, and clinician oversight.',
      source: 'WHO Ethics & Governance of AI for Health, 2021',
    },
    showcaseImage: '/src/assets/images/showcase_healthcare_science_1795878417991.jpg',
    showcaseAlt: 'Translucent molecular helix visualization with cobalt and cyan optical illumination',
    cards: [
      {
        id: 'health-research',
        focusArea: 'Medical Research',
        title: 'Accelerating Protein & Molecule Discovery',
        summary:
          'Computational models predict how proteins fold into three-dimensional shapes, helping scientists study disease mechanisms faster.',
        howItWorks:
          'Deep learning architectures trained on known biological structures map amino acid sequences to likely 3D geometries before wet-lab synthesis.',
        humanBenefit:
          'Narrows thousands of candidate compounds to promising leads so laboratory teams can focus experimental testing where it matters most.',
        humanSafeguard:
          'Every computational prediction requires rigorous laboratory validation and multi-phase clinical trials before reaching patients.',
      },
      {
        id: 'health-detection',
        focusArea: 'Early Detection Support',
        title: 'Assisting Radiologists & Screening Workflows',
        summary:
          'Computer vision flags subtle patterns in medical imaging—such as retinal scans or chest X-rays—for prompt specialist review.',
        howItWorks:
          'Convolutional and vision-transformer models highlight regions of interest and surface high-priority cases in the clinician’s reading queue.',
        humanBenefit:
          'Supports earlier follow-up in high-volume clinics and helps extend specialist screening capacity to underserved regions.',
        humanSafeguard:
          'AI acts strictly as decision support; licensed physicians interpret clinical history and confirm every diagnosis.',
      },
      {
        id: 'health-innovation',
        focusArea: 'Healthcare Innovation',
        title: 'Ambient Clinical Notes & Care Coordination',
        summary:
          'Structured documentation tools draft visit summaries from clinician-patient conversations so doctors spend less time typing.',
        howItWorks:
          'Medical speech-to-text models extract symptoms, medication updates, and follow-up instructions into draft electronic health record fields.',
        humanBenefit:
          'Gives clinicians more uninterrupted eye contact and attentive listening time during appointments.',
        humanSafeguard:
          'Clinicians review and sign off on every note, while strict health privacy laws govern encryption and data retention.',
      },
    ],
  },
  {
    id: 'daily-life',
    index: '03',
    shortName: 'Daily Life',
    title: 'AI in Daily Life',
    subtitle: 'Smart assistants, accessibility, navigation, and everyday productivity.',
    accentHex: '#60A5FA',
    accentLabel: 'Electric Blue',
    highlights: ['Smart Assistants', 'Accessibility', 'Navigation & Productivity'],
    description:
      'Quiet background intelligence simplifies routine tasks—organizing schedules, translating street signs, filtering background noise on calls, and helping people navigate independently.',
    factualContext: {
      statement:
        'According to the International Telecommunication Union (ITU), roughly 2.6 billion people remained offline in 2023—underscoring why lightweight, inclusive tools matter.',
      source: 'ITU Facts and Figures, 2023',
    },
    cards: [
      {
        id: 'daily-assistants',
        focusArea: 'Smart Assistants',
        title: 'Context-Aware Reminders & Noise Filtering',
        summary:
          'Everyday devices filter acoustic clutter during phone calls, summarize missed notifications, and organize personal checklists.',
        howItWorks:
          'On-device audio and language models separate human speech frequencies from traffic or wind noise in real time without uploading raw audio.',
        humanBenefit:
          'Reduces digital friction and cognitive overload so people can focus on conversations, family, and creative work.',
        humanSafeguard:
          'Local on-device processing and explicit microphone permissions protect household privacy.',
      },
      {
        id: 'daily-accessibility',
        focusArea: 'Accessibility',
        title: 'Visual & Hearing Independence Tools',
        summary:
          'Mobile cameras read printed labels aloud, describe surroundings for blind users, and convert speech to clear live captions.',
        howItWorks:
          'Compact vision-language models recognize text, currency, and obstacles locally on smartphone processors for low-latency spoken feedback.',
        humanBenefit:
          'Expands everyday independence for people with visual, auditory, or motor disabilities across errands, work, and travel.',
        humanSafeguard:
          'Inclusive design testing with disability communities ensures interfaces work reliably with screen readers and voice control.',
      },
      {
        id: 'daily-productivity',
        focusArea: 'Navigation & Productivity',
        title: 'Live Translation & Workflow Clarity',
        summary:
          'Instant translation bridges everyday conversations while smart document tools help draft outlines, organize notes, and find files.',
        howItWorks:
          'Multilingual encoders align meaning across dozens of languages while semantic search matches intent rather than exact keywords.',
        humanBenefit:
          'Helps travelers, small businesses, and community volunteers collaborate smoothly across language barriers.',
        humanSafeguard:
          'Clear attribution and user-controlled edit history ensure people retain authorship and verify important translations.',
      },
    ],
  },
  {
    id: 'environment',
    index: '04',
    shortName: 'Environment',
    title: 'AI in Environment',
    subtitle: 'Climate research, smart agriculture, and environmental monitoring.',
    accentHex: '#2DD4BF',
    accentLabel: 'Ocean Teal',
    highlights: ['Climate Research', 'Smart Agriculture', 'Environmental Monitoring'],
    description:
      'From high-resolution weather forecasting to precision irrigation and deforestation alerts, AI turns vast satellite and sensor streams into timely ecological stewardship.',
    factualContext: {
      statement:
        'Global Earth-observation satellites generate petabytes of open imagery each year—far more than human analysts can inspect manually without automated triage.',
      source: 'Copernicus & NASA Earth Science Open Data Context',
    },
    showcaseImage: '/src/assets/images/showcase_earth_mobility_1795878419284.jpg',
    showcaseAlt: 'Orbital Earth monitoring network and illuminated sustainable transit corridors across midnight terrain',
    cards: [
      {
        id: 'env-climate',
        focusArea: 'Climate Research',
        title: 'Faster Severe-Weather & Grid Forecasting',
        summary:
          'Physics-informed neural weather models complement traditional atmospheric simulations to warn communities earlier about extreme storms.',
        howItWorks:
          'Models trained on decades of meteorological reanalysis recognize atmospheric pressure and moisture patterns in minutes rather than hours.',
        humanBenefit:
          'Supports emergency planners with earlier flood warnings and helps power grids balance solar and wind generation smoothly.',
        humanSafeguard:
          'Meteorologists validate AI forecasts against physical equations and local radar before issuing public advisories.',
      },
      {
        id: 'env-agriculture',
        focusArea: 'Smart Agriculture',
        title: 'Precision Water & Soil Stewardship',
        summary:
          'Soil moisture sensors and aerial imagery guide farmers on exact irrigation timing and targeted crop care instead of blanket spraying.',
        howItWorks:
          'Time-series forecasting combines local weather, soil readings, and multispectral plant health imagery to spot stress early.',
        humanBenefit:
          'Conserves freshwater aquifers, lowers fertilizer runoff into rivers, and helps smallholder farms adapt to shifting seasons.',
        humanSafeguard:
          'Open agronomic data standards ensure farmers own their field data and stay in control of planting decisions.',
      },
      {
        id: 'env-monitoring',
        focusArea: 'Environmental Monitoring',
        title: 'Satellite Forest, Methane & Reef Tracking',
        summary:
          'Automated Earth-observation alerts detect illegal logging, pipeline methane leaks, and coastal ecosystem changes in near real time.',
        howItWorks:
          'Change-detection models scan recurring radar and optical satellite passes—even through cloud cover—to flag anomalies for field rangers.',
        humanBenefit:
          'Empowers conservation teams and environmental agencies to respond rapidly while ecosystems can still recover.',
        humanSafeguard:
          'Local rangers and independent scientists verify satellite alerts on the ground to avoid false-positive enforcement.',
      },
    ],
  },
  {
    id: 'transportation',
    index: '05',
    shortName: 'Transportation',
    title: 'AI in Transportation',
    subtitle: 'Traffic management, safer transport, and intelligent navigation.',
    accentHex: '#818CF8',
    accentLabel: 'Indigo Blue',
    highlights: ['Traffic Management', 'Safer Transport', 'Intelligent Navigation'],
    description:
      'Intelligent mobility systems coordinate intersection signals, assist drivers with collision avoidance, and route emergency and public transit vehicles more reliably.',
    factualContext: {
      statement:
        'Public transit agencies and municipal traffic centers increasingly pair real-time sensor fusion with predictive routing to ease urban bottlenecks and cut idle emissions.',
      source: 'Global Sustainable Mobility & ITS Standards Context',
    },
    cards: [
      {
        id: 'trans-traffic',
        focusArea: 'Traffic Management',
        title: 'Adaptive City Intersections & Transit Priority',
        summary:
          'Smart traffic controllers adjust green-light timing dynamically based on real intersection demand and approaching buses or ambulances.',
        howItWorks:
          'Reinforcement and predictive flow models analyze loop detectors and anonymized traffic telemetry to prevent gridlock cascades.',
        humanBenefit:
          'Shortens daily commutes, reduces stop-and-go fuel waste, and clears corridors faster for emergency responders.',
        humanSafeguard:
          'Municipal traffic engineers set pedestrian crossing minimums and override controls for public events and roadwork.',
      },
      {
        id: 'trans-safety',
        focusArea: 'Safer Transport',
        title: 'Driver Assistance & Hazard Perception',
        summary:
          'Modern vehicles combine radar, camera vision, and braking assistance to warn drivers of pedestrians, cyclists, and sudden stops.',
        howItWorks:
          'Sensor-fusion networks cross-check optical frames with millimeter-wave radar to estimate distance and closing speed even in rain or dusk.',
        humanBenefit:
          'Adds a vigilant second layer of reaction support that helps reduce preventable rear-end and crosswalk collisions.',
        humanSafeguard:
          'Clear dashboard alerts keep drivers engaged and accountable rather than encouraging over-reliance on automation.',
      },
      {
        id: 'trans-navigation',
        focusArea: 'Intelligent Navigation',
        title: 'Eco-Routing & Predictive Maintenance',
        summary:
          'Navigation engines suggest smoother, lower-gradient routes while transit fleets detect mechanical wear before breakdowns occur.',
        howItWorks:
          'Graph routing weighs elevation, congestion patterns, and EV charger availability, while vibration sensors flag rail or brake anomalies early.',
        humanBenefit:
          'Improves rail and bus reliability for commuters and reduces unexpected delays across essential supply chains.',
        humanSafeguard:
          'Licensed transit mechanics inspect flagged components and approve all maintenance schedules.',
      },
    ],
  },
  {
    id: 'responsible-ai',
    index: '06',
    shortName: 'Responsible AI',
    title: 'Responsible AI',
    subtitle: 'Privacy, fairness, human supervision, and accountable innovation.',
    accentHex: '#A78BFA',
    accentLabel: 'Soft Violet',
    highlights: ['Privacy', 'Fairness', 'Human Supervision'],
    description:
      'Technology serves humanity best when built on transparent safeguards. Responsible AI ensures systems protect personal data, treat people equitably, and stay under meaningful human control.',
    factualContext: {
      statement:
        'In November 2021, all 193 UNESCO Member States adopted the Recommendation on the Ethics of Artificial Intelligence—the first global normative framework.',
      source: 'UNESCO Ethics of AI, November 2021',
    },
    cards: [
      {
        id: 'resp-privacy',
        focusArea: 'Privacy',
        title: 'Data Minimization & On-Device Processing',
        summary:
          'Privacy-preserving architectures collect only essential information, anonymize records, and run sensitive models locally whenever possible.',
        howItWorks:
          'Techniques like federated learning and differential privacy allow models to improve from aggregate patterns without exposing raw personal files.',
        humanBenefit:
          'Lets individuals enjoy helpful intelligent features without surrendering intimate health, learning, or location histories.',
        humanSafeguard:
          'Informed consent, clear opt-out controls, and independent security audits hold organizations accountable.',
      },
      {
        id: 'resp-fairness',
        focusArea: 'Fairness',
        title: 'Bias Auditing & Representative Datasets',
        summary:
          'Models reflect the data they learn from; diverse evaluation benchmarks catch disparities across age, language, skin tone, and region.',
        howItWorks:
          'Evaluation suites measure error rates across demographic subgroups before deployment and flag skewed training distributions.',
        humanBenefit:
          'Prevents automated tools in hiring, lending, or healthcare from amplifying historical inequities.',
        humanSafeguard:
          'Multidisciplinary ethics reviews and transparent model documentation allow communities to challenge unfair outcomes.',
      },
      {
        id: 'resp-supervision',
        focusArea: 'Human Supervision',
        title: 'Human-in-the-Loop Governance & Appeal',
        summary:
          'High-stakes decisions affecting liberty, health, or education must always remain explainable and open to human review.',
        howItWorks:
          'Confidence thresholds route uncertain predictions to human specialists while audit logs trace why a recommendation was surfaced.',
        humanBenefit:
          'Preserves human dignity, accountability, and empathy alongside machine speed.',
        humanSafeguard:
          'Clear regulatory frameworks—such as the OECD AI Principles (2019) and risk-tiered laws—mandate human oversight.',
      },
    ],
  },
  {
    id: 'cyber-security',
    index: '07',
    shortName: 'Cyber Security',
    title: 'AI in Cyber Security',
    subtitle: 'Threat anomaly detection, phishing defense, and resilient infrastructure.',
    accentHex: '#38BDF8',
    accentLabel: 'Sentinel Cyan',
    highlights: ['Threat Detection', 'Phishing Defense', 'Patch Prioritization'],
    description:
      'Modern networks generate millions of telemetry events every hour. Defensive AI helps security analysts surface subtle intrusion patterns, quarantine malicious links, and prioritize critical software patches faster.',
    factualContext: {
      statement:
        'Public frameworks such as the NIST Cybersecurity Framework (CSF 2.0) emphasize continuous detection, rapid containment, and human security governance across critical systems.',
      source: 'NIST Cybersecurity Framework 2.0 Context',
    },
    cards: [
      {
        id: 'cyber-anomaly',
        focusArea: 'Threat Detection',
        title: 'Spotting Unusual Network & Login Behavior',
        summary:
          'Behavioral baselines detect anomalous access times, unexpected data transfers, and lateral movement long before manual log review could spot them.',
        howItWorks:
          'Unsupervised anomaly models compare live authentication and packet metadata against typical institutional traffic profiles to flag high-risk outliers.',
        humanBenefit:
          'Protects schools, clinics, and municipal utilities from silent credential abuse and ransomware disruption.',
        humanSafeguard:
          'Security operations analysts verify alerts and approve account lockouts so automated rules do not block legitimate emergencies.',
      },
      {
        id: 'cyber-phishing',
        focusArea: 'Phishing Defense',
        title: 'Screening Deceptive Links & Impersonation',
        summary:
          'Email and browser filters inspect domain mismatches, spoofed sender metadata, and urgent manipulation cues before users click.',
        howItWorks:
          'Natural-language and URL-structure classifiers check sender authentication records alongside linguistic patterns associated with credential harvesting.',
        humanBenefit:
          'Reduces everyday exposure to financial fraud and account hijacking across home and workplace inboxes.',
        humanSafeguard:
          'Plain-language security warnings explain why a message looks suspicious while letting verified senders be reviewed safely.',
      },
      {
        id: 'cyber-patching',
        focusArea: 'Patch Prioritization',
        title: 'Triaging Software Vulnerabilities by Real Risk',
        summary:
          'Risk-scoring models help small IT teams focus first on exposed vulnerabilities most likely to be exploited in active environments.',
        howItWorks:
          'Dependency graphs combine public vulnerability advisories with system exposure context to rank urgent updates cleanly.',
        humanBenefit:
          'Helps public institutions with limited staff maintain stronger baseline resilience without alert burnout.',
        humanSafeguard:
          'System administrators test patches in staging environments and retain full rollback authority before production deployment.',
      },
    ],
  },
  {
    id: 'digital-safety',
    index: '08',
    shortName: 'Digital Safety',
    title: 'AI in Digital Safety',
    subtitle: 'Deepfake literacy, scam resilience, and protective privacy defaults.',
    accentHex: '#2DD4BF',
    accentLabel: 'Shield Teal',
    highlights: ['Scam Prevention', 'Deepfake Literacy', 'Youth & Family Safety'],
    description:
      'As synthetic audio, manipulated images, and automated scams grow more convincing, digital safety combines protective detection tools with everyday human habits to keep families and communities secure.',
    factualContext: {
      statement:
        'Open provenance standards such as C2PA Content Credentials aim to attach verifiable origin metadata to digital media while consumer agencies stress multi-channel verification for urgent requests.',
      source: 'Content Provenance (C2PA) & Consumer Digital Safety Guidance',
    },
    cards: [
      {
        id: 'safety-deepfake',
        focusArea: 'Deepfake Literacy',
        title: 'Verifying Synthetic Voice & Media Signals',
        summary:
          'Cryptographic provenance markers and forensic checks help readers tell authentic journalism apart from cloned voices or fabricated clips.',
        howItWorks:
          'Digital signatures bind camera capture history to published media, while artifact detectors highlight suspicious audio-visual splicing.',
        humanBenefit:
          'Helps families verify urgent voice-cloning scams and guards public conversation against fabricated media.',
        humanSafeguard:
          'Teach people a simple verification habit: hang up and call back on a trusted known number before acting on urgent money or password requests.',
      },
      {
        id: 'safety-privacy-defaults',
        focusArea: 'Privacy Hygiene',
        title: 'Safer Defaults & Scam Message Filtering',
        summary:
          'On-device call screening and message triage warn users about known scam patterns without exposing private contact lists publicly.',
        howItWorks:
          'Compact local classifiers scan unknown message headers and urgent financial phrasing directly on the user’s phone.',
        humanBenefit:
          'Gives older adults, students, and busy households calmer protection against deceptive SMS and voice scams.',
        humanSafeguard:
          'Clear permission controls keep call screening opt-in and transparent rather than silently censoring trusted contacts.',
      },
      {
        id: 'safety-youth',
        focusArea: 'Youth & Family Safety',
        title: 'Age-Appropriate Design & Digital Boundaries',
        summary:
          'Safety-by-design defaults limit unsolicited contact, curb manipulative endless-scroll loops, and respect healthy evening rest.',
        howItWorks:
          'Privacy-preserving age-appropriate settings minimize behavioral profiling while supporting healthy screen-time boundaries.',
        humanBenefit:
          'Creates calmer, more trustworthy online spaces for young learners without relying on invasive surveillance.',
        humanSafeguard:
          'Parents, educators, and young people set shared expectations openly rather than relying solely on opaque automated blocks.',
      },
    ],
  },
  {
    id: 'accessibility-inclusion',
    index: '09',
    shortName: 'Accessibility & Inclusion',
    title: 'Accessibility and Inclusion',
    subtitle: 'Assistive speech, plain-language clarity, and equitable global access.',
    accentHex: '#C084FC',
    accentLabel: 'Inclusive Violet',
    highlights: ['Assistive Vision & Speech', 'Plain-Language Tools', 'Equitable Access'],
    description:
      'Technology only fulfills its promise when everyone can use it comfortably. Inclusive AI turns rigid text, audio, and navigation interfaces into adaptable experiences across abilities, ages, and languages.',
    factualContext: {
      statement:
        'The W3C Web Content Accessibility Guidelines (WCAG) and WHO disability inclusion reports highlight that removing sensory and cognitive barriers benefits over a billion people worldwide.',
      source: 'W3C WCAG & WHO Global Accessibility Context',
    },
    cards: [
      {
        id: 'acc-multimodal',
        focusArea: 'Assistive Vision & Speech',
        title: 'Adaptive Captions, Alt-Text & Voice Navigation',
        summary:
          'Multimodal tools convert dense charts, printed menus, and spoken conversations into accessible audio, tactile Braille displays, or crisp captions.',
        howItWorks:
          'Vision-language and speech models extract spatial layout, diagram labels, and speaker turns in real time for screen readers and caption overlays.',
        humanBenefit:
          'Supports blind, low-vision, deaf, and motor-diverse individuals in classrooms, transit, and workplaces.',
        humanSafeguard:
          'Co-designing directly with disability advocates ensures assistive outputs stay accurate, dignified, and predictable.',
      },
      {
        id: 'acc-cognitive',
        focusArea: 'Plain-Language Tools',
        title: 'Clearer Forms & Cognitive Accessibility',
        summary:
          'Plain-language assistants break confusing bureaucratic letters, medical instructions, or dense syllabi into calm step-by-step summaries.',
        howItWorks:
          'Reading-level simplification models preserve critical dates, numbers, and caveats while removing unnecessary legal or technical jargon.',
        humanBenefit:
          'Reduces everyday stress for neurodivergent readers, dyslexic students, elders, and second-language households.',
        humanSafeguard:
          'Original source clauses stay linked alongside simplified summaries so critical details are never distorted.',
      },
      {
        id: 'acc-multilingual',
        focusArea: 'Equitable Access',
        title: 'Low-Bandwidth & Regional Language Inclusion',
        summary:
          'Lightweight multilingual models extend educational and civic tools beyond major world languages to regional communities on modest devices.',
        howItWorks:
          'Quantized compact models compress neural weights so translation and voice assistance run smoothly even on entry-level smartphones and slower networks.',
        humanBenefit:
          'Bridges urban-rural and linguistic divides so quality learning and public services reach everyone fairly.',
        humanSafeguard:
          'Native regional speakers review translations and cultural idioms to ensure local accuracy and respect.',
      },
    ],
  },
];

