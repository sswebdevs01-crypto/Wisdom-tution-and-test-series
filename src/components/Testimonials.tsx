import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote, CheckCircle2 } from "lucide-react";
import { TESTIMONIALS, INST_STATS } from "../data/wisdomData";

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[currentIdx];

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 border-b border-slate-200 pb-10">
          <div className="lg:col-span-8 text-left space-y-3">
            <span className="text-xs font-black tracking-widest text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
              <MessageSquare className="h-3 w-3" /> Testimonials & Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              What Powai Parents & Board Students Speak
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              We focus on premium education, consistent evaluation, and extreme transparency. Read how we build lifelong student confidence.
            </p>
          </div>

          {/* Large Google Card Metric */}
          <div className="lg:col-span-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center relative justify-self-center lg:justify-self-end w-full max-w-sm">
            {/* SVG custom Google Logo */}
            <div className="flex items-center gap-2 mb-2">
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-blue-950 font-black text-xs tracking-wider">Google rating</span>
            </div>
            
            <p className="text-4xl font-black text-blue-950 tracking-tight">4.8★</p>
            
            <div className="flex h-4 items-center my-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-xs font-bold text-slate-500">Based on {INST_STATS.reviewCount} Online verified client reviews</p>
          </div>
        </div>

        {/* Carousel slide design */}
        <div className="relative max-w-4xl mx-auto bg-white border border-slate-100 rounded-3xl shadow-md p-6 sm:p-10 text-left" id="testimonials-carousel">
          
          {/* Accent quotes icon */}
          <div className="absolute top-6 right-8 text-slate-100 hidden sm:block">
            <Quote className="h-28 w-28 -scale-x-100 select-none opacity-40 text-slate-100" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-between relative z-10 space-y-6">
            
            {/* Upper Content */}
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed italic pr-0 sm:pr-8">
                &ldquo;{activeTestimonial.text}&rdquo;
              </blockquote>
            </div>

            {/* Author details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-amber-500/20 text-blue-950 rounded-full flex items-center justify-center font-black text-sm border border-amber-500/20">
                  {activeTestimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-black text-blue-950">{activeTestimonial.name}</h4>
                  <p className="text-xs text-slate-500 font-semibold">{activeTestimonial.role}</p>
                </div>
              </div>

              {/* Verified Ribbon and date */}
              <div className="flex items-center gap-2 text-xs">
                <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full text-[10px] uppercase">
                  <CheckCircle2 className="h-3 w-3" /> {activeTestimonial.source}
                </span>
                <span className="text-slate-400 font-semibold">{activeTestimonial.date}</span>
              </div>
            </div>

          </div>

          {/* Slider control arrows */}
          <div className="absolute -bottom-6 left-0 right-0 flex items-center justify-center gap-4 z-20">
            <button
              onClick={prevSlide}
              className="bg-white border border-slate-200 text-slate-700 hover:text-blue-950 hover:bg-slate-50 p-2.5 rounded-full shadow-md transition-all cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-xs text-slate-500 font-bold bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-sm">
              {currentIdx + 1} / {TESTIMONIALS.length}
            </div>
            <button
              onClick={nextSlide}
              className="bg-white border border-slate-200 text-slate-700 hover:text-blue-950 hover:bg-slate-50 p-2.5 rounded-full shadow-md transition-all cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
