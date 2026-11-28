import type {
  CognitiveBiasTag,
  DecisionLedgerEntry,
  DecisionStatus,
} from "../types/finance";

export interface CognitiveBiasMeta {
  id: CognitiveBiasTag;
  shortCode: string;
  color: string;
}

export const COGNITIVE_BIAS_CATALOG: CognitiveBiasMeta[] = [
  { id: "CONFIRMATION_BIAS", shortCode: "CONF", color: "#38BDF8" },
  { id: "LOSS_AVERSION", shortCode: "LOSS", color: "#EF4444" },
  { id: "HERDING_FOMO", shortCode: "HERD", color: "#F59E0B" },
  { id: "OVERCONFIDENCE", shortCode: "OVER", color: "#A78BFA" },
  { id: "RECENCY_BIAS", shortCode: "REC", color: "#FB923C" },
  { id: "SUNK_COST_FALLACY", shortCode: "SUNK", color: "#F43F5E" },
  { id: "ANCHORING", shortCode: "ANCH", color: "#2DD4BF" },
  { id: "HYPERBOLIC_DISCOUNTING", shortCode: "HYP", color: "#EAB308" },
];

const BIAS_SET = new Set<string>(COGNITIVE_BIAS_CATALOG.map((b) => b.id));
const BIAS_ORDER = new Map<CognitiveBiasTag, number>(
  COGNITIVE_BIAS_CATALOG.map((b, i) => [b.id, i])
);
const BIAS_META_MAP = new Map<CognitiveBiasTag, CognitiveBiasMeta>(
  COGNITIVE_BIAS_CATALOG.map((b) => [b.id, b])
);

export function getCognitiveBiasMeta(tag: CognitiveBiasTag): CognitiveBiasMeta {
  return (
    BIAS_META_MAP.get(tag) ?? {
      id: tag,
      shortCode: "BIAS",
      color: "#94A3B8",
    }
  );
}

export function isValidCognitiveBiasTag(
  value: unknown
): value is CognitiveBiasTag {
  return typeof value === "string" && BIAS_SET.has(value);
}

export function normalizeCognitiveBiases(raw: unknown): CognitiveBiasTag[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<CognitiveBiasTag>();
  for (const item of raw) {
    if (isValidCognitiveBiasTag(item)) {
      seen.add(item);
    }
  }
  return Array.from(seen).sort(
    (a, b) => (BIAS_ORDER.get(a) ?? 99) - (BIAS_ORDER.get(b) ?? 99)
  );
}

export function toggleCognitiveBias(
  current: CognitiveBiasTag[] | undefined,
  tag: CognitiveBiasTag
): CognitiveBiasTag[] {
  const existing = normalizeCognitiveBiases(current ?? []);
  if (existing.includes(tag)) {
    return existing.filter((item) => item !== tag);
  }
  return normalizeCognitiveBiases([...existing, tag]);
}

export interface BiasFrequencyStat {
  bias: CognitiveBiasTag;
  shortCode: string;
  color: string;
  count: number;
  sharePct: number;
  capitalExposed: number;
  avgDiscipline: number | null;
  falsifiedCount: number;
  falsifiedRatePct: number | null;
}

export interface BiasTimelinePoint {
  id: string;
  createdAt: string;
  title: string;
  biases: CognitiveBiasTag[];
  biasCount: number;
  disciplineScore: number;
  status: DecisionStatus;
}

export interface BiasAnalyticsSummary {
  totalEntries: number;
  taggedEntriesCount: number;
  totalTagInstances: number;
  avgBiasesPerEntry: number;
  dominantBias: CognitiveBiasTag | null;
  stats: BiasFrequencyStat[];
  timeline: BiasTimelinePoint[];
}

export function computeBiasAnalytics(
  entries: DecisionLedgerEntry[]
): BiasAnalyticsSummary {
  const buckets = new Map<
    CognitiveBiasTag,
    {
      count: number;
      capitalExposed: number;
      disciplineSum: number;
      falsifiedCount: number;
    }
  >();

  for (const meta of COGNITIVE_BIAS_CATALOG) {
    buckets.set(meta.id, {
      count: 0,
      capitalExposed: 0,
      disciplineSum: 0,
      falsifiedCount: 0,
    });
  }

  let taggedEntriesCount = 0;
  let totalTagInstances = 0;

  for (const entry of entries) {
    const tags = normalizeCognitiveBiases(entry.cognitiveBiases);
    if (tags.length > 0) {
      taggedEntriesCount += 1;
      totalTagInstances += tags.length;
    }
    for (const tag of tags) {
      const b = buckets.get(tag);
      if (!b) continue;
      b.count += 1;
      b.capitalExposed += Math.max(0, entry.capitalAtRisk || 0);
      b.disciplineSum += entry.processDisciplineScore || 0;
      if (entry.status === "FALSIFIED") {
        b.falsifiedCount += 1;
      }
    }
  }

  const totalEntries = entries.length;
  const stats: BiasFrequencyStat[] = COGNITIVE_BIAS_CATALOG.map((meta) => {
    const b = buckets.get(meta.id)!;
    return {
      bias: meta.id,
      shortCode: meta.shortCode,
      color: meta.color,
      count: b.count,
      sharePct:
        totalEntries > 0 ? Math.round((b.count / totalEntries) * 100) : 0,
      capitalExposed: b.capitalExposed,
      avgDiscipline:
        b.count > 0 ? Math.round(b.disciplineSum / b.count) : null,
      falsifiedCount: b.falsifiedCount,
      falsifiedRatePct:
        b.count > 0 ? Math.round((b.falsifiedCount / b.count) * 100) : null,
    };
  }).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    if (b.capitalExposed !== a.capitalExposed) {
      return b.capitalExposed - a.capitalExposed;
    }
    return (BIAS_ORDER.get(a.bias) ?? 99) - (BIAS_ORDER.get(b.bias) ?? 99);
  });

  const dominantBias = stats[0] && stats[0].count > 0 ? stats[0].bias : null;
  const avgBiasesPerEntry =
    totalEntries > 0
      ? Math.round((totalTagInstances / totalEntries) * 10) / 10
      : 0;

  // Sort chronologically (oldest -> newest) for longitudinal tracking
  const chronological = [...entries].sort((a, b) => {
    const ta = new Date(a.createdAt).getTime();
    const tb = new Date(b.createdAt).getTime();
    const safeA = Number.isFinite(ta) ? ta : 0;
    const safeB = Number.isFinite(tb) ? tb : 0;
    return safeA - safeB;
  });

  const timeline: BiasTimelinePoint[] = chronological.map((entry) => {
    const biases = normalizeCognitiveBiases(entry.cognitiveBiases);
    return {
      id: entry.id,
      createdAt: entry.createdAt,
      title: entry.title,
      biases,
      biasCount: biases.length,
      disciplineScore: entry.processDisciplineScore,
      status: entry.status,
    };
  });

  return {
    totalEntries,
    taggedEntriesCount,
    totalTagInstances,
    avgBiasesPerEntry,
    dominantBias,
    stats,
    timeline,
  };
}
