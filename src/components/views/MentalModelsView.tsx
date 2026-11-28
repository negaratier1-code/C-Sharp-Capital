import React, { useMemo, useState } from "react";
import { KeyRound, Lock, Search } from "lucide-react";
import { APP_CONFIG } from "../../config/appConfig";
import { MENTAL_MODELS } from "../../data/mentalModels";
import { useI18n } from "../../i18n/I18nContext";
import { getLocalizedMentalModel } from "../../i18n/localizedContent";
import { MentalModelItem, UserTier } from "../../types/finance";
import { hasTierAccess } from "../../utils/calculations";

interface MentalModelsViewProps {
  activeTier: UserTier;
  onOpenLicenseModal: () => void;
}

const DOMAINS: ("All" | MentalModelItem["domain"])[] = [
  "All",
  "Behavioral",
  "Quantitative",
  "Macro-Systemic",
  "Risk Mechanics",
];

export const MentalModelsView: React.FC<MentalModelsViewProps> = ({
  activeTier,
  onOpenLicenseModal,
}) => {
  const { language, t } = useI18n();
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState<
    "All" | MentalModelItem["domain"]
  >("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENTAL_MODELS.map((m) => getLocalizedMentalModel(m, language)).filter(
      (m) => {
        const matchesDomain =
          domainFilter === "All" || m.domain === domainFilter;
        const matchesQuery =
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.coreMechanism.toLowerCase().includes(q) ||
          m.formulaOrRule.toLowerCase().includes(q);
        return matchesDomain && matchesQuery;
      }
    );
  }, [search, domainFilter, language]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            {t.models.title}
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8] max-w-2xl">
            {t.models.subtitle}
          </p>
        </div>
        <div className="font-mono text-xs text-[#64748B]">
          {MENTAL_MODELS.filter((m) => hasTierAccess(activeTier, m.requiredTier)).length}
          /{MENTAL_MODELS.length} {t.models.unlockedCount}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-4 w-4 text-[#64748B] absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.models.searchPlaceholder}
            aria-label={t.models.searchPlaceholder}
            className="w-full rounded-md border border-[#1E2430] bg-[#11141A] ps-9 pe-3 py-2 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#1E2430] bg-[#11141A]">
          {DOMAINS.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                domainFilter === dom
                  ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              {dom === "All" ? t.models.allDomains : t.models.domains[dom]}
            </button>
          ))}
        </div>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((model) => {
          const unlocked = hasTierAccess(activeTier, model.requiredTier);
          return (
            <article
              key={model.id}
              className="p-5 rounded-xl border border-[#1E2430] bg-[#11141A] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#64748B]">
                  <span>{t.models.domains[model.domain]}</span>
                  <span>
                    {model.requiredTier === "FREE"
                      ? t.models.coreAccess
                      : `${t.sidebar.tiers.PRO} / ${t.sidebar.tiers.LAB} · ${t.models.tierLabel}`}
                  </span>
                </div>

                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {model.title}
                </h2>

                <div
                  dir="ltr"
                  className="p-2.5 rounded-md border border-[#1E2430] bg-[#090B0E] font-mono text-xs text-[#38BDF8] overflow-x-auto text-left"
                >
                  {model.formulaOrRule}
                </div>

                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {model.coreMechanism}
                </p>

                {unlocked ? (
                  <div className="space-y-2.5 pt-2 border-t border-[#1E2430] text-xs">
                    <div>
                      <span className="font-mono text-[#EF4444] me-2">
                        {t.models.failureMode}
                      </span>
                      <span className="text-[#94A3B8]">
                        {model.failureMode}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[#10B981] me-2">
                        {t.models.tacticalProtocol}
                      </span>
                      <span className="text-[#F8FAFC]">
                        {model.tacticalProtocol}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-lg border border-[#1E2430] bg-[#090B0E] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                      <Lock className="h-4 w-4 text-[#F59E0B] shrink-0" />
                      <span>
                        {t.models.requiresTier}{" "}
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
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#171C26] border border-[#1E2430] px-3 py-1.5 text-xs font-medium text-[#10B981] hover:border-[#10B981] whitespace-nowrap shrink-0"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>{t.models.unlockBtn}</span>
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
