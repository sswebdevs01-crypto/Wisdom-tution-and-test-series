import { motion } from "motion/react";
import { Star, Flame, CalendarCheck, ShieldCheck, Users, RefreshCw, Trophy } from "lucide-react";
import { CONTACT_INFO, INST_STATS } from "../data/wisdomData";

interface HeroProps {
  onOpenAdmissions: (type: "enroll" | "demo") => void;
}

export default function Hero({ onOpenAdmissions }: HeroProps) {
  const trustFactors = [
    { label: "4.8★ Google Rating", desc: "Top Tutoring Powai", icon: Star, color: "text-amber-500" },
    { label: "16+ Verified Reviews", desc: "Trusted by Parents", icon: ShieldCheck, color: "text-emerald-500" },
    { label: "Experienced Faculty", desc: "Board-Prep Veterans", icon: Trophy, color: "text-amber-400" },
    { label: "Personalized Attention", desc: "Max 15 Batch Size", icon: Users, color: "text-blue-400" },
    { label: "Regular Test Series", desc: "Strict Mock Standards", icon: CalendarCheck, color: "text-purple-400" },
    { label: "Progress Tracking", desc: "Weekly WhatsApp Sync", icon: RefreshCw, color: "text-cyan-400" }
  ];

  return (
    <section className="relative bg-blue-950 text-white overflow-hidden pt-28 pb-16 md:py-32" id="home">
      {/* Background radial overlays */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-blue-950 to-blue-950 z-0 pointer-events-none" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute top-48 right-0 w-80 h-80 bg-blue-800/10 rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
            
            {/* Google Rating badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-900/40 border border-amber-500/30 rounded-full px-3 py-1.5"
            >
              <div className="flex h-4 items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-amber-400 whitespace-nowrap">4.8★ Rating</span>
              <span className="text-xs text-slate-300">({INST_STATS.reviewCount} Verified Google Reviews)</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
                id="hero-headline"
              >
                Building Strong <span className="text-amber-400 block sm:inline">Academic Foundations</span> for Future Success
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-medium"
                id="hero-subheadline"
              >
                Expert Tuition & Test Series for School Students with Personalized Learning and Proven Results. Located in Chandivali, Powai, Mumbai.
              </motion.p>
            </div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
              id="hero-buttons-container"
            >
              <button
                onClick={() => onOpenAdmissions("enroll")}
                className="bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-amber-500/20 text-center transition-all cursor-pointer text-sm sm:text-base tracking-wide flex items-center justify-center gap-2"
                id="hero-enroll-btn"
              >
                Enroll Now
              </button>
              
              <button
                onClick={() => onOpenAdmissions("demo")}
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-center transition-all cursor-pointer text-sm sm:text-base flex items-center justify-center gap-2"
                id="hero-demo-btn"
              >
                <Flame className="h-4 w-4 text-amber-400 animate-pulse" /> Book Free Demo Class
              </button>
            </motion.div>

            {/* Quick trust metrics line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 font-medium border-t border-slate-800 pt-6"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-amber-400 font-extrabold text-base">Max 15</span> Student Batch
              </div>
              <div className="h-4 w-px bg-slate-800 hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <span className="text-amber-400 font-extrabold text-base">CBSE & SSC</span> Focused Coaching
              </div>
              <div className="h-4 w-px bg-slate-800 hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <span className="text-amber-400 font-extrabold text-base">Weekly</span> Assessments
              </div>
            </motion.div>

          </div>

          {/* Right Column: High Fidelity Classroom Image & Gold Accent Decors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-image-column"
          >
            {/* Elegant double gold borders around primary coaching photo */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900 aspect-4/3 group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdV6YoLaGV44NDCDD0SMB_AHEWf2rR43hD7DE6bMhSzer1wHegEFfiCIVNpKM0WFgNQI_829j2ntk-4qLhchIryXBrtMsBs7NiwYhxE-2QSjp2dexUIg8Dz_0j3ZDVbXCIiih3X7vvZGUnzkEAOzFtrfaFOdW6elN4telUEeZLiw-Mm0_kQ3MY7_YooQ7cbvyQcN3UUDpfrGVwxw0EvYR1ofHofhSwtQxwCOWeDoDNwR6MQvYyOGSTma1-WseZti6BwbtVwRqVDfI"
                alt="Students interactive discussion session at Wisdom Tuition"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Gold light sheen overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating micro notification */}
              <div className="absolute bottom-4 left-4 right-4 bg-blue-950/90 backdrop-blur-md border border-amber-500/30 p-3 rounded-xl flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-bold text-slate-100 uppercase tracking-wider">Concept Study Batch</span>
                </div>
                <span className="text-xs text-amber-400 font-extrabold text-right">Powai Center</span>
              </div>
            </div>

            {/* Abstract gold decorative layout elements */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-4 border-l-4 border-amber-500 rounded-tl-lg pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-4 border-r-4 border-amber-500 rounded-br-lg pointer-events-none" />

            {/* Achievement Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-amber-500 border-2 border-blue-950 text-blue-950 font-black px-4 py-3 rounded-full shadow-2xl flex flex-col items-center justify-center transform rotate-12"
            >
              <span className="text-xs font-bold select-none leading-none">ANNUAL</span>
              <span className="text-sm font-black tracking-wide leading-none select-none">98.5%</span>
              <span className="text-[9px] font-bold tracking-tight select-none leading-none">PASS RATE</span>
            </motion.div>
          </motion.div>

        </div>

        {/* trust factor ribbon */}
        <div className="mt-16 md:mt-24 border-t border-b border-slate-800 py-8" id="trust">
          <div className="text-center mb-6">
            <h3 className="text-xs font-bold tracking-widest text-amber-500 uppercase">Trusted Academic Pillars</h3>
            <p className="text-sm text-slate-400 mt-1">Why Powai parents recommend Wisdom Tuition over standard coaching classes</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 md:gap-4 text-center">
            {trustFactors.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="flex flex-col items-center justify-center p-2 rounded-xl transition-all hover:bg-blue-900/20">
                  <div className={`p-2 bg-blue-900/40 rounded-lg mb-2.5 ${f.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-black text-slate-50">{f.label}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
