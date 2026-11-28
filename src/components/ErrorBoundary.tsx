import React from "react";
import { RotateCcw, ShieldAlert } from "lucide-react";
import { clearAllLocalData } from "../utils/storage";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || "Unexpected rendering error.",
    };
  }

  override componentDidCatch(): void {
    // Error captured cleanly by UI recovery screen without exposing telemetry.
  }

  private handleRecover = () => {
    clearAllLocalData();
    window.location.reload();
  };

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#090B0E] text-[#F8FAFC] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-xl border border-[#1E2430] bg-[#11141A] p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#EF4444]">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <h1 className="font-display text-base font-semibold text-[#F8FAFC]">
              Terminal Recovery Mode
            </h1>
          </div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            A corrupted local state triggered a rendering fault. Resetting
            local browser storage restores clean deterministic defaults.
          </p>
          <div className="p-3 rounded-md border border-[#1E2430] bg-[#090B0E] font-mono text-[11px] text-[#94A3B8] break-words">
            {this.state.message}
          </div>
          <button
            type="button"
            onClick={this.handleRecover}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-[#090B0E] hover:bg-[#34D399]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Local State &amp; Reload</span>
          </button>
        </div>
      </div>
    );
  }
}
