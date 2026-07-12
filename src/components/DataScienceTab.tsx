import React, { useMemo } from "react";
import { Database } from "lucide-react";
import { FEATURE_WEIGHTS, getRocPoint } from "../constants";

interface DataScienceTabProps {
  rocThreshold: number;
  setRocThreshold: (thresh: number) => void;
}

export default function DataScienceTab({ rocThreshold, setRocThreshold }: DataScienceTabProps) {
  const rocStats = useMemo(() => getRocPoint(rocThreshold), [rocThreshold]);

  return (
    <div id="datascience-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-12">
        <span className="text-xs text-cyan-400 font-mono tracking-widest uppercase">PREDICTIVE STACK</span>
        <h2 className="text-3xl font-display font-bold text-white mt-1">Data Science Analytics & Models</h2>
        <p className="text-xs text-slate-400 mt-1">
          Interactive XGBoost model simulators. Drag parameters below to change decision classification thresholds.
        </p>
      </div>

      {/* Interactive Classification Threshold ROC Curve Simulator */}
      <div className="lg:col-span-7 bg-slate-950/80 border border-slate-900 rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-mono font-bold text-slate-200 mb-4 flex items-center justify-between">
            <span>Interactive ROC Curve Pipeline Simulator</span>
            <span className="text-xs text-sky-400">AUC: 0.941</span>
          </h3>

          {/* SVG plotted ROC curve graph */}
          <div className="w-full bg-slate-900/45 border border-slate-900 rounded-2xl p-6 relative flex items-center justify-center">
            <svg className="w-full max-w-sm h-64 overflow-visible" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="roc-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="roc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>

              {/* Grid lines and sub-divisions for visual precision */}
              <line x1="10" y1="90" x2="90" y2="90" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />
              <line x1="10" y1="10" x2="10" y2="90" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="10" y1="10" x2="90" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" strokeDasharray="4,4" />

              {/* Elegant translucent filled area under the ROC curve */}
              <path
                d="M 10 90 Q 10 10, 90 10 L 90 90 Z"
                fill="url(#roc-fill)"
              />

              {/* Standard classifier curves */}
              <path
                d="M 10 90 Q 10 10, 90 10"
                fill="none"
                stroke="url(#roc-stroke)"
                strokeWidth="2.5"
              />

              {/* Dynamic point plotting depending on computed TPR/FPR */}
              <circle
                cx={10 + rocStats.fpr * 80}
                cy={90 - rocStats.tpr * 80}
                r="4.5"
                className="fill-cyan-400 stroke-white stroke-1"
                style={{ filter: "drop-shadow(0 0 4px #22d3ee)" }}
              />

              {/* Labels */}
              <text x="50" y="98" fill="rgba(255,255,255,0.4)" fontSize="4" textAnchor="middle" className="font-mono select-none">
                False Positive Rate (FPR)
              </text>
              <text x="3" y="50" fill="rgba(255,255,255,0.4)" fontSize="4" textAnchor="middle" transform="rotate(-90 3 50)" className="font-mono select-none">
                True Positive Rate (TPR)
              </text>
            </svg>
          </div>

          {/* Slider for decision boundary */}
          <div className="mt-6 p-4 bg-slate-900/60 border border-slate-900 rounded-xl space-y-3">
            <div className="flex justify-between text-xs font-mono select-none">
              <span className="text-slate-400">CLASSIFIER BIAS THRESHOLD:</span>
              <span className="text-cyan-400 font-bold">{rocThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.99"
              step="0.01"
              value={rocThreshold}
              onChange={(e) => setRocThreshold(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-950 h-2.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 select-none">
              <span>0.00 (Aggressive / High TPR)</span>
              <span>1.00 (Conservative / Low FPR)</span>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-900 pt-4 grid grid-cols-3 gap-2 text-center select-none">
          <div className="p-2.5 bg-slate-900/20 border border-slate-900 rounded-xl">
            <span className="text-[10px] font-mono text-slate-500">TRUE POSITIVE RATE</span>
            <p className="text-base font-mono font-extrabold text-cyan-400 mt-0.5">{(rocStats.tpr * 100).toFixed(1)}%</p>
          </div>
          <div className="p-2.5 bg-slate-900/20 border border-slate-900 rounded-xl">
            <span className="text-[10px] font-mono text-slate-500">FALSE POSITIVE RATE</span>
            <p className="text-base font-mono font-extrabold text-rose-400 mt-0.5">{(rocStats.fpr * 100).toFixed(1)}%</p>
          </div>
          <div className="p-2.5 bg-blue-950/20 border border-blue-500/20 rounded-xl">
            <span className="text-[10px] font-mono text-slate-500">MODEL PRECISION</span>
            <p className="text-base font-mono font-extrabold text-sky-400 mt-0.5">{(rocStats.precision * 100).toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {/* Confusion Matrix and Model metrics */}
      <div className="lg:col-span-5 space-y-6">
        {/* Confusion Matrix Card */}
        <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl">
          <h3 className="text-sm font-mono font-bold text-slate-200 mb-4 flex items-center gap-2">
            <Database className="w-4.5 h-4.5 text-purple-400" /> Interactive Confusion Matrix
          </h3>

          <div className="grid grid-cols-2 gap-2 font-mono text-xs text-center">
            <div className="p-4 bg-emerald-950/30 border border-emerald-500/20 rounded-xl">
              <span className="text-[9px] text-slate-500 uppercase">True Positive (TP)</span>
              <p className="text-lg font-bold text-emerald-400 mt-1">{(rocStats.tpr * 100).toFixed(0)}</p>
            </div>
            <div className="p-4 bg-rose-950/30 border border-rose-500/20 rounded-xl">
              <span className="text-[9px] text-slate-500 uppercase">False Positive (FP)</span>
              <p className="text-lg font-bold text-rose-400 mt-1">{(rocStats.fpr * 100).toFixed(0)}</p>
            </div>
            <div className="p-4 bg-rose-950/30 border border-rose-500/20 rounded-xl">
              <span className="text-[9px] text-slate-500 uppercase">False Negative (FN)</span>
              <p className="text-lg font-bold text-rose-400 mt-1">{(100 - rocStats.tpr * 100).toFixed(0)}</p>
            </div>
            <div className="p-4 bg-emerald-950/30 border border-emerald-500/20 rounded-xl">
              <span className="text-[9px] text-slate-500 uppercase">True Negative (TN)</span>
              <p className="text-lg font-bold text-emerald-400 mt-1">{(100 - rocStats.fpr * 100).toFixed(0)}</p>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-mono mt-3 leading-relaxed text-center select-none">
            *Matrix dynamically updates based on classifier threshold shifts.
          </p>
        </div>

        {/* Feature Importance weights */}
        <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-3xl">
          <h3 className="text-sm font-mono font-bold text-slate-200 mb-4">
            XGBoost Feature Importance Weights
          </h3>

          <div className="space-y-3 font-mono text-[11px]">
            {FEATURE_WEIGHTS.map((f) => (
              <div key={f.feat} className="space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>{f.feat}</span>
                  <span>{f.val}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${f.color}`} style={{ width: `${f.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
