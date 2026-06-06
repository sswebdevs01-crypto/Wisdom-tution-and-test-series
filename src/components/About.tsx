import React from "react";
import { motion } from "motion/react";
import { Sparkles, Trophy, ShieldCheck, HeartHandshake, Eye, BookOpen, GraduationCap, Award } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface AboutProps {
  onOpenAdmissions: () => void;
}

export default function About({ onOpenAdmissions }: AboutProps) {
  const missions = [
    {
      id: 1,
      title: "Develop Lifelong Thinkers",
      text: "To nurture students into critical thinkers, problem-solvers, and active achievers — fully ready to excel in school, board series, and academic careers beyond.",
      icon: Trophy,
      bgColor: "bg-blue-50 text-blue-900 border-blue-100"
    },
    {
      id: 2,
      title: "Democratize Quality Education",
      text: "To make premier result-oriented coaching and proctored test mock series accessible and highly affordable to families of all socio-economic backgrounds, rooted in over a decade of dedication.",
      icon: HeartHandshake,
      bgColor: "bg-amber-50 text-amber-700 border-amber-100"
    },
    {
      id: 3,
      title: "Empower with Academic Rigor",
      text: "To empower every student, regardless of prior baseline, with consistent concept drills, interactive presentations, and rigorous weekly diagnosis to ensure optimal board percentile climbs.",
      icon: ShieldCheck,
      bgColor: "bg-emerald-50 text-emerald-700 border-emerald-100"
    },
    {
      id: 4,
      title: "Inculcate a Safe & Focused Space",
      text: "To foster a nurturing learning environment where experienced educators make top-tier training safe (with CCTV surveillance), focus-centric (with full AC), and affordable for every aspiring mind.",
      icon: Eye,
      bgColor: "bg-indigo-50 text-indigo-700 border-indigo-100"
    }
  ];

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER: Methodology & Culture */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-blue-900 bg-blue-50 border border-blue-150 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            🌟 Welcome to Wisdom
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            We don’t just teach — <span className="text-amber-500">we ignite curiosity</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-semibold">
            Located in Chandivali, Mumbai, we have been shaping young minds since {CONTACT_INFO.since}, assisting students from Jr. KG to Class 10 discover the true joy of conceptual learning.
          </p>
        </div>

        {/* FOUNDER BLOCK & STORY (Two Column layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-sm" id="founder-story-container">
          
          {/* Left Column: Biography Details with elegant badge and quote */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
                👩‍🏫 Founder & Educator Profile
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight">
                Shital Hemakant Sarmalkar <span className="text-sm font-bold text-slate-500 block sm:inline sm:ml-2">(Shital Teacher)</span>
              </h3>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                <span>Over 15 Years of Classroom Excellence</span> • <span>SSC, CBSE & ICSE Mentor</span>
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              <p>
                Wisdom grew from a simple, powerful idea by Shital Teacher: education should be clear, creative, and confidence-building. Shital holds a <strong className="text-blue-950">Bachelor of Commerce (B. Com)</strong> coupled with a specialized professional certification in <strong className="text-blue-950">Early Childhood Care and Education (ECCEd)</strong>.
              </p>
              <p>
                Her unique developmental background allows her to balance structured, high-stakes boards academic coaching (STATE, CBSE, ICSE) with highly creative, child-centric teaching methods. By blend traditional rigorous step-wise homework assessments with digital screens, interactive reviews and active illustrations, she ensures students learn not just to clear examinations, but for life.
              </p>
              <p className="border-l-4 border-amber-500 pl-4 py-1 italic bg-amber-50/50 rounded-r-lg text-slate-700 font-bold">
                &ldquo;Our staff includes highly qualified and experienced subject tutors who are thoroughly expert in Maharashtra STATE board, CBSE, and ICSE patterns, especially advanced PCMB classes.&rdquo;
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onOpenAdmissions}
                className="bg-blue-950 hover:bg-amber-500 hover:text-blue-950 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all shadow-sm cursor-pointer inline-flex items-center gap-2"
              >
                Schedule Consultation with Shital Teacher &rarr;
              </button>
              <a 
                href={`tel:${CONTACT_INFO.phone}`}
                className="bg-slate-50 hover:bg-slate-100 text-blue-950 border border-slate-200 font-bold text-xs px-4 py-3.5 rounded-xl transition-colors text-center"
              >
                Call: {CONTACT_INFO.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Visual Callouts, Academic Trust Indicators */}
          <div className="lg:col-span-5 space-y-4" id="founder-creds-box">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-150 space-y-4 text-left">
              <h4 className="text-xs font-black text-blue-950 uppercase tracking-widest border-b border-slate-200 pb-2">
                Staff & Educator Guidelines
              </h4>
              <ul className="space-y-3.5">
                <li className="flex items-start gap-2.5 text-xs text-slate-600">
                  <div className="p-1 bg-amber-500 text-blue-950 rounded-md shrink-0">
                    <BookOpen className="h-3 w-3" />
                  </div>
                  <div>
                    <strong className="text-blue-950 block">ECCEd & B.Com Guided</strong>
                    Unique blend of childhood brain mapping & strict logical study tracking.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-slate-600">
                  <div className="p-1 bg-blue-950 text-white rounded-md shrink-0">
                    <GraduationCap className="h-3 w-3" />
                  </div>
                  <div>
                    <strong className="text-blue-950 block">STATE, CBSE, ICSE Specialization</strong>
                    Faculty expert in specific marking matrices, board keys & step-wise scoring.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-slate-600">
                  <div className="p-1 bg-emerald-500 text-white rounded-md shrink-0">
                    <Award className="h-3 w-3" />
                  </div>
                  <div>
                    <strong className="text-blue-950 block">Subject-Matter Experts Only</strong>
                    Never single all-subject teachers. Each core program is assigned to a certified specialist.
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl text-left">
              <p className="text-[10px] uppercase font-black tracking-widest text-emerald-800 leading-none">TRUST INDICATOR</p>
              <p className="text-xs font-bold text-emerald-950 leading-normal mt-1.5">
                🔒 Safe AC Classroom environment under continuous CCTV surveillance. Continuous tutoring quality analysis.
              </p>
            </div>
          </div>

        </div>

        {/* FOUR PILLARS MISSION STATEMENTS */}
        <div className="space-y-8">
          <div className="text-left max-w-xl">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-600">
              🎯 Our Core Pillars
            </span>
            <h3 className="text-2xl font-extrabold text-blue-950 mt-1">Our Guiding Mission Statements</h3>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1.5 leading-relaxed">
              Every daily task, lesson worksheet, and Sunday evaluation written at Wisdom Tuition is aligned with our four ultimate missions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="mission-grid">
            {missions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-start gap-4 text-left"
                >
                  <div className={`p-3 rounded-xl border shrink-0 ${item.bgColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-black text-blue-950 flex items-center gap-1.5">
                      <span className="text-xs text-slate-400 font-mono">0{item.id}.</span> {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="mt-16 md:mt-20 bg-blue-950 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden" id="about-highlights-row">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-400">{CONTACT_INFO.since}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mt-1">Founding Year</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-400">Class Jr KG-10</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mt-1">Grades Served</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-400">15+ Yrs</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mt-1">Teacher Pedagogy</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-400">English/Hin/Mar</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mt-1">Multi-lingual Notes</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
