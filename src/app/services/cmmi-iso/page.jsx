import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CMMIService from "@/components/CMMIService";

const CMMIPage = () => {
  const stepsData = [
    {
      image: "/assets/cmmi-workflow-vector-1.svg",
      imageTitle: "Initial Assessment",
    },
    {
      image: "/assets/cmmi-workflow-vector-2.svg",
      imageTitle: " Strategy Development",
    },
    {
      image: "/assets/cmmi-workflow-vector-3.svg",
      imageTitle: "Training & Awareness",
    },
    {
      image: "/assets/cmmi-workflow-vector-4.svg",
      imageTitle: "Certification Achievement",
    },
  ];
  const reasons = [
    {
      icon: "/images/cmmi-icon-1.png",
      title: "Operational Excellence",
      description: "Streamline workflows and improve efficiency.",
    },
    {
      icon: "/images/cmmi-icon-2.png",
      title: "Customer Trust",
      description:
        "Build credibility with internationally recognized certifications.",
    },
    {
      icon: "/images/cmmi-icon-3.png",
      title: "Competitive Edge",
      description:
        "Stand out in the market and win more business opportunities.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/cmmi-hero.png"
        title="Elevate Your Business with CMMI & ISO Implementation Support"
        description="CMMI (Capability Maturity Model Integration) and ISO Standards (such as ISO 9001 for Quality Management and ISO 27001 for Information Security Management) are globally recognized frameworks and certifications that help organizations improve their processes, ensure quality, and enhance security. Implementation support services guide businesses through these frameworks to achieve compliance and certification effectively."
      />
      <HeroBellow
        image="/images/cmmi-rectangle.png"
        title="Provide a concise overview of the services"
        description="Our services guide your organization in process improvement (CMMI), quality management (ISO 9001), and information security (ISO 27001), helping you achieve certification and operational excellence."
      />
      <CMMIService heading={"Key Features That Drive Your Success"} />
      <Workflow
        title="How Our Implementation Support Works"
        description="Our implementation support process involves six key steps. We begin with an Initial Assessment to evaluate current processes and identify gaps. Next, we develop a tailored strategy aligned with your organization's goals. During the Implementation phase, we integrate necessary frameworks, policies, and controls. We then provide Training and Awareness to educate your team on new processes and compliance requirements. Audit Preparation follows, including mock audits and addressing findings to ensure readiness. Finally, we help achieve Certification and maintain ongoing compliance."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/cmmi-why.png"
        heading="Why CMMI & ISO Matter for Your Business"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default CMMIPage;
