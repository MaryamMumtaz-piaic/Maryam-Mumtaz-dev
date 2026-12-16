import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = "https://maryam-mumtaz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Maryam Mumtaz — Forward Deployed Engineer & AI Agent Engineer",
    template: "%s | Maryam Mumtaz",
  },
  description:
    "Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer in Karachi, Pakistan. Co-Founder & CEO of MARSA Empower. 500+ projects delivered, 50 live.",
  keywords: [
    "Maryam Mumtaz",
    "Forward Deployed Engineer",
    "Forward Deployed Engineer Pakistan",
    "AI Agent Engineer",
    "AI Agent Engineer Pakistan",
    "AI Engineer Karachi",
    "Full Stack Developer Pakistan",
    "Agentic AI",
    "Multi-Agent Systems",
    "AI Automation",
    "RAG",
    "MCP",
    "MARSA Empower",
    "Maryam Mumtaz Portfolio",
  ],
  authors: [{ name: "Maryam Mumtaz", url: SITE_URL }],
  creator: "Maryam Mumtaz",
  publisher: "Maryam Mumtaz",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: `${SITE_URL}/`,
    title: "Maryam Mumtaz — Forward Deployed Engineer & AI Agent Engineer",
    description:
      "Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer. Co-Founder & CEO of MARSA Empower. 500+ projects delivered, 50 systems live in production.",
    siteName: "Maryam Mumtaz Portfolio",
    firstName: "Maryam",
    lastName: "Mumtaz",
    username: "MaryamMumtaz-piaic",
    images: [
      {
        url: `${SITE_URL}/maryam.png`,
        width: 1254,
        height: 1254,
        alt: "Maryam Mumtaz, Forward Deployed Engineer and AI Agent Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maryam Mumtaz — Forward Deployed Engineer & AI Agent Engineer",
    description:
      "Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer. Co-Founder & CEO of MARSA Empower. 500+ projects delivered, 50 live.",
    images: [`${SITE_URL}/maryam.png`],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "google1cbe55350aca6b54",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personId = `${SITE_URL}/#person`;
  const organizationId = "https://www.marsaempower.com/#organization";
  const websiteId = `${SITE_URL}/#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Maryam Mumtaz",
        url: `${SITE_URL}/`,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/maryam.png`,
          width: 1254,
          height: 1254,
        },
        email: "maryamqureshimumtazm.a@gmail.com",
        jobTitle:
          "Forward Deployed Engineer, AI Agent Engineer & Full-Stack Developer",
        description:
          "Maryam Mumtaz is a Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer from Karachi, Pakistan, and the Co-Founder & CEO of MARSA Empower. She has delivered 500+ projects with 50 systems live in production, and has built 500+ AI agents, 100+ of them open source. Ranked #2 Forward Deployed Engineer in Pakistan in MARSA Empower's published team ranking.",
        sameAs: [
          "https://github.com/MaryamMumtaz-piaic",
          "https://www.linkedin.com/in/maryam-mumtaz-",
          "https://maryam-resume.vercel.app/",
          "https://www.marsaempower.com/team",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Karachi",
          addressRegion: "Sindh",
          addressCountry: "PK",
        },
        worksFor: {
          "@id": organizationId,
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "PIAIC — Presidential Initiative for Artificial Intelligence and Computing",
            url: "https://www.piaic.org/",
          },
          {
            "@type": "EducationalOrganization",
            name: "Government of Sindh VTC, Jacobline Sadder, Karachi",
          },
          {
            "@type": "EducationalOrganization",
            name: "Government Degree College for Women",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "Claude Code in Action",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
            url: "https://verify.skilljar.com/c/vnisr68f3767",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Model Context Protocol: Advanced Topics",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
            url: "https://verify.skilljar.com/c/3atanznvm4zr",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Introduction to Model Context Protocol",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
            url: "https://verify.skilljar.com/c/scyu7pokq3nq",
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "AI Fluency: Framework & Foundations",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Claude 101",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "Anthropic" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Graphic Designer",
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: "JDC Free IT City" },
          },
        ],
        mainEntityOfPage: {
          "@id": websiteId,
        },
        knowsAbout: [
          "Forward Deployed Engineering",
          "Agentic AI",
          "AI agents",
          "Multi-agent systems",
          "AI automation",
          "Model Context Protocol",
          "RAG systems",
          "LLM applications",
          "Prompt engineering",
          "Full-stack development",
          "Next.js",
          "React",
          "TypeScript",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Docker",
          "Kubernetes",
          "Cloud-native applications",
        ],
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "MARSA Empower",
        url: "https://www.marsaempower.com/",
        description:
          "MARSA Empower is a women's health, safety and empowerment platform led by Co-Founder & CEO Maryam Mumtaz.",
        sameAs: [
          "https://www.linkedin.com/company/marsa-empower",
        ],
        founder: {
          "@id": personId,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Maryam Mumtaz Portfolio",
        description:
          "Portfolio of Maryam Mumtaz, Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer, and Co-Founder & CEO of MARSA Empower.",
        inLanguage: "en",
        publisher: {
          "@id": personId,
        },
        about: {
          "@id": personId,
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
