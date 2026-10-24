import DoctorProfileTemplate from "@/components/doctor-profile/DoctorProfileTemplate";
import { getDoctorBySlug, ALL_DOCTORS } from "@/data/veloraData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const params = [];
  ALL_DOCTORS.forEach((doc) => {
    params.push({ slug: doc.slug });
    if (doc.aliases) {
      doc.aliases.forEach((alias) => {
        params.push({ slug: alias });
      });
    }
  });
  return params;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getDoctorBySlug(slug);

  if (!doc) {
    return {
      title: "Doctor Not Found | VELORA Health",
      description: "The requested medical consultant profile could not be located at VELORA Health.",
    };
  }

  return {
    title: `${doc.name} — ${doc.title} | VELORA Health Cairo`,
    description: doc.shortBio,
    keywords: [
      doc.name,
      doc.department,
      "Doctor Cairo",
      "Medical consultant Egypt",
      "VELORA Health",
      doc.location,
    ],
  };
}

export default async function DoctorDynamicPage({ params }) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  return <DoctorProfileTemplate doctor={doctor} />;
}
