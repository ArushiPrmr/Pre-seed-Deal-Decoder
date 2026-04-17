"use client";

import { useState } from "react";
import type { DealInput } from "@/app/types";

interface DealFormProps {
  onSubmit: (data: DealInput) => void;
  loading: boolean;
}

const SECTORS = [
  "B2B SaaS",
  "Fintech",
  "Consumer",
  "Health / MedTech",
  "Deep Tech / AI",
  "E-commerce",
  "EdTech",
  "CleanTech",
  "Marketplace",
  "Developer Tools",
  "Other",
];

const GEOGRAPHIES = [
  "US - SF Bay Area",
  "US - NYC",
  "US - LA",
  "US - Other",
  "Canada",
  "UK",
  "Europe",
  "India",
  "Southeast Asia",
  "Other",
];

const INSTRUMENTS = [
  "Post-money SAFE",
  "Pre-money SAFE",
  "Convertible Note",
  "Priced Round",
];

const INVESTOR_TYPES = [
  "Angel",
  "Pre-seed fund",
  "Accelerator",
  "Strategic",
  "Family office",
  "Unknown",
];

const SELECT_STYLE =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors appearance-none";

const INPUT_STYLE =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors";

const LABEL_STYLE = "block text-sm font-medium text-white/60 mb-1.5";

export default function DealForm({ onSubmit, loading }: DealFormProps) {
  const [form, setForm] = useState<DealInput>({
    company_stage: "pre-seed",
    sector: "",
    geography: "",
    raise_amount: "",
    instrument: "",
    valuation_cap: "",
    discount_rate: "",
    mfn_clause: "unknown",
    pro_rata_rights: "unknown",
    interest_rate: "n/a",
    maturity_date: "n/a",
    board_seat: "none",
    information_rights: "unknown",
    investor_type: "",
    founder_notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const isConvertibleNote = form.instrument === "Convertible Note";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_STYLE}>Sector *</label>
          <div className="relative">
            <select
              name="sector"
              value={form.sector}
              onChange={handleChange}
              required
              className={SELECT_STYLE}
            >
              <option value="" disabled className="bg-[#07070e]">Select your sector</option>
              {SECTORS.map((s) => (
                <option key={s} value={s} className="bg-[#07070e]">{s}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label className={LABEL_STYLE}>Geography *</label>
          <div className="relative">
            <select
              name="geography"
              value={form.geography}
              onChange={handleChange}
              required
              className={SELECT_STYLE}
            >
              <option value="" disabled className="bg-[#07070e]">Select geography</option>
              {GEOGRAPHIES.map((g) => (
                <option key={g} value={g} className="bg-[#07070e]">{g}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_STYLE}>Instrument *</label>
          <div className="relative">
            <select
              name="instrument"
              value={form.instrument}
              onChange={handleChange}
              required
              className={SELECT_STYLE}
            >
              <option value="" disabled className="bg-[#07070e]">Select instrument</option>
              {INSTRUMENTS.map((i) => (
                <option key={i} value={i} className="bg-[#07070e]">{i}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label className={LABEL_STYLE}>Raise Amount *</label>
          <input
            type="text"
            name="raise_amount"
            value={form.raise_amount}
            onChange={handleChange}
            required
            placeholder="e.g. $750,000"
            className={INPUT_STYLE}
          />
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_STYLE}>Valuation Cap</label>
          <input
            type="text"
            name="valuation_cap"
            value={form.valuation_cap}
            onChange={handleChange}
            placeholder="e.g. $12,000,000 or 'none'"
            className={INPUT_STYLE}
          />
        </div>
        <div>
          <label className={LABEL_STYLE}>Discount Rate</label>
          <input
            type="text"
            name="discount_rate"
            value={form.discount_rate}
            onChange={handleChange}
            placeholder="e.g. 20% or 'none'"
            className={INPUT_STYLE}
          />
        </div>
      </div>

      {/* Convertible Note fields */}
      {isConvertibleNote && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_STYLE}>Interest Rate</label>
            <input
              type="text"
              name="interest_rate"
              value={form.interest_rate}
              onChange={handleChange}
              placeholder="e.g. 6%"
              className={INPUT_STYLE}
            />
          </div>
          <div>
            <label className={LABEL_STYLE}>Maturity Date</label>
            <input
              type="text"
              name="maturity_date"
              value={form.maturity_date}
              onChange={handleChange}
              placeholder="e.g. 24 months"
              className={INPUT_STYLE}
            />
          </div>
        </div>
      )}

      {/* Row 4 — toggles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_STYLE}>MFN Clause</label>
          <div className="relative">
            <select name="mfn_clause" value={form.mfn_clause} onChange={handleChange} className={SELECT_STYLE}>
              <option value="yes" className="bg-[#07070e]">Yes</option>
              <option value="no" className="bg-[#07070e]">No</option>
              <option value="unknown" className="bg-[#07070e]">Unknown</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label className={LABEL_STYLE}>Pro Rata Rights</label>
          <div className="relative">
            <select name="pro_rata_rights" value={form.pro_rata_rights} onChange={handleChange} className={SELECT_STYLE}>
              <option value="yes" className="bg-[#07070e]">Yes</option>
              <option value="no" className="bg-[#07070e]">No</option>
              <option value="unknown" className="bg-[#07070e]">Unknown</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label className={LABEL_STYLE}>Board Seat</label>
          <div className="relative">
            <select name="board_seat" value={form.board_seat} onChange={handleChange} className={SELECT_STYLE}>
              <option value="none" className="bg-[#07070e]">None</option>
              <option value="yes" className="bg-[#07070e]">Full seat</option>
              <option value="observer seat" className="bg-[#07070e]">Observer seat</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Row 5 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_STYLE}>Investor Type *</label>
          <div className="relative">
            <select
              name="investor_type"
              value={form.investor_type}
              onChange={handleChange}
              required
              className={SELECT_STYLE}
            >
              <option value="" disabled className="bg-[#07070e]">Select investor type</option>
              {INVESTOR_TYPES.map((t) => (
                <option key={t} value={t} className="bg-[#07070e]">{t}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label className={LABEL_STYLE}>Information Rights</label>
          <div className="relative">
            <select name="information_rights" value={form.information_rights} onChange={handleChange} className={SELECT_STYLE}>
              <option value="yes" className="bg-[#07070e]">Yes</option>
              <option value="no" className="bg-[#07070e]">No</option>
              <option value="unknown" className="bg-[#07070e]">Unknown</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Founder Notes */}
      <div>
        <label className={LABEL_STYLE}>Anything else we should know?</label>
        <textarea
          name="founder_notes"
          value={form.founder_notes}
          onChange={handleChange}
          rows={3}
          placeholder="Any unusual clauses, side letters, specific concerns, or context that might affect the analysis..."
          className={`${INPUT_STYLE} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl font-semibold text-white text-base transition-all duration-200
          bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500
          disabled:opacity-50 disabled:cursor-not-allowed
          shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-3">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Analyzing your deal...
          </span>
        ) : (
          "Decode This Deal →"
        )}
      </button>
    </form>
  );
}
