import { jsPDF } from "jspdf";
import { APP_CONFIG } from "../config/appConfig";
import { getBiasStrings } from "../i18n/biasTranslations";
import type { LanguageCode, TranslationStrings } from "../i18n/translations";
import type { DecisionLedgerEntry } from "../types/finance";
import { normalizeCognitiveBiases } from "./biasTracker";
import { formatCurrency } from "./calculations";
import {
  buildLedgerPdfFilename,
  buildLedgerReportSummary,
  buildReceiptPdfFilename,
  formatSignedPct,
  wrapTextLines,
  type LedgerReportSummary,
} from "./pdfHelpers";

export {
  buildLedgerPdfFilename,
  buildLedgerReportSummary,
  buildReceiptPdfFilename,
  formatSignedPct,
  wrapTextLines,
  type LedgerReportSummary,
};

export interface LedgerPdfOptions {
  entries: DecisionLedgerEntry[];
  t: TranslationStrings;
  locale: string;
  dir: "ltr" | "rtl";
  filterLabel?: string;
}

export interface ReceiptPdfOptions {
  entry: DecisionLedgerEntry;
  t: TranslationStrings;
  locale: string;
  dir: "ltr" | "rtl";
}

const PAGE_W = 1275; // 8.5 in * 150 DPI
const PAGE_H = 1650; // 11 in * 150 DPI
const MARGIN_X = 78;
const MARGIN_TOP = 74;
const MARGIN_BOTTOM = 78;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const FONT_SANS = '"DM Sans", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

