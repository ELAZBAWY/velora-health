import { buildDemoDoctor } from "./demoDoctors";

/**
 * 35 additional fictional demo doctors so that each of the 10 specialties
 * has exactly 5 doctors (50 doctors total across ALL_DOCTORS).
 */
export const EXTRA_DEMO_DOCTORS = [
  // ========================
  // DERMATOLOGY (+3 => 5)
  // ========================
  buildDemoDoctor({
    id: "nadia-el-masry",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Nadia El-Masry",
    nameAr: "د. نادية المصري",
    title: "Consultant Dermatologist & Aesthetic Laser Specialist",
    titleAr: "استشاري الأمراض الجلدية والليزر التجميلي",
    department: "Dermatology & Laser",
    departmentAr: "الأمراض الجلدية والليزر",
    departmentId: "dermatology",
    credentials:
      "MD Dermatology (Cairo Univ.), Fellow of American Academy of Dermatology",
    credentialsAr:
      "دكتوراه الأمراض الجلدية (جامعة القاهرة)، زميل الأكاديمية الأمريكية للأمراض الجلدية",
    shortBio:
      "Specializes in melasma treatment, fractional laser resurfacing, and autoimmune skin disorders.",
    shortBioAr:
      "تتخصص د. نادية في علاج الكلف والتصبغات، وتقشير البشرة بالليزر الجزئي، والأمراض الجلدية المناعية.",
    quote:
      "Healthy skin is built on accurate diagnosis and gentle, consistent care.",
    quoteAr: "صحة البشرة تبدأ بالتشخيص الدقيق والعناية اللطيفة المستمرة.",
    location: "Sheikh Zayed Complex · Dermatology Wing, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح الجلدية، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 211",
    suiteAr: "جناح 211",
    consultationFee: "EGP 900",
    yearsActive: 12,
    rating: 4.95,
    reviewsCount: 164,
    nextAvailable: "Tomorrow at 4:00 PM",
    nextAvailableAr: "غداً الساعة 4:00 عصراً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"],
    focusAreas: [
      "Melasma & Pigment Therapy",
      "Fractional Laser Resurfacing",
      "Psoriasis & Eczema Care",
    ],
    focusAreasAr: [
      "علاج الكلف والتصبغات",
      "تجديد البشرة بالليزر",
      "علاج الصدفية والإكزيما",
    ],
  }),
  buildDemoDoctor({
    id: "rania-tarek",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Rania Tarek",
    nameAr: "د. رانيا طارق",
    title: "Consultant Dermatologist & Trichology Specialist",
    titleAr: "استشاري الأمراض الجلدية وعلاج أمراض الشعر",
    department: "Dermatology & Laser",
    departmentAr: "الأمراض الجلدية والليزر",
    departmentId: "dermatology",
    credentials:
      "MD Dermatology (Alexandria Univ.), Diploma in Clinical Trichology",
    credentialsAr:
      "دكتوراه الأمراض الجلدية (جامعة الإسكندرية)، دبلوم طب الشعر السريري",
    shortBio:
      "Focuses on hair loss protocols, PRP scalp therapy, and pediatric & adult acne management.",
    shortBioAr:
      "تتخصص د. رانيا في علاج تساقط الشعر، وحقن البلازما لفروة الرأس، وعلاج حب الشباب.",
    quote:
      "Restoring hair and skin confidence requires evidence-based patience.",
    quoteAr: "استعادة صحة الشعر والبشرة تتطلب خطة علمية دقيقة.",
    location: "New Cairo Flagship Center · Dermatology Wing, 3rd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الجلدية، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 306",
    suiteAr: "جناح 306",
    consultationFee: "EGP 850",
    yearsActive: 9,
    rating: 4.93,
    reviewsCount: 142,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "05:00 PM", "06:00 PM", "07:30 PM"],
    focusAreas: [
      "Clinical Trichology & PRP",
      "Acne & Scar Revision",
      "Skin Barrier Restoration",
    ],
    focusAreasAr: [
      "علاج تساقط الشعر والبلازما",
      "علاج حب الشباب والندبات",
      "ترميم حاجز البشرة",
    ],
  }),
  buildDemoDoctor({
    id: "sherif-nasser",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Sherif Nasser",
    nameAr: "د. شريف ناصر",
    title: "Consultant Dermatologist & Dermatoscopy Specialist",
    titleAr: "استشاري الأمراض الجلدية وفحص الشامات",
    department: "Dermatology & Laser",
    departmentAr: "الأمراض الجلدية والليزر",
    departmentId: "dermatology",
    credentials:
      "MD Dermatology (Ain Shams Univ.), International Dermoscopy Society Member",
    credentialsAr:
      "دكتوراه الأمراض الجلدية (جامعة عين شمس)، عضو الجمعية الدولية لتنظير الجلد",
    shortBio:
      "Specializes in digital mole mapping, vitiligo phototherapy, and complex inflammatory skin diseases.",
    shortBioAr:
      "يتخصص د. شريف في الفحص الرقمي للشامات، والعلاج الضوئي للبهاق، والأمراض الجلدية المزمنة.",
    quote: "Early dermatoscopic screening protects lifelong skin health.",
    quoteAr: "الفحص المبكر للجلد يحمي صحة البشرة مدى الحياة.",
    location: "New Cairo Flagship Center · Dermatology Wing, 3rd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الجلدية، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 308",
    suiteAr: "جناح 308",
    consultationFee: "EGP 900",
    yearsActive: 13,
    rating: 4.94,
    reviewsCount: 158,
    nextAvailable: "Tomorrow at 5:30 PM",
    nextAvailableAr: "غداً الساعة 5:30 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Digital Mole Mapping",
      "Vitiligo Phototherapy",
      "Chronic Dermatitis Care",
    ],
    focusAreasAr: [
      "خريطة الشامات الرقمية",
      "العلاج الضوئي للبهاق",
      "علاج التهابات الجلد المزمنة",
    ],
  }),

  // ========================
  // DENTISTRY (+3 => 5)
  // ========================
  buildDemoDoctor({
    id: "bassem-khalil",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Bassem Khalil",
    nameAr: "د. باسم خليل",
    title: "Consultant Orthodontist & Clear Aligner Specialist",
    titleAr: "استشاري تقويم الأسنان والتقويم الشفاف",
    department: "Dentistry & Oral Health",
    departmentAr: "طب وجراحة الأسنان",
    departmentId: "dentistry",
    credentials:
      "PhD Orthodontics (Cairo Univ.), Certified Invisalign Diamond Provider",
    credentialsAr:
      "دكتوراه تقويم الأسنان (جامعة القاهرة)، خبير معتمد للتقويم الشفاف",
    shortBio:
      "Specializes in 3D-guided clear aligner orthodontics, teen bite correction, and aesthetic jaw alignment.",
    shortBioAr:
      "يتخصص د. باسم في التقويم الشفاف الموجه ثلاثي الأبعاد، وتقويم أسنان المراهقين وتصحيح الإطباق.",
    quote:
      "A balanced bite supports both facial harmony and lifelong dental health.",
    quoteAr: "الإطباق المتوازن يدعم تناسق الوجه وصحة الأسنان مدى الحياة.",
    location: "New Cairo Flagship Center · Dental Pavilion, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الأسنان، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 204",
    suiteAr: "جناح 204",
    consultationFee: "EGP 750",
    yearsActive: 11,
    rating: 4.96,
    reviewsCount: 190,
    nextAvailable: "Today at 5:00 PM",
    nextAvailableAr: "اليوم الساعة 5:00 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["03:00 PM", "04:00 PM", "05:00 PM", "06:30 PM"],
    focusAreas: [
      "3D Clear Aligner Therapy",
      "Adolescent Orthodontics",
      "TMJ & Bite Rehabilitation",
    ],
    focusAreasAr: [
      "التقويم الشفاف ثلاثي الأبعاد",
      "تقويم أسنان اليافعين",
      "علاج مفصل الفك والإطباق",
    ],
  }),
  buildDemoDoctor({
    id: "salma-hassan",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Salma Hassan",
    nameAr: "د. سلمى حسن",
    title: "Consultant Pediatric Dentist & Preventive Care Specialist",
    titleAr: "استشاري طب أسنان الأطفال والرعاية الوقائية",
    department: "Dentistry & Oral Health",
    departmentAr: "طب وجراحة الأسنان",
    departmentId: "dentistry",
    credentials: "MSc & PhD Pediatric Dentistry (Ain Shams Univ.)",
    credentialsAr: "ماجستير ودكتوراه طب أسنان الأطفال (جامعة عين شمس)",
    shortBio:
      "Provides anxiety-free pediatric dental care, laser cavity treatment, and preventive sealants.",
    shortBioAr:
      "تقدم د. سلمى رعاية أسنان خالية من القلق للأطفال، وعلاج التسوس بالليزر، والحشوات الوقائية.",
    quote: "Positive childhood dental visits create confident adult smiles.",
    quoteAr:
      "الزيارة المريحة لطبيب الأسنان في الطفولة تصنع ابتسامة واثقة مدى الحياة.",
    location: "Sheikh Zayed Complex · Dental Pavilion, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح الأسنان، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 209",
    suiteAr: "جناح 209",
    consultationFee: "EGP 700",
    yearsActive: 10,
    rating: 4.97,
    reviewsCount: 205,
    nextAvailable: "Tomorrow at 3:00 PM",
    nextAvailableAr: "غداً الساعة 3:00 عصراً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["02:00 PM", "03:00 PM", "04:30 PM", "05:30 PM"],
    focusAreas: [
      "Anxiety-Free Pediatric Dentistry",
      "Preventive Fissure Sealants",
      "Early Habit & Space Maintenance",
    ],
    focusAreasAr: [
      "علاج أسنان الأطفال دون ألم",
      "السدادات الوقائية للتسوس",
      "حفظ المسافات وتقويم العادات",
    ],
  }),
  buildDemoDoctor({
    id: "hazem-farouk",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Hazem Farouk",
    nameAr: "د. حازم فاروق",
    title: "Consultant Endodontist & Microscopic Root Canal Specialist",
    titleAr: "استشاري علاج الجذور والميكروسكوب السني",
    department: "Dentistry & Oral Health",
    departmentAr: "طب وجراحة الأسنان",
    departmentId: "dentistry",
    credentials:
      "PhD Endodontics (Cairo Univ.), European Society of Endodontology Member",
    credentialsAr:
      "دكتوراه علاج الجذور (جامعة القاهرة)، عضو الجمعية الأوروبية لعلاج الجذور",
    shortBio:
      "Specializes in single-visit microscopic root canal therapy and complex endodontic retreatments.",
    shortBioAr:
      "يتخصص د. حازم في علاج الجذور بالميكروسكوب في جلسة واحدة وإعادة علاج الجذور المعقدة.",
    quote:
      "Saving natural teeth with microscopic precision is always our first priority.",
    quoteAr: "الحفاظ على الأسنان الطبيعية بدقة الميكروسكوب هو أولويتنا دائماً.",
    location: "New Cairo Flagship Center · Dental Pavilion, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الأسنان، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 206",
    suiteAr: "جناح 206",
    consultationFee: "EGP 800",
    yearsActive: 13,
    rating: 4.95,
    reviewsCount: 174,
    nextAvailable: "Today at 6:30 PM",
    nextAvailableAr: "اليوم الساعة 6:30 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Microscopic Root Canal Therapy",
      "Endodontic Retreatment",
      "Dental Trauma Management",
    ],
    focusAreasAr: [
      "علاج الجذور بالميكروسكوب",
      "إعادة علاج الجذور",
      "علاج إصابات الأسنان الحادة",
    ],
  }),

  // ========================
  // CARDIOLOGY (+3 => 5)
  // ========================
  buildDemoDoctor({
    id: "khaled-el-shenawy",
    image:
      "https://images.unsplash.com/photo-1645066928295-2506defde470?q=80&w=679&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Khaled El-Shenawy",
    nameAr: "د. خالد الشناوي",
    title: "Consultant Interventional Cardiologist",
    titleAr: "استشاري قسطرة القلب والأوعية الدموية",
    department: "Cardiology & Vascular",
    departmentAr: "أمراض القلب والأوعية الدموية",
    departmentId: "cardiology",
    credentials: "MD Cardiology (Ain Shams Univ.), Fellow of SCAI",
    credentialsAr:
      "دكتوراه أمراض القلب (جامعة عين شمس)، زميل جمعية قسطرة القلب الدولية",
    shortBio:
      "Specializes in coronary artery disease evaluation, stent follow-up, and complex hypertension care.",
    shortBioAr:
      "يتخصص د. خالد في تقييم شرايين القلب، ومتابعة ما بعد الدعامات، وعلاج ارتفاع ضغط الدم المقاوم.",
    quote:
      "Timely coronary evaluation saves heart muscle and preserves quality of life.",
    quoteAr: "التقييم المبكر لشرايين القلب يحمي عضلة القلب وجودة الحياة.",
    location: "Sheikh Zayed Complex · Heart Center, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · مركز القلب، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 310",
    suiteAr: "جناح 310",
    consultationFee: "EGP 1,450",
    yearsActive: 17,
    rating: 4.98,
    reviewsCount: 264,
    nextAvailable: "Tomorrow at 5:00 PM",
    nextAvailableAr: "غداً الساعة 5:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Coronary Artery Evaluation",
      "Post-Stent Follow-Up",
      "Resistant Hypertension",
    ],
    focusAreasAr: [
      "تقييم شرايين القلب",
      "متابعة ما بعد القسطرة والدعامات",
      "علاج ضغط الدم المرتفع",
    ],
  }),
  buildDemoDoctor({
    id: "amr-salah",
    image:
      "https://images.unsplash.com/photo-1758691461513-88a0aef72160?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Amr Salah",
    nameAr: "د. عمرو صلاح",
    title: "Consultant Electrophysiologist & Arrhythmia Specialist",
    titleAr: "استشاري كهرباء القلب واضطرابات النبض",
    department: "Cardiology & Vascular",
    departmentAr: "أمراض القلب والأوعية الدموية",
    departmentId: "cardiology",
    credentials:
      "MD Cardiology (Cairo Univ.), European Heart Rhythm Association Certified",
    credentialsAr:
      "دكتوراه أمراض القلب (جامعة القاهرة)، شهادة الجمعية الأوروبية لنظم القلب",
    shortBio:
      "Focuses on atrial fibrillation, palpitations, Holter monitoring, and syncope diagnostics.",
    shortBioAr:
      "يتخصص د. عمرو في علاج اضطرابات نبض القلب، والرفرفة الأذينية، وفحص الهولتر، وحالات الإغماء.",
    quote: "Understanding heart rhythm brings clarity and peace of mind.",
    quoteAr: "فهم إيقاع القلب بدقة يمنح المريض الطمأنينة والوضوح.",
    location: "New Cairo Flagship Center · Heart & Vascular Wing, 4th Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح القلب، الطابق الرابع",
    locationId: "new-cairo",
    suite: "Suite 404",
    suiteAr: "جناح 404",
    consultationFee: "EGP 1,400",
    yearsActive: 15,
    rating: 4.96,
    reviewsCount: 189,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Atrial Fibrillation & Arrhythmias",
      "24/48-Hour Holter Analysis",
      "Pacemaker Clinic",
    ],
    focusAreasAr: [
      "علاج اضطرابات النبض والرفرفة",
      "تحليل هولتر نبض القلب",
      "متابعة منظمات ضربات القلب",
    ],
  }),
  buildDemoDoctor({
    id: "lamiaa-mourad",
    image:
      "https://images.unsplash.com/photo-1659080542687-2c0f650b087e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Lamiaa Mourad",
    nameAr: "د. لمياء مراد",
    title: "Consultant Cardiologist & Women's Heart Health Specialist",
    titleAr: "استشاري أمراض القلب وصحة قلب المرأة",
    department: "Cardiology & Vascular",
    departmentAr: "أمراض القلب والأوعية الدموية",
    departmentId: "cardiology",
    credentials: "MD Cardiology (Alexandria Univ.), Fellow of ESC",
    credentialsAr:
      "دكتوراه أمراض القلب (جامعة الإسكندرية)، زميل الجمعية الأوروبية للقلب",
    shortBio:
      "Specializes in preventive cardiology for women, pregnancy-related hypertension, and echocardiography.",
    shortBioAr:
      "تتخصص د. لمياء في صحة قلب المرأة، وارتفاع ضغط الدم أثناء الحمل، والموجات الصوتية للقلب.",
    quote:
      "Preventive heart care tailored to each stage of life makes every beat stronger.",
    quoteAr: "الرعاية الوقائية للقلب في كل مرحلة عمرية تجعل كل نبضة أقوى.",
    location: "Sheikh Zayed Complex · Heart Center, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · مركز القلب، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 312",
    suiteAr: "جناح 312",
    consultationFee: "EGP 1,350",
    yearsActive: 12,
    rating: 4.97,
    reviewsCount: 198,
    nextAvailable: "Tomorrow at 4:00 PM",
    nextAvailableAr: "غداً الساعة 4:00 عصراً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["03:30 PM", "04:00 PM", "05:30 PM", "06:30 PM"],
    focusAreas: [
      "Women's Cardiovascular Health",
      "Cardio-Obstetrics Care",
      "Transthoracic Echocardiography",
    ],
    focusAreasAr: [
      "صحة القلب لدى النساء",
      "متابعة قلب الحامل",
      "الموجات الصوتية للقلب",
    ],
  }),

  // ========================
  // PEDIATRICS (+3 => 5)
  // ========================
  buildDemoDoctor({
    id: "yasmine-fouad",
    image:
      "https://images.unsplash.com/photo-1753486986377-1395ccfb4a8a?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Yasmine Fouad",
    nameAr: "د. ياسمين فؤاد",
    title: "Consultant Pediatrician & Pediatric Allergy Specialist",
    titleAr: "استشاري طب الأطفال وحساسية الصدر والمناعة",
    department: "Pediatrics & Neonatology",
    departmentAr: "طب الأطفال وحديثي الولادة",
    departmentId: "pediatrics",
    credentials:
      "MD Pediatrics (Cairo Univ.), European Academy of Allergy Diploma",
    credentialsAr:
      "دكتوراه طب الأطفال (جامعة القاهرة)، دبلوم الأكاديمية الأوروبية للحساسية",
    shortBio:
      "Specializes in childhood asthma, food allergies, recurrent infections, and immune support.",
    shortBioAr:
      "تتخصص د. ياسمين في حساسية الصدر والربو عند الأطفال، وحساسية الطعام، وتقوية المناعة.",
    quote: "Every child deserves to breathe freely and grow with joy.",
    quoteAr: "يستحق كل طفل أن يتنفس بحرية وينمو بصحة وسعادة.",
    location: "New Cairo Flagship Center · Pediatrics Wing, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الأطفال، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 205",
    suiteAr: "جناح 205",
    consultationFee: "EGP 950",
    yearsActive: 11,
    rating: 4.96,
    reviewsCount: 184,
    nextAvailable: "Today at 5:30 PM",
    nextAvailableAr: "اليوم الساعة 5:30 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Childhood Asthma & Wheezing",
      "Food & Milk Allergy Care",
      "Immunizations & Wellness",
    ],
    focusAreasAr: [
      "حساسية الصدر والربو للأطفال",
      "حساسية الطعام والألبان",
      "التطعيمات ومتابعة النمو",
    ],
  }),
  buildDemoDoctor({
    id: "hany-ibrahim",
    image:
      "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Hany Ibrahim",
    nameAr: "د. هاني إبراهيم",
    title: "Consultant Pediatrician & Pediatric Gastroenterology Specialist",
    titleAr: "استشاري طب الأطفال والجهاز الهضمي والتغذية",
    department: "Pediatrics & Neonatology",
    departmentAr: "طب الأطفال وحديثي الولادة",
    departmentId: "pediatrics",
    credentials: "MD Pediatrics (Ain Shams Univ.), ESPGHAN Member",
    credentialsAr:
      "دكتوراه طب الأطفال (جامعة عين شمس)، عضو الجمعية الأوروبية لأمراض جهاز الهضم للأطفال",
    shortBio:
      "Focuses on infant reflux, celiac disease, failure to thrive, and pediatric clinical nutrition.",
    shortBioAr:
      "يتخصص د. هاني في ارتجاع الرضع، وحساسية القمح، وضعف الوزن، والتغذية العلاجية للأطفال.",
    quote:
      "Proper early nutrition is the foundation of lifelong childhood resilience.",
    quoteAr: "التغذية السليمة في الصغر هي أساس مناعة ونمو الطفل.",
    location: "Sheikh Zayed Complex · Pediatrics Wing, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح الأطفال، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 207",
    suiteAr: "جناح 207",
    consultationFee: "EGP 950",
    yearsActive: 13,
    rating: 4.95,
    reviewsCount: 169,
    nextAvailable: "Tomorrow at 4:30 PM",
    nextAvailableAr: "غداً الساعة 4:30 عصراً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["03:30 PM", "04:30 PM", "06:00 PM", "07:00 PM"],
    focusAreas: [
      "Pediatric GI & Reflux",
      "Childhood Growth & Nutrition",
      "Celiac & Malabsorption Care",
    ],
    focusAreasAr: [
      "الجهاز الهضمي وارتجاع الرضع",
      "نمو وتغذية الأطفال",
      "حساسية القمح وسوء الامتصاص",
    ],
  }),
  buildDemoDoctor({
    id: "farida-zaki",
    image:
      "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Farida Zaki",
    nameAr: "د. فريدة زكي",
    title: "Consultant Neonatologist & Infant Development Specialist",
    titleAr: "استشاري حديثي الولادة وتطور الرضع",
    department: "Pediatrics & Neonatology",
    departmentAr: "طب الأطفال وحديثي الولادة",
    departmentId: "pediatrics",
    credentials: "MD Pediatrics & Neonatology (Cairo Univ.), MRCPCH (UK)",
    credentialsAr:
      "دكتوراه طب الأطفال وحديثي الولادة (جامعة القاهرة)، عضوية الكلية الملكية البريطانية",
    shortBio:
      "Specializes in newborn jaundice, breastfeeding support, and early neurodevelopmental milestones.",
    shortBioAr:
      "تتخصص د. فريدة في صفراء حديثي الولادة، ودعم الرضاعة الطبيعية، ومتابعة التطور الحركي والعصبي للرضع.",
    quote:
      "Supporting parents in the first thousand days shapes a child's future.",
    quoteAr: "دعم الوالدين في الألف يوم الأولى يصنع مستقبل الطفل الصحي.",
    location: "New Cairo Flagship Center · Pediatrics Wing, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الأطفال، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 208",
    suiteAr: "جناح 208",
    consultationFee: "EGP 1,000",
    yearsActive: 12,
    rating: 4.97,
    reviewsCount: 212,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"],
    focusAreas: [
      "Newborn & Jaundice Care",
      "Breastfeeding & Lactation Guidance",
      "Early Developmental Screening",
    ],
    focusAreasAr: [
      "رعاية حديثي الولادة والصفراء",
      "دعم الرضاعة الطبيعية",
      "تقييم التطور المبكر للرضع",
    ],
  }),

  // ========================
  // COSMETIC SURGERY (+3 => 5)
  // ========================
  buildDemoDoctor({
    id: "marwan-rashad",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Marwan Rashad",
    nameAr: "د. مروان رشاد",
    title: "Consultant Plastic & Facial Aesthetic Surgeon",
    titleAr: "استشاري جراحة التجميل وتجميل الوجه",
    department: "Plastic & Reconstructive Surgery",
    departmentAr: "جراحة التجميل والترميم",
    departmentId: "plastic-surgery",
    credentials: "MD Plastic Surgery (Cairo Univ.), Fellow of ISAPS",
    credentialsAr:
      "دكتوراه جراحة التجميل (جامعة القاهرة)، زميل الجمعية الدولية لجراحة التجميل",
    shortBio:
      "Specializes in ultrasonic rhinoplasty, blepharoplasty, and natural facial rejuvenation.",
    shortBioAr:
      "يتخصص د. مروان في تجميل الأنف بالبيزو، وشد الجفون، وتجديد شباب الوجه بنتائج طبيعية.",
    quote:
      "Subtle refinement preserves your natural expression while elevating harmony.",
    quoteAr: "التجميل الدقيق يحافظ على ملامحك الطبيعية ويعزز تناسقها.",
    location: "Sheikh Zayed Complex · Aesthetic Pavilion, 4th Fl.",
    locationAr: "مجمع الشيخ زايد · جناح التجميل، الطابق الرابع",
    locationId: "sheikh-zayed",
    suite: "Suite 401",
    suiteAr: "جناح 401",
    consultationFee: "EGP 1,250",
    yearsActive: 14,
    rating: 4.96,
    reviewsCount: 175,
    nextAvailable: "Tomorrow at 5:00 PM",
    nextAvailableAr: "غداً الساعة 5:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Ultrasonic Rhinoplasty",
      "Eyelid & Brow Rejuvenation",
      "Facial Fat Grafting",
    ],
    focusAreasAr: [
      "تجميل الأنف بالموجات فوق الصوتية",
      "تجميل وشد الجفون",
      "حقن الدهون الذاتية للوجه",
    ],
  }),
  buildDemoDoctor({
    id: "nesma-gaber",
    image:
      "https://images.unsplash.com/photo-1741868159744-159b83484687?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Nesma Gaber",
    nameAr: "د. نسمة جابر",
    title: "Consultant Plastic Surgeon & Non-Surgical Aesthetics Lead",
    titleAr: "استشاري جراحة التجميل والتجميل غير الجراحي",
    department: "Plastic & Reconstructive Surgery",
    departmentAr: "جراحة التجميل والترميم",
    departmentId: "plastic-surgery",
    credentials: "MD Plastic & Reconstructive Surgery (Ain Shams Univ.)",
    credentialsAr: "دكتوراه جراحة التجميل والترميم (جامعة عين شمس)",
    shortBio:
      "Focuses on post-pregnancy body restoration, breast aesthetics, and bespoke facial injectables.",
    shortBioAr:
      "تتخصص د. نسمة في تنسيق القوام بعد الولادة، وتجميل الثدي، والإجراءات التجميلية الدقيقة.",
    quote:
      "Thoughtful aesthetic medicine empowers patients to feel at home in their skin.",
    quoteAr: "الطب التجميلي المتوازن يمنح المريض ثقة وراحة حقيقية.",
    location: "New Cairo Flagship Center · Aesthetic Pavilion, 5th Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح التجميل، الطابق الخامس",
    locationId: "new-cairo",
    suite: "Suite 506",
    suiteAr: "جناح 506",
    consultationFee: "EGP 1,200",
    yearsActive: 11,
    rating: 4.95,
    reviewsCount: 162,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Post-Maternity Body Contouring",
      "Aesthetic Breast Surgery",
      "Regenerative Skin Aesthetics",
    ],
    focusAreasAr: [
      "تنسيق القوام بعد الولادة",
      "جراحات تجميل الثدي",
      "التجميل التحفيزي للبشرة",
    ],
  }),
  buildDemoDoctor({
    id: "tamer-el-kholy",
    image:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Tamer El-Kholy",
    nameAr: "د. تامر الخولي",
    title: "Consultant Reconstructive & Body Contouring Surgeon",
    titleAr: "استشاري جراحات التجميل ونحت القوام",
    department: "Plastic & Reconstructive Surgery",
    departmentAr: "جراحة التجميل والترميم",
    departmentId: "plastic-surgery",
    credentials: "MD Plastic Surgery (Alexandria Univ.), EBOPRAS Fellow",
    credentialsAr:
      "دكتوراه جراحة التجميل (جامعة الإسكندرية)، زميل البورد الأوروبي لجراحة التجميل",
    shortBio:
      "Specializes in post-weight-loss body contouring, VASER liposculpture, and hand microsurgery.",
    shortBioAr:
      "يتخصص د. تامر في شد الجسم بعد فقدان الوزن، ونحت القوام بالفيزر، وجراحات اليد الدقيقة.",
    quote:
      "Safety, proportion, and meticulous healing define every surgical plan.",
    quoteAr: "الأمان والتناسق والتعافي الدقيق هي ركائز كل خطة جراحية.",
    location: "New Cairo Flagship Center · Aesthetic Pavilion, 5th Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح التجميل، الطابق الخامس",
    locationId: "new-cairo",
    suite: "Suite 508",
    suiteAr: "جناح 508",
    consultationFee: "EGP 1,250",
    yearsActive: 15,
    rating: 4.94,
    reviewsCount: 151,
    nextAvailable: "Tomorrow at 4:30 PM",
    nextAvailableAr: "غداً الساعة 4:30 عصراً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:30 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Post-Bariatric Body Lift",
      "VASER Liposculpture",
      "Reconstructive Microsurgery",
    ],
    focusAreasAr: [
      "شد الترهلات بعد إنقاص الوزن",
      "نحت القوام بالفيزر",
      "الجراحة الترميمية الدقيقة",
    ],
  }),

  // ========================
  // ORTHOPEDICS (+4 => 5)
  // ========================
  buildDemoDoctor({
    id: "waleed-sami",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Waleed Sami",
    nameAr: "د. وليد سامي",
    title: "Consultant Spine & Minimally Invasive Orthopedic Surgeon",
    titleAr: "استشاري جراحة العمود الفقري والمناظير",
    department: "Orthopedics",
    departmentAr: "جراحة العظام",
    departmentId: "orthopedics",
    credentials: "MD Orthopedics (Cairo Univ.), German Spine Society Fellow",
    credentialsAr:
      "دكتوراه جراحة العظام (جامعة القاهرة)، زميل الجمعية الألمانية للعمود الفقري",
    shortBio:
      "Specializes in microscopic disc surgery, sciatica relief, and minimally invasive spine stabilization.",
    shortBioAr:
      "يتخصص د. وليد في جراحات الغضروف الميكروسكوبية، وعلاج عرق النسا، وتثبيت الفقرات طفيف التوغل.",
    quote:
      "Precision spine care helps patients return to active life without fear.",
    quoteAr: "رعاية العمود الفقري الدقيقة تعيد للمريض حريته في الحركة.",
    location: "Sheikh Zayed Complex · Orthopedics Wing, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح العظام، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 302",
    suiteAr: "جناح 302",
    consultationFee: "EGP 1,050",
    yearsActive: 16,
    rating: 4.97,
    reviewsCount: 218,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:00 PM", "07:30 PM"],
    focusAreas: [
      "Microscopic Disc Surgery",
      "Sciatica & Nerve Decompression",
      "Degenerative Spine Care",
    ],
    focusAreasAr: [
      "استئصال الغضروف بالميكروسكوب",
      "علاج عرق النسا والضغط العصبي",
      "علاج خشونة الفقرات",
    ],
  }),
  buildDemoDoctor({
    id: "ashraf-badawy",
    image:
      "https://images.unsplash.com/photo-1656453533096-ecdabe44a82d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Ashraf Badawy",
    nameAr: "د. أشرف بدوي",
    title: "Consultant Joint Replacement & Arthroplasty Surgeon",
    titleAr: "استشاري جراحة تغيير المفاصل والخشونة",
    department: "Orthopedics",
    departmentAr: "جراحة العظام",
    departmentId: "orthopedics",
    credentials:
      "MD Orthopedics (Ain Shams Univ.), Fellow of Royal College of Surgeons (FRCS)",
    credentialsAr:
      "دكتوراه جراحة العظام (جامعة عين شمس)، زميل الكلية الملكية للجراحين ببريطانيا",
    shortBio:
      "Focuses on robotic-assisted knee and hip replacement and non-surgical osteoarthritis management.",
    shortBioAr:
      "يتخصص د. أشرف في جراحات استبدال مفصل الركبة والفخذ، والعلاج التحفظي لخشونة المفاصل.",
    quote: "Every step should be steady, supported, and free of joint pain.",
    quoteAr: "كل خطوة يجب أن تكون ثابتة وخالية من آلام المفاصل.",
    location: "New Cairo Flagship Center · Orthopedics Wing, 3rd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح العظام، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 311",
    suiteAr: "جناح 311",
    consultationFee: "EGP 1,100",
    yearsActive: 18,
    rating: 4.98,
    reviewsCount: 245,
    nextAvailable: "Tomorrow at 5:00 PM",
    nextAvailableAr: "غداً الساعة 5:00 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Knee & Hip Arthroplasty",
      "Osteoarthritis Injection Therapy",
      "Complex Joint Revision",
    ],
    focusAreasAr: [
      "تغيير مفصل الركبة والفخذ",
      "علاج خشونة المفاصل والحقن",
      "إعادة جراحات المفاصل",
    ],
  }),
  buildDemoDoctor({
    id: "mohamed-soliman",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Mohamed Soliman",
    nameAr: "د. محمد سليمان",
    title: "Consultant Pediatric Orthopedic Surgeon",
    titleAr: "استشاري جراحة عظام الأطفال وتشوهات العظام",
    department: "Orthopedics",
    departmentAr: "جراحة العظام",
    departmentId: "orthopedics",
    credentials:
      "MD Orthopedics (Cairo Univ.), EPOS Pediatric Orthopedics Fellow",
    credentialsAr:
      "دكتوراه جراحة العظام (جامعة القاهرة)، زميل الجمعية الأوروبية لعظام الأطفال",
    shortBio:
      "Specializes in congenital hip dysplasia, pediatric flatfoot, scoliosis screening, and growth plate fractures.",
    shortBioAr:
      "يتخصص د. محمد في خلع الورك الخلقي، وتقويم القدم المسطحة للأطفال، واعوجاج العمود الفقري.",
    quote:
      "Early orthopedic guidance ensures children grow straight and strong.",
    quoteAr: "التدخل المبكر في عظام الأطفال يضمن نمواً سليماً وقوياً.",
    location: "Sheikh Zayed Complex · Orthopedics Wing, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح العظام، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 304",
    suiteAr: "جناح 304",
    consultationFee: "EGP 950",
    yearsActive: 12,
    rating: 4.95,
    reviewsCount: 156,
    nextAvailable: "Today at 5:30 PM",
    nextAvailableAr: "اليوم الساعة 5:30 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Pediatric Hip & Gait Care",
      "Scoliosis Screening",
      "Childhood Fracture Management",
    ],
    focusAreasAr: [
      "علاج خلع الورك ومشاكل المشي",
      "متابعة اعوجاج العمود الفقري",
      "علاج كسور الأطفال",
    ],
  }),
  buildDemoDoctor({
    id: "ramy-helmy",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Ramy Helmy",
    nameAr: "د. رامي حلمي",
    title: "Consultant Foot, Ankle & Hand Orthopedic Surgeon",
    titleAr: "استشاري جراحة القدم والكاحل واليد",
    department: "Orthopedics",
    departmentAr: "جراحة العظام",
    departmentId: "orthopedics",
    credentials: "MD Orthopedics (Alexandria Univ.), Swiss Foot & Ankle Fellow",
    credentialsAr:
      "دكتوراه جراحة العظام (جامعة الإسكندرية)، زميل جراحة القدم والكاحل بسويسرا",
    shortBio:
      "Focuses on carpal tunnel release, ankle ligament reconstruction, plantar fasciitis, and tendon injuries.",
    shortBioAr:
      "يتخصص د. رامي في تسليك عصب اليد، وإعادة بناء أربطة الكاحل، والتهاب أوتار القدم.",
    quote:
      "Precision care for hands and feet restores effortless daily function.",
    quoteAr: "العناية الدقيقة باليد والقدم تعيد سهولة الحركة اليومية.",
    location: "New Cairo Flagship Center · Orthopedics Wing, 3rd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح العظام، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 312",
    suiteAr: "جناح 312",
    consultationFee: "EGP 950",
    yearsActive: 10,
    rating: 4.94,
    reviewsCount: 138,
    nextAvailable: "Tomorrow at 6:00 PM",
    nextAvailableAr: "غداً الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Ankle Instability & Tendon Repair",
      "Carpal Tunnel & Hand Surgery",
      "Heel & Arch Pain Solutions",
    ],
    focusAreasAr: [
      "إصابات أربطة الكاحل والأوتار",
      "جراحة اليد وتسليك الأعصاب",
      "علاج آلام الكعب والقدم",
    ],
  }),

  // ========================
  // OPHTHALMOLOGY (+4 => 5)
  // ========================
  buildDemoDoctor({
    id: "heba-lotfy",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Heba Lotfy",
    nameAr: "د. هبة لطفي",
    title: "Consultant Ophthalmologist & Glaucoma Specialist",
    titleAr: "استشاري طب وجراحة العيون والمياه الزرقاء",
    department: "Ophthalmology",
    departmentAr: "طب وجراحة العيون",
    departmentId: "ophthalmology",
    credentials: "MD Ophthalmology (Cairo Univ.), FRCS Ophthalmology (Glasgow)",
    credentialsAr:
      "دكتوراه طب العيون (جامعة القاهرة)، زميل الكلية الملكية لطب العيون بجلاسكو",
    shortBio:
      "Specializes in early glaucoma detection, OCT optic nerve imaging, and laser trabeculoplasty.",
    shortBioAr:
      "تتخصص د. هبة في الكشف المبكر عن المياه الزرقاء، وفحص العصب البصري، وعلاج ضغط العين بالليزر.",
    quote: "Protecting optic nerve health today preserves sight for decades.",
    quoteAr: "حماية العصب البصري اليوم تحافظ على نعمة البصر لعقود.",
    location: "New Cairo Flagship Center · Vision Center, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · مركز العيون، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 215",
    suiteAr: "جناح 215",
    consultationFee: "EGP 900",
    yearsActive: 13,
    rating: 4.96,
    reviewsCount: 187,
    nextAvailable: "Today at 5:00 PM",
    nextAvailableAr: "اليوم الساعة 5:00 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "05:00 PM", "06:00 PM", "07:00 PM"],
    focusAreas: [
      "Glaucoma & Eye Pressure Care",
      "OCT Optic Nerve Diagnostics",
      "Selective Laser Trabeculoplasty",
    ],
    focusAreasAr: [
      "علاج المياه الزرقاء وضغط العين",
      "أشعة مقطعية للعصب البصري",
      "علاج ضغط العين بالليزر",
    ],
  }),
  buildDemoDoctor({
    id: "mahmoud-ezzat",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Mahmoud Ezzat",
    nameAr: "د. محمود عزت",
    title: "Consultant Vitreoretinal & Diabetic Eye Surgeon",
    titleAr: "استشاري جراحات الشبكية والجسم الزجاجي",
    department: "Ophthalmology",
    departmentAr: "طب وجراحة العيون",
    departmentId: "ophthalmology",
    credentials:
      "MD Ophthalmology (Ain Shams Univ.), European VitreoRetinal Society Member",
    credentialsAr:
      "دكتوراه طب العيون (جامعة عين شمس)، عضو الجمعية الأوروبية للشبكية",
    shortBio:
      "Focuses on diabetic retinopathy, macular degeneration, and micro-incision vitrectomy surgery.",
    shortBioAr:
      "يتخصص د. محمود في علاج اعتلال الشبكية السكري، وأمراض اللطخة الصفراء، وجراحات الشبكية الدقيقة.",
    quote: "Microscopic retinal care safeguards central vision at every stage.",
    quoteAr: "الرعاية المجهرية للشبكية تحمي مركز الإبصار في كل المراحل.",
    location: "Sheikh Zayed Complex · Vision Center, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · مركز العيون، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 306",
    suiteAr: "جناح 306",
    consultationFee: "EGP 950",
    yearsActive: 14,
    rating: 4.97,
    reviewsCount: 194,
    nextAvailable: "Tomorrow at 4:00 PM",
    nextAvailableAr: "غداً الساعة 4:00 عصراً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Diabetic Retinopathy Care",
      "Macular OCT & Anti-VEGF",
      "Retinal Laser & Microsurgery",
    ],
    focusAreasAr: [
      "علاج اعتلال الشبكية السكري",
      "فحص وعلاج اللطخة الصفراء",
      "جراحات وليزر الشبكية",
    ],
  }),
  buildDemoDoctor({
    id: "nourhan-gamal",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Nourhan Gamal",
    nameAr: "د. نورهان جمال",
    title: "Consultant Pediatric Ophthalmologist & Strabismus Specialist",
    titleAr: "استشاري عيون الأطفال والحول",
    department: "Ophthalmology",
    departmentAr: "طب وجراحة العيون",
    departmentId: "ophthalmology",
    credentials:
      "MD Ophthalmology (Cairo Univ.), Pediatric Ophthalmology Fellow (UK)",
    credentialsAr:
      "دكتوراه طب العيون (جامعة القاهرة)، زميل طب عيون الأطفال ببريطانيا",
    shortBio:
      "Specializes in childhood vision screening, lazy eye (amblyopia) therapy, and strabismus correction.",
    shortBioAr:
      "تتخصص د. نورهان في فحص نظر الأطفال، وعلاج كسل العين، وتصحيح الحول الجراحي وغير الجراحي.",
    quote:
      "Early eye checks give children the clearest start in school and life.",
    quoteAr: "فحص النظر المبكر يمنح الأطفال بداية واضحة في الدراسة والحياة.",
    location: "New Cairo Flagship Center · Vision Center, 2nd Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · مركز العيون، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 216",
    suiteAr: "جناح 216",
    consultationFee: "EGP 850",
    yearsActive: 10,
    rating: 4.96,
    reviewsCount: 171,
    nextAvailable: "Today at 6:30 PM",
    nextAvailableAr: "اليوم الساعة 6:30 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "04:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Pediatric Vision Screening",
      "Amblyopia (Lazy Eye) Therapy",
      "Strabismus Correction",
    ],
    focusAreasAr: [
      "فحص نظر الأطفال المبكر",
      "علاج كسل العين",
      "تصحيح الحول للأطفال والكبار",
    ],
  }),
  buildDemoDoctor({
    id: "ziad-mansour",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Ziad Mansour",
    nameAr: "د. زياد منصور",
    title: "Consultant Cornea & Keratoconus Specialist",
    titleAr: "استشاري أمراض القرنية والقرنية المخروطية",
    department: "Ophthalmology",
    departmentAr: "طب وجراحة العيون",
    departmentId: "ophthalmology",
    credentials:
      "MD Ophthalmology (Alexandria Univ.), Cornea & Refractive Fellow",
    credentialsAr:
      "دكتوراه طب العيون (جامعة الإسكندرية)، زميل جراحات القرنية وتصحيح الإبصار",
    shortBio:
      "Focuses on corneal cross-linking, dry eye syndrome therapeutics, and custom Femto-LASIK.",
    shortBioAr:
      "يتخصص د. زياد في تثبيت القرنية المخروطية، وعلاج جفاف العين المزمن، والفيمتو ليزك.",
    quote:
      "Corneal precision restores sharp, comfortable vision in daily life.",
    quoteAr: "دقة جراحات القرنية تستعيد وضوح الرؤية وراحة العين.",
    location: "Sheikh Zayed Complex · Vision Center, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · مركز العيون، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 308",
    suiteAr: "جناح 308",
    consultationFee: "EGP 900",
    yearsActive: 12,
    rating: 4.95,
    reviewsCount: 160,
    nextAvailable: "Tomorrow at 5:30 PM",
    nextAvailableAr: "غداً الساعة 5:30 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Keratoconus Cross-Linking",
      "Chronic Dry Eye Clinic",
      "Femto-LASIK Evaluation",
    ],
    focusAreasAr: [
      "تثبيت القرنية المخروطية",
      "عيادة جفاف العين المزمن",
      "تقييم الفيمتو ليزك",
    ],
  }),

  // ========================
  // OBSTETRICS & GYNECOLOGY (+4 => 5)
  // ========================
  buildDemoDoctor({
    id: "amira-shoukry",
    image:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Amira Shoukry",
    nameAr: "د. أميرة شكري",
    title:
      "Consultant Maternal-Fetal Medicine & High-Risk Pregnancy Specialist",
    titleAr: "استشاري طب الأمومة والجنين والحمل الحرج",
    department: "Obstetrics and Gynecology",
    departmentAr: "النساء والتوليد",
    departmentId: "obgyn",
    credentials:
      "MD OB/GYN (Cairo Univ.), Fetal Medicine Foundation Certified (London)",
    credentialsAr:
      "دكتوراه النساء والتوليد (جامعة القاهرة)، شهادة مؤسسة طب الجنين بلندن",
    shortBio:
      "Specializes in detailed 3D/4D fetal anomaly scans, gestational diabetes, and twin pregnancy care.",
    shortBioAr:
      "تتخصص د. أميرة في السونار التفصيلي للجنين، وسكر الحمل، ومتابعة حمل التوائم.",
    quote:
      "Detailed fetal care brings calm reassurance to every expectant family.",
    quoteAr: "المتابعة الدقيقة للجنين تمنح كل أسرة طمأنينة وسكينة.",
    location: "Sheikh Zayed Complex · Women's Health Wing, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح صحة المرأة، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 212",
    suiteAr: "جناح 212",
    consultationFee: "EGP 1,100",
    yearsActive: 14,
    rating: 4.98,
    reviewsCount: 234,
    nextAvailable: "Today at 5:00 PM",
    nextAvailableAr: "اليوم الساعة 5:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "3D/4D Fetal Anomaly Scans",
      "High-Risk & Twin Pregnancies",
      "Gestational Diabetes Care",
    ],
    focusAreasAr: [
      "السونار التفصيلي للجنين",
      "متابعة الحمل الحرج والتوائم",
      "رعاية سكري الحمل",
    ],
  }),
  buildDemoDoctor({
    id: "ghada-el-sayed",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Ghada El-Sayed",
    nameAr: "د. غادة السيد",
    title: "Consultant Gynecologist & Laparoscopic Surgery Specialist",
    titleAr: "استشاري أمراض النساء وجراحات المناظير",
    department: "Obstetrics and Gynecology",
    departmentAr: "النساء والتوليد",
    departmentId: "obgyn",
    credentials: "MD OB/GYN (Ain Shams Univ.), ESGE Laparoscopy Fellow",
    credentialsAr:
      "دكتوراه النساء والتوليد (جامعة عين شمس)، زميل الجمعية الأوروبية لمناظير النساء",
    shortBio:
      "Focuses on endometriosis management, fibroid hysteroscopy, and minimally invasive gynecologic surgery.",
    shortBioAr:
      "تتخصص د. غادة في علاج بطانة الرحم المهاجرة، ومناظير الأورام الليفية، وجراحات النساء الدقيقة.",
    quote:
      "Minimally invasive gynecology means faster recovery and gentler care.",
    quoteAr: "مناظير النساء الدقيقة تعني تعافياً أسرع ورعاية ألطف.",
    location: "New Cairo Flagship Center · Women's Health Wing, 2nd Fl.",
    locationAr:
      "المركز الرئيسي بالقاهرة الجديدة · جناح صحة المرأة، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 214",
    suiteAr: "جناح 214",
    consultationFee: "EGP 1,000",
    yearsActive: 12,
    rating: 4.96,
    reviewsCount: 189,
    nextAvailable: "Tomorrow at 4:30 PM",
    nextAvailableAr: "غداً الساعة 4:30 عصراً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Endometriosis & Pelvic Pain",
      "Diagnostic & Operative Hysteroscopy",
      "PCOS & Hormonal Health",
    ],
    focusAreasAr: [
      "علاج بطانة الرحم المهاجرة",
      "المنظار الرحمي التشخيصي والعلاجي",
      "علاج تكيس المبايض والهرمونات",
    ],
  }),
  buildDemoDoctor({
    id: "mona-refaat",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Mona Refaat",
    nameAr: "د. منى رفعت",
    title: "Consultant Obstetrician & Women's Wellness Specialist",
    titleAr: "استشاري النساء والتوليد وصحة المرأة",
    department: "Obstetrics and Gynecology",
    departmentAr: "النساء والتوليد",
    departmentId: "obgyn",
    credentials: "MD OB/GYN (Cairo Univ.), MRCOG (UK)",
    credentialsAr:
      "دكتوراه النساء والتوليد (جامعة القاهرة)، عضوية الكلية الملكية البريطانية",
    shortBio:
      "Provides personalized prenatal care, natural birth support, and comprehensive menopause wellness.",
    shortBioAr:
      "تقدم د. منى متابعة متكاملة للحمل، ودعم الولادة الطبيعية، ورعاية صحة المرأة في كافة المراحل.",
    quote: "Listening with empathy is the cornerstone of women's healthcare.",
    quoteAr: "الاستماع المتعاطف هو حجر الأساس في رعاية صحة المرأة.",
    location: "Sheikh Zayed Complex · Women's Health Wing, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح صحة المرأة، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 215",
    suiteAr: "جناح 215",
    consultationFee: "EGP 950",
    yearsActive: 11,
    rating: 4.97,
    reviewsCount: 204,
    nextAvailable: "Today at 7:00 PM",
    nextAvailableAr: "اليوم الساعة 7:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:30 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Prenatal & Postnatal Care",
      "Preventive Cervical Screening",
      "Perimenopause & Menopause Care",
    ],
    focusAreasAr: [
      "رعاية الحمل وما بعد الولادة",
      "الفحص الوقائي لعنق الرحم",
      "رعاية صحة المرأة بعد الأربعين",
    ],
  }),
  buildDemoDoctor({
    id: "mariam-sabry",
    image:
      "https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Mariam Sabry",
    nameAr: "د. مريم صبري",
    title: "Consultant Reproductive Endocrinology & Fertility Specialist",
    titleAr: "استشاري تأخر الإنجاب والغدد التناسلية",
    department: "Obstetrics and Gynecology",
    departmentAr: "النساء والتوليد",
    departmentId: "obgyn",
    credentials:
      "MD OB/GYN (Alexandria Univ.), ESHRE Clinical Embryology Fellow",
    credentialsAr:
      "دكتوراه النساء والتوليد (جامعة الإسكندرية)، زميل الجمعية الأوروبية للخصوبة",
    shortBio:
      "Specializes in fertility evaluation, ovulation induction, recurrent miscarriage care, and PCOS management.",
    shortBioAr:
      "تتخصص د. مريم في تقييم الخصوبة، وتنشيط التبويض، وعلاج الإجهاض المتكرر، وتكيس المبايض.",
    quote:
      "Every family's fertility journey deserves clarity, hope, and science.",
    quoteAr: "رحلة كل أسرة نحو الإنجاب تستحق الوضوح والأمل والعلم.",
    location: "New Cairo Flagship Center · Women's Health Wing, 2nd Fl.",
    locationAr:
      "المركز الرئيسي بالقاهرة الجديدة · جناح صحة المرأة، الطابق الثاني",
    locationId: "new-cairo",
    suite: "Suite 217",
    suiteAr: "جناح 217",
    consultationFee: "EGP 1,050",
    yearsActive: 13,
    rating: 4.97,
    reviewsCount: 198,
    nextAvailable: "Tomorrow at 5:30 PM",
    nextAvailableAr: "غداً الساعة 5:30 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Fertility & Ovulation Care",
      "Recurrent Pregnancy Loss Clinic",
      "Endocrine & PCOS Balance",
    ],
    focusAreasAr: [
      "تقييم الخصوبة وتنشيط التبويض",
      "عيادة الإجهاض المتكرر",
      "توازن الهرمونات وتكيس المبايض",
    ],
  }),

  // ========================
  // ENT (+4 => 5)
  // ========================
  buildDemoDoctor({
    id: "islam-el-naggar",
    image:
      "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Islam El-Naggar",
    nameAr: "د. إسلام النجار",
    title: "Consultant ENT & Otology / Hearing Microsurgery Specialist",
    titleAr: "استشاري الأنف والأذن وجراحات السمع الدقيقة",
    department: "ENT",
    departmentAr: "الأنف والأذن والحنجرة",
    departmentId: "ent",
    credentials:
      "MD Otorhinolaryngology (Cairo Univ.), Fellow of Otology (Zurich)",
    credentialsAr:
      "دكتوراه الأنف والأذن والحنجرة (جامعة القاهرة)، زميل جراحة الأذن بسويسرا",
    shortBio:
      "Specializes in tympanoplasty, hearing loss evaluation, tinnitus therapy, and middle ear microsurgery.",
    shortBioAr:
      "يتخصص د. إسلام في ترقيع طبلة الأذن، وتقييم ضعف السمع، وعلاج الطنين، وجراحات الأذن الوسطى.",
    quote:
      "Preserving clear hearing keeps patients connected to the world they love.",
    quoteAr: "الحفاظ على السمع السليم يبقي المريض متصلاً بحياته ومن يحب.",
    location: "New Cairo Flagship Center · ENT Suite, 3rd Fl.",
    locationAr:
      "المركز الرئيسي بالقاهرة الجديدة · عيادة الأنف والأذن، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 315",
    suiteAr: "جناح 315",
    consultationFee: "EGP 850",
    yearsActive: 14,
    rating: 4.95,
    reviewsCount: 168,
    nextAvailable: "Today at 5:30 PM",
    nextAvailableAr: "اليوم الساعة 5:30 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Middle Ear Microsurgery",
      "Tinnitus & Hearing Diagnostics",
      "Balance & Vertigo Clinic",
    ],
    focusAreasAr: [
      "جراحات الأذن الوسطى الدقيقة",
      "تشخيص ضعف السمع والطنين",
      "عيادة الدوار والاتزان",
    ],
  }),
  buildDemoDoctor({
    id: "sara-el-baz",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Sara El-Baz",
    nameAr: "د. سارة الباز",
    title: "Consultant ENT & Pediatric Airway Specialist",
    titleAr: "استشاري أنف وأذن الأطفال واضطرابات التنفس",
    department: "ENT",
    departmentAr: "الأنف والأذن والحنجرة",
    departmentId: "ent",
    credentials: "MD ORL-HNS (Ain Shams Univ.), Pediatric ENT Fellow",
    credentialsAr:
      "دكتوراه الأنف والأذن والحنجرة (جامعة عين شمس)، زميل أنف وأذن الأطفال",
    shortBio:
      "Focuses on pediatric adenoids, recurrent ear infections, allergic rhinitis, and voice disorders.",
    shortBioAr:
      "تتخصص د. سارة في علاج اللحمية واللوزتين للأطفال، والتهابات الأذن المتكررة، وحساسية الأنف.",
    quote:
      "Gentle pediatric ENT care helps children sleep deeply and breathe easily.",
    quoteAr:
      "الرعاية اللطيفة لأنف وأذن الأطفال تمنحهم نوماً هادئاً وتنفساً مريحاً.",
    location: "Sheikh Zayed Complex · ENT Suite, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · عيادة الأنف والأذن، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 216",
    suiteAr: "جناح 216",
    consultationFee: "EGP 800",
    yearsActive: 10,
    rating: 4.96,
    reviewsCount: 154,
    nextAvailable: "Tomorrow at 4:00 PM",
    nextAvailableAr: "غداً الساعة 4:00 عصراً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["03:30 PM", "04:00 PM", "05:30 PM", "06:30 PM"],
    focusAreas: [
      "Pediatric Tonsil & Adenoid Care",
      "Allergic Rhinitis & Sinusitis",
      "Childhood Ear Fluid & Hearing",
    ],
    focusAreasAr: [
      "علاج اللوزتين واللحمية للأطفال",
      "حساسية الأنف والجيوب الأنفية",
      "علاج ارتشاح الأذن عند الأطفال",
    ],
  }),
  buildDemoDoctor({
    id: "hesham-shawky",
    image:
      "https://images.unsplash.com/photo-1506863530036-1efeddceb993?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Hesham Shawky",
    nameAr: "د. هشام شوقي",
    title: "Consultant Rhinologist & Endoscopic Sinus Surgeon",
    titleAr: "استشاري جراحة الأنف ومناظير الجيوب الأنفية",
    department: "ENT",
    departmentAr: "الأنف والأذن والحنجرة",
    departmentId: "ent",
    credentials: "MD ORL-HNS (Cairo Univ.), European Rhinologic Society Member",
    credentialsAr:
      "دكتوراه الأنف والأذن والحنجرة (جامعة القاهرة)، عضو الجمعية الأوروبية للأنف",
    shortBio:
      "Specializes in functional endoscopic sinus surgery (FESS), deviated septum repair, and nasal polyps.",
    shortBioAr:
      "يتخصص د. هشام في مناظير الجيوب الأنفية، وتعديل الحاجز الأنفي، وعلاج لحمية الأنف.",
    quote:
      "Restoring unobstructed nasal airflow transforms sleep and daily energy.",
    quoteAr: "استعادة مجرى التنفس الطبيعي يغير جودة النوم والنشاط اليومي.",
    location: "New Cairo Flagship Center · ENT Suite, 3rd Fl.",
    locationAr:
      "المركز الرئيسي بالقاهرة الجديدة · عيادة الأنف والأذن، الطابق الثالث",
    locationId: "new-cairo",
    suite: "Suite 316",
    suiteAr: "جناح 316",
    consultationFee: "EGP 850",
    yearsActive: 15,
    rating: 4.95,
    reviewsCount: 182,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Endoscopic Sinus Surgery (FESS)",
      "Septoplasty & Turbinate Care",
      "Chronic Sinusitis & Polyps",
    ],
    focusAreasAr: [
      "جراحة الجيوب الأنفية بالمنظار",
      "تقويم الحاجز الأنفي",
      "علاج التهاب الجيوب الأنفية المزمن",
    ],
  }),
  buildDemoDoctor({
    id: "ayman-zahran",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Ayman Zahran",
    nameAr: "د. أيمن زهران",
    title: "Consultant Laryngologist & Voice / Sleep Apnea Specialist",
    titleAr: "استشاري الحنجرة واضطرابات الصوت والنوم",
    department: "ENT",
    departmentAr: "الأنف والأذن والحنجرة",
    departmentId: "ent",
    credentials:
      "MD ORL-HNS (Alexandria Univ.), Phoniatrics & Sleep Medicine Diploma",
    credentialsAr:
      "دكتوراه الأنف والأذن والحنجرة (جامعة الإسكندرية)، دبلوم أمراض التخاطب واضطرابات النوم",
    shortBio:
      "Focuses on videostroboscopy for voice disorders, snoring diagnostics, and obstructive sleep apnea.",
    shortBioAr:
      "يتخصص د. أيمن في مناظير الحنجرة الصوتية، وعلاج بحة الصوت، وتشخيص الشخير وتوقف التنفس أثناء النوم.",
    quote:
      "Healthy voice and restful sleep are vital pillars of daily wellbeing.",
    quoteAr: "الصوت السليم والنوم المريح ركيزتان أساسيتان لصحة الإنسان.",
    location: "Sheikh Zayed Complex · ENT Suite, 2nd Fl.",
    locationAr: "مجمع الشيخ زايد · عيادة الأنف والأذن، الطابق الثاني",
    locationId: "sheikh-zayed",
    suite: "Suite 218",
    suiteAr: "جناح 218",
    consultationFee: "EGP 800",
    yearsActive: 11,
    rating: 4.94,
    reviewsCount: 147,
    nextAvailable: "Tomorrow at 5:00 PM",
    nextAvailableAr: "غداً الساعة 5:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Voice & Vocal Cord Endoscopy",
      "Snoring & Sleep Apnea Evaluation",
      "Swallowing & Throat Care",
    ],
    focusAreasAr: [
      "فحص الحنجرة والأحبال الصوتية",
      "تقييم الشخير وانقطاع النفس النومي",
      "علاج التهابات الحلق والبلع",
    ],
  }),

  // ========================
  // INTERNAL MEDICINE (+4 => 5)
  // ========================
  buildDemoDoctor({
    id: "magdy-attia",
    image:
      "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=800&q=80",
    name: "Dr. Majda Attia",
    nameAr: "د. مجده عطية",
    title: "Consultant Internal Medicine & Gastroenterology Specialist",
    titleAr: "استشاري الباطنة العامة وأمراض الجهاز الهضمي والكبد",
    department: "Internal Medicine",
    departmentAr: "الباطنة العامة",
    departmentId: "internal-medicine",
    credentials:
      "MD Internal Medicine (Cairo Univ.), Fellow of Gastroenterology (UK)",
    credentialsAr:
      "دكتوراه الباطنة العامة (جامعة القاهرة)، زميل أمراض الجهاز الهضمي ببريطانيا",
    shortBio:
      "Specializes in IBS, acid reflux, fatty liver management, and diagnostic digestive health.",
    shortBioAr:
      "يتخصص د. مجدي في علاج القولون العصبي، وارتجاع المريء، والكبد الدهني، وأمراض الجهاز الهضمي.",
    quote: "Digestive balance is the quiet engine behind overall vitality.",
    quoteAr: "توازن الجهاز الهضمي هو المحرك الهادئ لحيوية الجسم كله.",
    location: "Sheikh Zayed Complex · Internal Medicine Wing, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح الباطنة، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 314",
    suiteAr: "جناح 314",
    consultationFee: "EGP 950",
    yearsActive: 16,
    rating: 4.97,
    reviewsCount: 215,
    nextAvailable: "Today at 6:00 PM",
    nextAvailableAr: "اليوم الساعة 6:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sat-Wed)",
    locationScheduleAr: "الشيخ زايد (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:00 PM", "07:30 PM"],
    focusAreas: [
      "IBS & Functional GI Care",
      "GERD & H. Pylori Management",
      "Fatty Liver & Hepatology",
    ],
    focusAreasAr: [
      "علاج القولون العصبي",
      "ارتجاع المريء وجرثومة المعدة",
      "علاج الكبد الدهني",
    ],
  }),
  buildDemoDoctor({
    id: "eman-el-kady",
    image:
      "https://images.unsplash.com/photo-1565652931336-8efd6ed7c038?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Eman El-Kady",
    nameAr: "د. إيمان القاضي",
    title: "Consultant Internal Medicine & Rheumatology Specialist",
    titleAr: "استشاري الباطنة العامة وأمراض الروماتيزم والمناعة",
    department: "Internal Medicine",
    departmentAr: "الباطنة العامة",
    departmentId: "internal-medicine",
    credentials:
      "MD Internal Medicine & Rheumatology (Ain Shams Univ.), EULAR Certified",
    credentialsAr:
      "دكتوراه الباطنة والروماتيزم (جامعة عين شمس)، شهادة الرابطة الأوروبية للروماتيزم",
    shortBio:
      "Focuses on rheumatoid arthritis, lupus, fibromyalgia, and autoimmune joint care.",
    shortBioAr:
      "تتخصص د. إيمان في علاج الروماتويد، والذئبة الحمراء، وآلام العضلات المزمنة، وأمراض المناعة.",
    quote:
      "Early autoimmune diagnosis protects joints and restores daily comfort.",
    quoteAr: "التشخيص المبكر لأمراض المناعة يحمي المفاصل ويعيد الراحة اليومية.",
    location: "New Cairo Flagship Center · Internal Medicine Wing, 4th Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الباطنة، الطابق الرابع",
    locationId: "new-cairo",
    suite: "Suite 410",
    suiteAr: "جناح 410",
    consultationFee: "EGP 950",
    yearsActive: 13,
    rating: 4.96,
    reviewsCount: 179,
    nextAvailable: "Tomorrow at 4:30 PM",
    nextAvailableAr: "غداً الساعة 4:30 عصراً",
    locationSchedule: "New Cairo (Sun-Thu)",
    locationScheduleAr: "القاهرة الجديدة (الأحد - الخميس)",
    timeSlots: ["04:30 PM", "05:30 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Rheumatoid & Lupus Care",
      "Osteoporosis & Bone Health",
      "Autoimmune Diagnostics",
    ],
    focusAreasAr: [
      "علاج الروماتويد والذئبة الحمراء",
      "هشاشة العظام وصحة المفاصل",
      "تشخيص أمراض المناعة الذاتية",
    ],
  }),
  buildDemoDoctor({
    id: "osama-barakat",
    image:
      "https://images.unsplash.com/photo-1769072610024-5b8a50f05c73?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Osama Barakat",
    nameAr: "د. أسامة بركات",
    title: "Consultant Internal Medicine & Pulmonology Specialist",
    titleAr: "استشاري الباطنة العامة وأمراض الصدر والتنفس",
    department: "Internal Medicine",
    departmentAr: "الباطنة العامة",
    departmentId: "internal-medicine",
    credentials:
      "MD Chest & Internal Medicine (Cairo Univ.), European Respiratory Society Member",
    credentialsAr:
      "دكتوراه الأمراض الصدرية والباطنة (جامعة القاهرة)، عضو الجمعية الأوروبية للجهاز التنفسي",
    shortBio:
      "Specializes in adult asthma, COPD, chronic cough evaluation, and post-viral lung recovery.",
    shortBioAr:
      "يتخصص د. أسامة في علاج حساسية الصدر للكبار، والسدة الرئوية، والكحة المزمنة، وتأهيل الرئة.",
    quote:
      "Comprehensive respiratory care begins with careful listening to every breath.",
    quoteAr: "الرعاية التنفسية الشاملة تبدأ بالاستماع الدقيق لكل نفس.",
    location: "Sheikh Zayed Complex · Internal Medicine Wing, 3rd Fl.",
    locationAr: "مجمع الشيخ زايد · جناح الباطنة، الطابق الثالث",
    locationId: "sheikh-zayed",
    suite: "Suite 316",
    suiteAr: "جناح 316",
    consultationFee: "EGP 900",
    yearsActive: 14,
    rating: 4.95,
    reviewsCount: 163,
    nextAvailable: "Today at 7:00 PM",
    nextAvailableAr: "اليوم الساعة 7:00 مساءً",
    locationSchedule: "Sheikh Zayed (Sun-Thu)",
    locationScheduleAr: "الشيخ زايد (الأحد - الخميس)",
    timeSlots: ["04:00 PM", "05:30 PM", "07:00 PM", "08:00 PM"],
    focusAreas: [
      "Adult Asthma & Spirometry",
      "Chronic Cough Diagnostics",
      "COPD & Respiratory Rehab",
    ],
    focusAreasAr: [
      "حساسية الصدر واختبار وظائف الرئة",
      "تشخيص الكحة المزمنة",
      "علاج السدة الرئوية وتأهيل التنفس",
    ],
  }),
  buildDemoDoctor({
    id: "nehal-azmy",
    image:
      "https://images.unsplash.com/photo-1710227892498-f31daa2c1e33?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    name: "Dr. Nehal Azmy",
    nameAr: "د. نهال عزمي",
    title: "Consultant Internal Medicine & Preventive Health Specialist",
    titleAr: "استشاري الباطنة العامة والطب الوقائي",
    department: "Internal Medicine",
    departmentAr: "الباطنة العامة",
    departmentId: "internal-medicine",
    credentials: "MD Internal Medicine (Alexandria Univ.), MRCP (UK)",
    credentialsAr:
      "دكتوراه الباطنة العامة (جامعة الإسكندرية)، عضوية الكلية الملكية البريطانية للأطباء",
    shortBio:
      "Focuses on executive health checkups, anemia & fatigue workups, and integrated chronic disease care.",
    shortBioAr:
      "تتخصص د. نهال في الفحوصات الطبية الشاملة، وعلاج الأنيميا والإجهاد المزمن، ومتابعة الأمراض المزمنة.",
    quote:
      "Preventive internal medicine empowers patients to stay ahead of illness.",
    quoteAr: "الطب الوقائي يمنح المريض القدرة على حماية صحته قبل ظهور المرض.",
    location: "New Cairo Flagship Center · Internal Medicine Wing, 4th Fl.",
    locationAr: "المركز الرئيسي بالقاهرة الجديدة · جناح الباطنة، الطابق الرابع",
    locationId: "new-cairo",
    suite: "Suite 412",
    suiteAr: "جناح 412",
    consultationFee: "EGP 950",
    yearsActive: 11,
    rating: 4.96,
    reviewsCount: 172,
    nextAvailable: "Tomorrow at 5:00 PM",
    nextAvailableAr: "غداً الساعة 5:00 مساءً",
    locationSchedule: "New Cairo (Sat-Wed)",
    locationScheduleAr: "القاهرة الجديدة (السبت - الأربعاء)",
    timeSlots: ["04:00 PM", "05:00 PM", "06:30 PM", "07:30 PM"],
    focusAreas: [
      "Comprehensive Executive Checkups",
      "Anemia & Fatigue Workups",
      "Hypertension & Lipid Control",
    ],
    focusAreasAr: [
      "الفحص الطبي الوقائي الشامل",
      "تشخيص وعلاج الأنيميا والإرهاق",
      "ضبط الضغط والكوليسترول",
    ],
  }),
];
