# NEXORA — The Next Era of Better Living

**Mission:** AI for a Better Life.

**Created by:**
- **Sai Prasad Rath**
- **Reyansh Lenka**
- **Daksh Kumar**  
*Students of KV INS Chilka*

---

NEXORA is a modern, responsive educational web platform exploring how human-centered Artificial Intelligence and everyday healthy habits improve life across **9 core domains**:

1. **AI in Education** — Personalized learning, AI tutors, and accessibility.
2. **AI in Healthcare** — Medical research, early detection support, and healthcare innovation.
3. **AI in Daily Life** — Smart assistants, accessibility, navigation, and productivity.
4. **AI in Environment** — Climate research, smart agriculture, and environmental monitoring.
5. **AI in Transportation** — Traffic management, safer transport, and intelligent navigation.
6. **Responsible AI** — Privacy, fairness, human supervision, and accountable innovation.
7. **AI in Cyber Security** — Threat anomaly detection, phishing defense, and patch prioritization.
8. **AI in Digital Safety** — Deepfake literacy, scam prevention, and family privacy defaults.
9. **Accessibility and Inclusion** — Assistive speech & vision, plain-language clarity, and equitable global access.

## Key Features

- **8 Selectable Color Themes**: **Cyber Blue (Main)**, **Void Purple**, **Cyber Teal**, **Golden Hour**, **Green Lime**, **Lemon Yellow**, **Rainbow**, and **Electric Violet** with persistent theme selection.
- **15 Languages**: English, Hindi, Odia, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Spanish, French, German, Arabic (with RTL layout), and Japanese.
- **Daily Habit Snapshot**: Interactive streak tracker and 7-day snapshot covering Morning Hydration (500 ml), 15-Minute Mid-Day Outdoor Daylight Break, Digital Sunset (30 mins before sleep), Two-Minute Mindful Breathing Reset (with a live guided breathing timer), plus custom daily habits.
- **False Taboo Zone**: Filterable interactive cards addressing questions, social stigma, and common assumptions thoughtfully with practical evidence.
- **The Comeback Room**: Motivational project-recovery toolkit with blocker reframing, 10-minute micro-steps, and a live 10:00 restart timer.
- **Interactive AI in Daily Life, Myths vs. Facts & Responsible AI Center**: Real-world workflow comparisons, flip cards, and five governance pillars.
- **NEXORA AI Quiz, Searchable Knowledge Hub & Beginner AI Glossary**: 8-question interactive quiz with explanations, searchable beginner guides, and plain-language glossary entries.
- **Custom 404 Page, Scroll-to-Top & Validated Contact Form**: Responsive navigation and accessible controls across desktop, tablet, and mobile.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React Icons

## Local Development

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Run all unit test suites
npm test

# Typecheck & lint
npm run lint

# Build production bundle
npm run build
```

## How to Post to GitHub & Publish on GitHub Pages

1. **Create a new repository on GitHub** (for example, `nexora`).
2. **Push this project from your local folder**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NEXORA by Sai Prasad Rath, Reyansh Lenka, and Daksh Kumar (KV INS Chilka)"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Open your GitHub repository → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
   - The included workflow (`.github/workflows/static.yml`) automatically installs dependencies, runs unit tests and typechecking, detects your Pages URL base path, builds `dist/`, and publishes to GitHub Pages on every push to `main`.

