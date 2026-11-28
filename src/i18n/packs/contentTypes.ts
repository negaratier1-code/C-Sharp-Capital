import type { LanguageCode } from "../translations";

export type ContentLocale = Exclude<LanguageCode, "en">;

export interface QuestionTranslation {
  axisLabel: string;
  scenario: string;
  prompt: string;
  options: Record<string, string>;
}

export interface RegimeTranslation {
  name: string;
  summary: string;
  historicalAnalogue: string;
}

export interface ModelTranslation {
  title: string;
  coreMechanism: string;
  failureMode: string;
  tacticalProtocol: string;
}

export interface BriefTranslation {
  title: string;
  era: string;
  executiveAbstract: string;
  metricLabels: string[];
  metricValues?: string[];
  mechanicsBreakdown: string[];
}

export interface LedgerSeedTranslation {
  title: string;
  assetOrDomain: string;
  thesis: string;
  falsificationTrigger: string;
  preMortemScenario: string;
  postMortemNotes?: string;
}

export interface LocalizedDataPack {
  regimes: Record<string, RegimeTranslation>;
  questions: Record<string, QuestionTranslation>;
  models: Record<string, ModelTranslation>;
  briefs: Record<string, BriefTranslation>;
  ledgerSeeds: Record<string, LedgerSeedTranslation>;
}
