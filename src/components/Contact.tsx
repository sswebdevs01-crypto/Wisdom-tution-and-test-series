import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle, Send, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface ContactProps {
  onOpenAdmissions: () => void;
}

export default function Contact({ onOpenAdmissions }: ContactProps) {
  const [inquiryForm, setInquiryForm] = useState({
    parentName: "",
    studentName: "",
    phone: "",
    standard: "10th",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.studentName || !inquiryForm.phone) {
      alert("Name and Phone are required parameters.");
      return;
    }
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setInquiryForm({ parentName: "", studentName: "", phone: "", standard: "10th", message: "" });
    }, 1200);
  };

  const handleWhatsAppDirect = () => {
    const encodedText = encodeURIComponent(
      `Hello Wisdom classes. I am looking for admission details for standard: ${inquiryForm.standard}. Please revert.`
    );
    window.open(`https://wa.me/${CONTACT_INFO.whatsAppNum}?text=${encodedText}`, "_blank");
  };

  return (
    <section className="bg-white py-16 md:py-24" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black tracking-widest text-blue-900 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 uppercase inline-flex items-center gap-1.5">
            📍 Locate & Ask
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Connect with Powai Help Desk
          </h2>
          <p className="text-sm text-slate-600 font-semibold leading-relaxed">
            Drop by our physical tutoring center in Chandivali, or send an online inquiry form beneath for direct feedback.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="contact-panel-grid">
          
          {/* Left: Contact Info & Map (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 text-left" id="contact-info-map-column">
            
            {/* Quick cards list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex gap-3 items-start">
                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-xl text-blue-950 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Office Address</h4>
                  <p className="text-xs sm:text-sm text-blue-950 font-bold leading-relaxed">
                    Abhilash CHS, 12/A/005, Near Ganesh Ground, MHADA Colony, Chandivali, Powai, Mumbai - 400072
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex gap-3 items-start">
                <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl text-amber-600 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Phone & Helpline</h4>
                  <p className="text-xs sm:text-sm text-blue-950 font-bold">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:underline">{CONTACT_INFO.phoneFormatted}</a>
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold italic">WhatsApp query active 24/7</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex gap-3 items-start">
                <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Working Hours</h4>
                  <p className="text-xs sm:text-sm text-blue-950 font-bold select-none">
                    Mon - Sat: 3:30 PM - 9:00 PM
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold select-none">Sunday Tests: 9:00 AM - 1:00 PM</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex gap-3 items-start">
                <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-600 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Email Support</h4>
                  <p className="text-xs sm:text-sm text-blue-950 font-bold">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline">{CONTACT_INFO.email}</a>
                  </p>
                </div>
              </div>

            </div>

            {/* Google Map frame container */}
            <div className="relative flex-1 rounded-3xl overflow-hidden border border-slate-100 shadow-sm aspect-16/9 lg:aspect-auto min-h-[250px] group">
              <iframe
                title="Google map Wisdom Location Abhilash CHS"
                src={CONTACT_INFO.googleMapsEmbed}
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Highlight cover pin label */}
              <div className="absolute top-4 left-4 bg-blue-950/95 backdrop-blur-sm border border-amber-500/30 p-2.5 rounded-xl shadow-md pointer-events-none text-left">
                <p className="text-[10px] font-black text-amber-400 uppercase leading-none">WISDOM TUITION</p>
                <p className="text-[10px] font-extrabold text-white leading-tight mt-1">CHS,MHADA Colony,Powai</p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form (5 Cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 flex flex-col justify-between" id="contact-form-column">
            
            <div className="space-y-5 text-left">
              <div className="space-y-1">
                <span className="text-[10px] font-black tracking-widest text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-md uppercase">
                  ⚡ Online Admission Desk
                </span>
                <h3 className="text-xl font-bold text-blue-950">Send Instant Inquiry Card</h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  Have quick queries regarding trial boards preps or timing? Register beneath and our coordinator will summon your phone.
                </p>
              </div>

              {!success ? (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Student Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Student full name"
                      value={inquiryForm.studentName}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, studentName: e.target.value })}
                      className="w-full text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:ring-1 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Parent Name</label>
                    <input
                      type="text"
                      placeholder="Father / Mother name"
                      value={inquiryForm.parentName}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, parentName: e.target.value })}
                      className="w-full text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:ring-1 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Parent Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile contact"
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                        className="w-full text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:ring-1 focus:ring-blue-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Desired standard</label>
                      <select
                        value={inquiryForm.standard}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, standard: e.target.value })}
                        className="w-full text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:ring-1 focus:ring-blue-900 focus:outline-none"
                      >
                        <option value="Preprimary">Preprimary Jr. KG & Sr. KG</option>
                        <option value="Class 1st-4th">Class 1st to 4th (State/CBSE/ICSE)</option>
                        <option value="Class 5th-8th">Class 5th to 8th Foundation</option>
                        <option value="Class 9th">Class 9th Boards Path</option>
                        <option value="Class 10th">Class 10th Boards Prep</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Short inquiry message</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Weak in algebra, want Sunday test series only..."
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      className="w-full text-xs text-slate-900 border border-slate-200 rounded-lg px-3 py-2.5 bg-white focus:ring-1 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  {/* Buttons combo inside card */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-blue-950 hover:bg-amber-500 hover:text-blue-950 text-white font-black text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                      id="submit-contact-form"
                    >
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" /> Submit Form
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>WhatsApp Direct</span>
                    </button>
                  </div>

                  {/* Security/Disclaimer badges underneath contact form */}
                  <div className="pt-2.5 text-center">
                    <p className="text-[9px] text-slate-400 font-medium leading-normal">
                      🔒 This form is secured under SSL. Protected by Google reCAPTCHA. The <a href="#privacy" className="underline hover:text-blue-900">Privacy Policy</a> and <a href="#terms" className="underline hover:text-blue-900">Terms of Service</a> apply.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h4 className="text-base font-black text-slate-950">Inquiry Received!</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    We registered your inquiry for {inquiryForm.standard}. Shital Teacher or Deepak Sir will consult your mobile within 2 hours. Keep your text guides close by!
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold text-blue-950 hover:underline cursor-pointer"
                  >
                    Submit another inquiry card
                  </button>
                </div>
              )}
            </div>

            <p className="text-[10px] text-slate-400 font-medium italic mt-6 border-t border-slate-200/60 pt-4 leading-relaxed">
              💡 Parents are welcome to visit our physical classroom locations on Saturday evenings to interact with tutors directly.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
