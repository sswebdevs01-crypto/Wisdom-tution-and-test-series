export interface Course {
  id: string;
  title: string;
  targets: string;
  description: string;
  badge?: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  source: "Google Reviews" | "Verified Parent" | "Student Voice";
  date: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  className: string;
  improvement: string;
  beforePct: number;
  afterPct: number;
  quote: string;
  subjectScore?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Admissions" | "Classes" | "Test Series" | "Fees";
}

export interface ReviewStats {
  rating: number;
  count: number;
  platform: string;
}
