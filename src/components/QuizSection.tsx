import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AI_QUIZ_QUESTIONS, calculateQuizSummary, evaluateAnswer } from '../utils/quiz';

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = AI_QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = typeof selectedOption === 'number';
  const isCurrentCorrect = hasAnsweredCurrent && evaluateAnswer(currentQuestion, selectedOption);

  const summary = calculateQuizSummary(AI_QUIZ_QUESTIONS, answers);
  const progressPercent = Math.round(
    ((isCompleted ? AI_QUIZ_QUESTIONS.length : currentIndex + (hasAnsweredCurrent ? 1 : 0)) /
      AI_QUIZ_QUESTIONS.length) *
      100,
  );

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) {
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < AI_QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
  };

  return (
    <section id="quiz" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="nx-accent-text text-sm font-medium">NEXORA AI Quiz</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Test Your Everyday AI Literacy
            </h2>
          </div>

          <p className="font-mono text-xs text-slate-300 tabular-nums">
            {isCompleted
              ? `Completed · ${summary.correctCount} / ${summary.totalQuestions} Correct`
              : `Question ${currentIndex + 1} of ${AI_QUIZ_QUESTIONS.length}`}
          </p>
        </div>

        {/* Progress Bar */}
        <div
          className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-900"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="nx-progress-fill h-full rounded-full transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>

        {/* Quiz Card */}
        <div className="mt-8 glass-surface rounded-2xl p-6 sm:p-8">
          {!isCompleted ? (
            <div>
              <p className="nx-accent-text text-xs font-medium">{currentQuestion.domain}</p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                {currentQuestion.prompt}
              </h3>

              <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
                {currentQuestion.options.map((option, idx) => {
                  const isChosen = selectedOption === idx;
                  const isRightAnswer = idx === currentQuestion.correctIndex;

                  let stateClasses =
                    'border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-500 hover:bg-slate-900/90';

                  if (hasAnsweredCurrent) {
                    if (isRightAnswer) {
                      stateClasses = 'border-emerald-400/70 bg-emerald-950/40 text-emerald-100';
                    } else if (isChosen) {
                      stateClasses = 'border-rose-400/70 bg-rose-950/40 text-rose-100';
                    } else {
                      stateClasses = 'border-slate-800/60 bg-slate-950/40 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isChosen}
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      } ${stateClasses}`}
                    >
                      <span className="leading-relaxed">{option}</span>
                      {hasAnsweredCurrent && isRightAnswer && (
                        <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-semibold text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasAnsweredCurrent && isChosen && !isRightAnswer && (
                        <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-semibold text-rose-300">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div
                  className={`mt-6 rounded-xl border p-4 ${
                    isCurrentCorrect
                      ? 'border-emerald-500/40 bg-emerald-950/30'
                      : 'border-amber-500/40 bg-amber-950/30'
                  }`}
                  aria-live="polite"
                >
                  <p className="text-sm font-semibold text-white">
                    {isCurrentCorrect ? 'Correct Insight' : 'Explanation'}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {currentQuestion.explanation}
                  </p>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="nx-cta-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-transform hover:brightness-110 cursor-pointer"
                    >
                      <span>
                        {currentIndex + 1 < AI_QUIZ_QUESTIONS.length ? 'Next Question' : 'View Results'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-center">
                <div>
                  <p className="nx-accent-text text-xs font-medium">Quiz Summary</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    {summary.tierLabel}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                    {summary.tierGuidance}
                  </p>
                </div>

                <div className="nx-card-active shrink-0 rounded-xl border px-6 py-4 text-center">
                  <p className="nx-accent-text font-mono text-3xl font-bold tabular-nums">
                    {summary.correctCount}/{summary.totalQuestions}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                    Score: {summary.percentage}%
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {AI_QUIZ_QUESTIONS.map((q, idx) => {
                  const chosen = answers[q.id];
                  const wasRight = typeof chosen === 'number' && evaluateAnswer(q, chosen);
                  const numLabel = String(idx + 1).padStart(2, '0');
                  return (
                    <div
                      key={q.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 sm:flex-row sm:items-start"
                    >
                      <div>
                        <p className="font-mono text-xs text-slate-400 tabular-nums">
                          {numLabel} · {q.domain}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-200">{q.prompt}</p>
                        {!wasRight && (
                          <p className="mt-2 text-xs leading-relaxed text-slate-400">
                            Takeaway: {q.explanation}
                          </p>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 shrink-0 text-xs font-semibold ${
                          wasRight ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {wasRight ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Review</span>
                          </>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="nx-accent-soft inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/80 bg-white/5 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-slate-500 hover:bg-white/10 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
