import type { Metadata } from "next";

import { AboutCompany } from "@/components/sections/AboutCompany";
import { CallToAction } from "@/components/sections/CallToAction";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Journal } from "@/components/sections/Journal";
import { LocalBusinesses } from "@/components/sections/LocalBusinesses";
import { NewWebsiteSeo } from "@/components/sections/NewWebsiteSeo";
import { StudioAdvantages } from "@/components/sections/StudioAdvantages";
import { StudioProcess } from "@/components/sections/StudioProcess";
import { StudioSolutions } from "@/components/sections/StudioSolutions";
import { StudioWhy } from "@/components/sections/StudioWhy";
import { PricingSchema } from "@/components/pricing/PricingSchema";
import { PricingSection } from "@/components/pricing/PricingSection";
import { ProjectsSection } from "@/components/projects/projects-section";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { WebshopBenefits } from "@/components/sections/WebshopBenefits";
import { WebshopGrowth } from "@/components/sections/WebshopGrowth";
import { WebshopPlatforms } from "@/components/sections/WebshopPlatforms";
import { HashScrollOnLoad } from "@/components/ui/HashScrollOnLoad";
import { SITE } from "@/constants";
import { areaServedNL } from "@/lib/seo";

// Title + description are intentionally inherited from the root layout's
// `title.default` (SITE.title) and `description` — setting a plain `title` here
// would re-apply the "%s | Websitebouwer Studio" template and duplicate the brand.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE_URL = SITE.url;

const HOMEPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Websitebouwer Studio — Premium Website Design & Development",
  url: SITE_URL,
  description:
    "Websitebouwer Studio ontwerpt en bouwt premium, conversiegerichte websites voor bedrijven en ondernemers in Nederland. Modern design, sterke SEO en technisch excellente Next.js & WordPress websites.",
  areaServed: areaServedNL(),
  serviceType: [
    "Website laten maken",
    "Professionele website laten maken",
    "WordPress website laten maken",
    "Next.js website laten maken",
    "Webshop laten maken",
    "Landingspagina laten maken",
    "UX / UI design",
    "SEO & groei",
    "Website onderhoud",
  ],
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
};

export default function HomePage() {
  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOMEPAGE_JSON_LD) }}
      />
      <HashScrollOnLoad />
      <PricingSchema serviceSlug="ecommerce" />
      <Hero />
      <Testimonials />
      <TrustedMarquee />
      <AboutCompany />
      <StudioWhy />
      <NewWebsiteSeo />
      <StudioProcess />
      <StudioSolutions />
      <WebshopBenefits />
      <Services />
      <PricingSection />
      <LocalBusinesses />
      <TechStack />
      <ProjectsSection />
      <Process />
      <WebshopPlatforms />
      <WebshopGrowth />
      <ImpactStats />
      <StudioAdvantages />
      <TeamShowcase />
      <Journal limit={3} />
      <CallToAction />
    </main>
  );
}
