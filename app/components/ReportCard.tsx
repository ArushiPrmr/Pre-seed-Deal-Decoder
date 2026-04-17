"use client";

import type { DealAnalysis, Verdict, DealScore, BenchmarkVerdict, Priority } from "@/app/types";

interface ReportCardProps {
  analysis: DealAnalysis;
  onReset: () => void;
}

const SCORE_CONFIG: Record<DealScore, { label: string; color: string; bg: string; border: string; emoji: string }> = {
  founder_favorable: {
    label: "Founder Favorable",
    color: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    emoji: "✦",
  },
  fair: {
    label: "Fair Deal",
    color: "text-blue-300",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    emoji: "◆",
  },
  investor_favorable: {
    label: "Investor Favorable",
    color: "text-amber-300",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    emoji: "▲",
  },
  seek_advice: {
    label: "Seek Advice",
    color: "text-red-300",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    emoji: "⚠",
  },
};

const VERDICT_CONFIG: Record<Verdict, { label: string; color: string; bg: string }> = {
  founder_favorable: { label: "Founder Favorable", color: "text-emerald-400", bg: "bg-emerald-400/10 border border-emerald-400/20" },
  fair: { label: "Fair", color: "text-blue-400", bg: "bg-blue-400/10 border border-blue-400/20" },
  investor_favorable: { label: "Investor Favorable", color: "text-amber-400", bg: "bg-amber-400/10 border border-amber-400/20" },
  red_flag: { label: "Red Flag", color: "text-red-400", bg: "bg-red-400/10 border border-red-400/20" },
  not_applicable: { label: "N/A", color: "text-white/40", bg: "bg-white/5 border border-white/10" },
};

const BENCHMARK_CONFIG: Record<BenchmarkVerdict, { label: string; color: string }> = {
  below_market: { label: "Below Market", color: "text-red-400" },
  at_market: { label: "At Market", color: "text-emerald-400" },
  above_market: { label: "Above Market", color: "text-blue-400" },
  not_applicable: { label: "N/A", color: "text-white/40" },
};

