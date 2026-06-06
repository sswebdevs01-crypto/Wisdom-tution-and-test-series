import { motion } from "motion/react";
import { BookOpen, GraduationCap, Compass, Binary, Beaker, Languages, FileSpreadsheet, Check, HelpCircle, Sparkles } from "lucide-react";
import { COURSES } from "../data/wisdomData";
import { Course } from "../types";

interface CoursesProps {
  onOpenAdmissions: (type: "enroll" | "demo", courseTitle?: string) => void;
}

export default function Courses({ onOpenAdmissions }: CoursesProps) {
  
  // Icon resolution helper map
  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="h-6 w-6 text-blue-900" />;
      case "GraduationCap":
        return <GraduationCap className="h-6 w-6 text-amber-600" />;
      case "Compass":
        return <Compass className="h-6 w-6 text-blue-950" />;
      case "Binary":
        return <Binary className="h-6 w-6 text-amber-600" />;
      case "Beaker":
        return <Beaker className="h-6 w-6 text-teal-600" />;
      case "Languages":
        return <Languages className="h-6 w-6 text-indigo-600" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="h-6 w-6 text-red-600" />;
      default:
        return <HelpCircle className="h-6 w-6 text-slate-700" />;
    }
  };

  const getBadgeStyle = (id: string) => {
    if (id === "ssc-cbse-9-10" || id === "rankers-test-special") {
      return "bg-red-50 text-red-600 border-red-100";
    }
    return "bg-amber-50 text-amber-700 border-amber-100";
  };

  return (
    <section className="bg-white py-16 md:py-24" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-blue-900 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            <GraduationCap className="h-3 w-3" /> Academic Programs
          </span>
          <h2 className="text-4xl font-extrabold text-blue-950 tracking-tight">
            Tailored Tuitions and Proctored Test Series
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-semibold">
            Select a tailored classroom path to match school targets, strengthen concepts, and prepare for boards.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="courses-grid">
          {COURSES.map((course: Course, idx: number) => {
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx % 3 * 0.1 }}
                className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
              >
                {/* Visual Highlight Band */}
                <div className="h-1.5 bg-gradient-to-r from-blue-900 to-amber-500 opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="p-6 sm:p-8 flex-1 space-y-5">
                  {/* Icon & Targets Row */}
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl group-hover:scale-110 transition-transform">
                      {getCourseIcon(course.iconName)}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100/80 px-2.5 py-1 rounded-full">
                      {course.targets}
                    </span>
                  </div>

                  {/* Header content */}
                  <div className="space-y-1.5">
                    {course.badge && (
                      <span className={`text-[10px] sm:text-xs font-bold border rounded-full px-2 py-0.5 ${getBadgeStyle(course.id)}`}>
                        {course.badge}
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-blue-950 block pt-1.5 leading-tight group-hover:text-amber-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Checklist of features */}
                  <div className="pt-3 border-t border-slate-50 space-y-2.5">
                    {course.features.map((feat: string, fIdx: number) => (
                      <div key={fIdx} className="flex gap-2 items-start text-left text-xs text-slate-600">
                        <span className="bg-amber-50 text-amber-600 rounded-full p-0.5 shrink-0 mt-0.5">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="leading-relaxed font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex gap-2">
                  <button
                    onClick={() => onOpenAdmissions("demo", course.title)}
                    className="flex-1 text-center bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50 font-bold text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Book Free Trial
                  </button>
                  <button
                    onClick={() => onOpenAdmissions("enroll", course.title)}
                    className="flex-1 text-center bg-blue-950 hover:bg-amber-500 hover:text-blue-950 text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer"
                  >
                    Enroll Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Test Series CTA Promo card */}
        <div className="mt-16 bg-gradient-to-r from-blue-950 to-blue-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6" id="mock-promo">
          <div className="text-left space-y-2 max-w-xl">
            <span className="text-[10px] font-black tracking-widest text-amber-400 uppercase bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              BOARD MOCKS IN ACTION
            </span>
            <h3 className="text-2xl font-black">Want to test basic readiness first?</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              We offer a complimentary 1-hour offline diagnostic assessment to identify exact syllabus blind spots. Deepak Sir evaluates the test face-to-face with the parent and student.
            </p>
          </div>
          <button
            onClick={() => onOpenAdmissions("demo", "Complimentary 1-hour diagnostic evaluation")}
            className="bg-amber-500 hover:bg-amber-600 text-blue-950 font-extrabold text-xs sm:text-sm px-6 py-4 rounded-xl shadow-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
            id="book-evaluation-btn"
          >
            <Sparkles className="h-4 w-4" /> Book Complimentary Evaluation
          </button>
        </div>

      </div>
    </section>
  );
}