interface CanvasPage {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

function createWhitePage(dir: "ltr" | "rtl"): CanvasPage {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas context unavailable for PDF generation.");
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Subtle top institutional accent bar
  ctx.fillStyle = "#047857";
  ctx.fillRect(0, 0, PAGE_W, 10);

  if ("direction" in ctx) {
    ctx.direction = dir;
  }
  ctx.textBaseline = "top";
  return { canvas, ctx };
}

function scoreInkColor(score: number): string {
  if (score >= 75) return "#047857";
  if (score >= 55) return "#B45309";
  return "#B91C1C";
}

function drawAlignedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  align: CanvasTextAlign
): void {
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function measureLedgerCardHeight(
  ctx: CanvasRenderingContext2D,
  entry: DecisionLedgerEntry,
  t: TranslationStrings
): {
  totalHeight: number;
  titleLines: string[];
  thesisLines: string[];
  falsificationLines: string[];
  preMortemLines: string[];
  postMortemLines: string[];
} {
  const innerW = CONTENT_W - 48;

  ctx.font = `600 24px ${FONT_SANS}`;
  const titleLines = wrapTextLines(entry.title, innerW - 180, (s) =>
    ctx.measureText(s).width
  );

  ctx.font = `400 18px ${FONT_SANS}`;
  const thesisLines = wrapTextLines(entry.thesis, innerW, (s) =>
    ctx.measureText(s).width
  );
  const falsificationLines = wrapTextLines(
    entry.falsificationTrigger,
    innerW,
    (s) => ctx.measureText(s).width
  );
  const preMortemLines = wrapTextLines(
    entry.preMortemScenario,
    innerW,
    (s) => ctx.measureText(s).width
  );
  const postMortemLines = entry.postMortemNotes
    ? wrapTextLines(entry.postMortemNotes, innerW, (s) =>
        ctx.measureText(s).width
      )
    : [];
  const hasBiases = normalizeCognitiveBiases(entry.cognitiveBiases).length > 0;

  // Header + title + divider + 3/4 text sections + footer
  let h = 24; // top pad
  h += 24; // meta row
  h += 8 + Math.max(1, titleLines.length) * 30;
  h += 18; // divider gap
  h += 22 + Math.max(1, thesisLines.length) * 25 + 14;
  h += 22 + Math.max(1, falsificationLines.length) * 25 + 14;
  h += 22 + Math.max(1, preMortemLines.length) * 25 + 14;
  if (postMortemLines.length > 0) {
    h += 22 + postMortemLines.length * 25 + 14;
  }
  if (hasBiases) {
    h += 24;
  }
  h += 38; // footer row (state + id)

  // Ensure card stays valid even with minimal content
  void t;
  return {
    totalHeight: h,
    titleLines,
    thesisLines,
    falsificationLines,
    preMortemLines,
    postMortemLines,
  };
}

function drawLedgerCard(
  ctx: CanvasRenderingContext2D,
  entry: DecisionLedgerEntry,
  y: number,
  t: TranslationStrings,
  locale: string,
  dir: "ltr" | "rtl",
  layout: ReturnType<typeof measureLedgerCardHeight>
): void {
  const isRtl = dir === "rtl";
  const startX = isRtl ? PAGE_W - MARGIN_X - 24 : MARGIN_X + 24;
  const endX = isRtl ? MARGIN_X + 24 : PAGE_W - MARGIN_X - 24;
  const textAlign: CanvasTextAlign = isRtl ? "right" : "left";
  const oppAlign: CanvasTextAlign = isRtl ? "left" : "right";

  drawRoundedRect(
    ctx,
    MARGIN_X,
    y,
    CONTENT_W,
    layout.totalHeight,
    10,
    "#FFFFFF",
    "#CBD5E1"
  );

  let cy = y + 22;

  // Metadata line
  const formattedDate = new Date(entry.createdAt).toLocaleDateString(locale);
  const metaLine = `${entry.assetOrDomain}  ·  ${formattedDate}  ·  ${t.ledger.riskLabel}: ${formatCurrency(entry.capitalAtRisk)}  ·  ${t.ledger.baseRateLabel}: ${entry.baseRateSuccessPct}%`;
  ctx.font = `500 15px ${FONT_MONO}`;
  ctx.fillStyle = "#475569";
  drawAlignedText(ctx, metaLine, startX, cy, textAlign);

  // Score + Status on opposite edge
  ctx.font = `700 20px ${FONT_MONO}`;
  ctx.fillStyle = scoreInkColor(entry.processDisciplineScore);
  drawAlignedText(
    ctx,
    `${entry.processDisciplineScore}/100  [${t.ledger.statuses[entry.status]}]`,
    endX,
    cy,
    oppAlign
  );

  cy += 28;

  // Title
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillStyle = "#0F172A";
  for (const line of layout.titleLines) {
    drawAlignedText(ctx, line, startX, cy, textAlign);
    cy += 30;
  }

  cy += 8;
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X + 24, cy);
  ctx.lineTo(PAGE_W - MARGIN_X - 24, cy);
  ctx.stroke();
  cy += 14;

  const drawSection = (label: string, color: string, lines: string[]) => {
    ctx.font = `700 14px ${FONT_MONO}`;
    ctx.fillStyle = color;
    drawAlignedText(ctx, label, startX, cy, textAlign);
    cy += 22;

    ctx.font = `400 18px ${FONT_SANS}`;
    ctx.fillStyle = "#0F172A";
    for (const line of lines) {
      drawAlignedText(ctx, line, startX, cy, textAlign);
      cy += 25;
    }
    cy += 12;
  };

  drawSection(t.ledger.thesis, "#475569", layout.thesisLines);
  drawSection(t.ledger.falsification, "#B45309", layout.falsificationLines);
  drawSection(t.ledger.preMortem, "#B91C1C", layout.preMortemLines);

  if (layout.postMortemLines.length > 0) {
    drawSection(t.modals.secPostMortem, "#0369A1", layout.postMortemLines);
  }

  const biases = normalizeCognitiveBiases(entry.cognitiveBiases);
  if (biases.length > 0) {
    const langCode = (locale.split("-")[0] as LanguageCode) || "en";
    const bt = getBiasStrings(langCode);
    ctx.font = `600 13px ${FONT_MONO}`;
    ctx.fillStyle = "#B45309";
    drawAlignedText(
      ctx,
      `${bt.fieldBiasesLabel}: ${biases.map((b) => bt.biases[b]).join(" · ")}`,
      startX,
      cy,
      textAlign
    );
  }

  // Card footer divider + emotional state + entry ID
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X + 24, y + layout.totalHeight - 36);
  ctx.lineTo(PAGE_W - MARGIN_X - 24, y + layout.totalHeight - 36);
  ctx.stroke();

  ctx.font = `500 14px ${FONT_MONO}`;
  ctx.fillStyle = "#475569";
  drawAlignedText(
    ctx,
    `${t.ledger.stateLabel}: ${t.ledger.emotions[entry.emotionalState]}`,
    startX,
    y + layout.totalHeight - 25,
    textAlign
  );
  drawAlignedText(
    ctx,
    `${t.modals.documentId}: ${entry.id.toUpperCase()}`,
    endX,
    y + layout.totalHeight - 25,
    oppAlign
  );
}

