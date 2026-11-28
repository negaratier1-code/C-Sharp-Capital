import type { DecisionLedgerEntry } from "../types/finance";

export interface LedgerReportSummary {
  count: number;
  meanDiscipline: number;
  totalCapitalAtRisk: number;
}

export function buildLedgerReportSummary(
  entries: DecisionLedgerEntry[]
): LedgerReportSummary {
  if (entries.length === 0) {
    return { count: 0, meanDiscipline: 0, totalCapitalAtRisk: 0 };
  }
  const totalScore = entries.reduce(
    (sum, item) => sum + item.processDisciplineScore,
    0
  );
  const totalCapitalAtRisk = entries.reduce(
    (sum, item) => sum + Math.max(0, item.capitalAtRisk || 0),
    0
  );
  return {
    count: entries.length,
    meanDiscipline: Math.round(totalScore / entries.length),
    totalCapitalAtRisk,
  };
}

export function buildLedgerPdfFilename(date: Date = new Date()): string {
  const stamp = date.toISOString().slice(0, 10);
  return `csharp-capital-decision-ledger-${stamp}.pdf`;
}

export function buildReceiptPdfFilename(entryId: string): string {
  const safeId =
    entryId
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "entry";
  return `csharp-capital-premortem-${safeId}.pdf`;
}

export function formatSignedPct(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe >= 0 ? "+" : ""}${safe.toFixed(1)}%`;
}

export function wrapTextLines(
  text: string,
  maxWidth: number,
  measureWidth: (str: string) => number
): string[] {
  const normalized = (text ?? "").trim();
  if (!normalized) return [];

  const paragraphs = normalized.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }

    const words = trimmed.split(/\s+/);
    let current = "";

    const pushWordWithCharWrap = (word: string) => {
      let chunk = "";
      for (const ch of word) {
        const candidate = chunk + ch;
        if (chunk && measureWidth(candidate) > maxWidth) {
          lines.push(chunk);
          chunk = ch;
        } else {
          chunk = candidate;
        }
      }
      if (chunk) {
        current = chunk;
      }
    };

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (measureWidth(candidate) <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = "";
        }
        if (measureWidth(word) <= maxWidth) {
          current = word;
        } else {
          pushWordWithCharWrap(word);
        }
      }
    }

    if (current) {
      lines.push(current);
    }
  }

  return lines;
}
