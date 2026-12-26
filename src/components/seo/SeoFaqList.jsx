"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function SeoFaqList({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-[#fc7511]/40 shadow-[0_6px_20px_rgba(252,117,17,0.08)]"
                : "border-slate-200 hover:border-[#fc7511]/30"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
              className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug">
                {faq.question}
              </span>
              <span
                className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 ${
                  isOpen
                    ? "bg-[#fc7511] text-white rotate-180"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