function finalizeAndSavePdf(
  pages: CanvasPage[],
  t: TranslationStrings,
  dir: "ltr" | "rtl",
  filename: string
): void {
  const isRtl = dir === "rtl";
  const startX = isRtl ? PAGE_W - MARGIN_X : MARGIN_X;
  const endX = isRtl ? MARGIN_X : PAGE_W - MARGIN_X;
  const totalPages = pages.length;

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "letter",
    compress: true,
  });

  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();

  pages.forEach((page, index) => {
    const { ctx, canvas } = page;
    // Footer rule & metadata
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, PAGE_H - 54);
    ctx.lineTo(PAGE_W - MARGIN_X, PAGE_H - 54);
    ctx.stroke();

    ctx.font = `500 14px ${FONT_MONO}`;
    ctx.fillStyle = "#64748B";
    drawAlignedText(
      ctx,
      `${APP_CONFIG.brandName} · ${t.modals.custodyArchive}`,
      startX,
      PAGE_H - 42,
      isRtl ? "right" : "left"
    );
    drawAlignedText(
      ctx,
      `${index + 1} / ${totalPages}`,
      endX,
      PAGE_H - 42,
      isRtl ? "left" : "right"
    );

    const imgData = canvas.toDataURL("image/png");
    if (index > 0) {
      pdf.addPage("letter", "portrait");
    }
    pdf.addImage(imgData, "PNG", 0, 0, pdfW, pdfH, undefined, "FAST");
  });

  pdf.save(filename);
}

