import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, Sparkles, MessageCircleQuestion } from "lucide-react";
import { FAQ_ITEMS } from "../data/wisdomData";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Admissions", "Classes", "Test Series", "Fees"];

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const filteredFAQ = selectedCategory === "All"
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter((f) => f.category === selectedCategory);

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            <MessageCircleQuestion className="h-4.5 w-4.5" /> Client Advisory FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Queries Answered & Clarified
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-semibold">
            All details on student evaluation, school syllabi alignment, fees schedules, and classroom rules.
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 select-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenId(null);
              }}
              className={`text-xs font-bold px-4 py-2 rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-950 text-white border-blue-950 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions List */}
        <div className="space-y-4 text-left" id="faq-accordions-deck">
          {filteredFAQ.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full py-5 px-6 flex items-center justify-between gap-4 text-left focus:outline-none cursor-pointer"
                  id={`faq-btn-${faq.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-slate-50 text-slate-400 p-1.5 rounded-lg shrink-0">
                      <HelpCircle className="h-4 w-4 text-blue-900" />
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-blue-950 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="text-slate-400 shrink-0"
                  >
                    <ChevronDown className="h-5 w-5 text-amber-500" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-50/60 leading-relaxed font-semibold">
                        <p>{faq.answer}</p>
                        
                        <div className="mt-3 flex items-center gap-1.5 text-[10px] text-amber-600 uppercase tracking-wider font-extrabold">
                          <Sparkles className="h-3.5 w-3.5" /> Category: {faq.category}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Catch-all contact query line */}
        <div className="mt-12 text-center text-xs sm:text-sm text-slate-500">
          Have an outlier question? Direct message us on{" "}
          <a
            href="https://wa.me/919773557183"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-500 font-bold hover:underline inline-flex items-center gap-1"
          >
            WhatsApp live Support
          </a>{" "}
          or ring the Powai help desk lines directly.
        </div>

      </div>
    </section>
  );
}
