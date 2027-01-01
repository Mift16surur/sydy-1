"use client";

import * as React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { StatsBar } from "./StatsBar";
import { AboutSection } from "./AboutSection";
import { PromoBanner } from "./PromoBanner";
import { PricingSection } from "./PricingSection";
import { PortfolioSection } from "./PortfolioSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { InquiryModal } from "@/components/shared/InquiryModal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import type { LandingData } from "@/types";

interface LandingClientProps {
  data: LandingData;
}

export function LandingClient({ data }: LandingClientProps) {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState("");

  function openConsult(pkgName = "") {
    setSelectedPackage(pkgName);
    setModalOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        brandName={data.settings.brandName}
        brandTagline={data.settings.brandTagline}
        onConsultClick={() => openConsult("")}
      />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          onConsultClick={() => openConsult("")}
        />
        <StatsBar settings={data.settings} />
        <AboutSection settings={data.settings} />
        <PromoBanner
          settings={data.settings}
          onPromoClick={(pkg) => openConsult(pkg)}
        />
        <PricingSection
          packages={data.packages}
          onSelectPackage={(pkg) => openConsult(pkg)}
        />
        <PortfolioSection projects={data.projects} />
        <ContactSection settings={data.settings} />
      </main>

      <Footer
        settings={data.settings}
        onConsultClick={() => openConsult("")}
      />

      <WhatsAppButton phone={data.settings.contactWhatsapp1} floating />

      <InquiryModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        defaultPackage={selectedPackage}
      />
    </div>
  );
}
