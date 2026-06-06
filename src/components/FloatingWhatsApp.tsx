import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareCode, Sparkles, X } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

export default function FloatingWhatsApp() {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show a small friendly tip after 6 seconds
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    const encodedText = encodeURIComponent(CONTACT_INFO.whatsAppMsg);
    const url = `https://wa.me/${CONTACT_INFO.whatsAppNum}?text=${encodedText}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3" id="floating-whatsapp-container">
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white text-slate-900 px-4 py-2.5 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 max-w-[260px] relative"
          >
            {/* Arrow */}
            <div className="absolute right-5 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-slate-100 rotate-45" />
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowPrompt(false);
              }}
              className="absolute -top-1.5 -left-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full p-0.5 transition-colors"
              aria-label="Dismiss message bubble"
            >
              <X className="h-3 w-3" />
            </button>

            <span className="bg-emerald-50 text-emerald-600 p-1 rounded-lg shrink-0">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="text-[11px] font-extrabold text-blue-950 uppercase tracking-wide">Quick Advisory</p>
              <p className="text-xs text-slate-600 font-medium">Free Demo Class Slots Available. Chat now!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl relative flex items-center justify-center transition-colors cursor-pointer group"
        aria-label="Inquire on WhatsApp"
        id="whatsapp-button"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping group-hover:hidden" />

        <svg className="h-7 w-7 fill-white" viewBox="0 0 24 24" id="whatsapp-svg">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.522 1.22 3.518l-.798 2.915 2.991-.784c.954.582 2.058.89 3.203.891 3.181 0 5.767-2.587 5.768-5.767 0-3.18-2.587-5.766-5.767-5.766h-.049zm3.435 8.163c-.15.424-.766.784-1.059.818-.288.031-.569.141-1.841-.365-1.631-.649-2.673-2.316-2.755-2.425-.082-.109-.667-.887-.667-1.692 0-.805.423-1.2.573-1.35.15-.15.3-.224.45-.224.113 0 .225.004.321.011.102.008.24.032.367.337.135.324.464 1.134.505 1.217.042.083.068.18.012.293-.056.113-.109.18-.217.307-.109.127-.225.21-.322.321s-.201.232-.086.43c.116.195.513.843 1.099 1.364.757.674 1.393.882 1.592.98.199.098.315.083.431-.052.116-.135.498-.58.631-.777.132-.196.266-.165.45-.098.184.068 1.164.549 1.363.649.199.1.33.15.379.233.048.083.048.48-.102.905zM12 2C6.482 2 2 6.482 2 12c0 1.762.457 3.417 1.258 4.869L2 22l5.311-1.393C8.687 21.378 10.285 22 12 22c5.518 0 10-4.482 10-10S17.518 2 12 2zm0 18c-1.579 0-3.056-.449-4.316-1.229l-.309-.187-3.197.838.852-3.111-.205-.327C4.053 14.887 3.5 13.504 3.5 12 3.5 7.31 7.31 3.5 12 3.5 16.69 3.5 20.5 7.31 20.5 12S16.69 20.5 12 20.5z" />
        </svg>
      </motion.button>
    </div>
  );
}
