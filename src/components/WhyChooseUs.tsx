import { motion } from "motion/react";
import { Users, Award, BarChart3, MessageCircleQuestion, TrendingUp, BellRing, ChevronUp, Compass, Languages } from "lucide-react";
import { WHY_CHOOSE_US } from "../data/wisdomData";

export default function WhyChooseUs() {
  
  // Icon mapper
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case "Users":
        return <Users className="h-6 w-6 text-blue-950" />;
      case "Award":
        return <Award className="h-6 w-6 text-amber-600" />;
      case "BarChart3":
        return <BarChart3 className="h-6 w-6 text-emerald-600" />;
      case "MessageCircleQuestion":
        return <MessageCircleQuestion className="h-6 w-6 text-blue-900" />;
      case "TrendingUp":
        return <TrendingUp className="h-6 w-6 text-rose-600" />;
      case "BellRing":
        return <BellRing className="h-6 w-6 text-amber-500" />;
      case "Compass":
        return <Compass className="h-6 w-6 text-indigo-600" />;
      case "Languages":
        return <Languages className="h-6 w-6 text-teal-600" />;
      default:
        return <ChevronUp className="h-6 w-6" />;
    }
  };

  const borderThemes = [
    "hover:border-blue-500/20",
    "hover:border-amber-500/20",
    "hover:border-emerald-500/20",
    "hover:border-blue-500/20",
    "hover:border-rose-500/20",
    "hover:border-amber-500/20"
  ];

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-amber-600 bg-amber-50 border border-amber-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            💯 Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Designed for Better Clarity, Confidence, & Scores
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-semibold">
            We avoid modern multi-million student tech platforms to deliver actual personal care where students learn directly from seasoned teachers.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-choose-us-grid">
          {WHY_CHOOSE_US.map((f, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4 text-left group ${borderThemes[idx % 6]}`}
              >
                {/* Icon wrapper */}
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl shrink-0 group-hover:scale-105 transition-transform">
                  {getFeatureIcon(f.iconName)}
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-blue-950 group-hover:text-amber-600 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Informative visual stat callout */}
        <div className="mt-16 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center justify-between text-left shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="text-sm font-black text-blue-950 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block" /> Real-time Syllabus Mapping
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Our teachers track local school exam timetables (including Hiranandani Foundation School, SM Shetty, and other Powai schools) so our mock classes are perfectly synced with school syllabus structures.
            </p>
          </div>
          <div className="text-xs font-black text-amber-600 py-2.5 px-4 bg-amber-50 border border-amber-150 rounded-xl shrink-0">
            ⏰ Syllabus Sync Complete
          </div>
        </div>

      </div>
    </section>
  );
}