export function downloadLedgerPdf({
  entries,
  t,
  locale,
  dir,
  filterLabel,
}: LedgerPdfOptions): void {
  const summary = buildLedgerReportSummary(entries);
  const isRtl = dir === "rtl";
  const startX = isRtl ? PAGE_W - MARGIN_X : MARGIN_X;
  const endX = isRtl ? MARGIN_X : PAGE_W - MARGIN_X;
  const align: CanvasTextAlign = isRtl ? "right" : "left";
  const oppAlign: CanvasTextAlign = isRtl ? "left" : "right";

  const pages: CanvasPage[] = [];
  let currentPage = createWhitePage(dir);
  pages.push(currentPage);

  let y = MARGIN_TOP;

  // Document Header
  currentPage.ctx.font = `700 16px ${FONT_MONO}`;
  currentPage.ctx.fillStyle = "#047857";
  drawAlignedText(
    currentPage.ctx,
    `${APP_CONFIG.brandName} · ${t.ledger.pdfReportSubtitle}`,
    startX,
    y,
    align
  );

  currentPage.ctx.font = `500 15px ${FONT_MONO}`;
  currentPage.ctx.fillStyle = "#475569";
  drawAlignedText(
    currentPage.ctx,
    new Date().toLocaleString(locale),
    endX,
    y,
    oppAlign
  );
  y += 28;

  currentPage.ctx.font = `700 32px ${FONT_SANS}`;
  currentPage.ctx.fillStyle = "#0F172A";
  drawAlignedText(currentPage.ctx, t.ledger.title, startX, y, align);
  y += 42;

  currentPage.ctx.font = `400 18px ${FONT_SANS}`;
  currentPage.ctx.fillStyle = "#475569";
  const subtitleLines = wrapTextLines(t.ledger.subtitle, CONTENT_W, (s) =>
    currentPage.ctx.measureText(s).width
  );
  for (const line of subtitleLines) {
    drawAlignedText(currentPage.ctx, line, startX, y, align);
    y += 24;
  }
  if (filterLabel) {
    y += 4;
    currentPage.ctx.font = `500 15px ${FONT_MONO}`;
    currentPage.ctx.fillStyle = "#475569";
    drawAlignedText(currentPage.ctx, filterLabel, startX, y, align);
    y += 22;
  }
  y += 14;

  // Summary KPI Box
  const kpiH = 92;
  drawRoundedRect(
    currentPage.ctx,
    MARGIN_X,
    y,
    CONTENT_W,
    kpiH,
    10,
    "#F8FAFC",
    "#CBD5E1"
  );

  const colW = CONTENT_W / 3;
  const kpis = [
    {
      label: t.ledger.loggedDecisions,
      value: String(summary.count),
      color: "#0F172A",
    },
    {
      label: t.ledger.meanDiscipline,
      value: `${summary.meanDiscipline}/100`,
      color: "#047857",
    },
    {
      label: t.ledger.totalCapitalLabel,
      value: formatCurrency(summary.totalCapitalAtRisk),
      color: "#0F172A",
    },
  ];

  kpis.forEach((kpi, idx) => {
    const colStart = isRtl
      ? PAGE_W - MARGIN_X - idx * colW - 24
      : MARGIN_X + idx * colW + 24;
    currentPage.ctx.font = `600 14px ${FONT_MONO}`;
    currentPage.ctx.fillStyle = "#475569";
    drawAlignedText(currentPage.ctx, kpi.label, colStart, y + 18, align);

    currentPage.ctx.font = `700 26px ${FONT_MONO}`;
    currentPage.ctx.fillStyle = kpi.color;
    drawAlignedText(currentPage.ctx, kpi.value, colStart, y + 44, align);
  });

  y += kpiH + 24;

  // Entry Cards with clean pagination
  if (entries.length === 0) {
    drawRoundedRect(
      currentPage.ctx,
      MARGIN_X,
      y,
      CONTENT_W,
      90,
      10,
      "#F8FAFC",
      "#CBD5E1"
    );
    currentPage.ctx.font = `400 18px ${FONT_SANS}`;
    currentPage.ctx.fillStyle = "#475569";
    drawAlignedText(
      currentPage.ctx,
      t.ledger.emptyFilter,
      PAGE_W / 2,
      y + 34,
      "center"
    );
  } else {
    for (const entry of entries) {
      const layout = measureLedgerCardHeight(currentPage.ctx, entry, t);
      if (y + layout.totalHeight > PAGE_H - MARGIN_BOTTOM) {
        currentPage = createWhitePage(dir);
        pages.push(currentPage);
        y = MARGIN_TOP;
      }
      drawLedgerCard(currentPage.ctx, entry, y, t, locale, dir, layout);
      y += layout.totalHeight + 18;
    }
  }

  finalizeAndSavePdf(pages, t, dir, buildLedgerPdfFilename());
}

