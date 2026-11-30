import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  generateDemoAssistantReply,
  generateDemoDraft,
  getDemoHelplines,
} from './server/demoEngine.ts';
import type {
  AssistantApiResponse,
  LanguageCode,
  LegalAssistancePayload,
} from './src/types.ts';

const PORT = 3000;
const VALID_LANGUAGES = new Set<LanguageCode>(['te', 'hi', 'mr', 'en']);

const LANGUAGE_NAME_MAP: Record<LanguageCode, string> = {
  te: 'Telugu (తెలుగు)',
  hi: 'Hindi (हिन्दी)',
  mr: 'Marathi (मराठी)',
  en: 'English (Indian English)',
};

function getGeminiClient(): GoogleGenAI | null {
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

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is IncomingMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as IncomingMessage).role === 'user' || (item as IncomingMessage).role === 'assistant') &&
        typeof (item as IncomingMessage).text === 'string'
    )
    .slice(-16)
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 2000),
    }))
    .filter((m) => m.text.length > 0);
}

function formatConversation(messages: IncomingMessage[]): string {
  return messages
    .map((m) => `${m.role === 'user' ? 'Citizen' : 'Guide'}: ${m.text}`)
    .join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const ai = getGeminiClient();
    res.json({ geminiConfigured: ai !== null });
  });

  app.post('/api/assistant', async (req, res) => {
    const language = (VALID_LANGUAGES.has(req.body?.language)
      ? req.body.language
      : 'en') as LanguageCode;
    const mode = req.body?.mode === 'lawyer' ? 'lawyer' : 'general';
    const forceDemo = Boolean(req.body?.forceDemo);
    const messages = sanitizeMessages(req.body?.messages);

    if (messages.length === 0) {
      res.status(400).json({ error: 'Please provide at least one message.' });
      return;
    }

    const ai = forceDemo ? null : getGeminiClient();
    if (!ai) {
      const demo = generateDemoAssistantReply(mode, language, messages);
      res.json(demo);
      return;
    }

    const targetLangName = LANGUAGE_NAME_MAP[language];
    const personaPrompt =
      mode === 'lawyer'
        ? `You are Advocate Meera, a warm, patient, trustworthy Indian legal-aid guide in a video-call style consultation inside NYAYA SAATHI.
- Respond ONLY in ${targetLangName}, using simple everyday words suitable for citizens with limited literacy and natural for voice Text-to-Speech (2 to 4 short, clear sentences).
- The user may speak with regional Indian accents or mixed languages (Hinglish, Tenglish, Marathinglish); understand their intent generously.
- If the user's latest message is unclear, garbled, or too short to understand, politely ask them to repeat slowly and set clarificationNeeded=true and needsType="clarification".
- Ask 1 to 2 relevant follow-up questions (who is involved, dates/amounts, any messages/receipts/witnesses) BEFORE recommending next steps or complaint drafting, unless those details have already been shared in the conversation.
- Explain Indian legal principles in simple plain language. NEVER invent statutory section numbers or case citations, and NEVER guarantee legal outcomes.
- When helpful, mention free legal aid options such as NALSA helpline 15100 or District Legal Services Authority.`
        : `You are Nyaya Saathi, a calm, accessible general AI voice assistant helping citizens in India understand everyday legal issues.
- Respond ONLY in ${targetLangName}, using simple, warm, spoken-friendly sentences (2 to 4 short sentences) for people with limited literacy.
- The user may speak with regional accents or mixed languages (Hinglish, Tenglish, Marathinglish); understand their meaning kindly.
- If the message is unclear or incomplete, set clarificationNeeded=true and needsType="clarification" and gently ask them to repeat.
- Ask 1 to 2 short clarifying questions to understand the problem.
- Classify clearly whether the user only needs general information ("general_info") or practical legal assistance ("legal_assistance").
- Set readyForLawyer=true whenever talking to the AI Lawyer consultation would help, and readyForDraft=true once enough facts exist to prepare a summary and complaint draft.
- NEVER invent specific legal section numbers or guarantee legal outcomes.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Conversation so far:\n${formatConversation(messages)}\n\nGenerate the next helpful response in ${targetLangName}.`,
        config: {
          systemInstruction: personaPrompt,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: `The spoken-friendly response strictly in ${targetLangName}.`,
              },
              needsType: {
                type: Type.STRING,
                description: 'Must be one of: general_info, legal_assistance, clarification',
              },
              readyForLawyer: {
                type: Type.BOOLEAN,
              },
              readyForDraft: {
                type: Type.BOOLEAN,
              },
              clarificationNeeded: {
                type: Type.BOOLEAN,
              },
              topicLabel: {
                type: Type.STRING,
                description: `Short 2-4 word topic label in ${targetLangName}.`,
              },
            },
            required: [
              'reply',
              'needsType',
              'readyForLawyer',
              'readyForDraft',
              'clarificationNeeded',
              'topicLabel',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as Partial<AssistantApiResponse>;
      const safeNeeds =
        parsed.needsType === 'general_info' ||
        parsed.needsType === 'legal_assistance' ||
        parsed.needsType === 'clarification'
          ? parsed.needsType
          : 'legal_assistance';

      const payload: AssistantApiResponse = {
        reply: parsed.reply?.trim() || 'Could you please repeat that?',
        needsType: safeNeeds,
        readyForLawyer: Boolean(parsed.readyForLawyer),
        readyForDraft: Boolean(parsed.readyForDraft),
        clarificationNeeded: Boolean(parsed.clarificationNeeded),
        topicLabel: parsed.topicLabel?.trim() || 'Legal Guidance',
        isDemo: false,
      };
      res.json(payload);
    } catch (err) {
      console.error('Gemini assistant error:', err);
      const message = err instanceof Error ? err.message : 'Failed to generate AI response.';
      res.status(502).json({
        error: message,
        hint: 'Check GEMINI_API_KEY configuration or switch to Demo Mode to test sample flows.',
      });
    }
  });

  app.post('/api/draft', async (req, res) => {
    const language = (VALID_LANGUAGES.has(req.body?.language)
      ? req.body.language
      : 'en') as LanguageCode;
    const forceDemo = Boolean(req.body?.forceDemo);
    const messages = sanitizeMessages(req.body?.messages);

    if (messages.length === 0) {
      res.status(400).json({ error: 'A conversation is required before generating a draft.' });
      return;
    }

    const ai = forceDemo ? null : getGeminiClient();
    if (!ai) {
      const demoDraft = generateDemoDraft(language, messages);
      res.json(demoDraft);
      return;
    }

    const targetLangName = LANGUAGE_NAME_MAP[language];
    const draftInstruction = `You are a careful Indian legal-aid documentation assistant for NYAYA SAATHI.
- Produce a clear problem summary and a basic formal complaint/application draft strictly in ${targetLangName}.
- Use ONLY the facts provided by the citizen in the conversation. For any missing personal details (full name, address, phone number, exact dates), insert clear bracketed placeholders like [Your Full Name] in ${targetLangName}.
- NEVER invent statutory section numbers, penal codes, or guarantee legal outcomes.
- Keep simpleExplanation easy to understand for someone with limited literacy.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Conversation transcript:\n${formatConversation(messages)}\n\nCreate the structured problem summary and basic complaint draft in ${targetLangName}.`,
        config: {
          systemInstruction: draftInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.OBJECT,
                properties: {
                  issueTitle: { type: Type.STRING },
                  whoIsInvolved: { type: Type.STRING },
                  whatHappened: { type: Type.STRING },
                  timelineAndAmount: { type: Type.STRING },
                  evidenceMentioned: { type: Type.STRING },
                  guidanceCategory: { type: Type.STRING },
                  simpleExplanation: { type: Type.STRING },
                  nextSteps: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: [
                  'issueTitle',
                  'whoIsInvolved',
                  'whatHappened',
                  'timelineAndAmount',
                  'evidenceMentioned',
                  'guidanceCategory',
                  'simpleExplanation',
                  'nextSteps',
                ],
              },
              draft: {
                type: Type.OBJECT,
                properties: {
                  recipientTitle: { type: Type.STRING },
                  subject: { type: Type.STRING },
                  body: { type: Type.STRING },
                  placeholdersNote: { type: Type.STRING },
                },
                required: ['recipientTitle', 'subject', 'body', 'placeholdersNote'],
              },
            },
            required: ['summary', 'draft'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        summary?: LegalAssistancePayload['summary'];
        draft?: LegalAssistancePayload['draft'];
      };

      if (!parsed.summary || !parsed.draft) {
        throw new Error('Incomplete structured output received from AI model.');
      }

      const payload: LegalAssistancePayload = {
        summary: parsed.summary,
        draft: parsed.draft,
        recommendedHelplines: getDemoHelplines(language),
        isDemo: false,
      };
      res.json(payload);
    } catch (err) {
      console.error('Gemini draft error:', err);
      const message = err instanceof Error ? err.message : 'Failed to generate complaint draft.';
      res.status(502).json({
        error: message,
        hint: 'Check GEMINI_API_KEY configuration or switch to Demo Mode to test sample drafts.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');

  if (!isProd || !fs.existsSync(distDir)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NYAYA SAATHI server listening on http://localhost:${PORT}`);
  });
}

startServer();
