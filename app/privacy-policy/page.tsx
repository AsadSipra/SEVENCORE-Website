import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />
      <div className="min-h-screen bg-base pt-20 pb-20 lg:pt-36">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-text-main mb-2">Privacy Policy</h1>
          <p className="text-text-faint text-sm mb-10">Last updated: {new Date().getFullYear()}</p>

          <div className="prose prose-sm text-text-muted space-y-6 leading-relaxed">
            <p>
              {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is
              committed to protecting your personal information. This Privacy
              Policy explains how we collect, use, and safeguard information you
              provide when you apply for an internship or contact us.
            </p>

            <h2 className="text-text-main font-semibold text-base">Information We Collect</h2>
            <p>
              When you submit an internship application, we collect the
              information you provide: name, email address, phone number,
              academic background, internship preferences, and any other details
              included in your application.
            </p>

            <h2 className="text-text-main font-semibold text-base">How We Use Your Information</h2>
            <p>
              We use the information you provide solely for the purpose of
              reviewing your internship application, communicating with you
              about next steps, and improving our internship programs. We do not
              sell, rent, or share your personal data with third parties for
              marketing purposes.
            </p>

            <h2 className="text-text-main font-semibold text-base">Data Retention</h2>
            <p>
              Application data is retained for the duration of the internship
              selection process and for a reasonable period thereafter for
              record-keeping purposes.
            </p>

            <h2 className="text-text-main font-semibold text-base">Contact</h2>
            <p>
              If you have questions about this policy, please contact us at{" "}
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
