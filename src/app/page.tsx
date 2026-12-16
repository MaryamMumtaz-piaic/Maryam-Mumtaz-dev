import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CareerExpertise from "@/components/CareerExpertise";
import Startup from "@/components/Startup";
import Hackathons from "@/components/Hackathons";
import FeaturedProjects from "@/components/FeaturedProjects";
import TechStack from "@/components/TechStack";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const SITE_URL = "https://maryam-mumtaz.vercel.app";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: `${SITE_URL}/`,
  name: "Maryam Mumtaz — Forward Deployed Engineer & AI Agent Engineer",
  description:
    "Profile of Maryam Mumtaz, Forward Deployed Engineer, AI Agent Engineer and Full-Stack Developer, and Co-Founder & CEO of MARSA Empower.",
  inLanguage: "en",
  about: {
    "@id": `${SITE_URL}/#person`,
  },
  mainEntity: {
    "@id": `${SITE_URL}/#person`,
  },
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      <Navbar />
      <Hero />
      <About />
      <CareerExpertise />
      <Hackathons />
      <FeaturedProjects />
      <TechStack />
      <Startup />
      <FAQ />
      <Contact />
      <Footer />
      <ChatBot />
    </>
  );
}
