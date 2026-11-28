import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import { SUPPORTED_LANGUAGES } from "../i18n/translations";

export const LanguageSwitcher: React.FC = () => {
  const { language, meta, t, setLanguage } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(
      (l) =>
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.topbar.selectLanguage}: ${meta.nativeName}`}
        title={`${t.topbar.selectLanguage}: ${meta.nativeName}`}
        data-testid="language-switcher-button"
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md border border-[#1E2430] bg-[#11141A] text-xs font-medium text-[#F8FAFC] hover:bg-[#171C26] transition-colors whitespace-nowrap shrink-0"
      >
        <Globe className="h-3.5 w-3.5 text-[#38BDF8]" />
        <span className="font-mono uppercase">{meta.code}</span>
        <span className="hidden 2xl:inline text-[#94A3B8]">· {meta.nativeName}</span>
        <ChevronDown className="h-3 w-3 text-[#64748B]" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t.topbar.selectLanguage}
          className="absolute end-0 mt-2 w-72 rounded-xl border border-[#1E2430] bg-[#11141A] shadow-2xl z-50 overflow-hidden"
        >
          <div className="p-2.5 border-b border-[#1E2430]">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-[#64748B] absolute start-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.topbar.searchLanguage}
                aria-label={t.topbar.searchLanguage}
                autoFocus
                className="w-full rounded-md border border-[#1E2430] bg-[#090B0E] ps-8 pe-2.5 py-1.5 text-xs text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <ul
            role="listbox"
            aria-label={t.topbar.selectLanguage}
            className="max-h-72 overflow-y-auto divide-y divide-[#1E2430]/60"
          >
            {filtered.map((item) => {
              const selected = item.code === language;
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setLanguage(item.code);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-start text-xs transition-colors ${
                      selected
                        ? "bg-[#171C26] text-[#10B981]"
                        : "text-[#F8FAFC] hover:bg-[#171C26]/70"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-medium truncate">
                        {item.nativeName}
                      </div>
                      <div className="text-[11px] text-[#64748B] truncate">
                        {item.englishName}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[10px] uppercase text-[#64748B]">
                        {item.code}
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 text-[#10B981]" />}
                    </div>
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-3.5 py-4 text-center text-xs text-[#64748B]">
                {t.topbar.noLanguageMatch}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
