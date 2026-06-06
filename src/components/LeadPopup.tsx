import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, PhoneCall, Gift } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface LeadPopupProps {
  onOpenAdmissions: () => void;
}

export default function LeadPopup({ onOpenAdmissions }: LeadPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Check if user already dismissed or submitted the popup in current session
    const isDismissed = sessionStorage.getItem("wisdom_lead_popup_dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 7000); // Trigger after 7 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("wisdom_lead_popup_dismissed", "true");
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput || phoneInput.length < 8) {
      alert("Please enter a valid mobile number.");
      return;
    }
    // Simulate API lead entry
    setIsSubmitted(true);
    sessionStorage.setItem("wisdom_lead_popup_dismissed", "true");
    setTimeout(() => {
      setIsVisible(false);
    }, 2500);
  };

  const handleSpecialCTA = () => {
    handleDismiss();
    onOpenAdmissions();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-96 z-40" id="lead-banner-popup">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            className="bg-slate-900 border border-slate-800 text-white p-6 rounded-2xl shadow-2xl relative overflow-hidden"
          >
            {/* Background glowing amber spot */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />

            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 transition-colors"
              aria-label="Dismiss offer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {!isSubmitted ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-500/20 text-amber-400 p-1.5 rounded-lg text-xs">
                    <Gift className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] uppercase tracking-wider font-extrabold text-amber-500">Limited-Time Offer</span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-slate-50 flex items-center gap-1.5">
                    Reserve 1 Free Counseling Slot <Sparkles className="h-4 w-4 text-amber-400 shrink-0" />
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Small batches only (15 per standard). Book 2 days of free demo class + get high-impact geometry formula sheet free!
                  </p>
                </div>

                <form onSubmit={handleSubmitLead} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      required
                      placeholder="Enter parent mobile number"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg text-xs py-2.5 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                    />
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      Call Me
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">
                    💡 Deepak Sir will consult with you on standard curriculum.
                  </p>
                </form>

                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <button
                    onClick={handleSpecialCTA}
                    className="text-amber-400 hover:text-amber-300 font-semibold underline text-left cursor-pointer"
                  >
                    Apply for Admission Now &rarr;
                  </button>
                  <span className="text-slate-500 text-[10px]">Only 4 slots left</span>
                </div>
              </div>
            ) : (
              <div className="py-4 text-center space-y-3">
                <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-100">Inquiry registered successfully!</h4>
                <p className="text-xs text-slate-300">
                  Deepak Sir will ring your phone at <strong className="text-amber-400">{phoneInput}</strong> inside 2 hours. Keep your studies ready!
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
