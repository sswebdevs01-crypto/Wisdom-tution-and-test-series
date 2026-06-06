import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Image as ImageIcon, Camera } from "lucide-react";
import { GALLERY_ITEMS } from "../data/wisdomData";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const activeImage = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section className="bg-white py-16 md:py-24" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-blue-900 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            <Camera className="h-3 w-3" /> Campus Snapshots
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Our Learning Ecosystem in Action
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-semibold">
            Catch glimpse of active teaching, Sunday proctored simulations, and personal math-breakdown desk times.
          </p>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="gallery-image-grid-row">
          {GALLERY_ITEMS.map((g, idx) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onClick={() => openLightbox(idx)}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-150 shadow-sm cursor-pointer group relative aspect-4/3 flex flex-col justify-between"
            >
              {/* Image box */}
              <div className="relative w-full h-[80%] overflow-hidden">
                <img
                  src={g.src}
                  alt={g.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover shimmer */}
                <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm shadow-md rounded-full p-3 text-blue-950 transform scale-90 group-hover:scale-100 transition-transform">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Descriptor strip */}
              <div className="p-4 bg-white text-left flex-1 border-t border-slate-50 flex flex-col justify-center">
                <h3 className="text-sm font-black text-blue-950 group-hover:text-amber-500 transition-colors">
                  {g.title}
                </h3>
                <p className="text-[11px] text-slate-500 font-semibold line-clamp-1 mt-0.5">
                  {g.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox pop up */}
        <AnimatePresence>
          {lightboxIndex !== null && activeImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
                id="lightbox-overlay"
              />

              {/* Zoom container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative z-10 w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
                id="lightbox-frame"
              >
                {/* Image */}
                <div className="bg-slate-950 max-h-[70vh] flex items-center justify-center overflow-hidden">
                  <img
                    src={activeImage.src}
                    alt={activeImage.title}
                    className="max-h-[70vh] w-auto max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 transition-colors cursor-pointer"
                  aria-label="Close photo preview"
                  id="close-lightbox-btn"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Captions */}
                <div className="p-6 text-left bg-white border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black tracking-widest text-amber-600 uppercase bg-amber-50 rounded-md px-2 py-0.5">
                      Wisdom Classroom
                    </span>
                    <h4 className="text-lg font-bold text-blue-950">{activeImage.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium">{activeImage.description}</p>
                  </div>
                  <button
                    onClick={closeLightbox}
                    className="bg-blue-950 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer shrink-0"
                  >
                    Back to Gallery
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
