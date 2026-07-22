import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ApplicationForm from "@/components/sections/ApplicationForm";

export const metadata: Metadata = {
  title: `Apply for an Internship — ${siteConfig.name}`,
  description:
    "Apply for a mentor-led software engineering internship at TechnerLab. Choose from Full Stack AI Development or DevOps & Cloud Engineering.",
  openGraph: {
    title: `Apply for an Internship — ${siteConfig.name}`,
    description:
      "Apply for a mentor-led software engineering internship at TechnerLab.",
    url: `${siteConfig.domain}/apply`,
  },
};

export default function ApplyPage() {
  return (
    <main>
      <Navbar />
      <div className="min-h-screen bg-base pt-20 pb-20 lg:pt-36">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <div className="mb-12 text-center">
            <span className="inline-block text-primary-light text-sm font-semibold tracking-widest uppercase mb-4">
              Internship Application
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight mb-3">
              Apply for an Internship
            </h1>
            <p className="text-text-muted text-lg leading-relaxed">
              Complete the form below. Our team will review your application and
              contact you regarding next steps.
            </p>
          </div>
          <ApplicationForm />
        </div>
      </div>
      <Footer />
    </main>
  );
}
