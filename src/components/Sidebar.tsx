import React from "react";
import {
  Activity,
  BookOpen,
  FileText,
  Layers,
  Scale,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { APP_CONFIG } from "../config/appConfig";
import { useI18n } from "../i18n/I18nContext";
import { getLegalStrings } from "../i18n/legalTranslations";
import { NavSection, UserTier } from "../types/finance";

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  tier: UserTier;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenLegalModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  tier,
  mobileOpen,
  onCloseMobile,
  onOpenLegalModal,
}) => {
  const { language, t } = useI18n();
  const legal = getLegalStrings(language);

  const navItems: {
    id: NavSection;
    label: string;
    sublabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "overview",
      label: t.nav.overview,
      sublabel: t.nav.overviewSub,
      icon: TrendingUp,
    },
    {
      id: "diagnostic",
      label: t.nav.diagnostic,
      sublabel: t.nav.diagnosticSub,
      icon: Activity,
    },
    {
      id: "stress-test",
      label: t.nav.stressTest,
      sublabel: t.nav.stressTestSub,
      icon: ShieldAlert,
    },
    {
      id: "ledger",
      label: t.nav.ledger,
      sublabel: t.nav.ledgerSub,
      icon: Scale,
    },
    {
      id: "mental-models",
      label: t.nav.mentalModels,
      sublabel: t.nav.mentalModelsSub,
      icon: Layers,
    },
    {
      id: "research-briefs",
      label: t.nav.researchBriefs,
      sublabel: t.nav.researchBriefsSub,
      icon: FileText,
    },
  ];

  const handleSelect = (id: NavSection) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#090B0E] border-e border-[#1E2430]">
      <div>
        {/* Brand Block */}
        <div className="px-5 py-5 border-b border-[#1E2430]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#1E2430] bg-[#11141A] font-mono text-sm font-bold text-[#10B981]">
              C#
            </div>
            <span className="font-display text-base font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap">
              {APP_CONFIG.brandName}
            </span>
          </div>
          <p className="mt-2.5 text-xs text-[#64748B] leading-relaxed">
            {t.tagline}
          </p>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Primary modules" className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? "bg-[#171C26] text-[#F8FAFC] border border-[#1E2430]"
                    : "text-[#94A3B8] hover:bg-[#11141A] hover:text-[#F8FAFC] border border-transparent"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[#10B981]" : "text-[#64748B]"
                  }`}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-tight whitespace-nowrap truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#64748B] truncate">
                    {item.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Institutional Footer Spec */}
      <div className="p-4 border-t border-[#1E2430] space-y-2 text-[11px] text-[#64748B]">
        <div className="flex items-center justify-between font-mono">
          <span>{t.sidebar.clientCustody}</span>
          <span className="text-[#10B981]">{t.sidebar.localOnly}</span>
        </div>
        <div className="flex items-center justify-between font-mono">
          <span>{t.sidebar.accessLevel}</span>
          <span className="text-[#F8FAFC]">{t.sidebar.tiers[tier]}</span>
        </div>
        <div className="flex items-center gap-1.5 pt-1 text-[#64748B]">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{t.sidebar.footerNote}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onOpenLegalModal();
          }}
          data-testid="open-legal-modal-btn"
          className="w-full text-start pt-1 text-[11px] text-[#94A3B8] hover:text-[#38BDF8] underline underline-offset-4 transition-colors"
        >
          {legal.footerBtnLabel}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="no-print hidden lg:block w-[252px] shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {mobileOpen && (
        <div
          className="no-print fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[264px] max-w-[82vw] h-full">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
