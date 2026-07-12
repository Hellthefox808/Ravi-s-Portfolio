import React, { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/** Catches render errors in child components to prevent white-screening the entire app */
export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-screen bg-[#050505] flex items-center justify-center p-8">
            <div className="bg-slate-950 border border-rose-500/30 rounded-2xl p-8 max-w-lg text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                <span className="text-rose-400 text-xl">⚠</span>
              </div>
              <h2 className="text-lg font-display font-bold text-white">Something went wrong</h2>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">
                {this.state.error?.message || "An unexpected error occurred."}
              </p>
              <button
                onClick={() => this.setState({ hasError: false, error: null })}
                className="px-4 py-2 bg-rose-600 text-white rounded-lg text-xs font-mono hover:bg-rose-500 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
