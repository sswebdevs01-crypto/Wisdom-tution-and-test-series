import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import BackToTop from "./components/BackToTop";
import LeadPopup from "./components/LeadPopup";
import AdmissionFormModal from "./components/AdmissionFormModal";

export default function App() {
  const [isAdmissionsOpen, setIsAdmissionsOpen] = useState(false);
  const [admissionType, setAdmissionType] = useState<"enroll" | "demo">("demo");
  const [selectedCourseName, setSelectedCourseName] = useState<string>("");

  const handleAdmissionAction = (type: "enroll" | "demo", courseTitle?: string) => {
    setAdmissionType(type);
    setSelectedCourseName(courseTitle || "");
    setIsAdmissionsOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-amber-400 selection:text-blue-950 scroll-smooth">
      {/* Sticky Top Header Navigation */}
      <Navbar onOpenAdmissions={() => handleAdmissionAction("demo")} />

      {/* Main landing sections wrapper */}
      <main className="relative z-10 overflow-hidden">
        
        {/* Hero Banner Section with integrated Trust features */}
        <Hero onOpenAdmissions={handleAdmissionAction} />

        {/* Detailed history / founder pedagogy block */}
        <About onOpenAdmissions={() => handleAdmissionAction("demo")} />

        {/* Course cards track and complementary mock trial */}
        <Courses onOpenAdmissions={handleAdmissionAction} />

        {/* Small batches, Sunday reports, Doubt sessions features */}
        <WhyChooseUs />

        {/* Before-and-After improvement graphs and statistics dashboard */}
        <Results />

        {/* Verified Google Review Slider carousel */}
        <Testimonials />

        {/* Immersive lightbox-enabled snapshot layouts */}
        <Gallery />

        {/* Accordions categorized support lists */}
        <FAQ />

        {/* Maps panel and dynamic Online application desk */}
        <Contact onOpenAdmissions={() => handleAdmissionAction("demo")} />

      </main>

      {/* Corporate directories and credentials footer */}
      <Footer onOpenAdmissions={() => handleAdmissionAction("enroll")} />

      {/* Overlay Conversion Utilities */}
      <FloatingWhatsApp />
      <BackToTop />
      
      <LeadPopup onOpenAdmissions={() => handleAdmissionAction("demo")} />

      <AdmissionFormModal
        isOpen={isAdmissionsOpen}
        onClose={() => setIsAdmissionsOpen(false)}
        initialType={admissionType}
      />
    </div>
  );
}
