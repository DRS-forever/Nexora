import { useId, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileWarning,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type { NexoraTranslations } from '../utils/i18n';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  estimateBase64ByteSize,
  isAllowedImageMimeType,
  MAX_IMAGE_BYTES,
  normalizeForensicReport,
  type AllowedImageMimeType,
  type ForensicReport,
  type ForensicVerdict,
  type SignalCategory,
} from '../utils/imageForensics';

interface DeepfakeDetectorSectionProps {
  t: NexoraTranslations;
}

interface SelectedImageState {
  fileName: string;
  mimeType: AllowedImageMimeType;
  base64Data: string;
  previewUrl: string;
  byteSize: number;
  width?: number;
  height?: number;
}

const SAMPLE_IMAGES = [
  {
    id: 'sample-ai-render',
    label: 'Load Sample: Digital AI Concept',
    path: 'src/assets/images/hero_nexora_intelligence_1795878418100.jpg',
    fileName: 'nexora-ai-concept-sample.jpg',
    mimeType: 'image/jpeg' as AllowedImageMimeType,
    defaultContext: 'Sample futuristic neural-network illustration from NEXORA hero.',
  },
  {
    id: 'sample-human-study',
    label: 'Load Sample: Learning Scene',
    path: 'src/assets/images/showcase_human_learning_1795878419315.jpg',
    fileName: 'nexora-human-learning-sample.jpg',
    mimeType: 'image/jpeg' as AllowedImageMimeType,
    defaultContext: 'Sample educational scene showing digital study assistance.',
  },
] as const;

const FORENSIC_GUIDE_ITEMS = [
  {
    title: 'Anatomy, Fingers & Symmetry',
    detail:
      'Synthetic generators frequently blend extra fingers, asymmetric earrings, warped eyeglasses, or mismatched earlobes.',
  },
  {
    title: 'Text, Signs & Fine Symbols',
    detail:
      'Background posters, clothing prints, and street signs in AI renders often dissolve into garbled or half-formed glyphs.',
  },
  {
    title: 'Shadows & Eye Reflections',
    detail:
      'Deepfakes and face-swaps often exhibit mismatched specular catchlights in the eyes or inconsistent shadow angles across faces.',
  },
  {
    title: 'Skin Texture & Hair Boundaries',
    detail:
      'Overly airbrushed skin pores, abrupt blur halos around stray hair, or melting background edges signal generative synthesis.',
  },
] as const;

function formatByteSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to decode image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(blob);
  });
}

function readImageDimensions(src: string): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function getVerdictPresentation(verdict: ForensicVerdict) {
  switch (verdict) {
    case 'likely-ai-or-manipulated':
      return {
        label: 'Likely AI-Generated or Manipulated',
        Icon: ShieldAlert,
        containerClass: 'border-rose-500/45 bg-rose-950/35',
        badgeTextClass: 'text-rose-200',
        iconClass: 'text-rose-400',
      };
    case 'likely-authentic':
      return {
        label: 'Likely Authentic Photograph',
        Icon: ShieldCheck,
        containerClass: 'border-emerald-500/45 bg-emerald-950/30',
        badgeTextClass: 'text-emerald-200',
        iconClass: 'text-emerald-400',
      };
    default:
      return {
        label: 'Uncertain or Inconclusive',
        Icon: HelpCircle,
        containerClass: 'border-amber-500/45 bg-amber-950/30',
        badgeTextClass: 'text-amber-200',
        iconClass: 'text-amber-400',
      };
  }
}

function getSignalCategoryPresentation(signalType: SignalCategory) {
  switch (signalType) {
    case 'synthetic-cue':
      return {
        label: 'Synthetic Cue',
        labelClass: 'text-rose-300',
        cardClass: 'border-rose-500/25 bg-rose-950/20',
      };
    case 'authentic-cue':
      return {
        label: 'Authentic Cue',
        labelClass: 'text-emerald-300',
        cardClass: 'border-emerald-500/25 bg-emerald-950/20',
      };
    default:
      return {
        label: 'Neutral Observation',
        labelClass: 'text-slate-300',
        cardClass: 'border-slate-700/70 bg-slate-950/50',
      };
  }
}

