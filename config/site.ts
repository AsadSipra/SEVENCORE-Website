export const siteConfig = {
  name: "TechnerLab",
  tagline: "From Classroom to Industry.",
  description:
    "An industry-led internship and mentorship platform helping students bridge the gap between university education and the software industry.",
  domain: "https://technerlab.com",

  contact: {
    email: "hr@technerlab.com",
    phone: "+92 317 4539689",
  },

  social: {
    linkedin:  "https://www.linkedin.com/company/technerlab/" as string,
    instagram: "https://www.instagram.com/technerlab?igsh=ZWxha3ZodDFweDVy" as string,
    facebook:  "https://www.facebook.com/share/1EFvgDGi6P/" as string,
  },

  stats: {
    studentsMentored: "150+",
    yearsExperience: "2+",
    departments: "3",
    positiveSuccessRate: "80%", 
    jobSuccessRate: "70%", 
  },

  internshipTracks: [
    "Full Stack AI Development",
    "DevOps & Cloud Engineering",
  ] as const,

  internshipCategories: {
    A: {
      duration: "2 Months",
      label: "Advanced Industry Experience",
      accent: "#F59E0B",
      for: "Candidates with previous internship or project experience.",
    },
    B: {
      duration: "3 Months",
      label: "Practical Engineering Experience",
      accent: "#6366F1",
      for: "Candidates with basic programming knowledge ready for structured practical work.",
      mostPopular: true,
    },
    C: {
      duration: "4 Months",
      label: "Foundation to Industry",
      accent: "#10B981",
      for: "Candidates who want to build strong fundamentals and progress toward practical engineering.",
    },
  },

  seo: {
    title: "TechnerLab — Industry-Led Internships for Software Engineers",
    description:
      "TechnerLab bridges the gap between university education and the software industry through mentor-led, project-based internships in Full Stack AI Development and DevOps & Cloud Engineering.",
    ogTitle: "TechnerLab — From Classroom to Industry",
    keywords: [
      "software engineering internship Pakistan",
      "remote software internship Pakistan",
      "full stack development internship",
      "AI development internship",
      "DevOps internship Pakistan",
      "cloud engineering internship",
      "internship for computer science students",
      "industry mentorship CS students",
    ],
  },

  analytics: {
    googleAnalyticsId: "", // PLACEHOLDER — add GA4 measurement ID before deploy
  },

  form: {
    expectedResponseDays: "3–5", // PLACEHOLDER — confirm with team before publishing
  },
} as const;

export type InternshipTrack = (typeof siteConfig.internshipTracks)[number];
export type InternshipCategory = keyof typeof siteConfig.internshipCategories;
