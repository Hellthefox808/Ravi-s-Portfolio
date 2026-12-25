import React, { type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  sectionName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/** Isolates runtime render errors so a single module failure never blanks the portfolio */
export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error(`[ErrorBoundary:${this.props.sectionName ?? "App"}]`, error, info.componentStack);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    return (
      <div
        role="alert"
        className="rounded-3xl border border-white/10 bg-[#080f1d]/90 p-8 text-center backdrop-blur-xl"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-sky-200">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h2 className="font-display text-lg font-bold text-white">
          {this.props.sectionName ? `${this.props.sectionName} encountered an error` : "Something went wrong"}
        </h2>
        <p className="mx-auto mt-2 max-w-md font-mono text-xs leading-relaxed text-slate-400">
          {this.state.error?.message || "An unexpected rendering error occurred."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
}