export function downloadDecisionReceiptPdf({
  entry,
  t,
  locale,
  dir,
}: ReceiptPdfOptions): void {
  const isRtl = dir === "rtl";
  const startX = isRtl ? PAGE_W - MARGIN_X : MARGIN_X;
  const endX = isRtl ? MARGIN_X : PAGE_W - MARGIN_X;
  const align: CanvasTextAlign = isRtl ? "right" : "left";
  const oppAlign: CanvasTextAlign = isRtl ? "left" : "right";

  const page = createWhitePage(dir);
  const { ctx } = page;
  let y = MARGIN_TOP;

  ctx.font = `700 16px ${FONT_MONO}`;
  ctx.fillStyle = "#047857";
  drawAlignedText(
    ctx,
    `${APP_CONFIG.brandName} · ${t.modals.receiptTitle}`,
    startX,
    y,
    align
  );
  ctx.font = `500 15px ${FONT_MONO}`;
  ctx.fillStyle = "#475569";
  drawAlignedText(ctx, entry.id.toUpperCase(), endX, y, oppAlign);
  y += 30;

  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillStyle = "#0F172A";
  const titleLines = wrapTextLines(entry.title, CONTENT_W - 180, (s) =>
    ctx.measureText(s).width
  );
  for (const line of titleLines) {
    drawAlignedText(ctx, line, startX, y, align);
    y += 36;
  }

  ctx.font = `500 16px ${FONT_MONO}`;
  ctx.fillStyle = "#475569";
  drawAlignedText(
    ctx,
    `${entry.assetOrDomain}  ·  ${t.modals.loggedAt} ${new Date(entry.createdAt).toLocaleString(locale)}`,
    startX,
    y,
    align
  );
  y += 32;

  // Quantitative grid
  const boxH = 92;
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_W, boxH, 10, "#F8FAFC", "#CBD5E1");
  const metrics = [
    {
      label: t.modals.capitalAtRisk,
      value: formatCurrency(entry.capitalAtRisk),
    },
    {
      label: t.modals.expectedValue,
      value: formatSignedPct(entry.expectedValuePct),
    },
    {
      label: t.modals.refBaseRate,
      value: `${entry.baseRateSuccessPct}%`,
    },
    {
      label: t.modals.processDiscipline,
      value: `${entry.processDisciplineScore}/100`,
    },
  ];
  const colW = CONTENT_W / 4;
  metrics.forEach((m, idx) => {
    const cx = isRtl
      ? PAGE_W - MARGIN_X - idx * colW - 20
      : MARGIN_X + idx * colW + 20;
    ctx.font = `600 13px ${FONT_MONO}`;
    ctx.fillStyle = "#475569";
    drawAlignedText(ctx, m.label, cx, y + 18, align);
    ctx.font = `700 22px ${FONT_MONO}`;
    ctx.fillStyle = idx === 3 ? scoreInkColor(entry.processDisciplineScore) : "#0F172A";
    drawAlignedText(ctx, m.value, cx, y + 44, align);
  });

  y += boxH + 18;
  ctx.font = `500 16px ${FONT_MONO}`;
  ctx.fillStyle = "#475569";
  drawAlignedText(
    ctx,
    `${t.modals.statusLabel}: ${t.ledger.statuses[entry.status]}  ·  ${t.modals.executionState}: ${t.ledger.emotions[entry.emotionalState]}`,
    startX,
    y,
    align
  );
  y += 36;

  const drawReceiptBlock = (heading: string, color: string, body: string) => {
    ctx.font = `700 16px ${FONT_MONO}`;
    ctx.fillStyle = color;
    drawAlignedText(ctx, heading, startX, y, align);
    y += 26;

    ctx.font = `400 20px ${FONT_SANS}`;
    ctx.fillStyle = "#0F172A";
    const lines = wrapTextLines(body, CONTENT_W, (s) => ctx.measureText(s).width);
    for (const line of lines) {
      drawAlignedText(ctx, line, startX, y, align);
      y += 28;
    }
    y += 22;
  };

  drawReceiptBlock(t.modals.secThesis, "#475569", entry.thesis);
  drawReceiptBlock(
    t.modals.secFalsification,
    "#B45309",
    entry.falsificationTrigger
  );
  drawReceiptBlock(t.modals.secPreMortem, "#B91C1C", entry.preMortemScenario);
  if (entry.postMortemNotes) {
    drawReceiptBlock(t.modals.secPostMortem, "#0369A1", entry.postMortemNotes);
  }

  finalizeAndSavePdf([page], t, dir, buildReceiptPdfFilename(entry.id));
}
