export interface DailyLifeScenario {
  id: string;
  label: string;
  title: string;
  context: string;
  withoutAi: {
    heading: string;
    detail: string;
    frictionPoint: string;
  };
  withAi: {
    heading: string;
    detail: string;
    benefit: string;
    humanControl: string;
  };
  interactiveSample: {
    promptLabel: string;
    options: {
      id: string;
      label: string;
      output: string;
    }[];
  };
}

export const DAILY_LIFE_SCENARIOS: DailyLifeScenario[] = [
  {
    id: 'accessibility-vision',
    label: 'Visual & Hearing Access',
    title: 'Everyday Independence at Markets, Transit & Lectures',
    context:
      'On-device vision and speech models translate printed labels, street signs, and live spoken words into accessible formats.',
    withoutAi: {
      heading: 'Manual Barriers in Public Spaces',
      detail:
        'Printed nutrition labels, uncaptioned announcements, and handwritten notes require waiting for another person’s assistance.',
      frictionPoint: 'Delayed independence during routine errands or classroom discussions.',
    },
    withAi: {
      heading: 'Real-Time Audio & Caption Support',
      detail:
        'Smartphone cameras read labels aloud locally while speech recognition generates crisp live captions during lectures and calls.',
      benefit: 'Immediate, dignified access to everyday text and spoken conversation.',
      humanControl: 'Processing runs locally when possible, with user-controlled microphone and camera toggles.',
    },
    interactiveSample: {
      promptLabel: 'Try an Accessibility Mode',
      options: [
        {
          id: 'label-reader',
          label: 'Medicine Label Reader',
          output: 'Spoken Output: "Take one tablet daily with water after morning meal. Refills remaining: 2."',
        },
        {
          id: 'live-captions',
          label: 'Lecture Live Captions',
          output: 'Live Caption: "Next Tuesday we will review solar microgrid storage using real city weather data."',
        },
        {
          id: 'sign-translate',
          label: 'Transit Sign Translation',
          output: 'Translated Sign: "Platform 3 — Airport Express departs in 6 minutes · Step-free elevator ahead."',
        },
      ],
    },
  },
  {
    id: 'smart-commute',
    label: 'Intelligent Navigation',
    title: 'Calmer Commutes & Eco-Friendly Routing',
    context:
      'Predictive traffic routing weighs real-time road closures, bus schedules, and terrain elevation to suggest safer, smoother trips.',
    withoutAi: {
      heading: 'Static Turn-by-Turn Maps',
      detail:
        'Fixed route calculators miss sudden bottlenecks, school-zone slowdowns, and hilly grades that drain EV batteries faster.',
      frictionPoint: 'Unexpected delays, idle fuel waste, and stressful last-minute detours.',
    },
    withAi: {
      heading: 'Adaptive Multimodal Guidance',
      detail:
        'Aggregated anonymized flow telemetry suggests lighter corridors, park-and-ride transit transfers, or lower-energy routes.',
      benefit: 'Steadier travel times, lower stop-and-go emissions, and clearer arrival estimates.',
      humanControl: 'Travelers choose route priorities (fastest, eco-route, or wheelchair-accessible) and can override at any turn.',
    },
    interactiveSample: {
      promptLabel: 'Select Route Preference',
      options: [
        {
          id: 'eco-route',
          label: 'Eco-Efficiency Priority',
          output: 'Suggested Route: Avoids steep 7% incline and three congested signals; smoother steady-speed corridor.',
        },
        {
          id: 'transit-mix',
          label: 'Rail + Walk Connection',
          output: 'Suggested Route: Walk 4 min to Blue Line Station -> Express Train (14 min) -> Step-free exit.',
        },
        {
          id: 'weather-safe',
          label: 'Heavy Rain Caution',
          output: 'Suggested Route: Reroutes around low-lying underpass with reported standing water.',
        },
      ],
    },
  },
  {
    id: 'study-productivity',
    label: 'Language & Focus',
    title: 'Clearer Notes, Summaries & Multilingual Collaboration',
    context:
      'Language assistants help people organize messy meeting notes, draft clear outlines, and bridge conversations across languages.',
    withoutAi: {
      heading: 'Information Overload & Language Gaps',
      detail:
        'Sifting through long transcripts or translating community notices across multiple languages takes hours of manual work.',
      frictionPoint: 'Key action items get buried and multilingual families miss important school updates.',
    },
    withAi: {
      heading: 'Structured Summaries & Draft Clarity',
      detail:
        'Language tools extract clear action checklists and translate parent or community bulletins into clear, natural phrasing.',
      benefit: 'More time for creative work and stronger inclusion across multilingual neighborhoods.',
      humanControl: 'People review, edit, and approve every summary or translated message before sharing.',
    },
    interactiveSample: {
      promptLabel: 'Preview Productivity Task',
      options: [
        {
          id: 'action-items',
          label: 'Extract Action Checklist',
          output: 'Extracted Tasks: 1) Confirm lab safety gear by Thursday · 2) Share open dataset link with study group.',
        },
        {
          id: 'plain-english',
          label: 'Simplify Complex Notice',
          output: 'Plain Summary: "Community solar enrollment closes May 15. Renters and homeowners may both apply."',
        },
        {
          id: 'bilingual-note',
          label: 'Bilingual Parent Bulletin',
          output: 'Draft Ready: Preserves exact dates, room numbers, and teacher contact info across both languages.',
        },
      ],
    },
  },
  {
    id: 'home-energy',
    label: 'Home Efficiency',
    title: 'Thoughtful Energy Timing & Weather Awareness',
    context:
      'Smart home thermostats and appliance schedulers align heating, cooling, and EV charging with local weather and clean-grid hours.',
    withoutAi: {
      heading: 'Fixed On/Off Timers',
      detail:
        'Rigid schedules heat empty rooms on mild afternoons or draw peak grid power when fossil backup plants kick in.',
      frictionPoint: 'Higher utility bills and unnecessary strain on neighborhood power grids.',
    },
    withAi: {
      heading: 'Forecast-Aware Pre-Cooling & Charging',
      detail:
        'Models learn household comfort preferences alongside local weather forecasts to pre-cool rooms before peak afternoon tariffs.',
      benefit: 'Lower household energy waste while supporting cleaner solar and wind utilization.',
      humanControl: 'Residents set strict comfort temperature bounds and can pause automation with one tap.',
    },
    interactiveSample: {
      promptLabel: 'Inspect Smart Schedule',
      options: [
        {
          id: 'pre-cool',
          label: 'Afternoon Peak Shift',
          output: 'Schedule Plan: Pre-cools home by 1.5°C at 2:00 PM using surplus solar, then coasts smoothly 4–7 PM.',
        },
        {
          id: 'ev-charge',
          label: 'Overnight Clean Charging',
          output: 'Schedule Plan: Delays vehicle charging until high-wind overnight hours, ready by 7:00 AM.',
        },
        {
          id: 'away-eco',
          label: 'Travel Eco Guard',
          output: 'Schedule Plan: Maintains safe frost/humidity bounds while unoccupied and warms 30 min before return.',
        },
      ],
    },
  },
];
