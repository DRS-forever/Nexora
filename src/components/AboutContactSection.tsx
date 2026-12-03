import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import {
  CONTACT_TOPICS,
  validateContactSubmission,
  type ContactFormInput,
} from '../utils/contact';

export function AboutContactSection() {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    topic: CONTACT_TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactSubmission(formState);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedNote(null);
      return;
    }

    setErrors({});
    setSubmittedNote(
      `Thank you, ${formState.name.trim()}. Your inquiry regarding "${formState.topic}" has been recorded for our educational team.`,
    );
    setFormState({
      name: '',
      email: '',
      topic: CONTACT_TOPICS[0],
      message: '',
    });
  };

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: About NEXORA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="nx-accent-text text-sm font-medium">About NEXORA</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                The Next Era of Better Living
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                NEXORA is an open educational initiative dedicated to a clear mission:{' '}
                <strong className="font-semibold text-white">AI for a Better Life</strong>. We translate complex
                machine-learning concepts into accessible, evidence-grounded guides for students, educators, families,
                and curious citizens.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-800/80 pt-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    01. Evidence Over Exaggeration
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    We explain capabilities alongside real limitations—avoiding inflated claims and citing public
                    frameworks such as UNESCO, OECD, WHO, and ITU.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    02. Human Agency First
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Every domain spotlight pairs technical innovation with the human supervision, privacy, and
                    fairness safeguards required to keep people in control.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    03. Open Classroom &amp; Community Access
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    Built with clean, maintainable, open-source architecture ready for deployment on static or Node
                    hosting without exposing credentials.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-xl border border-slate-800/80 bg-slate-950/55 p-4">
                <p className="nx-accent-text text-xs font-semibold">
                  Project Creators · Students of KV INS Chilka
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  Sai Prasad Rath · Reyansh Lenka · Daksh Kumar
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-slate-300">
              <Mail className="nx-accent-text h-4 w-4 shrink-0" aria-hidden="true" />
              <span>hello@nexora-initiative.org</span>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-6">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Connect With the NEXORA Team
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Suggest a topic, request classroom guide materials, or share feedback on our educational modules.
              </p>

              {submittedNote && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <p>{submittedNote}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Jordan Alvarez"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="jordan@school.edu"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-200">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formState.topic}
                    onChange={(e) => setFormState((prev) => ({ ...prev, topic: e.target.value }))}
                    aria-invalid={Boolean(errors.topic)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white focus:border-white/50 focus:outline-none"
                  >
                    {CONTACT_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell us how you plan to explore or share AI literacy..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-white/50 focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="nx-cta-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:brightness-110 active:scale-[0.99] cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
