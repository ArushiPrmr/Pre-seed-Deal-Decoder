export interface DealInput {
  company_stage: string;
  sector: string;
  geography: string;
  raise_amount: string;
  instrument: string;
  valuation_cap: string;
  discount_rate: string;
  mfn_clause: string;
  pro_rata_rights: string;
  interest_rate: string;
  maturity_date: string;
  board_seat: string;
  information_rights: string;
  investor_type: string;
  founder_notes: string;
}

export type Verdict = "founder_favorable" | "fair" | "investor_favorable" | "red_flag" | "not_applicable";
export type DealScore = "founder_favorable" | "fair" | "investor_favorable" | "seek_advice";
export type BenchmarkVerdict = "below_market" | "at_market" | "above_market" | "not_applicable";
export type Priority = "high" | "medium" | "low";

export interface TermAnalysis {
  term: string;
  verdict: Verdict;
  plain_english: string;
  assessment: string;
}

export interface NegotiationLever {
  lever: string;
  priority: Priority;
  what_to_ask_for: string;
  why_it_matters: string;
  how_to_frame_it: string;
}

export interface DealAnalysis {
  deal_summary: {
    one_line: string;
    instrument_explained: string;
    effective_ownership_sold: string;
  };
  benchmark: {
    valuation_cap_verdict: BenchmarkVerdict;
    valuation_cap_context: string;
    discount_rate_verdict: BenchmarkVerdict;
    discount_rate_context: string;
    raise_size_verdict: "small" | "typical" | "large";
    raise_size_context: string;
  };
  dilution_model: {
    estimated_series_a_dilution: string;
    dilution_explanation: string;
    cumulative_dilution_warning: string;
  };
  term_analysis: TermAnalysis[];
  red_flags: string[];
  negotiation_levers: NegotiationLever[];
  deal_score: {
    score: DealScore;
    score_rationale: string;
    bottom_line: string;
  };
  disclaimer: string;
}
