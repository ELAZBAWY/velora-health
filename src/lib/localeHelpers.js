/**
 * Helper utilities for formatting and resolving localized medical data
 */

export function formatLocalizedFee(feeStr, isAr) {
  if (!feeStr) return isAr ? "850 ج.م" : "EGP 850";
  if (isAr) {
    const numericPart = feeStr.replace(/[^0-9,.]/g, "").trim();
    return `${numericPart} ج.م`;
  }
  return feeStr;
}

export function formatLocalizedSlot(slotStr, isAr) {
  if (!slotStr) return "";
  if (!isAr) return slotStr;
  return slotStr.replace("AM", "ص").replace("PM", "م");
}

export function formatLocalizedDate(dateStr, isAr) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(isAr ? "ar-EG" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

/**
 * Returns a localized clone of the doctor object with translated fields
 * while preserving core IDs, numbers, slugs, and image paths.
 */
export function getLocalizedDoctor(doc, isAr) {
  if (!doc) return doc;
  if (!isAr) return doc;

  return {
    ...doc,
    name: doc.nameAr || doc.name,
    title: doc.titleAr || doc.title,
    department: doc.departmentAr || doc.department,
    shortBio: doc.shortBioAr || doc.shortBio,
    fullBio: doc.fullBioAr || doc.fullBio,
    quote: doc.quoteAr || doc.quote,
    philosophyHeadline: doc.philosophyHeadlineAr || doc.philosophyHeadline,
    location: doc.locationAr || doc.location,
    suite: doc.suiteAr || doc.suite,
    nextAvailable: doc.nextAvailableAr || doc.nextAvailable,
    locationSchedule: doc.locationScheduleAr || doc.locationSchedule,
    badges: doc.badgesAr || doc.badges,
    facultyBadge: doc.facultyBadgeAr || doc.facultyBadge,
    includesFeature: doc.includesFeatureAr || doc.includesFeature,
    urgentNotice: doc.urgentNoticeAr || doc.urgentNotice,
    focusAreas: doc.focusAreasAr || doc.focusAreas,
    degreesAndCertifications: doc.degreesAndCertificationsAr || doc.degreesAndCertifications,
    societyFellowships: doc.societyFellowshipsAr || doc.societyFellowships,
    servicesSectionTitle: doc.servicesSectionTitleAr || doc.servicesSectionTitle,
    servicesSectionSubtitle: doc.servicesSectionSubtitleAr || doc.servicesSectionSubtitle,
    servicesNavLabel: doc.servicesNavLabelAr || doc.servicesNavLabel,
    credentials: doc.credentialsAr || doc.credentials,
    suiteAddress: doc.suiteAddressAr || doc.suiteAddress,
    consultationFee: formatLocalizedFee(doc.consultationFee, true),
    consultationDuration: doc.consultationDurationAr || (doc.consultationDuration ? doc.consultationDuration.replace("mins", "دقيقة").replace("Minutes", "دقيقة") : ""),
    nextSlotTimestamp: doc.nextSlotTimestampAr || doc.nextSlotTimestamp,
    surgicalProtocols: (doc.surgicalProtocols || []).map((p, idx) => {
      const pAr = doc.surgicalProtocolsAr?.[idx];
      return pAr
        ? {
            ...p,
            title: pAr.title || p.title,
            description: pAr.description || p.description,
            duration: pAr.duration || p.duration,
            badge: pAr.badge || p.badge,
            actionText: pAr.actionText || p.actionText,
          }
        : p;
    }),
    hospitalityFeatures: (doc.hospitalityFeatures || []).map((f, idx) => {
      const fAr = doc.hospitalityFeaturesAr?.[idx];
      return fAr
        ? {
            ...f,
            title: fAr.title || f.title,
            description: fAr.description || f.description,
          }
        : f;
    }),
    preparationGuidelines: (doc.preparationGuidelines || []).map((g, idx) => {
      const gAr = doc.preparationGuidelinesAr?.[idx];
      return gAr
        ? {
            ...g,
            title: gAr.title || g.title,
            description: gAr.description || g.description,
          }
        : g;
    }),
    operatingSchedule: (doc.operatingSchedule || []).map((s, idx) => {
      const sAr = doc.operatingScheduleAr?.[idx];
      return sAr
        ? {
            ...s,
            day: sAr.day || s.day,
            center: sAr.center || s.center,
            time: sAr.time ? formatLocalizedSlot(sAr.time, true) : formatLocalizedSlot(s.time, true),
            suite: sAr.suite || s.suite,
            focus: sAr.focus || s.focus,
            status: sAr.status || s.status,
          }
        : {
            ...s,
            time: formatLocalizedSlot(s.time, true),
          };
    }),
    testimonials: (doc.testimonials || []).map((t, idx) => {
      const tAr = doc.testimonialsAr?.[idx];
      return tAr
        ? {
            ...t,
            name: tAr.name || t.name,
            procedure: tAr.procedure || t.procedure,
            content: tAr.content || t.content,
          }
        : t;
    }),
  };
}

export const AR_SPECIALTIES = {
  cardiology: {
    name: "طب وجراحة القلب والأوعية الدموية",
    description: "تشخيص اضطرابات النظم القلبي، وتخطيط صدى القلب، وعلاج ارتفاع ضغط الدم، والرعاية القلبية الوقائية الشاملة.",
    badge: "مركز متميز",
  },
  dermatology: {
    name: "الأمراض الجلدية وجراحة الليزر",
    description: "علاج الأمراض الجلدية السريرية، والتطبيقات العلاجية بالليزر، وعيادات الأكزيما المتقدمة وعلاج تساقط الشعر.",
    badge: "مركز الابتكار والتميز",
  },
  pediatrics: {
    name: "طب الأطفال وحديثي الولادة",
    description: "رعاية حديثي الولادة، ومتابعة مراحل النمو والتطور العصبي، ومناعة الأطفال، وعيادات صحة المراهقين المتخصصة.",
    badge: "عيادات متخصصة",
  },
  dentistry: {
    name: "طب وجراحة الفم والأسنان المتقدم",
    description: "تجميل الأسنان الرقمي، وزراعة الأسنان بدون ألم، وتقويم الأسنان الموجه، وصحة فم وأسنان الأطفال.",
    badge: "تقنيات رقمية ثلاثية الأبعاد",
  },
  "internal-medicine": {
    name: "الباطنة العامة والغدد الصماء والسكري",
    description: "علاج داء السكري واضطرابات الغدد والروماتيزم والتشخيص الطبي المعقد مع فحوصات الفحص الوقائي الشامل للجسم.",
    badge: "فحص وقائي متقدم",
  },
  "plastic-surgery": {
    name: "الجراحة التجميلية والترميمية الدقيقة",
    description: "إعادة بناء الثدي بعد الأورام، والنقل المجهري للأنسجة، وتجميل وترميم الوجه الدقيق وبروتوكولات الجراحة المتقدمة.",
    badge: "مركز الجراحات الميكروسكوبية",
  },
};
