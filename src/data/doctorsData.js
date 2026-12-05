/**
 * VELORA Health — Centralized Senior Medical Consultants Data
 * 
 * Provides unified, synchronized records for the five core clinical specialties:
 * 1. Pediatrics & Neonatology — طبيب أطفال (Dr. Nour El-Din Hassan)
 * 2. Dentistry & Oral Health — طبيب أسنان (Dr. Mariam Adel)
 * 3. Cardiology & Vascular — طبيب قلب (Dr. Tarek Mansour)
 * 4. Dermatology & Laser — طبيب جلدية (Dr. Sarah Ahmed)
 * 5. Plastic & Reconstructive Surgery — طبيب جراحة وتجميل (Dr. Layla Mostafa)
 */

import { DEMO_DOCTORS } from "./demoDoctors";

export const DOCTOR_NOUR_DATA = {
  id: "nour-el-din-hassan",
  slug: "nour-el-din-hassan",
  aliases: ["dr-pediatrics", "pediatrics"],
  name: "Dr. Nour El-Din Hassan",
  nameAr: "د. نور الدين حسن",
  title: "Senior Consultant Pediatrician & Neonatal Care Specialist",
  department: "Pediatrics & Neonatology",
  departmentAr: "طب الأطفال وحديثي الولادة",
  titleAr: "استشاري أول طب الأطفال وحديثي الولادة ورعاية المبتسرين",
  credentialsAr: "دكتوراه طب الأطفال (جامعة القاهرة)، زميل الكلية الملكية لطب الأطفال وصحة الطفل (المملكة المتحدة - FRCPCH)",
  shortBioAr: "يتخصص د. نور الدين في المتابعة الدقيقة لرعاية حديثي الولادة والمبتسرين بعد العناية المركزة، وحساسية وربو الأطفال، وتقييم مؤشرات التطور والنمو الحركي والعصبي بأسلوب سريري هادئ ومحبب للطفل والأسرة.",
  fullBioAr: [
      "يمتلك د. نور الدين حسن أكثر من 16 عاماً من الخبرة والريادة في طب الأطفال وحديثي الولادة في مستشفيات جامعة القاهرة والمملكة المتحدة. بعد إتمام زمالاته المتخصصة في فرز أمراض الجهاز التنفسي الرضيعة والتطور العصبي لحديثي الولادة في بريطانيا، شغل منصب رئيس قسم رعاية المبتسرين قبل انضمامه لهيئة استشاريي فيلورا.",
      "يرتكز منهجه السريري على الفحص المتأني واللطيف الذي يبني جسور الثقة مع الأطفال وأولياء الأمور. وبدلاً من الفحوصات المتسرعة، يمنح د. نور أولوية قصوى للاستماع الواعي لملاحظات الأهل، والفحص السريري الملائم لمرحلة الطفل العمرية، وبروتوكولات التطعيم الوقائي المعتمدة دولياً.",
      "كما يدير د. نور عيادة فيلورا المتخصصة لمتابعة المبتسرين وحديثي الولادة ذوي الخطورة العالية، لمساندتهم خلال مراحل نموهم الحيوية الأولى في بيئة هادئة ومجهزة خصيصاً للرعاية الحركية والحسية المتكاملة."
  ],
  quoteAr: "تستحق الرحلة العلاجية لكل طفل رعاية متأنية ودقة يقظة، وبيئة يشعر فيها بأن الطب درع حامٍ وليس مصدراً للخوف.",
  philosophyHeadlineAr: "تميز سريري متمحور حول الطفل ورعاية دافئة تبعث على الطمأنينة",
  locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح طب الأطفال، الطابق الثاني",
  suiteAr: "جناح 201",
  suiteAddressAr: "قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  nextAvailableAr: "اليوم الساعة 6:15 مساءً",
  nextSlotTimestampAr: "اليوم، 6:15 م",
  locationScheduleAr: "القاهرة الجديدة (السبت-الأربعاء) · الشيخ زايد (الخميس)",
  badgesAr: ["زميل الكلية الملكية (FRCPCH)","مسؤول إنعاش حديثي الولادة","عيادة حساسية الأطفال"],
  facultyBadgeAr: "عضو هيئة التدريس واستشاري أول طب الأطفال",
  includesFeatureAr: "يشمل تقييم مؤشرات النمو وفحص الحساسية",
  urgentNoticeAr: "فريق طوارئ الأطفال ونقل حديثي الولادة على مدار 24/7.",
  focusAreasAr: [
      "رعاية حديثي الولادة والمبتسرين ومتابعة الحضانات",
      "حساسية الصدر والربو وأمراض الجهاز التنفسي للأطفال",
      "تقييم مؤشرات النمو والتطور العصبي والبدني",
      "فرز وعلاج حساسية الجلد والإكزيما لدى الرضع",
      "بروتوكولات التطعيمات الوقائية الإلزامية والإضافية",
      "تغذية الرضع وعلاج حساسية بروتين الحليب والارتجاع"
  ],
  degreesAndCertificationsAr: [
      "دكتوراه طب الأطفال — كلية الطب، جامعة القاهرة",
      "زميل الكلية الملكية لطب الأطفال وصحة الطفل (FRCPCH - لندن)",
      "ماجستير طب الأطفال وحديثي الولادة الإكلينيكي — مستشفيات قصر العيني",
      "مدرب معتمد لبرنامج إنعاش حديثي الولادة (NRP) — الأكاديمية الأمريكية لطب الأطفال",
      "ترخيص استشاري طب الأطفال، نقابة أطباء مصر رقم 19482"
  ],
  societyFellowshipsAr: [
      "زميل الكلية الملكية لطب الأطفال وصحة الطفل (المملكة المتحدة)",
      "عضو الجمعية الأوروبية لأبحاث طب الأطفال (ESPR)",
      "عضو الجمعية المصرية لطب الأطفال (EPA)",
      "عضو تنفيذي بالمجموعة العربية لرعاية حديثي الولادة"
  ],
  servicesSectionTitleAr: "بروتوكولات طب الأطفال ورعاية حديثي الولادة المتخصصة",
  servicesSectionSubtitleAr: "فحوصات تشخيصية دقيقة ومسارات علاجية ملائمة للأطفال تُقدم في أجنحة هادئة تراعي راحة الطفل وحواسه.",
  servicesNavLabelAr: "بروتوكولات الأطفال (6)",
  servicesBadgeLabelAr: "التركيز السريري وأجنحة الإجراءات",
  surgicalProtocolsAr: [
      {
          "title": "فحص وتقييم شامل لحديثي الولادة والمبتسرين بعد الخروج من الحضانة",
          "description": "تقييم سريري شامل لكافة أجهزة الجسم للأطفال بعد العناية المركزة، وفحص المنعكسات الحركية، ومعدلات تطور منحنى النمو.",
          "duration": "45 دقيقة",
          "badge": "جناح رعاية حديثي الولادة الهادئ",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "فرز وتقييم حساسية الصدر والربو القصبي للأطفال",
          "description": "قياس كفاءة الرئة غير الجراحي للأطفال، وقياس أكسيد النيتريك في هواء الزفير، وخطة منسقة ومخصصة للبخاخات للأطفال في سن المدرسة.",
          "duration": "35 دقيقة",
          "badge": "جناح الجهاز التنفسي للأطفال",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "مسح وتقييم مؤشرات النمو والتطور العصبي (دنفر 2)",
          "description": "تقييم مقنن لمراحل النمو والتطور الحركي الدقيق والإجمالي، وتتبع تطور النطق واللغة، والتدخلات الحسية المبكرة.",
          "duration": "40 دقيقة",
          "badge": "جناح التقييم التفاعلي للأطفال",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "بروتوكول تغذية الرضع وإدارة الارتجاع والقولون",
          "description": "مسار تشخيصي منظم لحساسية بروتين الحليب البقري، والارتجاع المستعصي، وصعوبات الرضاعة، وتراجع اكتساب الوزن.",
          "duration": "30 دقيقة",
          "badge": "وحدة التغذية السريرية",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "مسار التطعيمات المعتمد مع الحفظ بسلسلة التبريد الذكية",
          "description": "سلسلة متكاملة من التطعيمات الوطنية والدولية المحفوظة بأجهزة المراقبة الرقمية لدرجات الحرارة دون انقطاع.",
          "duration": "25 دقيقة",
          "badge": "مركز التطعيمات المبرد والمعتمد",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "فرز حالات الحمى الحادة والعدوى السريعة للأطفال",
          "description": "فحص فوري للعدوى في نقطة الرعاية (بروتين CRP، مسحات البلعوم الفيروسية والبكتيرية) لتجنب المضادات الحيوية غير الضرورية.",
          "duration": "30 دقيقة",
          "badge": "فرز التشخيص السريع",
          "actionText": "تفاصيل البروتوكول"
      }
  ],
  hospitalityFeaturesAr: [
      {
          "title": "أجنحة فحص أطفال هادئة تراعي الراحة النفسية",
          "description": "إضاءة نهارية دافئة قابلة للتعديل، وعزل صوتي فائق، وانعدام تام للأجهزة المخيفة لضمان استرخاء الطفل الكامل."
      },
      {
          "title": "صالة ألعاب تنموية معقمة وتفاعلية",
          "description": "ألعاب تنموية معقمة قبل جلسة الكشف، وجدران تفاعلية بالطبيعة، وعروض ضوئية هادئة تمتص أي قلق لدى الأطفال."
      },
      {
          "title": "أجنحة خاصة للأم ورعاية وتغذية الرضيع",
          "description": "أجنحة رضاعة خاصة مجهزة بمحطات تحضير حليب مراقبة الحرارة ومرافق تغيير صحية ومتكاملة."
      }
  ],
  preparationGuidelinesAr: [
      {
          "title": "دفتر التطعيمات وتقارير الولادة",
          "description": "يُرجى إحضار كارت التطعيمات الوطني الخاص بالطفل، وتقرير الخروج من المستشفى، وأي منحنيات نمو سابقة."
      },
      {
          "title": "سجل التغذية والأدوية الحالية",
          "description": "إحضار ملاحظة بنوع الحليب الصناعي المستخدم، وجرعات فيتامين د أو الحديد، وأي بخاخات أو أدوية حساسية تُعطى حالياً."
      },
      {
          "title": "اللعبة أو البطانية المفضلة للطفل",
          "description": "إحضار اللعبة أو البطانية المفضلة للطفل يساعد في إبقاء الفحص السريري هادئاً وبلا أي انزعاج."
      }
  ],
  operatingScheduleAr: [
      {
          "day": "السبت",
          "center": "مركز القاهرة الجديدة · جناح 201",
          "time": "03:00 م – 08:30 م",
          "suite": "جناح طب الأطفال 201",
          "focus": "عيادة حديثي الولادة والمبتسرين وتتبع النمو",
          "status": "متاح للحجز"
      },
      {
          "day": "الأحد",
          "center": "مركز القاهرة الجديدة · جناح 201",
          "time": "04:00 م – 09:00 م",
          "suite": "جناح طب الأطفال 201",
          "focus": "حساسية الصدر وفرز مسببات الحساسية للأطفال",
          "status": "متاح للحجز"
      },
      {
          "day": "الإثنين",
          "center": "مركز القاهرة الجديدة · جناح 201",
          "time": "04:00 م – 09:00 م",
          "suite": "جناح طب الأطفال 201",
          "focus": "الاستشارات العامة للأطفال والتطعيمات",
          "status": "متاح للحجز"
      },
      {
          "day": "الثلاثاء",
          "center": "مركز القاهرة الجديدة · جناح 201",
          "time": "04:00 م – 08:30 م",
          "suite": "جناح طب الأطفال 201",
          "focus": "فحص مراحل النمو والتطور العصبي",
          "status": "متاح للحجز"
      },
      {
          "day": "الأربعاء",
          "center": "مركز القاهرة الجديدة · جناح 201",
          "time": "04:00 م – 09:00 م",
          "suite": "جناح طب الأطفال 201",
          "focus": "تغذية الرضع وعلاج الارتجاع المعوي",
          "status": "متاح للحجز"
      },
      {
          "day": "الخميس",
          "center": "مجمع الشيخ زايد · جناح 312",
          "time": "02:00 م – 07:30 م",
          "suite": "مقر عيادات الأطفال بكابيتال بروميناد",
          "focus": "عيادة طب الأطفال لغرب القاهرة",
          "status": "متاح للحجز"
      }
  ],
  testimonialsAr: [
      {
          "name": "م. رانيا مصطفى",
          "procedure": "أم لطفل رضيع بعمر 4 أشهر",
          "content": "د. نور هو أكثر طبيب أطفال صبور قابلناه على الإطلاق. قضى أكثر من 40 دقيقة في فحص طفلنا المبتسر وتفسير كل التفاصيل بمنتهى الهدوء. خرجنا ونحن في غاية الاطمئنان."
      },
      {
          "name": "د. شريف الجزار",
          "procedure": "والد طفل مصاب بالربو بعمر 6 سنوات",
          "content": "بصفتي طبيباً، أُعجبت بشدة بنهج د. نور المنظم والدقيق في التعامل مع نوبات ضيق التنفس لدى ابني. شرح طريقة استخدام البخاخ للطفل بأسلوب ممتع ومطمئن."
      },
      {
          "name": "دينا فاروق",
          "procedure": "أم لطفلة بعمر عامين",
          "content": "عيادة الأطفال في فيلورا تشبه روضة أطفال هادئة بدلاً من عيادة طبية تقليدية. لم تبكِ ابنتي أبداً أثناء أخذ التطعيم. د. نور يمتلك لمسة سحرية مع الأطفال."
      }
  ],
  departmentId: "pediatrics",
  credentials: "PhD Pediatrics (Cairo Univ.), Fellow of Royal College of Paediatrics & Child Health (FRCPCH, UK)",
  shortBio: "Dr. Nour El-Din specializes in neonatal intensive care follow-up, pediatric asthma, allergy management, and neurodevelopmental growth tracking with a dedicated child-friendly clinical demeanor.",
  fullBio: [
    "Dr. Nour El-Din Hassan brings over 16 years of pediatric and neonatal leadership to VELORA Health. Having completed advanced fellowships in infant respiratory triage and neonatal neurodevelopment in the United Kingdom, he served as lead neonatologist across Cairo University Children's Hospital before joining the VELORA faculty.",
    "His clinical ethos centers on unhurried, gentle pediatric evaluations that build trust with children and parents alike. Rather than rushing diagnostics, Dr. Nour prioritizes active parental listening, child-adapted physical examinations, and evidence-based preventive immunization pathways.",
    "Dr. Nour also leads the VELORA High-Risk Neonatal Discharge Follow-Up Clinic, supporting premature infants and complex congenital cases through their critical early developmental milestones in a sensory-calm outpatient setting."
  ],
  quote: "Every child's clinical journey deserves patience, watchful precision, and an environment where medicine feels protective rather than frightening.",
  philosophyHeadline: "Child-Centered Clinical Excellence with Reassuring Bedside Precision",
  rating: 4.96,
  reviewsCount: 429,
  yearsActive: 16,
  patientSatisfaction: "99.2%",
  location: "New Cairo Flagship Center · Pediatrics Wing, 2nd Fl.",
  locationId: "new-cairo",
  suite: "Suite 201",
  suiteAddress: "Plot 77, North 90th Street, 5th Settlement, New Cairo",
  phone: "+20 2 2480 1982",
  generalPhone: "+20 2 2480 1982",
  image: "/images/doctor-nour.jpg",
  badges: ["Royal College Fellow (FRCPCH)", "Neonatal Resuscitation Lead", "Pediatric Allergy Clinic"],
  facultyBadge: "SENIOR FACULTY & CONSULTANT PEDIATRICIAN",
  consultationFee: "EGP 1,100",
  consultationDuration: "35 mins",
  includesFeature: "Growth Milestone & Allergy Screening",
  nextAvailable: "Today at 6:15 PM",
  nextSlotTimestamp: "Today, 6:15 PM",
  urgentNotice: "Dedicated 24/7 pediatric emergency triage & neonatal transport on standby.",
  locationSchedule: "New Cairo (Sat-Wed) · Sheikh Zayed (Thu)",
  languages: ["English", "Arabic"],
  timeSlots: ["04:30 PM", "05:15 PM", "06:15 PM", "07:00 PM", "07:45 PM"],
  focusAreas: [
    "Neonatal Care & NICU Follow-Up",
    "Pediatric Asthma & Respiratory Care",
    "Growth & Developmental Milestones",
    "Pediatric Allergy & Eczema Triage",
    "Preventive Immunization Protocols",
    "Infant Nutrition & Gastrointestinal Health"
  ],
  degreesAndCertifications: [
    "PhD in Pediatrics — Cairo University Faculty of Medicine",
    "Fellow of the Royal College of Paediatrics and Child Health (FRCPCH, London)",
    "Master of Science (MSc) in Clinical Neonatology — Kasr Al-Ainy Hospitals",
    "Certified Neonatal Resuscitation Program (NRP) Instructor — AAP",
    "Egyptian Syndicate Consultant Specialist License #19482"
  ],
  societyFellowships: [
    "Fellow, Royal College of Paediatrics and Child Health (UK)",
    "Member, European Society for Paediatric Research (ESPR)",
    "Member, Egyptian Pediatric Association (EPA)",
    "Executive Member, Arab Neonatal Care Group"
  ],
  servicesSectionTitle: "Specialized Pediatric & Neonatal Protocols",
  servicesSectionSubtitle: "Child-friendly diagnostic assessments and therapeutic pathways delivered in calm, sensory-adapted environments.",
  servicesNavLabel: "Pediatric Protocols (6)",
  surgicalProtocols: [
    {
      number: "1",
      title: "Comprehensive Newborn & Premature Discharge Assessment",
      description: "Thorough multi-system clinical evaluation of post-NICU infants, sensory milestones, primitive reflexes, and growth curve velocity.",
      duration: "45 Minutes",
      badge: "Sensory-Calm Neonatal Suite",
      actionText: "Protocol Specimen",
      icon: "Microscope"
    },
    {
      number: "2",
      title: "Pediatric Asthma & Respiratory Allergen Triage",
      description: "Non-invasive pediatric spirometry, exhaled nitric oxide assessment, and customized inhaler coordination plans for school-age children.",
      duration: "35 Minutes",
      badge: "Pediatric Pulmonary Suite",
      actionText: "Protocol Specimen",
      icon: "Wind"
    },
    {
      number: "3",
      title: "Growth Milestone & Neurodevelopmental Screening",
      description: "Standardized Denver II developmental screening, gross/fine motor assessment, speech progress evaluation, and early sensory interventions.",
      duration: "40 Minutes",
      badge: "Developmental Play Suite",
      actionText: "Protocol Specimen",
      icon: "Activity"
    },
    {
      number: "4",
      title: "Infant Nutrition & Reflux Management Protocol",
      description: "Structured diagnostic pathway for cow's milk protein allergy, refractory colic, feeding difficulties, and weight-gain deceleration.",
      duration: "30 Minutes",
      badge: "Clinical Nutrition Unit",
      actionText: "Protocol Specimen",
      icon: "Sparkles"
    },
    {
      number: "5",
      title: "Cold-Chain Certified Pediatric Immunization Pathway",
      description: "Comprehensive national and international vaccination series stored with uninterrupted smart digital temperature monitoring.",
      duration: "25 Minutes",
      badge: "Certified Cold-Chain Hub",
      actionText: "Protocol Specimen",
      icon: "ShieldCheck"
    },
    {
      number: "6",
      title: "Acute Pediatric Febrile Illness & Rapid Triage",
      description: "Point-of-care infectious disease screening (CRP, Strep, viral panels) with instantaneous results to prevent unnecessary antibiotics.",
      duration: "30 Minutes",
      badge: "Rapid Diagnostic Triage",
      actionText: "Protocol Specimen",
      icon: "Eye"
    }
  ],
  hospitalityFeatures: [
    {
      title: "Sensory-Calm Pediatric Examination Suites",
      description: "Dimmable warm natural daylight, acoustic soundproofing, and zero visible frightening equipment to ensure child comfort.",
      icon: "ShieldCheck"
    },
    {
      title: "Sanitized Interactive Developmental Play Lounge",
      description: "Pre-consultation developmental toys, digital interactive nature walls, and calming ambient projections.",
      icon: "Sparkles"
    },
    {
      title: "Dedicated Mother-and-Baby Nursing Quarters",
      description: "Private lactation suites with temperature-controlled milk prep stations and sanitary changing facilities.",
      icon: "Building2"
    }
  ],
  galleryImages: [
    "/images/consultation-lounge.jpg",
    "/images/private-recovery-room.jpg",
    "/images/3d-virtual-suite.jpg"
  ],
  preparationGuidelines: [
    {
      id: "records",
      title: "Vaccination & Milestone Booklets",
      description: "Please bring your child's national vaccination card, birth discharge summary, and any previous pediatric growth charts.",
      icon: "FileText"
    },
    {
      id: "meds",
      title: "Current Nutrition & Medication Log",
      description: "Bring a note of current baby formula types, vitamin D drops, iron supplements, and any inhalers or allergy syrups currently used.",
      icon: "Pill"
    },
    {
      id: "comfort",
      title: "Familiar Comfort Toy or Blanket",
      description: "Bringing your child's favorite transitional object or soother helps keep clinical observations unhurried and calm.",
      icon: "HelpCircle"
    }
  ],
  operatingSchedule: [
    {
      day: "Saturday",
      center: "New Cairo Center · Suite 201",
      time: "03:00 PM – 08:30 PM",
      suite: "Pediatrics Wing Suite 201",
      focus: "Newborn Discharge & Infant Growth Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Sunday",
      center: "New Cairo Center · Suite 201",
      time: "04:00 PM – 09:00 PM",
      suite: "Pediatrics Wing Suite 201",
      focus: "Pediatric Asthma & Allergen Triage",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Monday",
      center: "New Cairo Center · Suite 201",
      time: "04:00 PM – 09:00 PM",
      suite: "Pediatrics Wing Suite 201",
      focus: "General Pediatric Consultation & Vaccines",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Tuesday",
      center: "New Cairo Center · Suite 201",
      time: "04:00 PM – 08:30 PM",
      suite: "Pediatrics Wing Suite 201",
      focus: "Neurodevelopmental Milestone Screening",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Wednesday",
      center: "New Cairo Center · Suite 201",
      time: "04:00 PM – 09:00 PM",
      suite: "Pediatrics Wing Suite 201",
      focus: "Infant Feeding & Reflux Consultation",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Thursday",
      center: "Sheikh Zayed Complex · Suite 312",
      time: "02:00 PM – 07:30 PM",
      suite: "Capital Promenade Pediatric Hub",
      focus: "West Cairo Regional Pediatric Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    }
  ],
  testimonials: [
    {
      id: "nour-rev-1",
      name: "Eng. Rania Mostafa",
      procedure: "Mother of 4-Month-Old Infant",
      rating: 5,
      content: "Dr. Nour is the most patient pediatrician we have ever met. He spent over 40 minutes examining our premature baby, checking milestones, and explaining feeding cues without any rush. We left with complete peace of mind."
    },
    {
      id: "nour-rev-2",
      name: "Dr. Sherif El-Gazzar",
      procedure: "Father of 6-Year-Old Asthma Patient",
      rating: 5,
      content: "Being a physician myself, I truly appreciated Dr. Nour's systematic approach to our son's recurrent chest tightness. He adjusted the inhaler regimen perfectly and explained the mechanics to our son in a playful, fearless way."
    },
    {
      id: "nour-rev-3",
      name: "Dina Farouk",
      procedure: "Mother of 2-Year-Old Toddler",
      rating: 5,
      content: "The pediatric clinic at VELORA feels more like a calm preschool than a medical office. My daughter did not shed a single tear during her vaccine visit. Dr. Nour has a miraculous touch with children."
    }
  ],
  collaboratingDoctors: ["sarah-ahmed", "mariam-adel", "tarek-mansour"]
};

export const DOCTOR_MARIAM_DATA = {
  id: "mariam-adel",
  slug: "mariam-adel",
  aliases: ["dr-dentistry", "dentistry"],
  name: "Dr. Mariam Adel",
  nameAr: "د. مريم عادل",
  title: "BDS, MSc, FDSRCS — Senior Consultant of Advanced Dentistry & Oral Health",
  department: "Dentistry & Oral Health",
  departmentAr: "طب وجراحة الفم والأسنان",
  titleAr: "استشاري أول طب وجراحة وتجميل الفم والأسنان وزراعة الأسنان المتقدمة",
  credentialsAr: "بكالوريوس وماجستير جراحة الفم والأسنان (جامعة القاهرة)، زمالة الكلية الملكية للجراحين (إنجلترا - FDSRCS)",
  shortBioAr: "تتخصص د. مريم في الترميم الحيوي المحافظ، وتصميم الابتسامة الرقمية ثلاثية الأبعاد، وزراعة الأسنان بدون ألم. مكرسة لتقديم طب أسنان يخلو من القلق والتوتر مدعوماً بأحدث تقنيات التصوير البصري داخل الفم.",
  fullBioAr: [
      "تشغل د. مريم عادل منصب استشاري أول في طب الأسنان الترميمي المتقدم وصحة الفم والتأهيل التجميلي المجهري في فيلورا هيلث القاهرة. مع أكثر من 15 عاماً من الممارسة السريرية المتفانية، أتمت دراسات الماجستير بمرتبة الشرف بجامعة القاهرة وحصلت على زمالة جراحة الأسنان من الكلية الملكية للجراحين بإنجلترا.",
      "يرتكز منهجها السريري على الحفاظ البيولوجي على أنسجة السن الطبيعية ودمجها بأحدث تقنيات طب الأسنان الرقمي. باستخدام ماسحات ضوئية مجهرية داخل الفم والملاحة الموجهة ثلاثية الأبعاد لزراعة الأسنان، تحقق د. مريم نتائج ترميمية تدوم طويلاً مع التخلص التام من رهبة علاج الأسنان من خلال رعاية هادئة ومتأنية.",
      "في جناح 405 بمركز فيلورا، تتعاون د. مريم بانسجام مع استشاريي الأطفال، وجراحي الوجه والفكين، لترميم وظائف المضغ والابتسامة الطبيعية في أجواء فندقية من الهدوء السريري."
  ],
  quoteAr: "طب الأسنان الحديث يجب أن يحافظ على ما أبدعته الطبيعة، ويرمم دون ألم، ويبعث على الثقة من خلال جمال طبيعي متناسق.",
  philosophyHeadlineAr: "الحفاظ الحيوي على بنية الأسنان بدقة رقمية وتكبير مجهري فائق",
  locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح طب الأسنان الرقمي، الطابق الثالث",
  suiteAr: "جناح 405",
  suiteAddressAr: "قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  nextAvailableAr: "غداً الساعة 11:30 صباحاً",
  nextSlotTimestampAr: "غداً، 11:30 ص",
  locationScheduleAr: "القاهرة الجديدة (الأحد-الخميس) · الشيخ زايد (الأربعاء)",
  badgesAr: ["زميل الكلية الملكية للجراحين (FDSRCS)","معتمدة في تصميم الابتسامة الرقمية (DSD)","رائدة الترميم الحيوي للأسنان"],
  facultyBadgeAr: "استشاري أول طب وجراحة الفم والأسنان المتقدم",
  includesFeatureAr: "يشمل المسح الضوئي البصري ثلاثي الأبعاد داخل الفم",
  urgentNoticeAr: "تصوير رقمي فوري في نفس اليوم وفرز طوارئ إصابات وإصلاح الأسنان متاح دائماً.",
  focusAreasAr: [
      "الترميم الحيوي التحفظي المجهري للأسنان",
      "زراعة وتأهيل الأسنان الموجهة ثلاثية الأبعاد",
      "تصميم الابتسامة الرقمية وعدسات السيراميك الفاخرة",
      "علاج جذور الأسنان بالميكروسكوب بدون ألم",
      "إعادة تأهيل إطباق الفكين الوظيفي الكامل",
      "طب الأسنان بدون خوف باستخدام التهدئة الواعية المريحة"
  ],
  degreesAndCertificationsAr: [
      "زمالة جراحة الأسنان — الكلية الملكية للجراحين (FDSRCS - إنجلترا)",
      "ماجستير الاستعاضة السنية الثابتة وطب الأسنان الترميمي — كلية طب الأسنان، جامعة القاهرة",
      "بكالوريوس طب وجراحة الفم والأسنان بمرتبة الشرف العليا — جامعة القاهرة",
      "أخصائي معتمد، معهد تصميم الابتسامة الرقمية (DSD) — مدريد",
      "ترخيص استشاري طب الأسنان، النقابة العامة لأطباء الأسنان رقم 12480"
  ],
  societyFellowshipsAr: [
      "زميل الكلية الملكية للجراحين بإنجلترا (RCS Eng)",
      "عضو الفريق الدولي لزراعة الأسنان (ITI - سويسرا)",
      "عضو الجمعية الأوروبية لطب الأسنان التجميلي (ESCD)",
      "عضو عامل بالجمعية المصرية لطب الأسنان (EDA)"
  ],
  servicesSectionTitleAr: "العلاجات والبروتوكولات السنية التخصصية",
  servicesSectionSubtitleAr: "تقنيات ترميمية حيوية وتصوير رقمي ثلاثي الأبعاد للأسنان يُنفذ بدقة ميكروسكوبية طفيفة التوغل.",
  servicesNavLabelAr: "العلاجات السنية (6)",
  servicesBadgeLabelAr: "التركيز السريري وأجنحة الإجراءات",
  surgicalProtocolsAr: [
      {
          "title": "تصميم الابتسامة الرقمية ثلاثية الأبعاد وعدسات السيراميك الدقيقة",
          "description": "تخطيط رقمي متقدم لمورفولوجيا الأسنان والوجه ومحاكاة مسبقة للنتيجة قبل لمس الأسنان، مع عدسات سيراميك فائقة الرقة.",
          "duration": "45 دقيقة",
          "badge": "جناح الابتسامة الرقمية DSD",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "زراعة الأسنان الرقمية الموجهة والملاحة الجراحية بدون جراحة",
          "description": "تخطيط ثلاثي الأبعاد لموضع الزرعة بدقة ميكرونية عبر الأشعة المقطعية المخروطية CBCT مع التحميل الفوري للتاج التجميلي.",
          "duration": "45 دقيقة",
          "badge": "جناح جراحة الأسنان الموجهة",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "علاج الجذور المجهري الدقيق بجلسة واحدة بدون ألم",
          "description": "تنظيف وتعقيم القنوات الجذرية باستخدام الميكروسكوب الجراحي عالي التكبير وأنظمة التطهير بالموجات الصوتية.",
          "duration": "40 دقيقة",
          "badge": "جناح علاج الجذور المجهري",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "الحشوات المصبوبة الحيوية (Inlays / Onlays)",
          "description": "ترميم الأسنان المتضررة بحشوات سيراميك تطابق الخصائص الفيزيائية للمينا الطبيعية وتمنع كسر السن.",
          "duration": "35 دقيقة",
          "badge": "معمل الخزف الرقمي الفوري",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "جلسة تبييض الأسنان بالضوء البارد وإزالة التصبغات العميقة",
          "description": "تبييض سريري آمن للمينا مع تطبيق مركبات النانو-هيدروكسيباتيت لمنع الحساسية واستعادة البريق الطبيعي.",
          "duration": "40 دقيقة",
          "badge": "جناح التبييض السريري",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "تقويم الأسنان الشفاف غير المرئي ومحاذاة الفكين",
          "description": "قوالب شفافة متسلسلة مصممة رقمياً بالكامل لتعديل ازدحام الأسنان وإطباق العضة دون أي أسلاك معدنية.",
          "duration": "30 دقيقة",
          "badge": "وحدة التقويم الشفاف",
          "actionText": "تفاصيل البروتوكول"
      }
  ],
  hospitalityFeaturesAr: [
      {
          "title": "أجنحة أسنان بانورامية بدون روائح طبية",
          "description": "إطلالات مريحة وأجهزة تنقية هواء عطرية متطورة تزيل روائح العيادات التقليدية بالكامل لتجربة مهدئة للأعصاب."
      },
      {
          "title": "تقنيات التخدير الرقمي بدون إبرة",
          "description": "أنظمة التخدير الموضعي المحوسبة الخالية من أي ألم، مع توفير سماعات إلغاء الضوضاء وشاشات ترفيه سقفية."
      },
      {
          "title": "أعلى بروتوكولات التعقيم الجراحي فئة Class B",
          "description": "تتبع رقمي مشفر لكل أداة جراحية وأجهزة تعقيم بخاري متطورة تضمن أعلى درجات السلامة السريرية."
      }
  ],
  preparationGuidelinesAr: [
      {
          "title": "الأشعات السابقة وتاريخ العلاجات السنية",
          "description": "يُرجى إحضار أي أشعات بانورامية أو تقارير سابقة لجذور الأسنان أو زراعات تم إجراؤها خلال العامين الأخيرين."
      },
      {
          "title": "قائمة الأدوية الموصوفة وحساسية المواد",
          "description": "إخطار الطبيبة بأي أدوية سيولة أو أدوية هشاشة عظام أو تاريخ حساسية من أدوية البنج الموضعي أو اللاتكس."
      },
      {
          "title": "واقي الأسنان الليلي أو قوالب التقويم الحالية",
          "description": "إذا كنت تستخدم واقياً للأسنان ضد الصكيك الليلي أو قوالب تقويم، يُرجى إحضارها لفحص توازن العضة."
      }
  ],
  operatingScheduleAr: [
      {
          "day": "الأحد",
          "center": "مركز القاهرة الجديدة · جناح 405",
          "time": "10:00 ص – 04:00 م",
          "suite": "جناح طب الأسنان الرقمي 405",
          "focus": "جلسات تصميم الابتسامة الرقمية والفينير",
          "status": "متاح للحجز"
      },
      {
          "day": "الإثنين",
          "center": "مركز القاهرة الجديدة · جناح 405",
          "time": "10:30 ص – 04:30 م",
          "suite": "جناح طب الأسنان الرقمي 405",
          "focus": "جراحات زراعة الأسنان الموجهة بالكمبيوتر",
          "status": "متاح للحجز"
      },
      {
          "day": "الثلاثاء",
          "center": "مركز القاهرة الجديدة · جناح 405",
          "time": "11:00 ص – 05:00 م",
          "suite": "جناح طب الأسنان الرقمي 405",
          "focus": "الترميم الحيوي وعلاج الجذور المجهري",
          "status": "متاح للحجز"
      },
      {
          "day": "الأربعاء",
          "center": "مجمع الشيخ زايد · جناح 210",
          "time": "11:00 ص – 05:30 م",
          "suite": "عيادة كابيتال بروميناد للأسنان",
          "focus": "استشارات التأهيل الفموي الشامل لغرب القاهرة",
          "status": "متاح للحجز"
      },
      {
          "day": "الخميس",
          "center": "مركز القاهرة الجديدة · جناح 405",
          "time": "10:00 ص – 03:30 م",
          "suite": "جناح طب الأسنان الرقمي 405",
          "focus": "فحوصات المتابعة والوقاية الدورية والتبييض",
          "status": "متاح للحجز"
      }
  ],
  testimonialsAr: [
      {
          "name": "أحمد عبد الوهاب",
          "procedure": "زراعة أسنان رقمية موجهة",
          "content": "كنت أخشى زيارة طبيب الأسنان لسنوات طويلة. د. مريم أحدثت فرقاً لا يصدق في حياتي؛ زرعت ضرسين في أقل من نصف ساعة وبدون أي ألم على الإطلاق حتى بعد انتهاء البنج!"
      },
      {
          "name": "مروة الشريف",
          "procedure": "تصميم ابتسامة رقمية (عدسات إيماكس)",
          "content": "الدقة الميكروسكوبية لـ د. مريم استثنائية. أرتني المحاكاة ثلاثية الأبعاد قبل البدء، والنتيجة النهائية فاقت كل توقعاتي وتبدو طبيعية تماماً كأنها أسناني الحقيقية."
      },
      {
          "name": "كريم السلاب",
          "procedure": "إعادة تأهيل إطباق الأسنان الشامل",
          "content": "فريق فيلورا وعيادة د. مريم يقدمون مستوى يضاهي أرقى عيادات زيورخ ولندن. احترام المواعيد والتعقيم والشرح الوافي لكل خطوة يستحق أعلى درجات الإشادة."
      }
  ],
  departmentId: "dentistry",
  credentials: "BDS, MSc, FDSRCS (England), Fellow of the Royal College of Surgeons",
  shortBio: "Specializing in minimally invasive restorative care, digital smile design, and pain-free implant restorations. Dedicated to anxiety-free dentistry supported by state-of-the-art 3D intraoral imaging.",
  fullBio: [
    "Dr. Mariam Adel is Senior Consultant in Advanced Restorative Dentistry, Oral Health, and Micro-Aesthetic Dental Rehabilitation at VELORA Health Cairo. With over 15 years of dedicated clinical practice, she completed her master's training with honors at Cairo University and earned Fellowship in Dental Surgery from the Royal College of Surgeons (England).",
    "Her clinical philosophy bridges biological tooth conservation with cutting-edge digital dentistry. Utilizing high-magnification intraoral scanners, guided implant navigation, and biomimetic bonding, Dr. Mariam achieves enduring restorative results while eliminating dental apprehension through compassionate, unhurried care.",
    "At VELORA Suite 405, she collaborates seamlessly with pediatric specialists, maxillofacial reconstructive surgeons, and head-and-neck oncologists to restore masticatory function and confident smiles in an atmosphere of refined clinical calm."
  ],
  quote: "Modern dentistry should preserve what nature crafted, restore without discomfort, and inspire confidence through natural aesthetics.",
  philosophyHeadline: "Biomimetic Tooth Conservation Guided by High-Magnification Digital Precision",
  rating: 4.96,
  reviewsCount: 840,
  yearsActive: 15,
  patientSatisfaction: "99.6%",
  location: "New Cairo Flagship Center · Suite 405",
  locationId: "new-cairo",
  suite: "Suite 405",
  suiteAddress: "Plot 77, North 90th Street, 5th Settlement, New Cairo",
  phone: "+20 2 2480 1982",
  generalPhone: "+20 2 2480 1982",
  image: "https://images.unsplash.com/photo-1649399046939-7b8112221151?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  badges: ["Fellow of Royal College of Surgeons (FDSRCS)", "Digital Smile Design Certified", "Biomimetic Dentistry Lead"],
  facultyBadge: "SENIOR CONSULTANT OF ADVANCED DENTISTRY",
  consultationFee: "EGP 750",
  consultationDuration: "30 mins",
  includesFeature: "3D Intraoral Optical Scan Included",
  nextAvailable: "Tomorrow at 11:30 AM",
  nextSlotTimestamp: "Tomorrow, 11:30 AM",
  urgentNotice: "Same-day digital imaging & emergency dental trauma triage available.",
  locationSchedule: "New Cairo (Sun-Thu) · Sheikh Zayed (Wed)",
  languages: ["English", "Arabic"],
  timeSlots: ["10:30 AM", "11:30 AM", "01:00 PM", "02:30 PM", "03:45 PM"],
  focusAreas: [
    "Minimally Invasive Biomimetic Restorations",
    "3D Guided Implant Rehabilitation",
    "Digital Smile Design & Ceramic Veneers",
    "Painless Microscopic Endodontics",
    "Full-Arch Functional Rehabilitation",
    "Anxiety-Free Conscious Sedation Dentistry"
  ],
  degreesAndCertifications: [
    "Fellowship in Dental Surgery — Royal College of Surgeons (FDSRCS England)",
    "Master of Science (MSc) in Fixed Prosthodontics & Restorative Dentistry — Cairo University",
    "Bachelor of Dental Surgery (BDS) with High Honors — Faculty of Dentistry, Cairo University",
    "Certified Specialist, Digital Smile Design (DSD) Institute, Madrid",
    "Senior Consultant Dental License, Egyptian Dental Syndicate #12480"
  ],
  societyFellowships: [
    "Fellow, Royal College of Surgeons of England (RCS Eng)",
    "Member, International Team for Implantology (ITI, Switzerland)",
    "Member, European Society of Cosmetic Dentistry (ESCD)",
    "Active Member, Egyptian Dental Association (EDA)"
  ],
  servicesSectionTitle: "Specialized Dental Treatments & Protocols",
  servicesSectionSubtitle: "Biomimetic restorative techniques and 3D digital oral imaging executed with micro-invasive precision.",
  servicesNavLabel: "Dental Treatments (6)",
  surgicalProtocols: [
    {
      number: "1",
      title: "Biomimetic Ceramic Restoration & Micro-Veneers",
      description: "Ultra-conservative tooth preparation guided by high-magnification microscopy and CAD/CAM feldspathic ceramics.",
      duration: "45 - 60 Minutes",
      badge: "Intraoral 3D CAD/CAM",
      actionText: "Protocol Specimen",
      icon: "Sparkles"
    },
    {
      number: "2",
      title: "Computer-Guided Dental Implant Placement",
      description: "CBCT 3D volume navigation allowing flapless, pinpoint titanium fixture placement with minimal postoperative downtime.",
      duration: "45 Minutes",
      badge: "Surgical CBCT Guided",
      actionText: "Protocol Specimen",
      icon: "Microscope"
    },
    {
      number: "3",
      title: "Microscopic Endodontic Root Canal Therapy",
      description: "Rotary nickel-titanium instrumentation and warm vertical gutta-percha obturation under Zeiss surgical magnification.",
      duration: "60 Minutes",
      badge: "High-Magnification Zeiss",
      actionText: "Protocol Specimen",
      icon: "Eye"
    },
    {
      number: "4",
      title: "Full-Mouth Functional Occlusal Rehabilitation",
      description: "Re-establishing collapsed vertical dimension, joint stabilization, and balanced masticatory forces for severe wear cases.",
      duration: "90 Minutes",
      badge: "Kinematic Jaw Analysis",
      actionText: "Protocol Specimen",
      icon: "Activity"
    },
    {
      number: "5",
      title: "Pain-Free Periodontal Laser Decontamination",
      description: "Minimally invasive diode laser therapy targeting subgingival biofilm, preserving root cementum and natural gingival contour.",
      duration: "30 Minutes",
      badge: "Soft-Tissue Diode Laser",
      actionText: "Protocol Specimen",
      icon: "Wind"
    },
    {
      number: "6",
      title: "Comprehensive 3D Digital Triage & Treatment Mapping",
      description: "Color intraoral digital scan, low-dose digital orthopantomography, and customized video preview of treatment outcomes.",
      duration: "30 Minutes",
      badge: "Digital Optical Scan",
      actionText: "Protocol Specimen",
      icon: "ShieldCheck"
    }
  ],
  hospitalityFeatures: [
    {
      title: "Ergonomic Ultra-Silent Treatment Lounge",
      description: "Anatomically contoured memory-foam chairs, noise-cancelling acoustic soundscapes, and overhead ambient screens.",
      icon: "ShieldCheck"
    },
    {
      title: "In-Suite Low-Dose 3D CBCT Imaging",
      description: "Ultra-low-dose digital radiography directly in Suite 405, eliminating referrals to external imaging centers.",
      icon: "Sparkles"
    },
    {
      title: "Medical-Grade Class-B Autoclave Sterilization",
      description: "Triple-vacuum fractional autoclave protocols with individual RFID tracking for every clinical instrument set.",
      icon: "Building2"
    }
  ],
  galleryImages: [
    "/images/dental-suite-chair.jpg",
    "/images/dental-3d-scan.jpg",
    "/images/consultation-lounge.jpg"
  ],
  preparationGuidelines: [
    {
      id: "scans",
      title: "Previous Dental Scans & X-Rays",
      description: "Bring any recent panoramic X-rays, CBCT scans, or dental records taken within the past 12 months on USB or email.",
      icon: "FileText"
    },
    {
      id: "meds",
      title: "Medical & Medication History",
      description: "Provide a list of current prescriptions, especially blood thinners, bisphosphonates, or cardiovascular drugs.",
      icon: "Pill"
    },
    {
      id: "questions",
      title: "Aesthetic Expectations & Goals",
      description: "Note down any functional discomfort, smile aesthetics preferences, or concerns regarding dental anesthesia.",
      icon: "HelpCircle"
    }
  ],
  operatingSchedule: [
    {
      day: "Sunday",
      center: "New Cairo Center · Suite 405",
      time: "10:00 AM – 04:00 PM",
      suite: "Dental Suite 405",
      focus: "Biomimetic Restorations & 3D Diagnostics",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Monday",
      center: "New Cairo Center · Suite 405",
      time: "10:00 AM – 04:00 PM",
      suite: "Dental Suite 405",
      focus: "Guided Implant Surgery & Oral Rehabilitation",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Tuesday",
      center: "New Cairo Center · Suite 405",
      time: "10:00 AM – 04:00 PM",
      suite: "Dental Suite 405",
      focus: "Cosmetic Veneers & Smile Architecture",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Wednesday",
      center: "Sheikh Zayed Complex · Suite 410",
      time: "11:00 AM – 05:00 PM",
      suite: "Capital Promenade Dental Suite",
      focus: "West Cairo Advanced Restorative Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Thursday",
      center: "New Cairo Center · Suite 405",
      time: "10:00 AM – 03:00 PM",
      suite: "Dental Suite 405",
      focus: "Microscopic Endodontics & Follow-ups",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Saturday",
      center: "New Cairo Center · Suite 405",
      time: "11:00 AM – 04:00 PM",
      suite: "Dental Suite 405",
      focus: "Emergency Dental Triage & Routine Screens",
      status: "Available for Booking",
      statusVariant: "open"
    }
  ],
  testimonials: [
    {
      id: "mariam-rev-1",
      name: "Tarek Mansour E.",
      procedure: "Full Ceramic Restoration Patient",
      rating: 5,
      content: "I had severe dental phobia for twenty years until I met Dr. Mariam Adel. Her gentle touch, clear explanations, and modern 3D scanners made the entire process painless. My smile looks completely natural."
    },
    {
      id: "mariam-rev-2",
      name: "Salma K.",
      procedure: "Guided Implant & Crown Patient",
      rating: 5,
      content: "Dr. Mariam restored two missing molars with computer-guided implants. The procedure took less than 40 minutes, and I had zero swelling the next morning. Absolute perfection in clinical dentistry."
    },
    {
      id: "mariam-rev-3",
      name: "Mohamed Abdel-Latif",
      procedure: "Micro-Veneer Smile Architecture",
      rating: 5,
      content: "The level of hospitality and attention to aesthetic detail in Suite 405 is unmatched in Egypt. Dr. Mariam is an artisan who genuinely listens to what you want."
    }
  ],
  collaboratingDoctors: ["layla-mostafa", "nour-el-din-hassan", "sarah-ahmed"]
};

export const DOCTOR_TAREK_DATA = {
  id: "tarek-mansour",
  slug: "tarek-mansour",
  aliases: ["dr-cardiology", "cardiology"],
  name: "Dr. Tarek Mansour",
  nameAr: "د. طارق منصور",
  title: "MD, PhD, FRCP, FESC — Senior Consultant Interventional Cardiologist",
  department: "Cardiology & Vascular",
  departmentAr: "أمراض وجراحة القلب والأوعية الدموية",
  titleAr: "استشاري أول أمراض القلب والأوعية الدموية والقسطرة التداخلية",
  credentialsAr: "دكتوراه أمراض القلب والأوعية الدموية (جامعة عين شمس)، زميل الكلية الملكية للأطباء (FRCP - المملكة المتحدة)، زميل الجمعية الأوروبية لأمراض القلب (FESC)",
  shortBioAr: "أ.د. طارق منصور رائد في القسطرة التداخلية للشرايين التاجية، والتصوير بالموجات فوق الصوتية داخل الشريان (IVUS)، والرعاية الوقائية الشاملة للقلب مع أكثر من 22 عاماً من القيادة السريرية والأكاديمية.",
  fullBioAr: [
      "يشغل الأستاذ الدكتور طارق منصور منصب استشاري أول أمراض القلب التداخلية ومدير مركز التشخيص القلبي الوعائي في فيلورا هيلث. مع أكثر من 22 عاماً من الريادة السريرية والأكاديمية، أتم أبحاث الدكتوراه في ديناميكا الدم التاجية المعقدة بجامعة عين شمس ونال زمالات القسطرة المتقدمة في لندن وباريس.",
      "أجرى د. طارق أكثر من 6000 قسطرة قلبية تشخيصية وتداخلية ناجحة، وكان رائداً في استخدام الموجات فوق الصوتية داخل الأوعية (IVUS) والتصوير البصري المقطعي المترابط (OCT) لتثبيت الدعامات التاجية بدقة متناهية على مستوى الشرق الأوسط.",
      "في عيادته الاستشارية بجناح 102 في فيلورا، يقود برنامجاً رائداً للوقاية الأولية من الأزمات القلبية يجمع بين موجات صدى القلب رباعية الأبعاد (4D Strain Echo)، ومؤشرات التصلب العصيدي الحيوية، وخطة علاجية وتغذوية مخصصة لحماية القلب لعقود قادمة."
  ],
  quoteAr: "صحة القلب والأوعية الدموية تبدأ بالتشخيص الدقيق المبكر، والتناغم مع نمط الحياة، والتدخلات السريرية التي تحافظ على حيوية المريض لسنوات طويلة.",
  philosophyHeadlineAr: "دقة متناهية في تصوير شرايين القلب تتكامل مع وقاية استباقية صارمة",
  locationAr: "المركز الرئيسي بالقاهرة الجديدة · مركز القلب والأوعية الدموية، الطابق الأول",
  suiteAr: "جناح 102",
  suiteAddressAr: "قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  nextAvailableAr: "الأربعاء الساعة 3:00 مساءً",
  nextSlotTimestampAr: "الأربعاء، 3:00 م",
  locationScheduleAr: "القاهرة الجديدة (الأحد-الأربعاء) · الشيخ زايد (الخميس)",
  badgesAr: ["زميل الجمعية الأوروبية لأمراض القلب (FESC)","زميل الكلية الملكية للأطباء (FRCP)","رائد القسطرة القلبية التداخلية"],
  facultyBadgeAr: "استشاري أول أمراض القلب والقسطرة التداخلية",
  includesFeatureAr: "يشمل تخطيط القلب الكهربائي الرقمي بـ 12 اتجاهاً",
  urgentNoticeAr: "بروتوكول تفعيل فوري لمعمل القسطرة التداخلية وطوارئ القلب على مدار 24/7.",
  focusAreasAr: [
      "قسطرة وتوسيع الشرايين التاجية المعقدة وتركيب الدعامات",
      "إيكو القلب رباعي الأبعاد وتقييم تشوه عضلة القلب (Strain)",
      "تشخيص اضطرابات النظم القلبي ومراقبة الهولتر الممتدة",
      "إدارة مخاطر المتلازمة الأيضية وضبط دهون الدم المتقدم",
      "علاج ارتفاع ضغط الدم المقاوم وفحص الدوبلر الوعائي",
      "تقييم المخاطر القلبية قبل العمليات الجراحية الكبرى"
  ],
  degreesAndCertificationsAr: [
      "دكتوراه أمراض القلب والأوعية الدموية — كلية الطب، جامعة عين شمس",
      "زميل الكلية الملكية للأطباء (FRCP - لندن)",
      "زميل الجمعية الأوروبية لأمراض القلب (FESC)",
      "دبلوم القسطرة التداخلية للشرايين التاجية — جامعة باريس الجنوبية",
      "ترخيص استشاري أول أمراض القلب، نقابة أطباء مصر رقم 10452"
  ],
  societyFellowshipsAr: [
      "زميل الجمعية الأوروبية لأمراض القلب (ESC)",
      "زميل الكلية الملكية للأطباء بالمملكة المتحدة (RCP London)",
      "عضو الجمعية الأمريكية لتخطيط صدى القلب (ASE)",
      "عضو مجلس إدارة الجمعية المصرية لأمراض القلب (EgSC)"
  ],
  servicesSectionTitleAr: "البروتوكولات التشخيصية والتداخلية للقلب",
  servicesSectionSubtitleAr: "أعلى معايير تشخيص شرايين وصمامات القلب بالموجات الصوتية المتقدمة وتقنيات التصوير الوعائي الدقيقة.",
  servicesNavLabelAr: "بروتوكولات القلب (6)",
  servicesBadgeLabelAr: "التركيز السريري وأجنحة الإجراءات",
  surgicalProtocolsAr: [
      {
          "title": "تخطيط صدى القلب المتقدم رباعي الأبعاد (4D Strain Echo)",
          "description": "تصوير ديناميكي دقيق لقياس كفاءة غرف وصمامات القلب ودرجة تشوه ألياف عضلة القلب لاكتشاف القصور المبكر قبل الأعراض.",
          "duration": "40 دقيقة",
          "badge": "جناح تصوير صدى القلب 4D",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "التصوير الوعائي والموجات فوق الصوتية داخل الشريان (IVUS / OCT)",
          "description": "فحص مجهري فائق الدقة لبطانة الشرايين التاجية لتقييم الترسبات وتحديد الحجم الأمثل للدعامة التاجية الدوائية بدقة متناهية.",
          "duration": "45 دقيقة",
          "badge": "معمل القسطرة التداخلية الهجين",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "مراقبة هولتر الرقمية المستمرة لاضطرابات النظم القلبي (72 ساعة)",
          "description": "مسجل تخطيط قلب مدمج وخفيف الوزن يسجل كل نبضة قلبية لتحليل الخفقان ونوبات تسارع أو تباطؤ ضربات القلب.",
          "duration": "30 دقيقة",
          "badge": "وحدة الفيسيولوجيا الكهربية للقلب",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "اختبار الجهد القلبي الرقمي وتحليل غازات التنفس (CPET)",
          "description": "تقييم تكاملي للأداء القلبي والرئوي أثناء الجهد المتدرج لتحديد أسباب ضيق التنفس غير المبرر وقياس اللياقة القلبية.",
          "duration": "40 دقيقة",
          "badge": "جناح اختبارات الجهد السريري",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "مسار ضبط دهون الدم الوراثية وتصلب الشرايين الاستباقي",
          "description": "تحليل البروتينات الدهنية المتقدمة (ApoB, Lp(a)) مع قياس سُمك بطانة الشريان السباتي لمنع حدوث الجلطات.",
          "duration": "35 دقيقة",
          "badge": "عيادة الوقاية القلبية والأيضية",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "فحص وتحديد استقرار ارتفاع ضغط الدم العصي على العلاج",
          "description": "تقييم شامل عبر قياس ضغط الدم المتنقل (ABPM) واستبعاد الأسباب الثانوية (كالشرايين الكلوية والغدد) وتخصيص العلاج.",
          "duration": "30 دقيقة",
          "badge": "وحدة قياس ضغط الدم الديناميكي",
          "actionText": "تفاصيل البروتوكول"
      }
  ],
  hospitalityFeaturesAr: [
      {
          "title": "أجنحة فحص قلبي مجهزة بأنظمة مراقبة هادئة",
          "description": "أجهزة متقدمة مدمجة بدون شاشات صاخبة أو تنبيهات مزعجة، مما يتيح فحصاً دقيقاً في بيئة سريرية مريحة للغاية."
      },
      {
          "title": "معمل القسطرة الهجين المتوافق مع معايير JCI",
          "description": "غرف عمليات وقسطرة متطورة بأقل جرعات إشعاعية ممكنة، مع غرف إفاقة خاصة وخدمة تمريضية فائقة التخصص."
      },
      {
          "title": "ربط رقمي مشفر مع استشاريي القلب في أوروبا",
          "description": "إمكانية أخذ رأي طبي استشاري مشترك من كبرى مراكز القلب في لندن وباريس للحالات المعقدة في غضون 24 ساعة."
      }
  ],
  preparationGuidelinesAr: [
      {
          "title": "أحدث رسم قلب وأشعات إيكو سابقة",
          "description": "يُرجى إحضار تقارير الإيكو وأفلام القسطرة السابقة (CD) وأي فحوصات دم حديثة خاصة بإنزيمات القلب أو دهون الدم."
      },
      {
          "title": "قائمة أدوية القلب وضغط الدم الحالية",
          "description": "إحضار عبوات أو أسماء أدوية الضغط ومثبطات بيتا ومسيلات الدم لمعرفة مواعيد تناولها وتعديلها إذا لزم الأمر."
      },
      {
          "title": "ارتداء ملابس مريحة من قطعتين",
          "description": "ارتداء قميص أو بلوزة يسهل فك أزرارها لتسهيل تركيب أقطاب رسم القلب ومسبار فحص الإيكو دون أي إزعاج."
      }
  ],
  operatingScheduleAr: [
      {
          "day": "الأحد",
          "center": "مركز القاهرة الجديدة · جناح 102",
          "time": "01:30 م – 07:00 م",
          "suite": "مركز القلب والأوعية الدموية 102",
          "focus": "عيادة فحص إيكو القلب رباعي الأبعاد ومتابعة الضغط",
          "status": "متاح للحجز"
      },
      {
          "day": "الإثنين",
          "center": "مركز القاهرة الجديدة · جناح 102",
          "time": "02:00 م – 08:00 م",
          "suite": "مركز القلب والأوعية الدموية 102",
          "focus": "استشارات ما بعد القسطرة وتقييم الشرايين التاجية",
          "status": "متاح للحجز"
      },
      {
          "day": "الثلاثاء",
          "center": "مركز القاهرة الجديدة · جناح 102",
          "time": "01:30 م – 07:30 م",
          "suite": "مركز القلب والأوعية الدموية 102",
          "focus": "عيادة فحص اضطرابات النظم القلبي وتركيب الهولتر",
          "status": "متاح للحجز"
      },
      {
          "day": "الأربعاء",
          "center": "مركز القاهرة الجديدة · جناح 102",
          "time": "02:00 م – 08:00 م",
          "suite": "مركز القلب والأوعية الدموية 102",
          "focus": "تقييم مخاطر القلب والوقاية الأولية المتقدمة",
          "status": "متاح للحجز"
      },
      {
          "day": "الخميس",
          "center": "مجمع الشيخ زايد · جناح 114",
          "time": "01:00 م – 06:30 م",
          "suite": "مركز القلب بكابيتال بروميناد",
          "focus": "استشارات أمراض القلب التخصصية لغرب القاهرة",
          "status": "متاح للحجز"
      }
  ],
  testimonialsAr: [
      {
          "name": "لواء متقاعد مجدي رفعت",
          "procedure": "قسطرة تاجية علاجية وتثبيت دعامة دوائية",
          "content": "د. طارق أنقذ حياتي بفضل الله ثم خبرته الفذة. شرح لي ولأسرتي كل تفصيلة في القسطرة التداخلية بمنتهى الهدوء والثقة. الرعاية في فيلورا نموذج للفخر الطبي."
      },
      {
          "name": "سامية خليل",
          "procedure": "متابعة قصور عضلة القلب وارتفاع ضغط الدم",
          "content": "كنت أعاني من نهجان مستمر وضيق في التنفس لشهور. بفضل دقة تشخيص د. طارق وتعديله للأدوية، استعدت نشاطي وقدرتي على المشي يومياً دون تعب."
      },
      {
          "name": "م. حسام البحيري",
          "procedure": "فحص وقائي شامل للقلب مع إيكو 4D",
          "content": "التقنيات المستخدمة في عيادة د. طارق تضاهي مراكز هارفارد ومايو كلينك. فحص متأنٍ واهتمام بأدق التفاصيل الوقائية، أنصح كل من يهتم بصحته بزيارته."
      }
  ],
  departmentId: "cardiology",
  credentials: "MD, PhD, FRCP (UK), Fellow of European Society of Cardiology (FESC), Cairo University Chair",
  shortBio: "Prof. Dr. Tarek Mansour is a pioneer in complex coronary interventions, intravascular ultrasound (IVUS), and preventative cardiac care with over 22 years of leadership in cardiovascular medicine.",
  fullBio: [
    "Prof. Dr. Tarek Mansour is Senior Consultant Interventional Cardiologist and Director of Cardiovascular Diagnostics at VELORA Health. With over 22 years of surgical and clinical leadership, he completed his doctoral research in complex coronary hemodynamics at Cairo University and advanced interventional fellowships in London and Paris.",
    "He has performed over 6,000 diagnostic and therapeutic cardiac catheterizations, pioneering the use of Intravascular Ultrasound (IVUS) and Optical Coherence Tomography (OCT) for high-precision coronary stent optimization throughout the Middle East.",
    "In his outpatient practice at VELORA Suite 102, Prof. Dr. Tarek champions aggressive primary cardiovascular prevention, combining 4D strain echocardiography, biomarker profiling, and individualized lifestyle triage to prevent coronary events decades before symptoms appear."
  ],
  quote: "Cardiovascular wellness is built on early precision diagnosis, lifestyle synergy, and interventions that preserve long-term vitality.",
  philosophyHeadline: "Intravascular Imaging Precision Married with Proactive Cardiovascular Prevention",
  rating: 4.99,
  reviewsCount: 512,
  yearsActive: 22,
  patientSatisfaction: "99.8%",
  location: "New Cairo Flagship Center · Cardiac Diagnostic Suite 102",
  locationId: "new-cairo",
  suite: "Suite 102",
  suiteAddress: "Plot 77, North 90th Street, 5th Settlement, New Cairo",
  phone: "+20 2 2480 1982",
  generalPhone: "+20 2 2480 1982",
  image: "/images/doctor-tarek.jpg",
  badges: ["European Cardiology Fellow (FESC)", "Royal College of Physicians (FRCP)", "Lead Interventional Catheterization"],
  facultyBadge: "SENIOR CONSULTANT INTERVENTIONAL CARDIOLOGIST",
  consultationFee: "EGP 1,500",
  consultationDuration: "35 mins",
  includesFeature: "Resting 12-Lead Digital ECG Included",
  nextAvailable: "Wednesday at 3:00 PM",
  nextSlotTimestamp: "Wednesday, 3:00 PM",
  urgentNotice: "24/7 Primary Angioplasty & Emergency Cardiac Cath Lab activation protocol.",
  locationSchedule: "New Cairo (Sun-Wed) · Sheikh Zayed (Thu)",
  languages: ["English", "Arabic", "French"],
  timeSlots: ["01:30 PM", "02:15 PM", "03:00 PM", "03:45 PM", "05:00 PM"],
  focusAreas: [
    "Complex Coronary Interventions & Stenting",
    "4D Echocardiography & Myocardial Strain",
    "Arrhythmia & Ambulatory Holter Monitoring",
    "Cardio-Metabolic Risk & Lipid Precision",
    "Refractory Hypertension & Vascular Doppler",
    "Pre-Operative Cardiac Risk Stratification"
  ],
  degreesAndCertifications: [
    "PhD in Cardiovascular Medicine — Cairo University Faculty of Medicine",
    "Fellow of the Royal College of Physicians (FRCP, Edinburgh)",
    "Fellow of the European Society of Cardiology (FESC)",
    "Senior Clinical Fellowship in Interventional Cardiology — Bichat Hospital, Paris",
    "Senior Consultant License in Cardiology — Egyptian Medical Syndicate #10429"
  ],
  societyFellowships: [
    "Fellow, European Society of Cardiology (FESC)",
    "Fellow, Royal College of Physicians (FRCP, UK)",
    "Executive Member, Egyptian Society of Cardiology (EgSC)",
    "Member, European Association of Percutaneous Cardiovascular Interventions (EAPCI)"
  ],
  servicesSectionTitle: "Cardiovascular Diagnostic Protocols & Treatments",
  servicesSectionSubtitle: "High-resolution 4D hemodynamic imaging and catheterization protocols executed to international ESC standards.",
  servicesNavLabel: "Cardiology Protocols (6)",
  surgicalProtocols: [
    {
      number: "1",
      title: "Intravascular Ultrasound (IVUS) Guided Coronary Angioplasty",
      description: "Sub-millimeter luminal stent optimization resolving complex bifurcation lesions, calcifications, and chronic total occlusions.",
      duration: "45 - 75 Minutes",
      badge: "Cardiac Cath Lab Suite",
      actionText: "Protocol Specimen",
      icon: "Microscope"
    },
    {
      number: "2",
      title: "4D Speckle-Tracking Transthoracic Echocardiography",
      description: "Advanced myocardial strain imaging detecting subclinical heart muscle dysfunction before ejection fraction declines.",
      duration: "35 Minutes",
      badge: "GE Vivid E95 4D",
      actionText: "Protocol Specimen",
      icon: "Activity"
    },
    {
      number: "3",
      title: "Comprehensive Cardio-Metabolic Plaque Stratification",
      description: "Integration of high-sensitivity troponin, Lipoprotein(a), coronary calcium score correlation, and arterial stiffness mapping.",
      duration: "40 Minutes",
      badge: "Preventive Cardiac Hub",
      actionText: "Protocol Specimen",
      icon: "ShieldCheck"
    },
    {
      number: "4",
      title: "Extended 14-Day Waterproof ECG Patch Monitoring",
      description: "Unobtrusive continuous ambulatory cardiac recording for elusive arrhythmias, atrial fibrillation, and unexplained syncope.",
      duration: "14-Day Diagnostic Window",
      badge: "Ambulatory Telemetry",
      actionText: "Protocol Specimen",
      icon: "Clock"
    },
    {
      number: "5",
      title: "Refractory Hypertension Precision Evaluation",
      description: "Renal artery duplex ultrasound, 24-hour ambulatory blood pressure mapping, and secondary endocrine workup.",
      duration: "30 Minutes",
      badge: "Vascular Diagnostic Suite",
      actionText: "Protocol Specimen",
      icon: "Wind"
    },
    {
      number: "6",
      title: "Pre-Operative Non-Cardiac Surgical Risk Clearance",
      description: "Structured cardiac risk assessment (Revised Cardiac Risk Index) with rapid echocardiographic triage for major surgeries.",
      duration: "30 Minutes",
      badge: "Same-Day Surgical Triage",
      actionText: "Protocol Specimen",
      icon: "Eye"
    }
  ],
  hospitalityFeatures: [
    {
      title: "GE Vivid E95 4D Echocardiography Suite",
      description: "State-of-the-art cardiovascular imaging workstation with AI-assisted wall motion tracking and zero-wait reporting.",
      icon: "ShieldCheck"
    },
    {
      title: "Private Telemetry Observation & Recovery Bays",
      description: "Equipped with continuous multi-parameter ECG monitoring, emergency resuscitation carts, and discrete nurse call stations.",
      icon: "Sparkles"
    },
    {
      title: "Direct PACS Multi-Screen Diagnostic Console",
      description: "Ultra-high definition 4K interactive monitors allowing patients and families to inspect their angiograms transparently.",
      icon: "Building2"
    }
  ],
  galleryImages: [
    "/images/consultation-lounge.jpg",
    "/images/private-recovery-room.jpg",
    "/images/3d-virtual-suite.jpg"
  ],
  preparationGuidelines: [
    {
      id: "ecg",
      title: "Previous ECG & Angiography Discs",
      description: "Please bring previous resting ECG tracings, echocardiogram reports, or catheterization video discs from other centers.",
      icon: "FileText"
    },
    {
      id: "meds",
      title: "Complete Cardiac Drug Prescriptions",
      description: "Bring the actual boxes of all blood pressure, cholesterol, beta-blocker, or blood thinner medications you currently take.",
      icon: "Pill"
    },
    {
      id: "apparel",
      title: "Comfortable Two-Piece Attire",
      description: "Wear comfortable, loose-fitting two-piece clothing for quick attachment of ECG electrodes and ultrasound transducer placement.",
      icon: "HelpCircle"
    }
  ],
  operatingSchedule: [
    {
      day: "Sunday",
      center: "New Cairo Center · Suite 102",
      time: "02:00 PM – 07:30 PM",
      suite: "Cardiac Diagnostic Suite 102",
      focus: "4D Echocardiography & Cardio-Metabolic Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Monday",
      center: "New Cairo Center · Cath Lab Wing",
      time: "08:00 AM – 02:00 PM",
      suite: "Interventional Catheterization Lab",
      focus: "Coronary Angioplasty & IVUS Stenting",
      status: "Operative Blocks",
      statusVariant: "restricted"
    },
    {
      day: "Tuesday",
      center: "New Cairo Center · Suite 102",
      time: "02:00 PM – 07:30 PM",
      suite: "Cardiac Diagnostic Suite 102",
      focus: "Arrhythmia Clinic & Holter Consultations",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Wednesday",
      center: "New Cairo Center · Suite 102",
      time: "02:00 PM – 08:00 PM",
      suite: "Cardiac Diagnostic Suite 102",
      focus: "General Cardiology & Pre-Op Cardiac Clearance",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Thursday",
      center: "Sheikh Zayed Complex · Suite 210",
      time: "03:00 PM – 08:30 PM",
      suite: "Capital Promenade Cardiology Suite",
      focus: "West Cairo Regional Cardiac Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Saturday",
      center: "New Cairo Center · Suite 102",
      time: "11:00 AM – 04:00 PM",
      suite: "Cardiac Diagnostic Suite 102",
      focus: "Preventive Heart Health & Checkups",
      status: "Available for Booking",
      statusVariant: "open"
    }
  ],
  testimonials: [
    {
      id: "tarek-rev-1",
      name: "Ambassador Nabil Fahmy",
      procedure: "Coronary Angioplasty & Stenting Patient",
      rating: 5,
      content: "Prof. Dr. Tarek Mansour is a master of his craft. He walked me through my coronary angiogram with crystal clarity and performed the stenting procedure with utmost precision. I felt safe every second."
    },
    {
      id: "tarek-rev-2",
      name: "Hoda El-Wakil",
      procedure: "Arrhythmia & Holter Management",
      rating: 5,
      content: "For over three years, doctors dismissed my heart palpitations as simple anxiety. Prof. Tarek placed a 14-day patch and identified the exact supraventricular rhythm issue within 48 hours. Life-changing care."
    },
    {
      id: "tarek-rev-3",
      name: "Eng. Amr Soliman",
      procedure: "Cardio-Metabolic Preventive Care",
      rating: 5,
      content: "The level of thoroughness at Suite 102 is world-class. From the 4D echo to the lipid profile analysis, Prof. Dr. Tarek gives you his undivided attention and a clear roadmap for cardiac health."
    }
  ],
  collaboratingDoctors: ["layla-mostafa", "nour-el-din-hassan", "sarah-ahmed"]
};

export const DOCTOR_SARAH_DATA = {
  id: "sarah-ahmed",
  slug: "sarah-ahmed",
  aliases: ["dr-dermatology", "dermatology"],
  name: "Dr. Sarah Ahmed",
  nameAr: "د. سارة أحمد",
  title: "MD, MSc — Senior Consultant Dermatologist & Cutaneous Laser Specialist",
  department: "Dermatology & Laser",
  departmentAr: "الأمراض الجلدية والليزر",
  titleAr: "استشاري أول الأمراض الجلدية والعلاج بالليزر وجراحة الجلد التجميلية",
  credentialsAr: "دكتوراه وماجستير الأمراض الجلدية (جامعة القاهرة)، زمالة الكلية الملكية للأطباء (لندن - FRCP)",
  shortBioAr: "تمتلك د. سارة أحمد أكثر من 14 عاماً من الخبرة السريرية في الأمراض الجلدية المتقدمة، والعلاج بالليزر الجلدي، والمسح الرقمي للشامات (FotoFinder)، وعلاج الأمراض الجلدية الالتهابية المزمنة.",
  fullBioAr: [
      "تشغل د. سارة أحمد منصب استشاري أول الأمراض الجلدية ورئيسة وحدة الليزر والضوء الجلدي في فيلورا هيلث. بعد استكمال فترات تدريبها الإكلينيكي في المستشفيات الجامعية بالقاهرة، أتمت زمالاتها التخصصية في علاجات الليزر وأمراض الجلد الالتهابية بمعهد سانت جون للأمراض الجلدية المرموق في لندن.",
      "تدمج ممارستها بين تنظير الجلد المحوسب (Dermoscopy) والتصوير الرقمي الشامل للجسم مع أحدث العلاجات البيولوجية والطبية. نشرت د. سارة أبحاثاً محورية حول بروتوكولات الوردية الشديدة، وإدارة الصدفية المستعصية، وإعادة بناء الندبات بعد الحوادث بأشعة الليزر التجديدية.",
      "في عيادة 304 بفيلورا، تمنح د. سارة استشارات هادئة وخاصة يتم فيها فحص مشكلات الجلد ظاهرياً ومناعيّاً لضمان نتائج علاجية مستدامة تحافظ على صحة ونضارة البشرة الطبيعية."
  ],
  quoteAr: "صحة الجلد هي مرآة العافية الداخلية للجسم. نقترب من كل استشارة سريرية بصرامة تشخيصية ورهافة جمالية بالغة.",
  philosophyHeadlineAr: "طب جلدي قائم على الدلائل السريرية وعناية متقدمة بالليزر الدقيق",
  locationAr: "المركز الرئيسي بالقاهرة الجديدة · مركز الجلدية والليزر، الطابق الثالث",
  suiteAr: "عيادة 304",
  suiteAddressAr: "قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  nextAvailableAr: "غداً الساعة 10:30 صباحاً",
  nextSlotTimestampAr: "غداً، 10:30 ص",
  locationScheduleAr: "القاهرة الجديدة (الأحد-الأربعاء) · الشيخ زايد (السبت)",
  badgesAr: ["زميل جمعية لندن للأمراض الجلدية","أخصائي معتمد في FotoFinder للشامات","مسؤول سلامة الليزر الجلدي"],
  facultyBadgeAr: "استشاري أول الأمراض الجلدية والليزر",
  includesFeatureAr: "يشمل فحص الشامات والبشرة بالديرموسكوب المستقطب",
  urgentNoticeAr: "فحص عينات وخزعات الجلد المخبرية في نفس اليوم وفرز نوبات الالتهاب الجلدي الحادة.",
  focusAreasAr: [
      "الأمراض الجلدية السريرية وبروتوكولات الوردية وحب الشباب",
      "المسح الرقمي الشامل لخرائط الشامات والوقاية من أورام الجلد",
      "علاج الإكزيما والصدفية المتقدم بالعلاجات البيولوجية",
      "تجديد وترميم سطح البشرة بالليزر الجزئي (Fractional Laser)",
      "علاج تساقط الشعر التفاعلي والوراثي بالحقن التجديدي",
      "إزالة التصبغات والندبات الجراحية والحروق بأحدث المنظومات"
  ],
  degreesAndCertificationsAr: [
      "دكتوراه في الأمراض الجلدية والليزر — كلية الطب، جامعة القاهرة",
      "زمالة الكلية الملكية للأطباء (FRCP - لندن)",
      "ماجستير الأمراض الجلدية والتناسلية — مستشفيات قصر العيني",
      "شهادة الاعتماد الدولية لمسح الشامات بالذكاء الاصطناعي (FotoFinder - ألمانيا)",
      "ترخيص استشاري الأمراض الجلدية، نقابة أطباء مصر رقم 16730"
  ],
  societyFellowshipsAr: [
      "زميل الكلية الملكية للأطباء (المملكة المتحدة)",
      "عضو الأكاديمية الأوروبية للأمراض الجلدية والتناسلية (EADV)",
      "عضو الجمعية الدولية لتنظير الجلد (IDS)",
      "عضو الجمعية المصرية للأمراض الجلدية والتناسلية (ESDV)"
  ],
  servicesSectionTitleAr: "البروتوكولات الجلدية والعلاجية بالليزر",
  servicesSectionSubtitleAr: "تشخيص دقيق لمشكلات الجلد وعلاجات متقدمة بالليزر تهدف لاستعادة توازن ونضارة البشرة الصحية.",
  servicesNavLabelAr: "البروتوكولات الجلدية (6)",
  servicesBadgeLabelAr: "التركيز السريري وأجنحة الإجراءات",
  surgicalProtocolsAr: [
      {
          "title": "المسح الرقمي الكامل لخرائط الشامات (FotoFinder Total-Body Mapping)",
          "description": "توثيق مجهري رقمي لجميع شامات الجسم بدقة فائقة بالذكاء الاصطناعي للمتابعة الدورية واكتشاف أي تغيرات مبكرة.",
          "duration": "45 دقيقة",
          "badge": "جناح الفحص الرقمي للشامات",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "إعادة بناء وتجديد البشرة بالليزر الجزئي (Fractional CO2 Laser)",
          "description": "علاج مجهري متطور لندبات حب الشباب وآثار الجروح والتجاعيد لتحفيز إنتاج الكولاجين الطبيعي مع أقل فترة تعافٍ.",
          "duration": "40 دقيقة",
          "badge": "جناح الليزر الجراحي المتقدم",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "بروتوكول إدارة الوردية واحمرار الوجه بالضوء النبضي المكثف (IPL / Vascular)",
          "description": "استهداف الأوعية الدموية الدقيقة المتوسعة في الوجه وتخفيف الالتهاب المزمن للجلد الحساس بدون تقشير قاسي.",
          "duration": "30 دقيقة",
          "badge": "جناح الليزر الوعائي",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "علاج الصدفية والإكزيما الحادة بالعلاجات البيولوجية الموجهة",
          "description": "تقييم مناعي شامل واختيار العلاج البيولوجي الأنسب لإيقاف الالتهاب الجلدي المزمن وإعادة الراحة التامة للمريض.",
          "duration": "35 دقيقة",
          "badge": "عيادة المناعة الجلدية المتخصصة",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "بروتوكول علاج تساقط الشعر بالبلازما الغنية بالصفائح والخلايا السلفية",
          "description": "تنشيط بصيلات الشعر الضعيفة وإيقاف التساقط الوراثي والتفاعلي عبر تقنيات الحقن المجهري الدقيق والمستخلصات الحيوية.",
          "duration": "35 دقيقة",
          "badge": "وحدة علاج وأبحاث الشعر",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "علاج التصبغات العميقة والكلف بأنظمة ليزر البيكو ثانية (Picosecond)",
          "description": "تفتيت جزيئات الميلانين الزائدة بدقة ضوئية فائقة دون إحداث حرارة مفرطة أو تصبغات عكسية في البشرة الشرقية.",
          "duration": "30 دقيقة",
          "badge": "جناح الليزر التصبغي الدقيق",
          "actionText": "تفاصيل البروتوكول"
      }
  ],
  hospitalityFeaturesAr: [
      {
          "title": "أجنحة ليزر مجهزة بنظام تبريد تلامسي وهواء نقي",
          "description": "تقنيات تبريد مدمجة تضمن جلسات ليزر مريحة للغاية بدون ألم، مع حماية تامة لطبقات الجلد السطحية."
      },
      {
          "title": "خصوصية مطلقة لتقييم وفحص كامل الجسم",
          "description": "أجنحة فحص خاصة مزودة بمرافق تبديل ملابس معقمة ومرافقة تمريضية دائمة لضمان راحة وخصوصية المرضى."
      },
      {
          "title": "صيدلية جلدية تخصصية متكاملة داخل المركز",
          "description": "توفير كافة المركبات العلاجية ومستحضرات العناية الطبية المعتمدة دولياً مباشرة دون عناء البحث."
      }
  ],
  preparationGuidelinesAr: [
      {
          "title": "القدوم بدون مكياج أو كريمات أساس",
          "description": "يُرجى عدم وضع أي مساحيق تجميل أو كريمات مرطبة ملونة في يوم الزيارة لتمكين الفحص المجهري الدقيق بالديرموسكوب."
      },
      {
          "title": "قائمة كريمات التقشير والأدوية الجلدية الحالية",
          "description": "إحضار أو تصوير كافة كريمات الكورتيزون أو مشتقات فيتامين أ (الريتينويد) والمضادات الحيوية المستخدمة مؤخراً."
      },
      {
          "title": "التوقف عن جلسات التسمير قبل الفحص بأسبوعين",
          "description": "تجنب التعرض المباشر لأشعة الشمس الحارقة أو جلسات التان لتقييم صبغة الجلد الحقيقية بدقة."
      }
  ],
  operatingScheduleAr: [
      {
          "day": "الأحد",
          "center": "مركز القاهرة الجديدة · عيادة 304",
          "time": "10:30 ص – 04:30 م",
          "suite": "مركز الجلدية والليزر 304",
          "focus": "جلسات مسح الشامات والتشخيص الجلدي السريري",
          "status": "متاح للحجز"
      },
      {
          "day": "الإثنين",
          "center": "مركز القاهرة الجديدة · عيادة 304",
          "time": "11:00 ص – 05:00 م",
          "suite": "مركز الجلدية والليزر 304",
          "focus": "علاجات الليزر التجديدي والندبات وحب الشباب",
          "status": "متاح للحجز"
      },
      {
          "day": "الثلاثاء",
          "center": "مركز القاهرة الجديدة · عيادة 304",
          "time": "10:30 ص – 04:00 م",
          "suite": "مركز الجلدية والليزر 304",
          "focus": "عيادة الصدفية والإكزيما والعلاجات البيولوجية",
          "status": "متاح للحجز"
      },
      {
          "day": "الأربعاء",
          "center": "مركز القاهرة الجديدة · عيادة 304",
          "time": "11:00 ص – 05:00 م",
          "suite": "مركز الجلدية والليزر 304",
          "focus": "جلسات الليزر الوعائي وحقن علاج تساقط الشعر",
          "status": "متاح للحجز"
      },
      {
          "day": "السبت",
          "center": "مجمع الشيخ زايد · جناح 308",
          "time": "10:00 ص – 03:30 م",
          "suite": "عيادات الجلدية بكابيتال بروميناد",
          "focus": "استشارات الأمراض الجلدية والليزر لغرب القاهرة",
          "status": "متاح للحجز"
      }
  ],
  testimonialsAr: [
      {
          "name": "هبة الأنصاري",
          "procedure": "علاج ندبات حب الشباب بالليزر الجزئي",
          "content": "عانيت من آثار حب الشباب لأكثر من 8 سنوات وجربت عيادات كثيرة. د. سارة كانت صريحة ودقيقة للغاية في وضع الخطة. بعد 3 جلسات فقط، تحسنت بشرتي بنسبة تفوق 80% وأصبحت ناعمة ومشرقة."
      },
      {
          "name": "ياسمين القاضي",
          "procedure": "المسح الشامل لخرائط الشامات FotoFinder",
          "content": "الفحص دقيق جداً ويعطي طمأنينة لا توصف. د. سارة فحصت كل شامة بجهاز الذكاء الاصطناعي وشرحت لي الفروق بالتفصيل. المركز على أعلى مستوى من النظافة والاحترافية."
      },
      {
          "name": "طارق عبد العزيز",
          "procedure": "علاج الصدفية المستعصية بالأدوية البيولوجية",
          "content": "د. سارة غيرت حياتي بعد سنوات من المعاناة مع الصدفية. متابعة دورية واهتمام حقيقي بالحالة، والأعراض اختفت تماماً خلال أسابيع معدودة."
      }
  ],
  departmentId: "dermatology",
  credentials: "MD, MSc Dermatology (Cairo University), Fellowship of Royal College of Physicians (London)",
  shortBio: "Dr. Sarah Ahmed brings over 14 years of clinical experience in advanced medical dermatology, cutaneous laser therapeutics, mole mapping, and chronic inflammatory skin disorders.",
  fullBio: [
    "Dr. Sarah Ahmed is Senior Consultant Dermatologist and Head of the Cutaneous Laser and Photodermatology Unit at VELORA Health. Following her specialized clinical residencies across Cairo University Teaching Hospitals, she completed sub-specialty fellowships in laser therapeutics and inflammatory dermatoses at St. John's Institute of Dermatology in London.",
    "Her practice integrates computerized dermatoscopy and automated total-body photography with evidence-based medical dermatology. Dr. Sarah has authored key publications on severe rosacea protocols, biologic management of recalcitrant psoriasis, and laser treatment for post-traumatic scar remodeling.",
    "At VELORA Clinic 304, she provides unhurried, discrete consultations where skin diseases are evaluated both at the surface and systemically, ensuring each patient receives targeted, gentle, and lasting dermatological care."
  ],
  quote: "Skin health is a mirror of systemic wellbeing. We approach every clinical consultation with diagnostic rigor and aesthetic delicacy.",
  philosophyHeadline: "Evidence-Based Medical Dermatology and High-Precision Cutaneous Laser Care",
  rating: 4.98,
  reviewsCount: 384,
  yearsActive: 14,
  patientSatisfaction: "99.5%",
  location: "New Cairo Center — Clinic 304, 3rd Fl.",
  locationId: "new-cairo",
  suite: "Clinic 304",
  suiteAddress: "Plot 77, North 90th Street, 5th Settlement, New Cairo",
  phone: "+20 2 2480 1982",
  generalPhone: "+20 2 2480 1982",
  image: "https://images.unsplash.com/photo-1758691462651-611d730c5272?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  badges: ["London Dermatological Society Fellow", "FotoFinder Certified Specialist", "Cutaneous Laser Safety Officer"],
  facultyBadge: "SENIOR CONSULTANT DERMATOLOGIST",
  consultationFee: "EGP 850",
  consultationDuration: "30 mins",
  includesFeature: "Polarized Dermoscopy Screening Included",
  nextAvailable: "Tomorrow at 10:30 AM",
  nextSlotTimestamp: "Tomorrow, 10:30 AM",
  urgentNotice: "Same-day biopsy laboratory review and urgent acute skin flare-up triage.",
  locationSchedule: "New Cairo (Sun-Wed) · Sheikh Zayed (Sat)",
  languages: ["English", "Arabic"],
  timeSlots: ["10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "02:30 PM", "03:00 PM"],
  focusAreas: [
    "Medical Dermatology & Rosacea Protocols",
    "Total Body Mole Mapping & Dermoscopy",
    "Medical Laser Therapeutics (Pico & Vascular)",
    "Psoriasis & Atopic Eczema Biologics",
    "Trichology & Therapeutic Hair Restoration",
    "Pediatric & Adolescent Skin Disorders"
  ],
  degreesAndCertifications: [
    "Doctor of Medicine (MD) in Dermatology & Venereology — Cairo University",
    "Master of Science (MSc) in Dermatology — Faculty of Medicine, Cairo University",
    "Clinical Fellowship in Cutaneous Laser Surgery — St. John's Institute of Dermatology, London",
    "Board Certified by the European Academy of Dermatology and Venereology (EADV)",
    "Senior Consultant License — Egyptian Medical Syndicate #16823"
  ],
  societyFellowships: [
    "Fellow, Royal College of Physicians (London, Dermatology Section)",
    "Member, European Academy of Dermatology and Venereology (EADV)",
    "Member, International Society of Dermoscopy (IDS)",
    "Executive Member, Egyptian Women Dermatologic Society"
  ],
  servicesSectionTitle: "Clinical Dermatology & Laser Protocols",
  servicesSectionSubtitle: "Automated total-body mole mapping, precision laser therapies, and biologic immunology protocols.",
  servicesNavLabel: "Dermatology Protocols (6)",
  surgicalProtocols: [
    {
      number: "1",
      title: "FotoFinder Automated Total Body Mole Mapping",
      description: "High-magnification polarized epiluminescence dermoscopy with AI-assisted change detection for early melanoma prevention.",
      duration: "40 Minutes",
      badge: "FotoFinder BodyStudio",
      actionText: "Protocol Specimen",
      icon: "Microscope"
    },
    {
      number: "2",
      title: "Targeted Vascular Laser for Rosacea & Telangiectasia",
      description: "Selective photothermolysis utilizing 595nm pulsed dye and long-pulsed Nd:YAG lasers with integrated skin cooling.",
      duration: "30 Minutes",
      badge: "Cryo-Cooled Vascular Laser",
      actionText: "Protocol Specimen",
      icon: "Wind"
    },
    {
      number: "3",
      title: "Advanced Biologic Therapy for Psoriasis & Atopic Eczema",
      description: "Personalized monoclonal antibody therapy targeting IL-17, IL-23, and IL-4 pathways with continuous immune monitoring.",
      duration: "35 Minutes",
      badge: "Biologic Immunotherapy",
      actionText: "Protocol Specimen",
      icon: "Activity"
    },
    {
      number: "4",
      title: "Picosecond Laser for Refractory Hyperpigmentation & Melasma",
      description: "Ultra-short acoustic photo-acoustic wave dispersion minimizing thermal risk for darker Fitzpatrick skin phototypes.",
      duration: "30 Minutes",
      badge: "Dual-Wavelength Pico",
      actionText: "Protocol Specimen",
      icon: "Sparkles"
    },
    {
      number: "5",
      title: "Diagnostic Punch Biopsy & Rapid Histopathology Review",
      description: "In-office sterile 3mm skin biopsy with high-precision closure and accelerated pathological immunohistochemistry review.",
      duration: "25 Minutes",
      badge: "Sterile Procedure Room",
      actionText: "Protocol Specimen",
      icon: "Eye"
    },
    {
      number: "6",
      title: "TrichoScan Digital Hair Density & Scalp Analysis",
      description: "Micro-dermatoscopic measurement of hair follicle count, anagen/telogen ratio, and targeted autologous platelet therapy.",
      duration: "35 Minutes",
      badge: "Digital Trichoscopy",
      actionText: "Protocol Specimen",
      icon: "ShieldCheck"
    }
  ],
  hospitalityFeatures: [
    {
      title: "FotoFinder Digital Skin Studio",
      description: "Dedicated computerized imaging suite featuring high-resolution polarized lighting and automated full-body cameras.",
      icon: "ShieldCheck"
    },
    {
      title: "Cryo-Cooled Laser Treatment Suites",
      description: "Equipped with continuous Zimmer Cryo 6 epidermal skin chillers for virtually painless laser sessions without topical numbing delay.",
      icon: "Sparkles"
    },
    {
      title: "Sterile Laminar Airflow Minor Surgery Room",
      description: "Hospital-grade HEPA-filtered procedure bay designed specifically for clean skin biopsies, cyst excisions, and mole removals.",
      icon: "Building2"
    }
  ],
  galleryImages: [
    "/images/consultation-lounge.jpg",
    "/images/3d-virtual-suite.jpg",
    "/images/private-recovery-room.jpg"
  ],
  preparationGuidelines: [
    {
      id: "makeup",
      title: "Avoid Facial Cosmetics & Concealers",
      description: "Please arrive with clean, makeup-free skin on the face and neck to allow optimal dermoscopic inspection of skin vasculature.",
      icon: "FileText"
    },
    {
      id: "creams",
      title: "Bring Current Topical Ointments",
      description: "Bring the names or containers of all topical steroid creams, retinoids, or prescription skincare you have applied recently.",
      icon: "Pill"
    },
    {
      id: "sun",
      title: "Avoid Active Sun Tanning Before Laser",
      description: "If booking for laser therapeutics, avoid intense sun exposure or self-tanning lotions for at least 14 days prior to your visit.",
      icon: "HelpCircle"
    }
  ],
  operatingSchedule: [
    {
      day: "Sunday",
      center: "New Cairo Center · Clinic 304",
      time: "10:30 AM – 03:30 PM",
      suite: "Dermatology Clinic 304",
      focus: "Medical Dermatology & Mole Mapping",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Monday",
      center: "New Cairo Center · Clinic 304",
      time: "10:30 AM – 04:00 PM",
      suite: "Laser Therapeutics Suite",
      focus: "Vascular & Picosecond Laser Procedures",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Tuesday",
      center: "New Cairo Center · Clinic 304",
      time: "10:30 AM – 03:30 PM",
      suite: "Dermatology Clinic 304",
      focus: "Rosacea & Inflammatory Skin Diseases",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Wednesday",
      center: "New Cairo Center · Clinic 304",
      time: "11:00 AM – 04:30 PM",
      suite: "Dermatology Clinic 304",
      focus: "Psoriasis Biologics & Trichology",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Thursday",
      center: "New Cairo Center · Minor OR",
      time: "10:00 AM – 02:30 PM",
      suite: "Sterile Minor Procedure Suite",
      focus: "Skin Biopsies & Excisional Surgery",
      status: "Operative Blocks",
      statusVariant: "restricted"
    },
    {
      day: "Saturday",
      center: "Sheikh Zayed Complex · Suite 305",
      time: "11:00 AM – 05:00 PM",
      suite: "Capital Promenade Skin Suite",
      focus: "West Cairo Dermatology & Laser Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    }
  ],
  testimonials: [
    {
      id: "sarah-rev-1",
      name: "Amira El-Sayed",
      procedure: "Rosacea & Vascular Laser Patient",
      rating: 5,
      content: "I struggled with chronic facial flushing and painful rosacea for five years. Dr. Sarah formulated a comprehensive protocol with vascular laser and gentle topical maintenance. My skin is calm, even, and healthy again."
    },
    {
      id: "sarah-rev-2",
      name: "Karim Hegazi",
      procedure: "FotoFinder Total Body Mole Mapping",
      rating: 5,
      content: "Having a family history of atypical moles, the FotoFinder system at VELORA gave me immense peace of mind. Dr. Sarah documented every lesion systematically and detected an early dysplastic nevus that was safely excised."
    },
    {
      id: "sarah-rev-3",
      name: "Nouran El-Badry",
      procedure: "Psoriasis Biologic Immunotherapy",
      rating: 5,
      content: "Dr. Sarah's compassionate knowledge of biologic medications transformed my quality of life. Within three months of her care, my skin achieved 100% clearance. She is the gold standard of dermatology."
    }
  ],
  collaboratingDoctors: ["layla-mostafa", "nour-el-din-hassan", "mariam-adel"]
};

export const DOCTOR_LAYLA_DATA = {
  id: "layla-mostafa",
  slug: "layla-mostafa",
  aliases: ["dr-plastic-surgery", "plastic-surgery"],
  name: "Dr. Layla Mostafa",
  nameAr: "د. ليلى مصطفى",
  title: "MD, FRCS (Plast) — Senior Consultant in Plastic, Aesthetic & Microsurgical Reconstruction",
  department: "Plastic & Reconstructive Surgery",
  departmentAr: "جراحة التجميل والترميم",
  titleAr: "استشاري أول الجراحة التجميلية والترميمية وجراحات الوجه واليدين الدقيقة",
  credentialsAr: "دكتوراه جراحة التجميل (جامعة القاهرة)، زمالة الكلية الملكية للجراحين (إنجلترا وإدنبرة - FRCS Plast)",
  shortBioAr: "استشاري أول في جراحات التجميل والترميم والجراحة الميكروسكوبية الدقيقة. متخصصة في إعادة بناء الثدي بعد الأورام، وترميم الوجه واليدين بعد الحوادث، والجراحات التجميلية المتقدمة بنتائج طبيعية متناسقة.",
  fullBioAr: [
      "تشغل د. ليلى مصطفى منصب استشاري أول في جراحة التجميل والترميم والجراحة الميكروسكوبية الدقيقة في فيلورا هيلث القاهرة. بعد تدريبها المكثف في المملكة المتحدة وفرنسا ومصر، حصلت على الزمالة المزدوجة من الكلية الملكية للجراحين وأتمت تدريباً تخصصياً فائق الدقة في إعادة بناء الثدي الميكروسكوبي التجديدي.",
      "يجمع منهجها السريري بين الانضباط الجراحي الصارم والحفاظ التام على التشريح الطبيعي للأنسجة. وسواء كانت تجري عمليات نقل الأنسجة الذاتية الدقيقة (DIEP flap) بعد استئصال الأورام أو تجميل الجفون التحفظي الدقيق، تؤمن د. ليلى بأن التميز الجراحي الحقيقي يجب أن يبدو طبيعياً تماماً، مستعيداً الوظيفة والكرامة الإنسانية معاً.",
      "في فيلورا هيلث، تقود د. ليلى مجلس الأورام الجراحي الترميمي الميكروسكوبي بالتعاون الوثيق مع أطباء أورام الثدي، وجراحي الرأس والرقبة، والأمراض الجلدية لتقديم مسارات علاجية متكاملة ورحيمة متعددة المراحل."
  ],
  quoteAr: "الجراحة هي استعادة هادئة للتناغم والانسجام. سواء كنا نرمم أنسجة أصابها المرض أو نعيد تنسيق الملامح، فإن أسمى غاياتنا أن يبدو عملنا كأنه هبة طبيعية لا أثر لجراحة فيها.",
  philosophyHeadlineAr: "تكامل صارم بين الجراحة الترميمية للأورام ودقة التناسق الجمالي الطبيعي",
  locationAr: "المركز الرئيسي بالقاهرة الجديدة · أجنحة الجراحة التجميلية، الطابق الرابع",
  suiteAr: "جناح 304",
  suiteAddressAr: "قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
  nextAvailableAr: "غداً الساعة 11:30 صباحاً",
  nextSlotTimestampAr: "غداً، 11:30 ص",
  locationScheduleAr: "القاهرة الجديدة (الأحد-الأربعاء) · الشيخ زايد (الخميس)",
  badgesAr: ["زميل الكلية الملكية للجراحين (FRCS)","رائدة الترميم الميكروسكوبي الدقيق","أخصائية معتمدة في محاكاة 3D Vectra"],
  facultyBadgeAr: "رئيس قسم الجراحة واستشاري أول جراحة التجميل",
  includesFeatureAr: "يشمل التخطيط الجراحي الرقمي والمحاكاة ثلاثية الأبعاد (Vectra 3D)",
  urgentNoticeAr: "فريق متخصص في الترميم الميكروسكوبي للأورام وطوارئ إصابات الأنسجة والوجه.",
  focusAreasAr: [
      "إعادة بناء الثدي بالأنسجة الذاتية الدقيقة (DIEP Flap)",
      "ترميم وتجميل الثدي المتكامل بعد استئصال الأورام",
      "تجميل الجفون التحفظي والجراحات الدقيقة لمحيط العين",
      "حقن وتطعيم الدهون الذاتية الهيكلية لتناسق الوجه",
      "تصحيح الندبات المعقدة وانكماشات الحروق وإصابات الوجه",
      "تنسيق ونحت القوام التجميلي المتقدم بعد فقدان الوزن"
  ],
  degreesAndCertificationsAr: [
      "دكتوراه جراحة التجميل والإصلاح — كلية الطب، جامعة القاهرة",
      "زميل الكلية الملكية للجراحين (FRCS Plast - إنجلترا)",
      "زمالة الكلية الملكية للجراحين في إدنبرة (FRCS Ed)",
      "دبلوم الجراحة الميكروسكوبية الدقيقة ونقل الأنسجة — جامعة باريس",
      "ترخيص استشاري أول جراحة التجميل، نقابة أطباء مصر رقم 14210"
  ],
  societyFellowshipsAr: [
      "زميل الكلية الملكية للجراحين (المملكة المتحدة)",
      "عضو الجمعية الدولية لجراحة التجميل والترميم (ISAPS)",
      "عضو الجمعية الأمريكية لجراحي التجميل (ASPS)",
      "عضو الجمعية المصرية لجراحي التجميل والإصلاح (ESPRS)"
  ],
  servicesSectionTitleAr: "البروتوكولات الجراحية التجميلية والترميمية التخصصية",
  servicesSectionSubtitleAr: "إجراءات جراحية دقيقة تُجرى وفقاً لأحدث الإرشادات الدولية في أجنحة جراحية فائقة التجهيز والتعقيم.",
  servicesNavLabelAr: "البروتوكولات الجراحية (6)",
  servicesBadgeLabelAr: "التركيز السريري وأجنحة الإجراءات",
  surgicalProtocolsAr: [
      {
          "title": "إعادة بناء الثدي الميكروسكوبي بشريحة DIEP الحرة",
          "description": "إعادة بناء كاملة ودائمة للثدي باستخدام أنسجة البطن الذاتية مع إعادة توصيل الأوعية الدقيقة مجهرياً دون لمس عضلات البطن.",
          "duration": "45 دقيقة",
          "badge": "جناح الجراحة الميكروسكوبية",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "تجميل الجفون التحفظي الدقيق (Blepharoplasty)",
          "description": "إزالة الجيوب الدهنية وترهلات الجفون العلوية والسفلية مع الحفاظ على التعبير الطبيعي للعين وتجنب أي مظهر مصطنع.",
          "duration": "40 دقيقة",
          "badge": "جناح جراحة الوجه الدقيقة",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "تطعيم وتوزيع الدهون الذاتية المهيكلة للوجه (Structural Fat Grafting)",
          "description": "استعادة امتلاء وتناسق ملامح الوجه الطبيعية باستخدام خلايا الدهون الذاتية المنقاة الغنية بالخلايا الجذعية التجديدية.",
          "duration": "35 دقيقة",
          "badge": "جناح نحت وتجديد الوجه",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "تصحيح وترميم الندبات الجراحية المعقدة وانكماشات الحروق",
          "description": "تقنيات تحرير الأنسجة وإعادة توجيه خطوط التوتر الجلدي ودمجها بالعلاج بالليزر التجديدي لتحسين المظهر والوظيفة.",
          "duration": "35 دقيقة",
          "badge": "وحدة ترميم الأنسجة والندبات",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "تنسيق وشد القوام المتقدم بعد خسارة الوزن الكبرى",
          "description": "استئصال الترهلات الجلدية الزائدة وتثبيت جدار البطن والأنسجة العميقة لنحت القوام بفتحات تجميلية مخفية بعناية.",
          "duration": "45 دقيقة",
          "badge": "جناح جراحة القوام المتقدمة",
          "actionText": "تفاصيل البروتوكول"
      },
      {
          "title": "الجراحة الميكروسكوبية الدقيقة للأوتار والأعصاب المحيطية لليد",
          "description": "إصلاح مجهري عالي الدقة لإصابات اليد الحادة والمزمنة لاستعادة الإحساس الدقيق والحركة الوظيفية الطبيعية للأصابع.",
          "duration": "40 دقيقة",
          "badge": "جناح جراحة اليد الميكروسكوبية",
          "actionText": "تفاصيل البروتوكول"
      }
  ],
  hospitalityFeaturesAr: [
      {
          "title": "أجنحة تعافي فندقية خاصة وفائقة الهدوء",
          "description": "غرف إقامة خاصة مزودة بأسرة طبية متقدمة، وأجهزة مراقبة صامتة، ومرافق مريحة للمرافق لضمان تعافٍ هادئ تماماً."
      },
      {
          "title": "محاكاة ثلاثية الأبعاد بجهاز Vectra XT قبل الجراحة",
          "description": "تصوير مجسم ثلاثي الأبعاد يتيح للمريضة رؤية النتيجة المتوقعة ومناقشتها تفصيلياً مع الدكتورة قبل اتخاذ أي قرار جراحي."
      },
      {
          "title": "رعاية تمريضية خاصة ومتابعة منزلية مستمرة",
          "description": "فريق تمريضي معتمد يتابع تغيير الضمادات ومؤشرات التعافي في المنزل مع خط ساخن مباشر مع الاستشارية."
      }
  ],
  preparationGuidelinesAr: [
      {
          "title": "الفحوصات الطبية وتقارير العمليات السابقة",
          "description": "يُرجى إحضار تقرير أشعة الثدي (الماموجرام) الحديث أو تقارير العمليات السابقة وعينات الباثولوجي إن وجدت."
      },
      {
          "title": "التوقف عن مسيلات الدم والتدخين",
          "description": "ضرورة إبلاغ الاستشارية بأي مسيلات للدم والتوقف التام عن التدخين ومنتجات النيكوتين قبل الجراحة لضمان التئام الأنسجة."
      },
      {
          "title": "اصطحاب مرافق بالغ في يوم الاستشارة",
          "description": "يُفضل حضور أحد أفراد الأسرة المقربين للمشاركة في مناقشة الخطة الجراحية ومراحل التعافي بوضوح."
      }
  ],
  operatingScheduleAr: [
      {
          "day": "الأحد",
          "center": "مركز القاهرة الجديدة · جناح 304",
          "time": "10:00 ص – 03:00 م",
          "suite": "أجنحة الجراحة التجميلية 304",
          "focus": "استشارات ترميم الثدي بعد الأورام وفحص 3D Vectra",
          "status": "متاح للحجز"
      },
      {
          "day": "الإثنين",
          "center": "مركز القاهرة الجديدة · جناح 304",
          "time": "11:00 ص – 04:30 م",
          "suite": "أجنحة الجراحة التجميلية 304",
          "focus": "جراحات اليوم الواحد الدقيقة وتجميل الجفون والوجه",
          "status": "متاح للحجز"
      },
      {
          "day": "الثلاثاء",
          "center": "مركز القاهرة الجديدة · جناح 304",
          "time": "10:00 ص – 03:30 م",
          "suite": "أجنحة الجراحة التجميلية 304",
          "focus": "استشارات تنسيق القوام وتصحيح الندبات المعقدة",
          "status": "متاح للحجز"
      },
      {
          "day": "الأربعاء",
          "center": "مركز القاهرة الجديدة · جناح 304",
          "time": "11:00 ص – 04:00 م",
          "suite": "أجنحة الجراحة التجميلية 304",
          "focus": "متابعة ما بعد العمليات وتغيير الضمادات التجميلية",
          "status": "متاح للحجز"
      },
      {
          "day": "الخميس",
          "center": "مجمع الشيخ زايد · جناح 402",
          "time": "10:30 ص – 03:30 م",
          "suite": "أجنحة كابيتال بروميناد الجراحية",
          "focus": "استشارات الجراحة التجميلية والترميمية لغرب القاهرة",
          "status": "متاح للحجز"
      }
  ],
  testimonialsAr: [
      {
          "name": "نادية الشافعي",
          "procedure": "إعادة بناء الثدي بشريحة DIEP الذاتية",
          "content": "بعد عملية استئصال الثدي، كانت د. ليلى الصوت الأكثر طمأنينة وأماناً لي. شرحت لي كل خطوة في ترميم الأنسجة الدقيقة بصبر واهتمام. النتيجة أعادت لي ثقتي بجسدي وبحياتي بمنتهى الإتقان."
      },
      {
          "name": "كريم فهمي",
          "procedure": "ترميم عظام وملامح الوجه بعد حادث رياضي",
          "content": "بعد إصابة صعبة، قال لي جراحان إن تناسق خدي لن يعود كالسابق. د. ليلى مصطفى أعادت التناسق الطبيعي الكامل عبر حقن الدهون المجهري. لا يمكن لأحد أن يلاحظ أنني أجريت جراحة."
      },
      {
          "name": "مريم توفيق",
          "procedure": "تجميل الجفون التحفظي الدقيق",
          "content": "كنت أبحث عن مظهر مرتاح لعينَي دون أي مظهر مشدود أو متكلف. د. ليلى فهمت طلبي على الفور. بعد 6 أسابيع من الجراحة، عيناي تبدوان أصغر بـ 10 سنوات وبشكل طبيعي مئة بالمئة."
      }
  ],
  departmentId: "plastic-surgery",
  credentials: "MD, FRCS (Ed), Fellow of Royal College of Plastic Surgery (UK)",
  shortBio: "Senior Consultant in Plastic, Aesthetic & Microsurgical Reconstruction. Dedicated to restorative oncological surgery, post-trauma repair, rejuvenation, and refined facial architecture.",
  fullBio: [
    "Dr. Layla Mostafa is Senior Consultant in Plastic, Aesthetic & Microsurgical Reconstruction at VELORA Health Cairo. Having trained extensively in the United Kingdom, France, and Egypt, she holds dual fellowships from the Royal College of Surgeons and completed specialized super-microsurgical training in reconstructive breast restoration.",
    "Her clinical philosophy pairs surgical discipline with anatomical preservation. Whether performing complex DIEP free flap microvascular tissue transfers following mastectomy or delicate preservation blepharoplasty, Dr. Mostafa believes true surgical excellence should appear entirely natural, restoring dignity and function simultaneously.",
    "At VELORA Health, she leads the Microsurgical Reconstructive Tumor Board, working in close collaboration with breast oncologists, head-and-neck surgeons, and dermatologists to provide seamless, compassionate multi-stage restorative pathways."
  ],
  quote: "Surgery is the quiet restoration of harmony. Whether repairing tissue devastated by illness or refining natural features, our duty is to render our work imperceptible.",
  philosophyHeadline: "An Uncompromising Fusion of Oncological Reconstruction and Subtlety",
  rating: 4.98,
  reviewsCount: 840,
  yearsActive: 18,
  patientSatisfaction: "99.4%",
  location: "New Cairo Flagship Center · Suite 304",
  locationId: "new-cairo",
  suite: "Suite 304",
  suiteAddress: "Plot 77, North 90th Street, 5th Settlement, New Cairo",
  phone: "+20 2 2480 1982",
  generalPhone: "+20 2 2480 1982",
  image: "/images/doctor-layla.jpg",
  badges: ["Fellow of Royal College of Surgeons (FRCS)", "Microsurgical Reconstruction Lead", "3D Vectra Certified Specialist"],
  facultyBadge: "FACULTY & CONSULTANT SURGEON",
  consultationFee: "EGP 1,200",
  consultationDuration: "45 mins",
  includesFeature: "3D Vectra Imaging Simulation Included",
  nextAvailable: "Tomorrow at 11:30 AM",
  nextSlotTimestamp: "Tomorrow, 11:30 AM",
  urgentNotice: "Dedicated oncological reconstruction and microvascular post-trauma triage.",
  locationSchedule: "New Cairo (Sun-Wed) · Sheikh Zayed (Thu)",
  languages: ["English", "Arabic", "French"],
  timeSlots: ["10:00 AM", "11:30 AM", "01:15 PM", "02:30 PM", "04:00 PM"],
  focusAreas: [
    "Microvascular Free Flap Reconstruction (DIEP)",
    "Post-Mastectomy Oncological Restoration",
    "Preservation Blepharoplasty & Periorbital Surgery",
    "Structural Facial Fat Grafting & Harmony",
    "Complex Scar Revision & Burn Contractures",
    "Aesthetic Body Contouring Following Weight Loss"
  ],
  degreesAndCertifications: [
    "Fellow of the Royal College of Surgeons of Edinburgh (FRCS Plast, UK)",
    "Doctorate in Surgery (MD) — Cairo University Faculty of Medicine",
    "Diplôme Interuniversitaire de Microchirurgie — Sorbonne Université, Paris",
    "Master of Science in Plastic & Reconstructive Surgery (MSc, Hons)",
    "Egyptian Medical Syndicate Consultant Specialist Registration #14209"
  ],
  societyFellowships: [
    "British Association of Plastic, Reconstructive and Aesthetic Surgeons (BAPRAS)",
    "International Society of Aesthetic Plastic Surgery (ISAPS)",
    "Egyptian Society of Plastic & Reconstructive Surgeons (ESPRS)",
    "European Academy of Facial Plastic Surgery (EAFPS)"
  ],
  servicesSectionTitle: "Sub-Specialized Surgical Protocols",
  servicesSectionSubtitle: "Standardized, non-hurried operative procedures executed within VELORA's ultra-clean laminar airflow surgical theaters.",
  servicesNavLabel: "Surgical Protocols (6)",
  surgicalProtocols: [
    {
      number: "1",
      title: "Microvascular Free Tissue Transfer & Post-Mastectomy Restoration",
      description: "Autologous DIEP, Latissimus dorsi, and vascularized gracilis tissue transfer following oncological resections with microscopic precision.",
      duration: "4.5 - 6.5 Hours",
      badge: "Laminar Airflow Theatre Tier",
      actionText: "Protocol Specimen",
      icon: "Microscope"
    },
    {
      number: "2",
      title: "Preservation Blepharoplasty & Periorbital Architecture",
      description: "Restoring eyelid vitality by repositioning intraorbital fat pads and tightening the orbicularis retaining ligament without hollowed looks.",
      duration: "1.5 - 2 Hours",
      badge: "Day Surgery Protocol",
      actionText: "Protocol Specimen",
      icon: "Eye"
    },
    {
      number: "3",
      title: "Structural Autologous Micro-Fat Grafting & Tissue Regeneration",
      description: "Harvesting, processing, and multi-planar micro-droplet injection of viable stromal vascular fraction cells to restore lost structural contours.",
      duration: "1.5 - 2.5 Hours",
      badge: "Regenerative Stem Protocol",
      actionText: "Protocol Specimen",
      icon: "Sparkles"
    },
    {
      number: "4",
      title: "Comprehensive Post-Bariatric Body Contouring",
      description: "High-definition circumferential abdominoplasty, medial thigh lift, and brachioplasty with progressive tension sutures and zero surgical drains.",
      duration: "3.5 - 5 Hours",
      badge: "Inpatient Enhanced Recovery",
      actionText: "Protocol Specimen",
      icon: "Activity"
    },
    {
      number: "5",
      title: "Superficial Musculoaponeurotic System (SMAS) Facial Restoration",
      description: "Deep-plane tissue repositioning that lifts fallen malar fat pads and re-suspends platysma bands naturally along anatomical vectors.",
      duration: "3.5 - 4.5 Hours",
      badge: "Hospitality Suite Recovery",
      actionText: "Protocol Specimen",
      icon: "Wind"
    },
    {
      number: "6",
      title: "Advanced Hypertrophic Scar Revision & Micro-Needling RF",
      description: "Multimodal protocol integrating surgical W-plasty, intralesional triamcinolone, fractional picosecond laser, and medical silicone elastomer therapy.",
      duration: "45 - 90 Minutes",
      badge: "Outpatient Procedure Bay",
      actionText: "Protocol Specimen",
      icon: "Hand"
    }
  ],
  hospitalityFeatures: [
    {
      title: "Discrete VIP Entrance & Arrival",
      description: "Direct sub-grade private elevator access, dedicated arrival bay, and zero public waiting lounge exposure.",
      icon: "ShieldCheck"
    },
    {
      title: "Vectra 3D Surface Photogrammetry Suite",
      description: "High-resolution anatomical volumetric simulation providing real-time postoperative expectations before entering the OR.",
      icon: "Sparkles"
    },
    {
      title: "Hospitality-Grade Private Recovery Suites",
      description: "En-suite bathroom, HEPA filtered air positive pressure, discrete companion accommodations, and 24-hour dedicated nursing.",
      icon: "Building2"
    }
  ],
  galleryImages: [
    "/images/consultation-lounge.jpg",
    "/images/3d-virtual-suite.jpg",
    "/images/private-recovery-room.jpg"
  ],
  preparationGuidelines: [
    {
      id: "records",
      title: "Diagnostic & Histology Records",
      description: "Please bring all relevant previous operative reports, pathology or histology results, and recent digital mammograms, CT scans, or MRIs on disc or flash drive.",
      icon: "FileText"
    },
    {
      id: "meds",
      title: "Medications & Supplements Review",
      description: "Bring an exhaustive list of all current prescriptions, herbal supplements, blood thinners, and aspirin. Some medications must be suspended 14 days prior.",
      icon: "Pill"
    },
    {
      id: "goals",
      title: "Personal Aesthetic & Functional Goals",
      description: "Consider writing down your primary questions and anatomical priorities. Consultations are completely unhurried, discrete, and collaborative.",
      icon: "HelpCircle"
    }
  ],
  operatingSchedule: [
    {
      day: "Sunday",
      center: "New Cairo Center · Surgical Wing",
      time: "08:30 AM – 03:00 PM",
      suite: "Main Laminar OR Theater 2",
      focus: "Microsurgical Free Flaps & DIEP Breast Reconstructions",
      status: "Operative Blocks",
      statusVariant: "restricted"
    },
    {
      day: "Monday",
      center: "New Cairo Center · Suite 304",
      time: "10:00 AM – 04:00 PM",
      suite: "Clinical Consultation Suite 304",
      focus: "New Patient Consultations & 3D Vectra Simulations",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Tuesday",
      center: "New Cairo Center · Day Surgery",
      time: "09:00 AM – 02:30 PM",
      suite: "Day Surgery Suite B",
      focus: "Preservation Blepharoplasty & Structural Fat Grafting",
      status: "Priority Surgical Tier",
      statusVariant: "priority"
    },
    {
      day: "Wednesday",
      center: "New Cairo Center · Suite 304",
      time: "10:00 AM – 04:00 PM",
      suite: "Clinical Consultation Suite 304",
      focus: "Post-Operative Follow-ups & Surgical Clearances",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Thursday",
      center: "Sheikh Zayed Complex · Suite 412",
      time: "11:00 AM – 05:00 PM",
      suite: "Capital Promenade Specialized Wing",
      focus: "West Cairo Consultation & Triage Clinic",
      status: "Available for Booking",
      statusVariant: "open"
    },
    {
      day: "Saturday",
      center: "New Cairo Center · Suite 304",
      time: "10:00 AM – 02:00 PM",
      suite: "Clinical Consultation Suite 304",
      focus: "Urgent Post-Trauma & Reconstructive Triage",
      status: "Available for Booking",
      statusVariant: "open"
    }
  ],
  testimonials: [
    {
      id: "nadia",
      name: "Nadia S.",
      procedure: "Reconstructive DIEP Patient",
      rating: 5,
      content: "After my mastectomy, Dr. Layla was the calmest voice in the storm. She walked me through every step of my autologous DIEP flap reconstruction. The results gave me my life and body back with extraordinary artistry."
    },
    {
      id: "karim",
      name: "Karim E.",
      procedure: "Complex Facial Restoration Patient",
      rating: 5,
      content: "Following a severe sports injury, two surgeons said my cheek contour would never be symmetrical. Dr. Mostafa's microsurgical fat grafting restored complete natural symmetry. Nobody can tell I ever had surgery."
    },
    {
      id: "mariam-t",
      name: "Mariam T.",
      procedure: "Preservation Blepharoplasty",
      rating: 5,
      content: "I wanted a rested look without looking pulled or altered. Dr. Layla understood immediately. Six weeks post-op, my eyes look 10 years younger and completely natural. The care at VELORA was world-class."
    }
  ],
  collaboratingDoctors: ["sarah-ahmed", "tarek-mansour", "nour-el-din-hassan"]
};

// All five core doctors in order of clinical specialty
export const ALL_DOCTORS = [
  DOCTOR_NOUR_DATA,
  DOCTOR_MARIAM_DATA,
  DOCTOR_TAREK_DATA,
  DOCTOR_SARAH_DATA,
  DOCTOR_LAYLA_DATA,
  ...DEMO_DOCTORS
];

/**
 * Lookup helper by slug or alias
 * @param {string} slug
 * @returns {object|null}
 */
export function getDoctorBySlug(slug) {
  if (!slug) return null;
  const clean = slug.toLowerCase().trim();
  return (
    ALL_DOCTORS.find(
      (doc) =>
        doc.slug === clean ||
        doc.id === clean ||
        (doc.aliases && doc.aliases.includes(clean))
    ) || null
  );
}

/**
 * Lookup helper by ID
 * @param {string} id
 * @returns {object|null}
 */
export function getDoctorById(id) {
  if (!id) return null;
  const clean = id.toLowerCase().trim();
  return (
    ALL_DOCTORS.find(
      (doc) =>
        doc.id === clean ||
        doc.slug === clean ||
        (doc.aliases && doc.aliases.includes(clean))
    ) || null
  );
}

/**
 * Lookup doctors by specialty ID or keyword
 * @param {string} specialtyId
 * @returns {Array}
 */
export function getDoctorsBySpecialty(specialtyId) {
  if (!specialtyId || specialtyId === "all") return ALL_DOCTORS;
  const clean = specialtyId.toLowerCase().trim();
  return ALL_DOCTORS.filter(
    (doc) =>
      doc.departmentId === clean ||
      doc.department.toLowerCase().includes(clean) ||
      (doc.aliases && doc.aliases.includes(clean))
  );
}

/**
 * Returns all five faculty doctors
 * @returns {Array}
 */
export function getAllDoctors() {
  return ALL_DOCTORS;
}
