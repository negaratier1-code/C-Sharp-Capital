import React, { useMemo, useState } from "react";
import { Activity, KeyRound, Lock } from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { RESEARCH_BRIEFS } from "../../data/researchBriefs";
import { useI18n } from "../../i18n/I18nContext";
import { getLocalizedResearchBrief } from "../../i18n/localizedContent";
import { ResearchBriefItem, UserTier } from "../../types/finance";
import { hasTierAccess } from "../../utils/calculations";

interface ResearchBriefsViewProps {
  activeTier: UserTier;
  onOpenLicenseModal: () => void;
  onSimulateRegime: (regimeId: string) => void;
}

const CATEGORIES: ("All" | ResearchBriefItem["category"])[] = [
  "All",
  "Liquidity Cascade",
  "Behavioral Contagion",
  "Sovereign Rates",
  "Leverage & Convexity",
];

export const ResearchBriefsView: React.FC<ResearchBriefsViewProps> = ({
  activeTier,
  onOpenLicenseModal,
  onSimulateRegime,
}) => {
  const { language, t } = useI18n();
  const [category, setCategory] = useState<
    "All" | ResearchBriefItem["category"]
  >("All");

  const filtered = useMemo(() => {
    return RESEARCH_BRIEFS.map((b) =>
      getLocalizedResearchBrief(b, language)
    ).filter((b) => category === "All" || b.category === category);
  }, [category, language]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.briefs.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.briefs.subtitle}
          </p>
        </div>
      </div>

      {/* Category Segmented Controls */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#1E2430] bg-[#11141A] w-fit max-w-full">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              category === cat
                ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                : "text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {cat === "All" ? t.briefs.allCategories : t.briefs.categories[cat]}
          </button>
        ))}
      </div>

      {/* Briefs List */}
      <div className="space-y-4">
        {filtered.map((brief) => {
          const unlocked = hasTierAccess(activeTier, brief.requiredTier);
          return (
            <article
              key={brief.id}
              className="p-6 rounded-xl border border-[#1E2430] bg-[#11141A] space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#64748B]">
                    <span className="text-[#38BDF8]">{brief.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.briefs.categories[brief.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.era}</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.readTimeMinutes} {t.briefs.minRead}</span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
                    {brief.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSimulateRegime(brief.linkedRegimeId)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2430] bg-[#090B0E] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:bg-[#171C26] whitespace-nowrap"
                  >
                    <Activity className="h-3.5 w-3.5" />
                    <span>{t.briefs.loadShockBtn}</span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {brief.executiveAbstract}
              </p>

              {/* Quantitative Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#1E2430]">
                {brief.quantitativeMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-lg border border-[#1E2430] bg-[#090B0E]"
                  >
                    <div className="text-[11px] text-[#64748B]">{m.label}</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {unlocked ? (
                <div className="pt-2 space-y-2">
                  <div className="font-mono text-[11px] text-[#10B981]">
                    {t.briefs.mechanicsHeader}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
                    {brief.mechanicsBreakdown.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-[#64748B]">
                          0{i + 1}.
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="p-4 rounded-lg border border-[#1E2430] bg-[#090B0E] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#94A3B8]">
                    <Lock className="h-4 w-4 text-[#F59E0B] shrink-0" />
                    <span>
                      {t.briefs.requiresTier}{" "}
                      <span className="font-mono text-[#F8FAFC]">
                        {t.sidebar.tiers.PRO} / {t.sidebar.tiers.LAB}
                      </span>{" "}
                      <span className="font-mono text-[#38BDF8]">
                        ({APP_CONFIG.proOneTimePrice} /{" "}
                        {APP_CONFIG.labSubscriptionPrice})
                      </span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenLicenseModal}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3.5 py-1.5 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>{t.topbar.upgradeKey}</span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