export function DeepfakeDetectorSection({ t }: DeepfakeDetectorSectionProps) {
  const fileInputId = useId();
  const contextInputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImage, setSelectedImage] = useState<SelectedImageState | null>(null);
  const [contextNote, setContextNote] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isLoadingSample, setIsLoadingSample] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [report, setReport] = useState<ForensicReport | null>(null);

  const loadBlobIntoPreview = async (
    blob: Blob,
    fileName: string,
    explicitMime?: string,
    presetContext?: string,
  ) => {
    setErrorMessage(null);
    setReport(null);

    const detectedMime = explicitMime || blob.type;
    if (!isAllowedImageMimeType(detectedMime)) {
      setErrorMessage(
        'Unsupported image format. Please choose a JPEG, PNG, WebP, or GIF image (SVG is not supported).',
      );
      return;
    }

    if (blob.size <= 0) {
      setErrorMessage('Selected image file is empty.');
      return;
    }

    if (blob.size > MAX_IMAGE_BYTES) {
      setErrorMessage(
        `Image is ${formatByteSize(blob.size)}, which exceeds the 6 MB upload limit. Please select a smaller file.`,
      );
      return;
    }

    try {
      const dataUrl = await readBlobAsDataUrl(blob);
      const commaIndex = dataUrl.indexOf(',');
      const base64Data = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
      const estimatedSize = estimateBase64ByteSize(base64Data);

      if (estimatedSize <= 0 || estimatedSize > MAX_IMAGE_BYTES) {
        setErrorMessage('Encoded image exceeds the 6 MB upload limit.');
        return;
      }

      const dimensions = await readImageDimensions(dataUrl);
      setSelectedImage({
        fileName,
        mimeType: detectedMime,
        base64Data,
        previewUrl: dataUrl,
        byteSize: blob.size || estimatedSize,
        width: dimensions?.width,
        height: dimensions?.height,
      });

      if (typeof presetContext === 'string') {
        setContextNote(presetContext);
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to read the selected image file.',
      );
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    await loadBlobIntoPreview(file, file.name, file.type);
    event.target.value = '';
  };

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) {
      return;
    }
    await loadBlobIntoPreview(file, file.name, file.type);
  };

  const handleLoadSample = async (sample: (typeof SAMPLE_IMAGES)[number]) => {
    setIsLoadingSample(sample.id);
    setErrorMessage(null);
    try {
      const assetUrl = `${import.meta.env.BASE_URL}${sample.path}`;
      const response = await fetch(assetUrl);
      if (!response.ok) {
        throw new Error('Could not fetch the built-in sample image.');
      }
      const blob = await response.blob();
      await loadBlobIntoPreview(blob, sample.fileName, sample.mimeType, sample.defaultContext);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to load the built-in sample image.',
      );
    } finally {
      setIsLoadingSample(null);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setContextNote('');
    setReport(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleInspectImage = async () => {
    if (!selectedImage || isAnalyzing) {
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);
    setReport(null);

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/detect-image`.replace('./api/', '/api/'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mimeType: selectedImage.mimeType,
          data: selectedImage.base64Data,
          contextNote: contextNote.trim() || undefined,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        if (response.status === 404) {
          throw new Error(
            'Live VeriLens AI image forensics requires the full-stack NEXORA server with GEMINI_API_KEY configured. Static-only hosting (such as GitHub Pages) cannot run server-side inspection.',
          );
        }
        throw new Error(
          `Inspection service returned an unexpected response (HTTP ${response.status}). Ensure the NEXORA Node server is running.`,
        );
      }

      const payload = (await response.json()) as {
        error?: string;
        report?: unknown;
      };

      if (!response.ok) {
        throw new Error(
          payload.error || `Image inspection failed with status ${response.status}.`,
        );
      }

      const normalized = normalizeForensicReport(payload.report);
      if (!normalized) {
        throw new Error('Inspection returned an incomplete forensic report. Please try again.');
      }

      setReport(normalized);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to complete image forensics right now. Please try again.',
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const verdictInfo = report ? getVerdictPresentation(report.verdict) : null;

  return (
    <section id="deepfake-detector" className="border-b border-slate-800/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="nx-accent-text text-sm font-medium">{t.detectorEyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {t.detectorTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">{t.detectorSubtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Panel: Upload, Sample Loader, Preview & Controls */}
          <div className="glass-surface rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="nx-icon-box-active flex h-9 w-9 items-center justify-center rounded-lg border">
                  <ScanSearch className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Upload or Pick a Sample
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    JPEG · PNG · WebP · GIF · Max 6 MB
                  </p>
                </div>
              </div>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-5 rounded-xl border border-dashed p-5 text-center transition-colors ${
                isDragging
                  ? 'border-[var(--nx-accent-strong)] bg-white/10'
                  : 'border-slate-700/90 bg-slate-950/45 hover:border-slate-500'
              }`}
            >
              <input
                ref={fileInputRef}
                id={fileInputId}
                type="file"
                accept={ALLOWED_IMAGE_MIME_TYPES.join(',')}
                onChange={handleFileChange}
                className="sr-only"
              />
              <Upload className="nx-accent-text mx-auto h-7 w-7 opacity-90" aria-hidden="true" />
              <p className="mt-2.5 text-sm font-medium text-slate-200">
                Drag and drop an image here, or browse from your device
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Inspected on the server for visual synthesis cues; never stored after analysis.
              </p>
              <label
                htmlFor={fileInputId}
                className="nx-cta-btn mt-4 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold shadow-sm transition-transform duration-150 hover:brightness-110 cursor-pointer"
              >
                <ImageIcon className="h-4 w-4" aria-hidden="true" />
                <span>Choose Image File</span>
              </label>
            </div>

            {/* Quick Sample Buttons */}
            <div className="mt-4">
              <p className="font-mono text-xs text-slate-400">Quick-Test Built-In Samples</p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SAMPLE_IMAGES.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    disabled={isLoadingSample !== null || isAnalyzing}
                    onClick={() => handleLoadSample(sample)}
                    className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles className="nx-accent-text h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{sample.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Image Preview */}
            {selectedImage && (
              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="flex items-center justify-between gap-2 pb-2">
                  <p className="truncate font-mono text-xs text-slate-200" title={selectedImage.fileName}>
                    {selectedImage.fileName}
                  </p>
                  <p className="shrink-0 font-mono text-xs text-slate-400 tabular-nums">
                    {formatByteSize(selectedImage.byteSize)}
                    {selectedImage.width && selectedImage.height
                      ? ` · ${selectedImage.width}×${selectedImage.height}`
                      : ''}
                  </p>
                </div>
                <div className="flex max-h-64 items-center justify-center overflow-hidden rounded-lg border border-slate-800/80 bg-[#050A19]">
                  <img
                    src={selectedImage.previewUrl}
                    alt={`Selected preview: ${selectedImage.fileName}`}
                    referrerPolicy="no-referrer"
                    className="max-h-64 w-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Optional Context Input */}
            <div className="mt-4">
              <label
                htmlFor={contextInputId}
                className="block text-xs font-medium text-slate-300"
              >
                Optional Context Note (where was this image found?)
              </label>
              <input
                id={contextInputId}
                type="text"
                maxLength={280}
                value={contextNote}
                onChange={(e) => setContextNote(e.target.value)}
                placeholder="e.g., Forwarded in a WhatsApp group, profile photo, news screenshot"
                className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/75 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[var(--nx-accent-strong)] focus:outline-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!selectedImage || isAnalyzing}
                onClick={handleInspectImage}
                className="nx-cta-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition-transform duration-150 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Inspecting Visual Signals...</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Inspect Image</span>
                  </>
                )}
              </button>

              {(selectedImage || report || errorMessage) && (
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={handleClear}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/60 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Panel: Forensic Output, Loading, Error, or Idle Guide */}
          <div className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {isAnalyzing && (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <div className="nx-icon-box-active flex h-14 w-14 items-center justify-center rounded-2xl border">
                  <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  Analyzing Image Structure &amp; Synthesis Cues
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                  Checking anatomy, lighting consistency, text legibility, compression patterns, and
                  edge artifacts...
                </p>
              </div>
            )}

            {!isAnalyzing && errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/45 bg-rose-950/35 p-5"
              >
                <div className="flex items-start gap-3">
                  <FileWarning
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-rose-100">
                      Image Inspection Could Not Complete
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-rose-200/90">
                      {errorMessage}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!isAnalyzing && report && verdictInfo && (
              <div className="space-y-6">
                {/* Verdict Header */}
                <div className={`rounded-xl border p-5 ${verdictInfo.containerClass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <verdictInfo.Icon
                        className={`h-6 w-6 shrink-0 ${verdictInfo.iconClass}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-xs text-slate-300">
                          VeriLens Forensics Verdict · {report.confidenceBand} Confidence
                        </p>
                        <h3
                          className={`font-display text-xl font-bold sm:text-2xl ${verdictInfo.badgeTextClass}`}
                        >
                          {verdictInfo.label}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-100">{report.summary}</p>
                </div>

                {/* Observed Signals */}
                <div>
                  <h4 className="font-display text-base font-semibold text-white">
                    Observed Visual Signals
                  </h4>
                  {report.observedSignals.length > 0 ? (
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {report.observedSignals.map((signal, index) => {
                        const signalMeta = getSignalCategoryPresentation(signal.signalType);
                        return (
                          <div
                            key={`${signal.area}-${index}`}
                            className={`rounded-xl border p-4 ${signalMeta.cardClass}`}
                          >
                            <p className={`font-mono text-xs font-medium ${signalMeta.labelClass}`}>
                              {signalMeta.label} · {signal.area}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                              {signal.finding}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-slate-400">
                      No distinct localized artifacts were isolated; rely on source verification
                      steps below.
                    </p>
                  )}
                </div>

                {/* Verification Checklist */}
                {report.verificationSteps.length > 0 && (
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
                    <h4 className="nx-accent-text font-display text-sm font-semibold">
                      Recommended Human Verification Steps
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {report.verificationSteps.map((step, index) => (
                        <li
                          key={`${index}-${step.slice(0, 24)}`}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                        >
                          <CheckCircle2
                            className="nx-accent-text mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Honest Limitation Note */}
                <div className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/40 p-4 text-xs leading-relaxed text-slate-400">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <p>{report.limitationNote}</p>
                </div>
              </div>
            )}

            {!isAnalyzing && !report && !errorMessage && (
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="nx-icon-box-active flex h-9 w-9 items-center justify-center rounded-lg border">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      How VeriLens Inspects Images for AI &amp; Deepfakes
                    </h3>
                    <p className="font-mono text-xs text-slate-400">
                      NEXORA VeriLens Engine · Human-in-the-Loop Media Literacy
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Upload any photo, meme, or profile picture—or click one of the built-in samples on
                  the left—and run <strong className="text-white">Inspect Image</strong>. VeriLens
                  evaluates visual evidence across four core forensic dimensions and gives you
                  actionable verification steps.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {FORENSIC_GUIDE_ITEMS.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-800/80 bg-slate-950/55 p-4"
                    >
                      <p className="nx-accent-text font-mono text-xs tabular-nums">
                        0{idx + 1} · Forensic Signal
                      </p>
                      <h4 className="mt-1 font-display text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/40 p-4 text-xs leading-relaxed text-slate-400">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <p>
                    No visual detector can provide 100% mathematical proof on heavily compressed or
                    cropped images. Treat every finding as decision support alongside reverse image
                    search and trusted original sources.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
