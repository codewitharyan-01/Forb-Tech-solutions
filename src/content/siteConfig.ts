export interface SiteConfig {
  brandName: string;
  legalName: string;
  tagline: string;
  description: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappPrefill: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
  serviceArea: string;
  openingHours: string;
  siteUrl: string;
  githubRepo: string;
  stats: {
    projectsCompleted: number;
    projectText: string;
    turnaroundDays: string;
    codeOwnership: string;
    uptimeSla: string;
  };
  socials: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    github?: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: "ForbTech",
  legalName: "ForbTech Solutions",
  tagline: "Enterprise-Grade Software Engineering, Cloud & Digital Growth Solutions",
  description:
    "Full-stack IT solutions partner delivering high-speed Next.js web platforms, Android/iOS mobile applications, Google Business Profile #1 rankings, AI & WhatsApp automation, and managed cloud infrastructure with 100% client code ownership.",
  founderName: "Aryan",
  founderRole: "Founder & Principal Solutions Architect",
  founderBio:
    "Software engineer and IT systems architect based in Gujarat, helping enterprises and growing local businesses modernize operations with custom web platforms, mobile apps, Google Maps growth systems, and AI workflows.",
  email: "forbteck@gmail.com",
  phone: "+919023668571",
  phoneDisplay: "+91 90236 68571",
  whatsapp: "919023668571",
  whatsappDisplay: "+91 90236 68571",
  whatsappPrefill:
    "Hi Aryan, I visited ForbTech Solutions and would like to discuss a software, website, app, or IT infrastructure project.",
  addressLocality: "Ahmedabad & Gandhinagar",
  addressRegion: "Gujarat",
  addressCountry: "India",
  serviceArea:
    "Gujarat (Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot), Pan-India & Global Clients",
  openingHours: "Mon - Sat: 9:00 AM - 7:00 PM IST",
  siteUrl: "https://forb-tech-solutions.vercel.app",
  githubRepo: "https://github.com/codewitharyan-01/Forb-Tech-solutions",
  stats: {
    projectsCompleted: 6,
    projectText: "6+ Live Production Deployments",
    turnaroundDays: "7 Days Average",
    codeOwnership: "100% Full Ownership",
    uptimeSla: "99.9% Edge Uptime",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/aryan-forbtech",
    github: "https://github.com/codewitharyan-01",
  },
};
