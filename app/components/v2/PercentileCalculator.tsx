"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type CategoryOption = {
  id: string;
  label: string;
  threshold: number;
};

const CATEGORIES: CategoryOption[] = [
  { id: "general_ews", label: "General / EWS (50th)", threshold: 50 },
  { id: "general_pwbd", label: "General PwBD (45th)", threshold: 45 },
  { id: "sc_st_obc", label: "SC / ST / OBC (40th)", threshold: 40 },
];

export default function PercentileCalculator() {
  const [rankInput, setRankInput] = useState("15000");
  const [totalInput, setTotalInput] = useState("220000");
  const [categoryId, setCategoryId] = useState<string>(CATEGORIES[0].id);
  const trackedRef = useRef(false);

  const trackOnce = () => {
    if (trackedRef.current) return;
    trackedRef.current = true;
    trackEvent("demo_interaction", { where: "neet_pg_percentile_calc" });
  };

  const rank = Number.parseInt(rankInput, 10);
  const total = Number.parseInt(totalInput, 10);
  const validNumbers =
    Number.isFinite(rank) &&
    Number.isFinite(total) &&
    rank >= 1 &&
    total >= 1 &&
    rank <= total;

  const selectedCategory =
    CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const rawPercentile = validNumbers ? ((total - rank + 1) / total) * 100 : 0;
  const percentile = Math.min(100, Math.max(0, rawPercentile));
  const formattedPercentile = percentile.toFixed(2);
  const qualifies = validNumbers && percentile >= selectedCategory.threshold;

  const validationMessage = !rankInput || !totalInput
    ? "Enter both your NEET PG rank and total candidates appeared."
    : !Number.isFinite(rank) || !Number.isFinite(total) || rank < 1 || total < 1
      ? "Rank and total candidates appeared must both be positive whole numbers."
      : rank > total
        ? "Your rank cannot be greater than the total candidates appeared."
        : null;

  return (
    <section
      aria-labelledby="neet-pg-percentile-calc-heading"
      className="my-6 rounded-2xl border-2 border-[#2e2e2e]/15 bg-[#fffaf5] p-5 md:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="neet-pg-percentile-calc-heading"
          className="!mt-0 text-lg font-bold text-[#2e2e2e]"
        >
          NEET PG Percentile Calculator
        </h3>
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#c94d20]">
          Official NBEMS Formula
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="neet-pg-rank"
            className="block text-sm font-semibold text-[#2e2e2e]"
          >
            Your NEET PG Rank
          </label>
          <input
            id="neet-pg-rank"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={rankInput}
            onChange={(e) => {
              setRankInput(e.target.value);
              trackOnce();
            }}
            placeholder="e.g. 15000"
            className="mt-1.5 w-full rounded-xl border-2 border-[#2e2e2e]/15 bg-white px-3.5 py-2.5 text-base font-semibold text-[#2e2e2e] outline-none transition-colors focus:border-[#eb602d]"
          />
        </div>

        <div>
          <label
            htmlFor="neet-pg-total"
            className="block text-sm font-semibold text-[#2e2e2e]"
          >
            Total Candidates Appeared
          </label>
          <input
            id="neet-pg-total"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={totalInput}
            onChange={(e) => {
              setTotalInput(e.target.value);
              trackOnce();
            }}
            placeholder="e.g. 220000"
            className="mt-1.5 w-full rounded-xl border-2 border-[#2e2e2e]/15 bg-white px-3.5 py-2.5 text-base font-semibold text-[#2e2e2e] outline-none transition-colors focus:border-[#eb602d]"
          />
        </div>

        <div>
          <label
            htmlFor="neet-pg-category"
            className="block text-sm font-semibold text-[#2e2e2e]"
          >
            Category
          </label>
          <select
            id="neet-pg-category"
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              trackOnce();
            }}
            className="mt-1.5 w-full rounded-xl border-2 border-[#2e2e2e]/15 bg-white px-3.5 py-2.5 text-base font-semibold text-[#2e2e2e] outline-none transition-colors focus:border-[#eb602d]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        aria-live="polite"
        className={`mt-5 rounded-xl border-2 p-4 ${
          validationMessage
            ? "border-[#2e2e2e]/15 bg-white"
            : qualifies
              ? "border-[#2f7a4f]/40 bg-[#e3f4ea]"
              : "border-[#c94d20]/40 bg-[#fde6e1]"
        }`}
      >
        {validationMessage ? (
          <p className="!my-0 text-sm font-semibold text-[#2e2e2e]/80">
            {validationMessage}
          </p>
        ) : (
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="!my-0 text-xs font-bold uppercase tracking-[0.12em] text-[#2e2e2e]/70">
                Estimated Percentile
              </p>
              <p className="!my-0 mt-0.5 text-2xl font-extrabold text-[#2e2e2e]">
                {formattedPercentile}
                <span className="ml-1 text-base font-bold text-[#2e2e2e]/75">
                  percentile
                </span>
              </p>
            </div>
            <div className="sm:text-right">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] ${
                  qualifies
                    ? "bg-[#2f7a4f] text-white"
                    : "bg-[#c94d20] text-white"
                }`}
              >
                {qualifies
                  ? `Meets ${selectedCategory.threshold}th qualifying percentile`
                  : `Below ${selectedCategory.threshold}th qualifying percentile`}
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="!mb-0 mt-3 text-xs leading-relaxed text-[#2e2e2e]/75">
        Calculated using the official NBEMS percentile formula. Qualifying
        percentile does not by itself guarantee a seat; check official NBEMS and
        MCC cut-offs.
      </p>
    </section>
  );
}
