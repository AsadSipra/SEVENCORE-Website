import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: `Terms and Conditions — ${siteConfig.name}`,
  description: `Terms and Conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      <div className="min-h-screen bg-base pt-20 pb-20 lg:pt-36">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-text-main mb-2">Terms and Conditions</h1>
          <p className="text-text-faint text-sm mb-10">Last updated: {new Date().getFullYear()}</p>

          <div className="prose prose-sm text-text-muted space-y-6 leading-relaxed">
            <p>
              By applying for an internship at {siteConfig.name}, you agree to
              the following terms.
            </p>

            <h2 className="text-text-main font-semibold text-base">Application & Admission</h2>
            <p>
              Submitting an internship application does not guarantee admission.
              {siteConfig.name} reserves the right to accept or decline any
              application. Applicants may be required to complete a technical
              assessment before final selection.
            </p>

            <h2 className="text-text-main font-semibold text-base">Internship Commitment</h2>
            <p>
              Interns are expected to commit the time and effort required by
              their selected category (2, 3, or 4 months). Failure to meet
              internship requirements may result in non-issuance of a completion
              letter.
            </p>

            <h2 className="text-text-main font-semibold text-base">No Guarantee of University Credit</h2>
            <p>
              {siteConfig.name} does not guarantee HEC approval, university
              credit, or degree requirement fulfillment. Students must confirm
              all requirements with their respective institution.
            </p>

            <h2 className="text-text-main font-semibold text-base">No Guarantee of Employment</h2>
            <p>
              Participation in a {siteConfig.name} internship does not guarantee
              employment. We do not make representations about job placement
              outcomes.
            </p>

            <h2 className="text-text-main font-semibold text-base">Contact</h2>
            <p>
              For any questions, contact us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-primary-light underline underline-offset-2"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
