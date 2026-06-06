import { Course, Testimonial, SuccessStory, FAQItem } from "../types";

export interface Topper {
  name: string;
  school: string;
  percentage: string;
}

export const CONTACT_INFO = {
  name: "Wisdom Tuition & Test Series",
  legalName: "Wisdom Tuition and Test Series",
  since: "2015",
  address: "Bldg no 12/ A / 005, ABHILASHA CHS, MHADA COLONY, CHANDIVALI, MUMBAI - 400072",
  phone: "9773557183",
  phone2: "9773890956",
  phoneFormatted: "+91 97735 57183 / +91 97738 90956",
  whatsAppNum: "919773557183",
  whatsAppNum2: "919773890956",
  whatsAppMsg: "Hello Shital Teacher, I would like to register for wisdom classes Jr. KG to Class 10 admissions.",
  workingHours: "Monday - Saturday: 3:30 PM - 9:00 PM, Sunday: 9:00 AM - 1:00 PM (Test Days)",
  email: "wisdomtuitionandtestseries@gmail.com",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9576403065662!2d72.89432657597143!3d19.110531550993043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7fec39f88c5%3A0xe54e6ff744be6c5c!2sAbhilash%20CHS%20near%20Ganesh%20Ground%20MHADA%20Colony%20Chandivali%20Mumbai%20400072!5e0!3m2!1sen!2sin!4v1717524021000!5m2!1sen!2sin",
  googleMapsUrl: "https://maps.app.goo.gl/9bS6reH9itC9JmEaA"
};

export const INST_STATS = {
  rating: 4.9,
  reviewCount: 45,
  successRate: "99.2%",
  experiencedFacultyYears: "15+",
  batchLimit: 15,
  completedTests: "300+"
};