const PRIORITY_CONFIG: Record<Priority, { dot: string; label: string }> = {
  high: { dot: "bg-red-400", label: "High" },
  medium: { dot: "bg-amber-400", label: "Medium" },
  low: { dot: "bg-blue-400", label: "Low" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function ReportCard({ analysis, onReset }: ReportCardProps) {
  const score = SCORE_CONFIG[analysis.deal_score.score] ?? SCORE_CONFIG.fair;

  return (
    <div className="space-y-4">
      {/* Deal Score — Hero card */}
      <div className={`rounded-2xl p-6 border ${score.bg} ${score.border}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-2xl ${score.color}`}>{score.emoji}</span>
              <span className={`text-xl font-bold ${score.color}`}>{score.label}</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mt-2">{analysis.deal_score.score_rationale}</p>
          </div>
        </div>
        <div className={`mt-4 pt-4 border-t ${score.border}`}>
          <p className="text-white font-medium text-sm">
            <span className="text-white/50 mr-2">Bottom line:</span>
            {analysis.deal_score.bottom_line}
          </p>
        </div>
      </div>

      {/* Deal Summary */}
      <Section title="Deal Summary">
        <p className="text-white font-medium mb-3">{analysis.deal_summary.one_line}</p>
        <p className="text-white/60 text-sm leading-relaxed mb-3">{analysis.deal_summary.instrument_explained}</p>
        <div className="bg-white/5 rounded-xl px-4 py-3">
          <span className="text-white/40 text-xs uppercase tracking-wider">Estimated ownership at conversion</span>
          <p className="text-white text-sm mt-1">{analysis.deal_summary.effective_ownership_sold}</p>
        </div>
      </Section>

      {/* Red Flags */}
      {analysis.red_flags.length > 0 && (
        <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-red-400/70 mb-3">
            ⚠ Red Flags ({analysis.red_flags.length})
          </h3>
          <ul className="space-y-2">
            {analysis.red_flags.map((flag, i) => (
              <li key={i} className="flex gap-3 text-sm text-red-300">
                <span className="mt-0.5 text-red-500 shrink-0">•</span>
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Benchmarks */}
      <Section title="Market Benchmarks">
        <div className="space-y-3">
          {[
            {
              label: "Valuation Cap",
              verdict: analysis.benchmark.valuation_cap_verdict,
              context: analysis.benchmark.valuation_cap_context,
            },
            {
              label: "Discount Rate",
              verdict: analysis.benchmark.discount_rate_verdict,
              context: analysis.benchmark.discount_rate_context,
            },
            {
              label: "Raise Size",
              verdict: analysis.benchmark.raise_size_verdict as BenchmarkVerdict,
              context: analysis.benchmark.raise_size_context,
              customLabel: analysis.benchmark.raise_size_verdict,
            },
          ].map(({ label, verdict, context, customLabel }) => {
            const cfg = BENCHMARK_CONFIG[verdict] ?? BENCHMARK_CONFIG.not_applicable;
            return (
              <div key={label} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-white/50 text-sm">{label}</span>
                  <span className={`text-sm font-semibold ${cfg.color}`}>
                    {customLabel
                      ? customLabel.charAt(0).toUpperCase() + customLabel.slice(1)
                      : cfg.label}
                  </span>
                </div>
                <p className="text-white/60 text-xs leading-relaxed">{context}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Dilution Model */}
      <Section title="Dilution Model">
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-3 mb-4">
          <span className="text-white/40 text-xs uppercase tracking-wider">Estimated Series A dilution</span>
          <p className="text-indigo-300 text-2xl font-bold mt-0.5">{analysis.dilution_model.estimated_series_a_dilution}</p>
        </div>
        <p className="text-white/60 text-sm leading-relaxed mb-3">{analysis.dilution_model.dilution_explanation}</p>
        {analysis.dilution_model.cumulative_dilution_warning !== "none" && (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-3">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">⚠ Dilution Warning</span>
            <p className="text-amber-300/80 text-sm mt-1">{analysis.dilution_model.cumulative_dilution_warning}</p>
          </div>
        )}
      </Section>

      {/* Term Analysis */}
      <Section title="Term-by-Term Analysis">
        <div className="space-y-3">
          {analysis.term_analysis.map((term) => {
            const cfg = VERDICT_CONFIG[term.verdict] ?? VERDICT_CONFIG.fair;
            return (
              <div key={term.term} className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium text-sm">{term.term}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.color} ${cfg.bg}`}>
                    {cfg.label}
                  </span>
                </div>
                <p className="text-white/40 text-xs mb-1.5 leading-relaxed">{term.plain_english}</p>
                <p className="text-white/70 text-sm leading-relaxed">{term.assessment}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Negotiation Levers */}
      {analysis.negotiation_levers.length > 0 && (
        <Section title="Negotiation Levers">
          <div className="space-y-4">
            {analysis.negotiation_levers.map((lever, i) => {
              const pCfg = PRIORITY_CONFIG[lever.priority] ?? PRIORITY_CONFIG.medium;
              return (
                <div key={i} className="bg-white/5 rounded-xl p-4 border-l-2 border-indigo-500/40">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${pCfg.dot}`} />
                    <span className="text-white font-medium text-sm">{lever.lever}</span>
                    <span className="text-xs text-white/30 ml-auto">{pCfg.label} priority</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-xs text-white/30 uppercase tracking-wider">Ask for: </span>
                      <span className="text-white/80 text-sm">{lever.what_to_ask_for}</span>
                    </div>
                    <div>
                      <span className="text-xs text-white/30 uppercase tracking-wider">Why it matters: </span>
                      <span className="text-white/60 text-sm">{lever.why_it_matters}</span>
                    </div>
                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-3 py-2 mt-2">
                      <span className="text-xs text-indigo-400/70 uppercase tracking-wider">How to say it: </span>
                      <p className="text-indigo-200/80 text-sm mt-0.5 italic">&ldquo;{lever.how_to_frame_it}&rdquo;</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      )}

      {/* Disclaimer */}
      <p className="text-white/25 text-xs text-center px-4 leading-relaxed">{analysis.disclaimer}</p>

      {/* Analyze another deal */}
      <button
        onClick={onReset}
        className="w-full py-3 rounded-xl font-medium text-white/60 text-sm transition-all
          bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white/80"
      >
        ← Analyze another deal
      </button>
    </div>
  );
}
