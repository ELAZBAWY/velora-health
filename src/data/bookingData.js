export const CONSULTATION_TYPES = [
  {
    id: "in-clinic",
    name: "Specialist In-Clinic Consultation (30 mins)",
    tag: "IN-CLINIC VISIT",
    duration: "30 mins",
    description: "Standard clinical evaluation & personalized treatment planning",
    paymentNote: "Payable online or at reception desk",
    feeMultiplier: 1,
  },
  {
    id: "telehealth",
    name: "Secure Video Telehealth Consultation (25 mins)",
    tag: "TELEHEALTH",
    duration: "25 mins",
    description: "Encrypted HD tele-triage & digital e-prescription follow-up",
    paymentNote: "Payable prior to session via portal",
    feeMultiplier: 0.85,
  },
  {
    id: "procedure",
    name: "Specialized Procedural Evaluation (45 mins)",
    tag: "PROCEDURE EVALUATION",
    duration: "45 mins",
    description: "Specialized procedural assessment & immediate treatment mapping",
    paymentNote: "Includes diagnostic clinical evaluation",
    feeMultiplier: 1.25,
  },
];

export const TIME_SLOTS = [
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "02:30 PM",
  "03:00 PM",
  "04:15 PM",
  "05:30 PM",
];

export const INITIAL_PATIENT_DATA = {
  bookingFor: "myself",
  firstName: "",
  lastName: "",
  phone: "",
  countryCode: "+20",
  email: "",
  nationalId: "",
  notes: "",
  optInWhatsapp: true,
  agreeCancellation: false,
};

export const SAMPLE_DEMO_PATIENT = {
  bookingFor: "myself",
  firstName: "Amira",
  lastName: "El-Sayed",
  phone: "100 456 7890",
  countryCode: "+20",
  email: "amira.elsayed@example.com",
  nationalId: "29609120102608",
  notes: "Follow-up consultation and clinical review.",
  optInWhatsapp: true,
  agreeCancellation: true,
};
