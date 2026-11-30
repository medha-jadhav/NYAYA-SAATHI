export type LanguageCode = 'te' | 'hi' | 'mr' | 'en';

export type AppView = 'language' | 'home' | 'assistant' | 'lawyer' | 'legal-aid';

export type NeedsClassification = 'general_info' | 'legal_assistance' | 'clarification';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source: 'assistant' | 'lawyer';
  needsType?: NeedsClassification;
  topicLabel?: string;
  timestamp: string;
}

export interface AssistantApiResponse {
  reply: string;
  needsType: NeedsClassification;
  readyForLawyer: boolean;
  readyForDraft: boolean;
  clarificationNeeded: boolean;
  topicLabel: string;
  isDemo: boolean;
}

export interface ProblemSummary {
  issueTitle: string;
  whoIsInvolved: string;
  whatHappened: string;
  timelineAndAmount: string;
  evidenceMentioned: string;
  guidanceCategory: string;
  simpleExplanation: string;
  nextSteps: string[];
}

export interface LegalDraft {
  recipientTitle: string;
  subject: string;
  body: string;
  placeholdersNote: string;
}

export interface HelplineItem {
  name: string;
  contact: string;
  description: string;
}

export interface LegalAssistancePayload {
  summary: ProblemSummary;
  draft: LegalDraft;
  recommendedHelplines: HelplineItem[];
  isDemo: boolean;
}

export interface ServerHealth {
  geminiConfigured: boolean;
}
