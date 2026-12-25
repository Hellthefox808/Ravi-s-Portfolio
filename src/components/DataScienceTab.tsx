import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BarChart3, Brain, Info, Sliders, Sparkles, TrendingUp } from "lucide-react";
import { computeRocMetrics, computeTrapezoidalAuc, FEATURE_WEIGHTS, getRocPoint } from "../constants";

interface DataScienceTabProps {
  onAskAi: (prompt: string) => void;
}

export default function DataScienceTab({ onAskAi }: DataScienceTabProps) {
  const [threshold, setThreshold] = useState<number>(0.5);
  const prefersReducedMotion = useReducedMotion();

  const metrics = useMemo(() => computeRocMetrics(threshold), [threshold]);
  const auc = useMemo(() => computeTrapezoidalAuc(120), []);

  const rocCurvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 100; i >= 0; i -= 2) {
      const { fpr, tpr } = getRocPoint(i / 100);
      pts.push(`${(fpr * 260 + 28).toFixed(1)},${((1 - tpr) * 260 + 12).toFixed(1)}`);
    }
    return pts.join(" ");
  }, []);

  const pointX = metrics.fpr * 260 + 28;
  const pointY = (1 - metrics.tpr) * 260 + 12;

  return (
    <div id="datascience-tab" className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            <Brain className="h-3.5 w-3.5" /> Interactive ML Simulator
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Data Science &amp; Evaluation
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
            Synthetic binary-classifier demonstration illustrating threshold trade-offs across ROC,
            Youden’s J statistic, confusion matrix counts (N = 1,000 cohort: 200 positive, 800 negative),
            and example feature importance weights.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAskAi("Summarize Ravi's Data Science projects and Cognifyz internship")}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-white transition hover:border-sky-200/40 hover:bg-white/10 md:self-auto"
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-200" />
          Discuss ML Work
        </button>
      </div>

      {/* Interactive ROC Card */}
      <div className="space-y-6 rounded-3xl border border-white/10 bg-[#070d19]/85 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4.5 w-4.5 text-sky-200" />
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
              ROC Curve &amp; Threshold Trade-Offs
            </h3>
          </div>
          <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-200 tabular-nums">
            SYNTHETIC AUC: {auc.toFixed(3)} · J = {metrics.youdenIndex.toFixed(3)}
          </span>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#04070d]/80 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="roc-threshold-slider" className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
              <Sliders className="h-4 w-4 text-sky-200" />
              <span>Decision Threshold (τ):</span>
              <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 tabular-nums text-sky-100">
                {metrics.threshold.toFixed(2)}
              </span>
            </label>
            <button
              type="button"
              onClick={() => setThreshold(0.5)}
              className="cursor-pointer font-mono text-[11px] text-sky-200 underline decoration-sky-200/40 underline-offset-2 hover:text-white"
            >
              Reset to Optimal τ = 0.50
            </button>
          </div>

          <input
            id="roc-threshold-slider"
            type="range"
            min="0.01"
            max="0.99"
            step="0.01"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-200"
          />
          <div className="flex flex-wrap justify-between gap-2 font-mono text-[10px] text-slate-400">
            <span>τ = 0.00 (Max Recall)</span>
            <span>Peak Youden’s J at τ = 0.50 (J = 0.500)</span>
            <span>τ = 1.00 (Min FPR)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Responsive SVG ROC plot */}
          <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#03060c] p-4 sm:p-6 lg:col-span-6">
            <div className="mb-3 flex w-full items-center justify-between font-mono text-[11px] text-slate-400">
              <span>TPR vs FPR</span>
              <span className="text-sky-200">Analytic curve: (1−t)², 1−t²</span>
            </div>

            <svg viewBox="0 0 300 300" className="aspect-square w-full max-w-[300px]" role="img" aria-label={`ROC curve plot at threshold ${metrics.threshold.toFixed(2)}`}>
              {/* Axes & grid */}
              <line x1="28" y1="272" x2="288" y2="272" stroke="rgba(148,163,184,0.45)" strokeWidth="1" />
              <line x1="28" y1="12" x2="28" y2="272" stroke="rgba(148,163,184,0.45)" strokeWidth="1" />
              <line x1="28" y1="142" x2="288" y2="142" stroke="rgba(148,163,184,0.12)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="158" y1="12" x2="158" y2="272" stroke="rgba(148,163,184,0.12)" strokeWidth="1" strokeDasharray="4 4" />
              {/* Random chance baseline */}
              <line x1="28" y1="272" x2="288" y2="12" stroke="rgba(148,163,184,0.35)" strokeWidth="1" strokeDasharray="4 4" />
              {/* Curve */}
              <polyline points={rocCurvePoints} fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeLinejoin="round" />
              {/* Current operating point */}
              <circle cx={pointX} cy={pointY} r="6" fill="#ffffff" stroke="#04070d" strokeWidth="2" />
              <text x="158" y="292" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
                False Positive Rate (FPR)
              </text>
              <text
                x="11"
                y="142"
                fill="#94a3b8"
                fontSize="10"
                textAnchor="middle"
                fontFamily="monospace"
                transform="rotate(-90 11 142)"
              >
                True Positive Rate (TPR)
              </text>
            </svg>
          </div>

          {/* Confusion Matrix & Metrics */}
          <div className="space-y-5 lg:col-span-6">
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Confusion Matrix (N = 1,000)
                </span>
                <span className="font-mono text-[11px] text-sky-200 tabular-nums">
                  Accuracy: {(metrics.accuracy * 100).toFixed(1)}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center font-mono">
                <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.08] p-3.5">
                  <span className="block text-[10px] font-semibold text-emerald-300">TP (Detected)</span>
                  <span className="mt-1 block text-2xl font-bold text-white tabular-nums">{metrics.truePositives}</span>
                </div>
                <div className="rounded-xl border border-rose-400/25 bg-rose-500/[0.08] p-3.5">
                  <span className="block text-[10px] font-semibold text-rose-300">FP (False Alarm)</span>
                  <span className="mt-1 block text-2xl font-bold text-white tabular-nums">{metrics.falsePositives}</span>
                </div>
                <div className="rounded-xl border border-amber-300/25 bg-amber-400/[0.07] p-3.5">
                  <span className="block text-[10px] font-semibold text-amber-200">FN (Missed)</span>
                  <span className="mt-1 block text-2xl font-bold text-white tabular-nums">{metrics.falseNegatives}</span>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5">
                  <span className="block text-[10px] font-semibold text-sky-200">TN (Cleared)</span>
                  <span className="mt-1 block text-2xl font-bold text-white tabular-nums">{metrics.trueNegatives}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Precision", value: `${(metrics.precision * 100).toFixed(1)}%` },
                { label: "Recall", value: `${(metrics.recall * 100).toFixed(1)}%` },
                { label: "Specificity", value: `${(metrics.specificity * 100).toFixed(1)}%` },
                { label: "F1-Score", value: metrics.f1Score.toFixed(3) },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-white/10 bg-[#04070d]/80 p-3 text-center">
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">{m.label}</span>
                  <span className="mt-1 block font-mono text-base font-bold text-white tabular-nums">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feature weights + explanation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white">
              <BarChart3 className="h-4 w-4 text-sky-200" /> Example Feature Importance
            </h3>
            <span className="font-mono text-[10px] text-slate-400">SYNTHETIC</span>
          </div>
          <div className="space-y-4 pt-1">
            {FEATURE_WEIGHTS.map((fw) => (
              <div key={fw.feat} className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-200">{fw.feat}</span>
                  <span className="text-sky-200 tabular-nums">{fw.val}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: 0 }}
                    whileInView={{ width: `${fw.val}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className={`h-full rounded-full ${fw.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 lg:col-span-6">
          <h3 className="flex items-center gap-2 border-b border-white/10 pb-3 font-mono text-xs font-bold uppercase tracking-wider text-white">
            <Info className="h-4 w-4 text-sky-200" /> Methodology Notes
          </h3>
          <div className="space-y-3 text-xs leading-relaxed text-slate-300">
            <p>
              <strong className="text-white">Asymmetric Error Costs:</strong> In anomaly detection,
              false negatives (missed events) and false positives (analyst fatigue) carry different
              costs—threshold calibration balances the two directly.
            </p>
            <p>
              <strong className="text-white">Exact Formula:</strong> This simulator evaluates{" "}
              <code className="rounded bg-white/8 px-1 py-0.5 font-mono text-sky-200">FPR = (1−τ)²</code>{" "}
              and{" "}
              <code className="rounded bg-white/8 px-1 py-0.5 font-mono text-sky-200">TPR = 1−τ²</code>,
              whose exact AUC is 5/6 ≈ 0.833 and whose peak Youden’s J (0.500) occurs at τ = 0.50.
            </p>
            <p className="text-slate-400">
              Note: All numbers on this panel are synthetic educational simulations, not live production
              telemetry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