export const COURSES: Course[] = [
  {
    id: "preprimary",
    title: "Pre-Primary Foundation Track",
    targets: "Jr. KG & Sr. KG",
    description: "Nurturing early curiosity, standard basic motor skills, alphabets, basic arithmetic values, and phonics under experienced ECCEd certified educators.",
    badge: "Early Childhood Care Certified",
    iconName: "Compass",
    features: [
      "Personalized child care & basic sensory visual training tools",
      "Interactive spelling workshops, patterns drafting & recitation",
      "Stress-free fun study modules to spark life-long interest",
      "Structured transition guidelines for prospective public schools admission"
    ]
  },
  {
    id: "state-board",
    title: "State Board coaching (Class 1 to 10)",
    targets: "Maharashtra Board (SSC)",
    description: "Thorough textbook coverage, chapterwise synopsis notes, custom mock answer-sheets mapping, and rigid Boards exam answer writing strategies.",
    badge: "Most Popular Track",
    iconName: "GraduationCap",
    features: [
      "Rigid pattern-wise Maharashtra State Board answer-writing worksheets",
      "Special maths mastery, geometric proofs drills & Science summary logs",
      "Regular weekend assessments on standard question styles",
      "Comprehensive chapter digests written in easy-to-digest formats"
    ]
  },
  {
    id: "cbse-board",
    title: "CBSE Board coaching (Class 1 to 10)",
    targets: "NCERT / Central Board (CBSE)",
    description: "Concept-first pedagogical flow designed around the latest NCERT textbooks, board pattern diagnostics, and focused PCMB and Language coaching.",
    badge: "Syllabus Aligned",
    iconName: "BookOpen",
    features: [
      "Step-by-step conceptual mapping of tough NCERT Math & Science parts",
      "Weekly mock assessments reflecting CBSE periodic evaluations style",
      "Intensive practice on competency-based questioning & case studies",
      "High performance booster questions on previous 5 board papers"
    ]
  },
  {
    id: "icse-board",
    title: "ICSE Board coaching (Class 1 to 10 - PCMB Only)",
    targets: "CISCE Board (ICSE Specially PCMB)",
    description: "Focused advanced coaching in Physics, Chemistry, Mathematics, and Biology for prospective high-flyers under expert localized subject tutors.",
    badge: "PCMB Specialized Track",
    iconName: "Beaker",
    features: [
      "Deep scientific blueprints, formulae parsing, and circuit schematics",
      "Tough logical problems in algebra and geometry tackled simply",
      "In-depth focus on diagrammatic representation details for board keys",
      "Micro-evaluations under CISCE step-wise marks distribution system"
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Learning Made Simple",
    description: "We break down tough math equations and science laws into easy, everyday examples. Every student grasps concepts effortlessly.",
    iconName: "Compass"
  },
  {
    title: "Exam Confidence & Diagnostics",
    description: "Our weekly Sunday mock series mirrors real classroom board conditions. Sleepy or stressful exams become a thing of the past.",
    iconName: "Award"
  },
  {
    title: "Multilingual Advantage",
    description: "Study guides, explanation notes, and verbal tutorings are available in English + Hindi + Marathi to guarantee perfect understanding.",
    iconName: "Languages"
  },
  {
    title: "Modern Interactive Teaching",
    description: "Equipped with wide digital screens, animated visual reviews, and slides that keep students actively focused and prevent boredom.",
    iconName: "TrendingUp"
  },
  {
    title: "Multiple Certified Tutors",
    description: "Small batches (max 15) ensure your child receives premium care. Guided by highly educated and seasoned local subject experts.",
    iconName: "Users"
  },
  {
    title: "Air-Conditioned Classroom",
    description: "Fully pleasant, well air-conditioned environment that ensures students stay cool, alert, and active through hot Mumbai days.",
    iconName: "BellRing"
  },
  {
    title: "Regular Parent-Teacher Meetings",
    description: "Frequent reviews and personalized interactions giving parents step-by-step clarity on goal achievements and homework milestones.",
    iconName: "BarChart3"
  },
  {
    title: "Strong CCTV Surveillance",
    description: "Premium safety and strict surveillance discourages cheating during test series, ensures decorum, and monitors tutor performance excellence.",
    iconName: "Users"
  },
  {
    title: "Affordable Fee Structures",
    description: "Democratized education for students from all socio-economic backgrounds. High premium tutoring shouldn't be a financial strain.",
    iconName: "Award"
  },
  {
    title: "Over a Decade of Trust",
    description: "Est. 2015. We have spent more than 10 years guiding school kids from Chandivali, Powai block to consistent academic distinction.",
    iconName: "Award"
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-1",
    name: "Tejas Vishwas Saval",
    className: "St. Anthony’s High School (SSC)",
    improvement: "A jump of +24% in Mock Finals",
    beforePct: 62.6,
    afterPct: 86.60,
    quote: "Under Shital Teacher and her expert tutors, my approach to algebra and science completely shifted. The Sunday prelim mock exam drills gave me deep confidence in writing correct boards answers. Highly affordable and premium quality tuition!",
    subjectScore: "86.60% SSC Board Star"
  },
  {
    id: "story-2",
    name: "Vansh Parsram Sitaram",
    className: "I M Tulip English School (SSC)",
    improvement: "Confidence booster + distinction grade",
    beforePct: 65.0,
    afterPct: 84.80,
    quote: "The multi-lingual explanation model was incredibly helpful. My doubts in geometry proofs and physics calculations were cleared immediately in our Saturday doubt-solving sessions. Best choice in Mumbai!",
    subjectScore: "84.80% Board Ranker"
  },
  {
    id: "story-3",
    name: "Asvika Sandip Giri",
    className: "Sinhgad Spring Dale School (CBSE)",
    improvement: "Rigorous diagnostic growth",
    beforePct: 58.0,
    afterPct: 79.80,
    quote: "Wisdom's small class size meant the teachers could focus on my worksheets line by line. Shital Teacher helped me organize my science synopses, ensuring I cleared exams stress-free.",
    subjectScore: "79.80% CBSE Topper"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Sarmalkar & Co. Parent Community",
    role: "Parent Review",
    rating: 5,
    text: "Very disciplined and personal approach. Shital Teacher directly reviews and oversees the homework logs and tests performance. Excellent AC classroom structure and strict CCTV monitor ensures complete studies focus for students.",
    source: "Verified Parent",
    date: "1 month ago"
  },
  {
    id: "t-2",
    name: "Adhav family",
    role: "Parent of Siddhi Adhav (S M Shetty, 67%)",
    rating: 5,
    text: "Admitting our kid to Wisdom was a game-changer. They track internal calendars of top Powai schools. Multilingual explanations helped our child grasp sciences quickly. Fees are highly reasonable and in comfortable installments too.",
    source: "Google Reviews",
    date: "2 months ago"
  },
  {
    id: "t-3",
    name: "Nirmal Family Review",
    role: "Parent of Payal Nirmal (79.6% Board Topper)",
    rating: 5,
    text: "We are deeply grateful for their dedicated Mock Test Series. The examiners check mock test papers according to strict board standards, alerting kids directly where they lose minor marks. Fully safe, under strict cctv with affordable fees.",
    source: "Google Reviews",
    date: "A few weeks ago"
  },
  {
    id: "t-4",
    name: "Tejas Saval",
    role: "SSC Board Topper",
    rating: 5,
    text: "Weekend classes allow us to work on algebraic steps comfortably. The digital screens and presentations explain science concepts. The AC environment was very comforting for writing 3 hours mock tests.",
    source: "Student Voice",
    date: "Recent SSC Batch"
  }
];

export const SSC_2026_TOPPERS: Topper[] = [
  {
    name: "Tejas Vishwas Saval",
    school: "St. Anthony’s High School",
    percentage: "86.60%"
  },
  {
    name: "Vansh Parsram Sitaram",
    school: "I M Tulip English School",
    percentage: "84.80%"
  },
  {
    name: "Asvika Sandip Giri",
    school: "Sinhgad Spring Dale School",
    percentage: "79.80%"
  },
  {
    name: "Payal Rajkumar Nirmal",
    school: "Shivam Vidya Mandir",
    percentage: "79.60%"
  },
  {
    name: "Nikita Arvind Prajapati",
    school: "Sharda High School",
    percentage: "71.00%"
  },
  {
    name: "Siddhi Avinash Adhav",
    school: "S M Shetty High School",
    percentage: "67.00%"
  },
  {
    name: "Saniya Shamshuddin Shaikh",
    school: "Shivam Vidya Mandir",
    percentage: "63.00%"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do we inquire about Jr. KG to Class 10 admissions?",
    answer: "Admissions start in Nov-Dec for the next academic year. Since we operate in interactive small batches (max 15), seats fill up well in advance. We advise parents and students to secure booking early. Contact 9773557183 / 9773890956 to schedule an appointment with Shital Teacher.",
    category: "Admissions"
  },
  {
    id: "faq-2",
    question: "When do the regular sessions begin for Class 10 and Preprimary?",
    answer: "Class 10 batches begin on the 10th of April to maximize early preparations. Preprimary (Jr. KG and Sr. KG) through Class 9 regular batches start on the 1st of June.",
    category: "Classes"
  },
  {
    id: "faq-3",
    question: "What is the specialized background of Shital Teacher?",
    answer: "Our proud founder is Shital Hemakant Sarmalkar (Shital Teacher), an academic supervisor with over 15 years of personalized tutoring experience. She holds educational qualifications of Bachelor of Commerce (B. Com) and ECCEd (Early Childhood Care & Education) certificate, combining high pedagogy logic with fun early-classroom environments.",
    category: "Classes"
  },
  {
    id: "faq-4",
    question: "Does the center provide multilingual explainers?",
    answer: "Yes, this is our biggest signature benchmark. We provide explanation notes and active tutoring in English, Hindi, and Marathi to ensure clear, absolute conceptual confidence.",
    category: "Classes"
  },
  {
    id: "faq-5",
    question: "What safety, focus and safety guidelines are active in classrooms?",
    answer: "Classrooms feature powerful Air-conditioning to aid maximum focus and prevent exhaustion, as well as 24/7 CCTV surveillance to monitor exam room decorum, ensure safety, discourage coping and review teacher quality continuously.",
    category: "Test Series"
  },
  {
    id: "faq-6",
    question: "How is the fee structure mapped out?",
    answer: "We strongly live by our mission: 'To democratize quality education and make it socio-economically affordable.' Wisdom structures reasonable fee scales with 2 to 4 parts interest-free installment options for extreme ease.",
    category: "Fees"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "g-1",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdV6YoLaGV44NDCDD0SMB_AHEWf2rR43hD7DE6bMhSzer1wHegEFfiCIVNpKM0WFgNQI_829j2ntk-4qLhchIryXBrtMsBs7NiwYhxE-2QSjp2dexUIg8Dz_0j3ZDVbXCIiih3X7vvZGUnzkEAOzFtrfaFOdW6elN4telUEeZLiw-Mm0_kQ3MY7_YooQ7cbvyQcN3UUDpfrGVwxw0EvYR1ofHofhSwtQxwCOWeDoDNwR6MQvYyOGSTma1-WseZti6BwbtVwRqVDfI",
    title: "Interactive Classroom Study",
    description: "Students engaging in an active Mathematics doubt-solving conceptual session."
  },
  {
    id: "g-2",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_1UbIxGzrsa5RkcYeM6vb5gFHPdIugkAsiXz4bvAhxRFJe-NWmVX9hCpMiYsaWbZKmaen2yUj8Nil0cTKdRCnE1mIq9RbKc3H075SHuJLHRq9Vc4cWy2F3uTJY8STlvTiTuBqL7vSsT_XWM5rfxxp_TOx9VYJDo7lo9dqCFQchhEJYPssS44DR4atai_mhZxKQFwbqk8WNGyeis-gp4WRm91UpV9LZbp8FA_h_fkelhcQiADzfIwsc26et7ERkEoj-hsZolD8eUg",
    title: "Signature Boards Mock Exams",
    description: "Strictly timed test series in action under real-life examination conditions."
  },
  {
    id: "g-3",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXu-5kd8rAAz0RzTzCCt5e_L0zyQdkh03laApmzi-X6xiyEE9uRkGab_IRjlYoUQKSLYqetIZmbdYlEgjGJafGoIdtYqoocreylg27aEsJ95awrMJOxnvM2QQxQNJnIA8wTNIMggVUV5DL9pmVGrNq3xYa6NhXb5UyCBHmdswzF1cVdj-aXPsKHErYtrlvratyCIKpmre_3UhpLouGB5M5-mI2tx7yje7K1bZJ5Ge4eqIjNHj1Y8WnTyiY6W9azbM98z4jpbItvlq90",
    title: "Intimate Practical Coaching",
    description: "Tutors clarifying high-impact scientific mechanisms using detailed blueprints and board schematics."
  }
];
