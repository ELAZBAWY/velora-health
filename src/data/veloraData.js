export const CLINIC_LOCATIONS = [
  {
    id: "all",
    name: "All Clinic Centers",
    shortName: "All Centers",
    address: "New Cairo & Sheikh Zayed",
  },
  {
    id: "new-cairo",
    name: "New Cairo Center",
    shortName: "New Cairo",
    address: "Plot 17, North 90th Street, 5th Settlement",
    floors: "Floors 2-5, Medical Arts Pavilion",
    phone: "+20 2 2810 5000",
  },
  {
    id: "sheikh-zayed",
    name: "Sheikh Zayed Complex",
    shortName: "Sheikh Zayed",
    address: "Capital Promenade Medical Tower, Zayed",
    floors: "Suites 201-218, West Wing",
    phone: "+20 2 3850 4000",
  },
];

export const TRUST_INDICATORS = [
  {
    value: "45+",
    label: "Senior Consultants",
    icon: "Users",
  },
  {
    value: "JCI",
    label: "Accredited Centers",
    icon: "Award",
  },
  {
    value: "Instant",
    label: "Digital Confirmation",
    icon: "Zap",
  },
  {
    value: "2 Hubs",
    label: "New Cairo & Zayed",
    icon: "Building2",
  },
];

export const SPECIALTIES = [
  {
    id: "cardiology",
    name: "Cardiology & Vascular",
    specialistsCount: 8,
    icon: "Heart",
    description:
      "Heart rhythm diagnostics, echocardiography, hypertension & preventive cardiovascular health.",
    isInnovationCenter: false,
    keywords: ["heart", "cardio", "hypertension", "vascular", "chest pain", "arrhythmia"],
  },
  {
    id: "dermatology",
    name: "Dermatology & Laser",
    specialistsCount: 6,
    icon: "Sparkles",
    badge: "Center of Innovation",
    description:
      "Medical dermatology, aesthetic laser therapeutics, eczema & trichology clinics.",
    isInnovationCenter: true,
    keywords: ["skin", "eczema", "laser", "hair", "acne", "dermatologist"],
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Neonatology",
    specialistsCount: 9,
    icon: "Baby",
    description:
      "Newborn care, developmental milestones, pediatric immunology & adolescent health.",
    isInnovationCenter: false,
    keywords: ["child", "baby", "pediatric", "infant", "vaccination", "neonatal"],
  },
  {
    id: "dentistry",
    name: "Advanced Dentistry",
    specialistsCount: 7,
    icon: "Smile",
    description:
      "Cosmetic dentistry, painless implantology, orthodontics & pediatric oral health.",
    isInnovationCenter: false,
    keywords: ["teeth", "dental", "implants", "orthodontics", "cavity", "whitening"],
  },
  {
    id: "internal-medicine",
    name: "Internal Medicine & Endocrinology",
    specialistsCount: 11,
    icon: "Activity",
    description:
      "Endocrinology, diabetes management, rheumatology & complex diagnostic medicine with comprehensive full-body preventive health assessments.",
    isInnovationCenter: false,
    keywords: ["diabetes", "thyroid", "endocrine", "internal", "checkup", "hormones", "rheumatology"],
  },
  {
    id: "plastic-surgery",
    name: "Plastic & Reconstructive Surgery",
    specialistsCount: 5,
    icon: "Sparkles",
    badge: "Microsurgical Hub",
    description:
      "Oncological breast reconstruction, microvascular tissue transfer, facial restoration, and aesthetic surgical protocols.",
    isInnovationCenter: false,
    keywords: ["plastic", "reconstruction", "cosmetic", "mastectomy", "microsurgery", "blepharoplasty", "rhinoplasty"],
  },
];

import {
  ALL_DOCTORS,
  getDoctorBySlug,
  getDoctorById,
  getDoctorsBySpecialty,
  getAllDoctors,
} from "./doctorsData";

export {
  ALL_DOCTORS,
  getDoctorBySlug,
  getDoctorById,
  getDoctorsBySpecialty,
  getAllDoctors,
};

export const DOCTORS = ALL_DOCTORS;

export const VELORA_STANDARDS = [
  {
    id: "unhurried-consultations",
    title: "Unhurried 30-Minute Consultations",
    description:
      "Thorough clinical diagnostics, thoughtful listening, and personalized evaluation without ever feeling rushed.",
    linkText: "Detailed Diagnostics",
    icon: "Clock",
  },
  {
    id: "diagnostic-center",
    title: "Integrated Diagnostic Center",
    description:
      "Same-day in-house clinical lab analysis, high-definition ultrasonography, and low-dose digital radiology.",
    linkText: "Rapid Results",
    icon: "Microscope",
  },
  {
    id: "patient-sanctuary",
    title: "Digital Patient Sanctuary",
    description:
      "Easy access to encrypted electronic medical records, verified e-prescriptions, and continuous post-consult follow-up.",
    linkText: "Seamless Access",
    icon: "ShieldCheck",
  },
  {
    id: "transparent-care",
    title: "Transparent Care",
    description:
      "Upfront consultation fees, plain-language clinical pathways, and transparent insurance co-pay navigation.",
    linkText: "No Hidden Costs",
    icon: "FileText",
  },
];

export const DATE_OPTIONS = [
  { id: "any", label: "Any Day / Earliest Slot" },
  { id: "today", label: "Today (Fast Triage)" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "this-week", label: "This Week" },
  { id: "next-week", label: "Next Week" },
];
