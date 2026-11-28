import React from "react";
import { Download, KeyRound, Menu, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import { UserTier } from "../types/finance";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface TopBarProps {
  tier: UserTier;
  rationalityIndex: number;
  onOpenMobileMenu: () => void;
  onOpenLicenseModal: () => void;
  onOpenBackupModal: (initialTab?: "backup" | "privacy") => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  tier,
  rationalityIndex,
  onOpenMobileMenu,
  onOpenLicenseModal,
  onOpenBackupModal,
}) => {
  const { t } = useI18n();

  const tierLabel: Record<UserTier, string> = {
    FREE: t.topbar.tierFree,
    PRO: t.topbar.tierPro,
    LAB: t.topbar.tierLab,
  };

  const shortTierLabel: Record<UserTier, string> = {
    FREE: t.sidebar.tiers.FREE,
    PRO: t.sidebar.tiers.PRO,
    LAB: t.sidebar.tiers.LAB,
  };

  const tierColor =
    tier === "LAB"
      ? "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10"
      : tier === "PRO"
        ? "text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10"
        : "text-[#94A3B8] border-[#1E2430] bg-[#11141A]";

  const scoreColor =
    rationalityIndex >= 75
      ? "text-[#10B981]"
      : rationalityIndex >= 55
        ? "text-[#F59E0B]"
        : "text-[#EF4444]";

  return (
    <header className="no-print sticky top-0 z-30 bg-[#090B0E]/95 backdrop-blur-sm border-b border-[#1E2430] px-3 sm:px-6 py-2.5 sm:py-3">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        {/* Left: Mobile drawer trigger + Active Tier & Rationality Index */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t.topbar.openMenu}
            className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-[#1E2430] bg-[#11141A] text-[#F8FAFC] hover:bg-[#171C26] shrink-0"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div
            data-testid="active-tier-badge"
            className={`px-2 sm:px-2.5 py-1 rounded-md border font-mono text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0 ${tierColor}`}
          >
            <span className="sm:hidden">{shortTierLabel[tier]}</span>
            <span className="hidden sm:inline">{tierLabel[tier]}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 ps-2 border-s border-[#1E2430] whitespace-nowrap shrink-0">
            <span className="text-[11px] sm:text-xs text-[#94A3B8]">
              <span className="sm:hidden">{t.topbar.rationalityShort}</span>
              <span className="hidden sm:inline">
                {t.topbar.rationalityIndex}
              </span>
            </span>
            <span
              data-testid="rationality-index-value"
              className={`font-mono text-xs sm:text-sm font-semibold tabular-nums ${scoreColor}`}
            >
              {rationalityIndex}/100
            </span>
          </div>
        </div>

        {/* Right: Language Switcher + Quick Action Controls */}
        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 ms-auto shrink-0">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => onOpenBackupModal("privacy")}
            className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1E2430] bg-[#11141A] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#171C26] transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            <span>{t.topbar.privacyShield}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenBackupModal("backup")}
            aria-label={t.topbar.backupData}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-md border border-[#1E2430] bg-[#11141A] text-xs font-medium text-[#F8FAFC] hover:bg-[#171C26] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="hidden md:inline">{t.topbar.backupData}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLicenseModal}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-md bg-[#10B981] text-[#090B0E] text-xs font-semibold hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span className="sm:hidden">{t.topbar.activateShort}</span>
            <span className="hidden sm:inline">{t.topbar.upgradeKey}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
