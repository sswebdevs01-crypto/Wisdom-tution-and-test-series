import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, GraduationCap, Phone, Clock, FileCheck } from "lucide-react";
import { CONTACT_INFO } from "../data/wisdomData";

interface AdmissionFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: "enroll" | "demo";
}

export default function AdmissionFormModal({ isOpen, onClose, initialType = "demo" }: AdmissionFormProps) {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "10th",
    school: "",
    courseType: initialType === "demo" ? "Free Demo Class" : "Regular Enrollment",
    preferredTime: "Evening Batch (4:00 PM - 6:00 PM)",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) {
      alert("Please provide at least Student Name and Phone Number.");
      return;
    }
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      grade: "10th",
      school: "",
      courseType: "Free Demo Class",
      preferredTime: "Evening Batch (4:00 PM - 6:00 PM)",
      message: ""
    });
    setIsSubmitted(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Pre-filled booking URL for direct whatsapp integration if they prefer
  const buildWhatsAppFallback = () => {
    const text = `Hi Wisdom classes, I just submitted/would like to submit my demo inquiry form. %0AStudent Name: ${formData.studentName}%0AStandard: ${formData.grade}%0AContact: ${formData.phone}%0AInquiry: ${formData.courseType}`;
    return `https://wa.me/${CONTACT_INFO.whatsAppNum}?text=${text}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            id="modal-overlay"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            id="admission-modal-content"
          >
            {/* Header decoration band */}
            <div className="h-2 bg-gradient-to-r from-blue-900 via-amber-500 to-blue-900" />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSubmitted ? (
              <div className="p-6 md:p-8">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full mb-2">
                    <GraduationCap className="h-3.5 w-3.5" /> Direct Admissions Open for 2026-27
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950">
                    {initialType === "enroll" ? "Enrollment Application" : "Book a Free Demo"}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Fill the form beneath and our program coordinator Deepak Sir will call you back within 2 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Parent Name</label>
                      <input
                        type="text"
                        placeholder="Mr. Doe"
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Mobile *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Class / Standard *</label>
                      <select
                        value={formData.grade}
                        onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      >
                        <option value="Preprimary">Preprimary (Jr. KG & Sr. KG)</option>
                        <option value="Class 1st-4th">Class 1st to 4th (State/CBSE/ICSE)</option>
                        <option value="Class 5th-8th">Class 5th to 8th Foundation</option>
                        <option value="Class 9th">Class 9th Board prep (CBSE / State)</option>
                        <option value="Class 10th">Class 10th Boards prep (CBSE / State / ICSE)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Current School Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Hiranandani Foundation School"
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Type</label>
                      <select
                        value={formData.courseType}
                        onChange={(e) => setFormData({ ...formData, courseType: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      >
                        <option value="Free Demo Class">Free Demo Class (2 Days)</option>
                        <option value="Regular Enrollment">Complete Course Enrollment</option>
                        <option value="Signature Test Series">Test Series Program Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Timings</label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                      >
                        <option value="Evening Batch (4:00 PM - 6:00 PM)">4:00 PM - 6:00 PM Batch</option>
                        <option value="Late Evening Batch (6:30 PM - 8:30 PM)">6:30 PM - 8:30 PM Batch</option>
                        <option value="Weekend Batch Only">Sunday Test Series Only</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Any specific comments/doubts</label>
                    <textarea
                      rows={2}
                      placeholder="Share weak subjects or general timings constraints..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900/40 focus:border-blue-900"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-950 hover:bg-amber-600 text-white font-semibold text-sm py-3 px-4 rounded-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
                    id="submit-admissions-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing Application...
                      </>
                    ) : (
                      <>
                        <FileCheck className="h-4 w-4 text-amber-400" /> Apply & Reserve Seat
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-8 text-center flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="bg-emerald-50 text-emerald-600 p-4 rounded-full mb-4"
                >
                  <CheckCircle className="h-14 w-14" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank you, {formData.studentName}!</h3>
                <p className="text-slate-600 text-sm max-w-sm mb-6 leading-relaxed">
                  Your details are registered for <span className="font-semibold text-blue-950">{formData.courseType}</span>.
                  Deepak Sir (Wisdom Program Coordinator) will call you on <span className="font-semibold text-blue-950">{formData.phone}</span> shortly to schedule your demo.
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 w-full mb-6 text-left space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-blue-950" /> <strong>Direct Helpline:</strong> {CONTACT_INFO.phoneFormatted}</div>
                  <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-blue-950" /> <strong>Standard Callback:</strong> Within 2 hours</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <a
                    href={buildWhatsAppFallback()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.431 2.522 1.22 3.518l-.798 2.915 2.991-.784c.954.582 2.058.89 3.203.891 3.181 0 5.767-2.587 5.768-5.767 0-3.18-2.587-5.766-5.767-5.766h-.049zm3.435 8.163c-.15.424-.766.784-1.059.818-.288.031-.569.141-1.841-.365-1.631-.649-2.673-2.316-2.755-2.425-.082-.109-.667-.887-.667-1.692 0-.805.423-1.2.573-1.35.15-.15.3-.224.45-.224.113 0 .225.004.321.011.102.008.24.032.367.337.135.324.464 1.134.505 1.217.042.083.068.18.012.293-.056.113-.109.18-.217.307-.109.127-.225.21-.322.321s-.201.232-.086.43c.116.195.513.843 1.099 1.364.757.674 1.393.882 1.592.98.199.098.315.083.431-.052.116-.135.498-.58.631-.777.132-.196.266-.165.45-.098.184.068 1.164.549 1.363.649.199.1.33.15.379.233.048.083.048.48-.102.905zM12 2C6.482 2 2 6.482 2 12c0 1.762.457 3.417 1.258 4.869L2 22l5.311-1.393C8.687 21.378 10.285 22 12 22c5.518 0 10-4.482 10-10S17.518 2 12 2zm0 18c-1.579 0-3.056-.449-4.316-1.229l-.309-.187-3.197.838.852-3.111-.205-.327C4.053 14.887 3.5 13.504 3.5 12 3.5 7.31 7.31 3.5 12 3.5 16.69 3.5 20.5 7.31 20.5 12S16.69 20.5 12 20.5z" />
                    </svg>
                    Send Instant WhatsApp Ping
                  </a>
                  <button
                    onClick={handleClose}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-3 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    Done & Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
