import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';
import {
  normalizeForensicReport,
  validateImageAnalysisRequest,
} from './src/utils/imageForensics.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR =
  typeof import.meta.dirname === 'string' ? import.meta.dirname : process.cwd();

const FORENSIC_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    verdict: {
      type: Type.STRING,
      description:
        'Must be one of: "likely-authentic", "uncertain-inconclusive", or "likely-ai-or-manipulated".',
    },
    confidenceBand: {
      type: Type.STRING,
      description: 'Must be one of: "High", "Moderate", or "Low".',
    },
    summary: {
      type: Type.STRING,
      description:
        'Clear 2-sentence plain-language explanation of the visual findings without exaggerating certainty.',
    },
    observedSignals: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          area: {
            type: Type.STRING,
            description:
              'Short region or property name such as "Facial Symmetry", "Hands & Fingers", "Lighting & Shadows", "Background Text", or "Surface Texture".',
          },
          finding: {
            type: Type.STRING,
            description: 'Specific concrete observation visible in this image.',
          },
          signalType: {
            type: Type.STRING,
            description:
              'Must be one of: "authentic-cue", "synthetic-cue", or "neutral".',
          },
        },
        required: ['area', 'finding', 'signalType'],
      },
      description: '3 to 5 specific visual observations grounded in the image.',
    },
    verificationSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        '2 to 4 practical steps a viewer can take to verify this image independently.',
    },
    limitationNote: {
      type: Type.STRING,
      description:
        'Brief, honest caveat explaining why visual forensics supports rather than guarantees proof.',
    },
  },
  required: [
    'verdict',
    'confidenceBand',
    'summary',
    'observedSignals',
    'verificationSteps',
    'limitationNote',
  ],
};

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getUpstreamErrorDetails(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  const statusMatch = rawMessage.match(/\b(400|401|403|404|429|500|502|503)\b/);
  const statusCode = statusMatch ? Number(statusMatch[1]) : 502;

  if (
    statusCode === 403 ||
    statusCode === 401 ||
    /API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMessage)
  ) {
    return {
      status: 503,
      message:
        'Gemini API access was rejected. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (statusCode === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    return {
      status: 429,
      message:
        'Image analysis rate limit reached right now. Please wait a moment and try again.',
    };
  }
  if (statusCode === 404 || /NOT_FOUND/i.test(rawMessage)) {
    return {
      status: 502,
      message: 'The configured Gemini analysis model could not be reached.',
    };
  }
  return {
    status: 502,
    message: 'Unable to complete AI image inspection right now. Please try again shortly.',
  };
}

async function analyzeWithRetry(
  ai: GoogleGenAI,
  mimeType: string,
  base64Data: string,
  contextNote?: string,
) {
  const promptLines = [
    'Inspect this image carefully for signs of AI generation, deepfake face-swapping, or digital manipulation versus authentic camera photography.',
    'Check: (1) facial proportions, eyes, teeth, ears, and jewelry symmetry; (2) hands, fingers, limbs, and object geometry; (3) lighting direction, shadows, and reflections; (4) readable text, signs, and repeating background textures; (5) boundary blending around hair, glasses, or edited regions.',
    'Do not claim certainty if the image is heavily compressed, artistic illustration, abstract graphic, or ambiguous—choose "uncertain-inconclusive" in those cases.',
  ];
  if (contextNote) {
    promptLines.push(`User-supplied context about where the image came from: "${contextNote}"`);
  }

  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Data,
              },
            },
            {
              text: promptLines.join('\n'),
            },
          ],
        },
        config: {
          systemInstruction:
            'You are NEXORA VeriLens, an honest, educational digital safety and visual forensics assistant. Report only concrete visual evidence observable in the image and always communicate limitations clearly.',
          responseMimeType: 'application/json',
          responseSchema: FORENSIC_RESPONSE_SCHEMA,
        },
      });
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const transient = /\b(429|503)\b|RESOURCE_EXHAUSTED|UNAVAILABLE/i.test(msg);
      if (!transient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 650 * attempt));
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.use(
    (
      err: { status?: number; type?: string } | null,
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      if (err && (err.type === 'entity.too.large' || err.status === 413)) {
        res.status(413).json({
          error: 'Image upload is too large. Please keep uploads under 6 MB.',
        });
        return;
      }
      if (err && err.status === 400) {
        res.status(400).json({ error: 'Malformed JSON request payload.' });
        return;
      }
      next(err);
    },
  );

  app.post('/api/detect-image', async (req, res) => {
    const validation = validateImageAnalysisRequest(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Live AI image detection is unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    try {
      const response = await analyzeWithRetry(
        ai,
        validation.value.mimeType,
        validation.value.data,
        validation.value.contextNote,
      );

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The AI inspector returned an empty response. Please try another image.',
        });
        return;
      }

      const parsed: unknown = JSON.parse(rawText);
      const normalized = normalizeForensicReport(parsed);
      if (!normalized) {
        res.status(502).json({
          error: 'Received an unexpected response format from the AI inspector.',
        });
        return;
      }

      res.json({ report: normalized });
    } catch (err) {
      const details = getUpstreamErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.all('/api/{*splat}', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NEXORA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
