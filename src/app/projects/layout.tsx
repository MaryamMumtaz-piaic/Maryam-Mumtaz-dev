import type { Metadata } from "next";
import { projects } from "@/data/portfolio-data";

const SITE_URL = "https://maryam-mumtaz.vercel.app";

export const metadata: Metadata = {
  title: "Projects — AI Agents, RAG Systems & Full-Stack Platforms",
  description:
    "Projects by Maryam Mumtaz: agentic AI systems, multi-agent platforms, RAG pipelines, automation workflows, AI SaaS products and full-stack applications built with Next.js, Python and FastAPI.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/projects`,
    title: "Projects — AI Agents, RAG Systems & Full-Stack Platforms | Maryam Mumtaz",
    description:
      "Agentic AI systems, multi-agent platforms, RAG pipelines, automation workflows, AI SaaS products and full-stack applications by Maryam Mumtaz.",
    siteName: "Maryam Mumtaz Portfolio",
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
    title: "Projects | Maryam Mumtaz",
    description:
      "Agentic AI systems, multi-agent platforms, RAG pipelines, automation workflows, AI SaaS products and full-stack applications by Maryam Mumtaz.",
    images: [`${SITE_URL}/maryam.png`],
  },
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/projects#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projects#page`,
      url: `${SITE_URL}/projects`,
      name: "Projects — Maryam Mumtaz",
      description:
        "Selected AI agents, multi-agent platforms, RAG systems, automation workflows and full-stack applications by Maryam Mumtaz.",
      inLanguage: "en",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#person`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/projects#breadcrumb`,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.description,
            applicationCategory: project.category,
            url: project.live || project.github,
            operatingSystem: "Web",
            author: {
              "@id": `${SITE_URL}/#person`,
            },
          },
        })),
      },
    },
  ],
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      {children}
    </>
  );
}
