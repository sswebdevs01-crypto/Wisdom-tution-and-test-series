import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Trophy, ArrowRight, Star, TrendingUp, ThumbsUp, Medal, ShieldAlert } from "lucide-react";
import { SUCCESS_STORIES, SSC_2026_TOPPERS } from "../data/wisdomData";

export default function Results() {
  const [selectedStoryIdx, setSelectedStoryIdx] = useState(0);
  const activeStory = SUCCESS_STORIES[selectedStoryIdx];

  const beforeStyle = { width: `${activeStory.beforePct}%` };
  const afterStyle = { width: `${activeStory.afterPct}%` };

  return (
    <section className="bg-white py-16 md:py-24 animate-fade-in" id="results">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-blue-900 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            <Trophy className="h-3 w-3 text-amber-500" /> Proven Outcomes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Before and After: Student Improvement Trace
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-semibold">
            Real trajectories we achieved since 2015. Over a decade of turning average grades into distinctions.
          </p>
        </div>

        {/* Results grid dashboard: Case Study interactive component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20" id="results-dashboard-container">
          
          {/* Left Column: Student Selector Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-left pl-1">
              Select Success Case Study:
            </p>
            <div className="space-y-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 gap-3 lg:gap-0 select-none">
              {SUCCESS_STORIES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStoryIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer whitespace-nowrap lg:whitespace-normal shrink-0 lg:shrink flex items-center justify-between gap-3 ${
                    selectedStoryIdx === idx
                      ? "bg-blue-950 border-blue-950 text-white shadow-md"
                      : "bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100/60"
                  }`}
                >
                  <div className="space-y-0.5">
                    <h4 className={`text-xs sm:text-sm font-black ${selectedStoryIdx === idx ? "text-amber-400" : "text-blue-950"}`}>
                      {s.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs font-semibold opacity-80">{s.className}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className={`text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full ${selectedStoryIdx === idx ? "bg-amber-400/20 text-amber-400" : "bg-emerald-50 text-emerald-700"}`}>
                      +{Math.round(s.afterPct - s.beforePct)}% Jump
                    </span>
                    <ArrowRight className="h-3 w-3 opacity-60 hidden sm:block" />
                  </div>
                </button>
              ))}
            </div>

            {/* Quick aggregate statistics */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-left space-y-4 shadow-inner mt-2">
              <h4 className="text-xs font-bold text-blue-950 uppercase tracking-wider">Average Improvement Trajectory</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                    <span>Average Math Jump</span>
                    <span className="text-emerald-600">+22.4% Score</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "85%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                    <span>Average Science Jump</span>
                    <span className="text-emerald-600">+19.8% Score</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "78%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: interactive Graph and Quote Card */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden" id="results-charts-card">
            
            <div className="space-y-6">
              {/* Header metrics */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-5">
                <div className="text-left space-y-0.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full uppercase">
                    🏆 WISDOM STAR STUDENT
                  </span>
                  <h3 className="text-2xl font-black text-blue-950">{activeStory.name}</h3>
                  <p className="text-xs text-slate-500 font-semibold">{activeStory.className}</p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Verified Board Result</p>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-600">{activeStory.afterPct}% Overall</p>
                  {activeStory.subjectScore && (
                    <span className="text-xs text-blue-950 font-bold bg-amber-400/20 px-2 py-0.5 rounded-md mt-1 inline-block">
                      {activeStory.subjectScore}
                    </span>
                  )}
                </div>
              </div>

              {/* Graphical representation (Comparison Bars Map) */}
              <div className="space-y-6 text-left py-2" id="results-custom-bar-charts">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-slate-400" /> Marks Comparison: Prelims vs Final Board
                </h4>
                
                {/* Before Bar Container */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold text-slate-500 mb-1">
                    <span>Prior Entrance Baseline / School Prelims</span>
                    <span>{activeStory.beforePct}%</span>
                  </div>
                  <div className="relative h-7 w-full bg-slate-200 rounded-xl overflow-hidden border border-slate-300/40">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={beforeStyle}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute inset-y-0 left-0 bg-slate-400 flex items-center pl-3"
                    >
                      <span className="text-white text-[11px] font-black">{activeStory.beforePct}%</span>
                    </motion.div>
                  </div>
                </div>

                {/* After Bar Container */}
                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-xs font-black text-blue-950 mb-1">
                    <span>Final Verified Board Score (After Wisdom Prep)</span>
                    <span className="text-emerald-600 font-black">{activeStory.afterPct}% ({activeStory.improvement})</span>
                  </div>
                  <div className="relative h-10 w-full bg-slate-200 rounded-xl overflow-hidden shadow-inner border border-amber-500/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={afterStyle}
                      transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-950 to-blue-900 border-r-4 border-amber-400 flex items-center justify-between px-3"
                    >
                      <span className="text-amber-400 text-xs font-black tracking-wide flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-400" /> Wisdom Result
                      </span>
                      <span className="text-white text-xs font-extrabold">{activeStory.afterPct}%</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Quote Area */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl text-left shadow-sm relative pt-6 mt-4">
                <span className="absolute -top-3.5 left-6 bg-blue-950 text-amber-400 rounded-xl p-2 font-black shadow-md text-xs tracking-wide">
                  PARENT & PUPIL FEEDBACK
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{activeStory.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-100">
                  <div className="h-5 w-5 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Verified Board Report Card on file with Shital Teacher</span>
                </div>
              </div>
            </div>

            {/* Quick action button */}
            <div className="text-xs text-slate-500 italic mt-6 text-center border-t border-slate-200/60 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="font-semibold">🏆 Our timed test mock series guarantees a progressive marks upgrade pathway.</span>
              <span className="text-blue-950 font-extrabold flex items-center gap-1 bg-amber-400/20 px-2.5 py-1 rounded-full not-italic uppercase text-[9px] tracking-wider shrink-0">
                <ThumbsUp className="h-3 w-3 text-blue-950 shrink-0" /> Verified Stars
              </span>
            </div>

          </div>

        </div>

        {/* BRAND NEW: TOPPERS HALL OF FAME TABLE */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-10 text-left" id="toppers-board-of-honour">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-6 mb-8">
            <div className="space-y-1">
              <span className="text-[10px] font-black tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md uppercase inline-block">
                🎖️ Board of Honour
              </span>
              <h3 className="text-2xl font-black text-blue-950">SSC 2026 TOPPERS</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Celebrating outstanding academic achievement by students of Wisdom Tuition and Test Series. 
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shrink-0 flex items-center gap-3 shadow-sm">
              <div className="p-2 bg-amber-50 border border-amber-100 text-amber-500 rounded-lg">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">HIGHEST SCORE</p>
                <p className="text-sm font-black text-blue-950 mt-1">86.60% (Tejas Saval)</p>
              </div>
            </div>
          </div>

          {/* Toppers Table layout */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-white font-black text-xs uppercase tracking-wider divide-x divide-slate-800">
                  <th className="py-4 px-5">Student Name</th>
                  <th className="py-4 px-5">High School Affiliation</th>
                  <th className="py-4 px-5 text-right">Verified Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm font-semibold text-slate-700">
                {SSC_2026_TOPPERS.map((topper, index) => {
                  const isTopThree = index < 3;
                  return (
                    <tr 
                      key={index} 
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isTopThree ? "bg-amber-400/5 font-bold" : ""
                      }`}
                    >
                      <td className="py-4 px-5 flex items-center gap-2.5">
                        <span className="w-6 h-6 flex items-center justify-center bg-blue-50 text-blue-950 border border-blue-100 text-[10px] font-black rounded-lg shrink-0">
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-blue-950 font-black">{topper.name}</p>
                          {isTopThree && (
                            <span className="text-[9px] bg-amber-100 border border-amber-200 text-amber-700 font-bold px-1.5 py-0.2 rounded mt-0.5 inline-block uppercase tracking-wider">
                              ⭐ Distinction Merit
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-slate-600">{topper.school}</td>
                      <td className="py-4 px-5 text-right font-black text-blue-950 text-sm sm:text-base">
                        {topper.percentage}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-2 text-slate-500 shrink-0">
            <Medal className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 leading-normal">
              Note: Results are directly compiled from original Maharashtra State Board and CBSE Board mark sheets certified by Shital Teacher.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
