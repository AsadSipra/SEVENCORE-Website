"use client";

import { useState, useRef, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

interface FormData {
  // Section 1 — Personal
  fullName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  // Section 2 — Academic
  university: string;
  degree: string;
  semesterOrGrad: string;
  // Section 3 — Preferences
  track: string;
  category: string;
  // Section 4 — Experience
  experienceLevel: string;
  previousInternship: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  // Section 5 — Motivation
  whyJoin: string;
  howHeard: string;
  additionalMessage: string;
}

const EMPTY: FormData = {
  fullName: "", email: "", phone: "", city: "", country: "Pakistan",
  university: "", degree: "", semesterOrGrad: "",
  track: "", category: "",
  experienceLevel: "", previousInternship: "",
  githubUrl: "", linkedinUrl: "", portfolioUrl: "",
  whyJoin: "", howHeard: "", additionalMessage: "",
};

const tracks = [
  "Full Stack AI Development",
  "DevOps & Cloud Engineering",
] as const;

const categories = [
  { value: "A", label: "Category A — 2-Month Internship (Advanced)" },
  { value: "B", label: "Category B — 3-Month Internship (Practical)" },
  { value: "C", label: "Category C — 4-Month Internship (Foundation)" },
] as const;

const experienceLevels = [
  "Complete beginner",
  "Basic fundamentals only",
  "Some project experience",
  "Previous internship experience",
  "Professional work experience",
] as const;

const howHeardOptions = [
  "Social Media",
  "University",
  "Friend / Referral",
  "LinkedIn",
  "Search Engine",
  "Other",
] as const;

const fieldClass =
  "w-full bg-surface-2 border border-border focus:border-primary/60 focus:ring-1 focus:ring-primary/30 rounded-xl px-4 py-3 text-text-main text-sm placeholder-text-faint outline-none transition-all duration-200";

const labelClass = "block text-sm font-medium text-text-muted mb-1.5";
const errorClass = "text-error text-xs mt-1.5 flex items-center gap-1";

function isValidUrl(value: string) {
  if (!value) return true;
  try { new URL(value); return true; } catch { return false; }
}

export default function ApplicationForm() {
  const [form, setForm]     = useState<FormData>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const formRef             = useRef<HTMLFormElement>(null);

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};

    if (!form.fullName.trim())       errs.fullName     = "Full name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Enter a valid email address.";
    if (!form.phone.replace(/\D/g, "").match(/^\d{10,}$/)) errs.phone = "Enter a valid phone number (min 10 digits).";
    if (!form.city.trim())           errs.city         = "City is required.";
    if (!form.country.trim())        errs.country      = "Country is required.";
    if (!form.university.trim())     errs.university   = "University is required.";
    if (!form.degree.trim())         errs.degree       = "Degree / program is required.";
    if (!form.semesterOrGrad.trim()) errs.semesterOrGrad = "Semester or graduation year is required.";
    if (!form.track)                 errs.track        = "Select a track.";
    if (!form.category)              errs.category     = "Select a category.";
    if (!form.experienceLevel)       errs.experienceLevel = "Select your experience level.";
    if (!form.previousInternship)    errs.previousInternship = "This field is required.";
    if (!isValidUrl(form.githubUrl))   errs.githubUrl   = "Enter a valid URL.";
    if (!isValidUrl(form.linkedinUrl)) errs.linkedinUrl = "Enter a valid URL.";
    if (!isValidUrl(form.portfolioUrl)) errs.portfolioUrl = "Enter a valid URL.";
    if (form.whyJoin.trim().length < 100) errs.whyJoin = `Please write at least 100 characters (${form.whyJoin.trim().length} so far).`;

    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      // Scroll to first error
      const firstKey = Object.keys(errs)[0] as keyof FormData;
      const el = document.getElementById(firstKey);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");

    const templateParams = {
      ...form,
      submittedAt: new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "short" }),
    };

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-surface border border-border rounded-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-cat-c/10 border border-cat-c/30 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={32} className="text-cat-c" />
        </div>
        <h2 className="text-2xl font-bold text-text-main mb-3">Application Received</h2>
        <p className="text-text-muted text-base leading-relaxed max-w-sm mx-auto mb-2">
          Your internship application has been received. Our team will review
          your information and contact you regarding next steps.
        </p>
        <p className="text-text-faint text-sm mb-8">
          Expected response time: {siteConfig.form.expectedResponseDays} business days.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-primary-light hover:text-primary transition-colors underline underline-offset-4"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-10">

      {/* Section 1 — Personal */}
      <fieldset className="flex flex-col gap-5">
        <legend className="text-text-main font-semibold text-base mb-1 pb-3 border-b border-border w-full">
          1. Personal Information
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className={labelClass}>Full Name *</label>
            <input id="fullName" type="text" value={form.fullName} onChange={set("fullName")}
              placeholder="Your full name" className={fieldClass} aria-describedby={errors.fullName ? "fullName-err" : undefined} />
            {errors.fullName && <p id="fullName-err" className={errorClass}><AlertCircle size={12} />{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email Address *</label>
            <input id="email" type="email" value={form.email} onChange={set("email")}
              placeholder="you@example.com" className={fieldClass} aria-describedby={errors.email ? "email-err" : undefined} />
            {errors.email && <p id="email-err" className={errorClass}><AlertCircle size={12} />{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className={labelClass}>Phone Number *</label>
            <input id="phone" type="tel" value={form.phone} onChange={set("phone")}
              placeholder="+92 317 0000000" className={fieldClass} aria-describedby={errors.phone ? "phone-err" : undefined} />
            {errors.phone && <p id="phone-err" className={errorClass}><AlertCircle size={12} />{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="city" className={labelClass}>City *</label>
            <input id="city" type="text" value={form.city} onChange={set("city")}
              placeholder="Lahore" className={fieldClass} aria-describedby={errors.city ? "city-err" : undefined} />
            {errors.city && <p id="city-err" className={errorClass}><AlertCircle size={12} />{errors.city}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="country" className={labelClass}>Country *</label>
          <input id="country" type="text" value={form.country} onChange={set("country")}
            placeholder="Pakistan" className={fieldClass} aria-describedby={errors.country ? "country-err" : undefined} />
          {errors.country && <p id="country-err" className={errorClass}><AlertCircle size={12} />{errors.country}</p>}
        </div>
      </fieldset>

      {/* Section 2 — Academic */}
      <fieldset className="flex flex-col gap-5">
        <legend className="text-text-main font-semibold text-base mb-1 pb-3 border-b border-border w-full">
          2. Academic Background
        </legend>

        <div>
          <label htmlFor="university" className={labelClass}>University / Institution *</label>
          <input id="university" type="text" value={form.university} onChange={set("university")}
            placeholder="FAST NUCES, COMSATS, NUST…" className={fieldClass} aria-describedby={errors.university ? "university-err" : undefined} />
          {errors.university && <p id="university-err" className={errorClass}><AlertCircle size={12} />{errors.university}</p>}
        </div>

        <div>
          <label htmlFor="degree" className={labelClass}>Degree / Program *</label>
          <input id="degree" type="text" value={form.degree} onChange={set("degree")}
            placeholder="BS Computer Science" className={fieldClass} aria-describedby={errors.degree ? "degree-err" : undefined} />
          {errors.degree && <p id="degree-err" className={errorClass}><AlertCircle size={12} />{errors.degree}</p>}
        </div>

        <div>
          <label htmlFor="semesterOrGrad" className={labelClass}>Current Semester or Expected Graduation *</label>
          <input id="semesterOrGrad" type="text" value={form.semesterOrGrad} onChange={set("semesterOrGrad")}
            placeholder="5th Semester / Graduating 2026" className={fieldClass} aria-describedby={errors.semesterOrGrad ? "semesterOrGrad-err" : undefined} />
          {errors.semesterOrGrad && <p id="semesterOrGrad-err" className={errorClass}><AlertCircle size={12} />{errors.semesterOrGrad}</p>}
        </div>
      </fieldset>

      {/* Section 3 — Preferences */}
      <fieldset className="flex flex-col gap-5">
        <legend className="text-text-main font-semibold text-base mb-1 pb-3 border-b border-border w-full">
          3. Internship Preferences
        </legend>

        <div>
          <p className={labelClass} id="track-label">Desired Track *</p>
          <div role="group" aria-labelledby="track-label" className="flex flex-col gap-2.5 mt-1">
            {tracks.map((t) => (
              <label key={t} className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="track" value={t} checked={form.track === t} onChange={set("track")}
                  className="accent-primary w-4 h-4" />
                <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">{t}</span>
              </label>
            ))}
          </div>
          {errors.track && <p id="track-err" className={errorClass}><AlertCircle size={12} />{errors.track}</p>}
        </div>

        <div>
          <p className={labelClass} id="category-label">Desired Category *</p>
          <div role="group" aria-labelledby="category-label" className="flex flex-col gap-2.5 mt-1">
            {categories.map((c) => (
              <label key={c.value} className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="category" value={c.value} checked={form.category === c.value} onChange={set("category")}
                  className="accent-primary w-4 h-4" />
                <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">{c.label}</span>
              </label>
            ))}
          </div>
          {errors.category && <p id="category-err" className={errorClass}><AlertCircle size={12} />{errors.category}</p>}
        </div>
      </fieldset>

      {/* Section 4 — Experience */}
      <fieldset className="flex flex-col gap-5">
        <legend className="text-text-main font-semibold text-base mb-1 pb-3 border-b border-border w-full">
          4. Your Experience
        </legend>

        <div>
          <p className={labelClass} id="experienceLevel-label">Technical Experience Level *</p>
          <div role="group" aria-labelledby="experienceLevel-label" className="flex flex-col gap-2.5 mt-1">
            {experienceLevels.map((lvl) => (
              <label key={lvl} className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="experienceLevel" value={lvl} checked={form.experienceLevel === lvl} onChange={set("experienceLevel")}
                  className="accent-primary w-4 h-4" />
                <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">{lvl}</span>
              </label>
            ))}
          </div>
          {errors.experienceLevel && <p className={errorClass}><AlertCircle size={12} />{errors.experienceLevel}</p>}
        </div>

        <div>
          <p className={labelClass} id="previousInternship-label">Previous internship experience? *</p>
          <div role="group" aria-labelledby="previousInternship-label" className="flex gap-6 mt-1">
            {["Yes", "No"].map((v) => (
              <label key={v} className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="previousInternship" value={v} checked={form.previousInternship === v} onChange={set("previousInternship")}
                  className="accent-primary w-4 h-4" />
                <span className="text-sm text-text-muted group-hover:text-text-main transition-colors">{v}</span>
              </label>
            ))}
          </div>
          {errors.previousInternship && <p className={errorClass}><AlertCircle size={12} />{errors.previousInternship}</p>}
        </div>

        <div>
          <label htmlFor="githubUrl" className={labelClass}>
            GitHub Profile URL <span className="text-text-faint font-normal">(optional)</span>
          </label>
          <input id="githubUrl" type="url" value={form.githubUrl} onChange={set("githubUrl")}
            placeholder="https://github.com/username" className={fieldClass} />
          {errors.githubUrl && <p className={errorClass}><AlertCircle size={12} />{errors.githubUrl}</p>}
        </div>

        <div>
          <label htmlFor="linkedinUrl" className={labelClass}>
            LinkedIn Profile URL <span className="text-text-faint font-normal">(optional)</span>
          </label>
          <input id="linkedinUrl" type="url" value={form.linkedinUrl} onChange={set("linkedinUrl")}
            placeholder="https://linkedin.com/in/username" className={fieldClass} />
          {errors.linkedinUrl && <p className={errorClass}><AlertCircle size={12} />{errors.linkedinUrl}</p>}
        </div>

        <div>
          <label htmlFor="portfolioUrl" className={labelClass}>
            Portfolio or Project Link <span className="text-text-faint font-normal">(optional)</span>
          </label>
          <input id="portfolioUrl" type="url" value={form.portfolioUrl} onChange={set("portfolioUrl")}
            placeholder="https://your-portfolio.com" className={fieldClass} />
          {errors.portfolioUrl && <p className={errorClass}><AlertCircle size={12} />{errors.portfolioUrl}</p>}
        </div>
      </fieldset>

      {/* Section 5 — Motivation */}
      <fieldset className="flex flex-col gap-5">
        <legend className="text-text-main font-semibold text-base mb-1 pb-3 border-b border-border w-full">
          5. Your Motivation
        </legend>

        <div>
          <label htmlFor="whyJoin" className={labelClass}>Why do you want to join TechnerLab? *</label>
          <textarea id="whyJoin" value={form.whyJoin} onChange={set("whyJoin")} rows={5}
            placeholder="Tell us what motivated you to apply, what you hope to gain, and what you'll bring to the internship…"
            className={fieldClass + " resize-none"} aria-describedby="whyJoin-count" />
          <p id="whyJoin-count" className={`text-xs mt-1 ${form.whyJoin.trim().length < 100 ? "text-text-faint" : "text-cat-c"}`}>
            {form.whyJoin.trim().length} / 100 characters minimum
          </p>
          {errors.whyJoin && <p className={errorClass}><AlertCircle size={12} />{errors.whyJoin}</p>}
        </div>

        <div>
          <label htmlFor="howHeard" className={labelClass}>
            How did you hear about TechnerLab? <span className="text-text-faint font-normal">(optional)</span>
          </label>
          <select id="howHeard" value={form.howHeard} onChange={set("howHeard")} className={fieldClass + " appearance-none cursor-pointer"}>
            <option value="">Select an option</option>
            {howHeardOptions.map((o) => (
              <option key={o} value={o} className="bg-surface">{o}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="additionalMessage" className={labelClass}>
            Additional message <span className="text-text-faint font-normal">(optional)</span>
          </label>
          <textarea id="additionalMessage" value={form.additionalMessage} onChange={set("additionalMessage")} rows={3}
            placeholder="Anything else you'd like us to know…"
            className={fieldClass + " resize-none"} />
        </div>
      </fieldset>

      {/* Disclaimer */}
      <div className="bg-surface-2 border border-border rounded-xl px-5 py-4 text-text-faint text-xs leading-relaxed">
        Submitting this application does not guarantee admission. Applicants may
        be required to complete a technical assessment before final selection.
      </div>

      {/* Error banner */}
      {status === "error" && (
        <div className="flex items-start gap-3 bg-error/10 border border-error/30 rounded-xl px-5 py-4 text-error text-sm">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>
            There was a problem submitting your application. Please try again or
            contact us at{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-2">
              {siteConfig.contact.email}
            </a>
          </span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.99] text-base"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Send size={16} />
            SUBMIT MY APPLICATION →
          </>
        )}
      </button>
    </form>
  );
}
