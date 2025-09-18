import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SecondPartyAuditServices from "@/components/SecondPartyAuditServices";

const SecondPartyPage = () => {
  const stepsData = [
    {
      image: "/assets/second-party-workflow-vector-1.svg",
      imageTitle: "Preparation",
    },
    {
      image: "/assets/second-party-workflow-vector-2.svg",
      imageTitle: "On-Site Audit",
    },
    {
      image: "/assets/second-party-workflow-vector-3.svg",
      imageTitle: "Reporting",
    },
    {
      image: "/assets/second-party-workflow-vector-4.svg",
      imageTitle: "Follow-Up",
    },
  ];
  const reasons = [
    {
      icon: "/assets/second-party-icon-1.svg",
      title: "Supply Chain Reliability",
      description:
        "Achieve consistency and reliability across your supplier network.",
    },
    {
      icon: "/assets/second-party-icon-2.svg",
      title: "Stronger Partnerships",
      description:
        "dentify and mitigate vulnerabilities. Uncover hidden risks to safeguard your business.",
    },
    {
      icon: "/assets/second-party-icon-3.svg",
      title: "Risk Prevention",
      description:
        "Identify potential risks early to prevent costly disruptions.",
    },
    {
      icon: "/assets/second-party-icon-4.svg",
      title: "Compliance Assurance",
      description:
        "Ensure adherence to industry standards and contractual obligations.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/second-party-hero.png"
        title="Ensuring Excellence in Your Supply Chain"
        description="Second Party Audit Services are designed to provide companies with a comprehensive evaluation of their suppliers or contractors, ensuring that quality, safety, and compliance standards are consistently met. By conducting thorough assessments, these audits strengthen supplier relationships, enhance transparency, and help mitigate risks in the supply chain."
      />
      <HeroBellow
        image="/images/second-party-rectangle.png"
        title="What Are Second Party Audits?"
        description="A Second Party Audit is a detailed evaluation of suppliers or contractors to ensure their compliance with quality, safety, and contractual standards. It's a proactive approach to safeguard your supply chain."
      />
      <SecondPartyAuditServices
        heading={"Key Components of Second Party Audits"}
      />
      <Workflow
        title="Our Second Party Audit Process"
        description="Our process begins with Preparation, where we work closely with you to define the audit criteria, scope, and objectives tailored to your business needs. Next, during the On-Site Audit, our team conducts detailed inspections of supplier facilities, processes, and documentation to ensure compliance and identify areas for improvement. Following this, we provide comprehensive Reporting, delivering actionable insights, findings, and practical recommendations to address any issues. Finally, in the Follow-Up stage, we ensure that all corrective actions are effectively implemented, fostering long-term improvements and enhancing your supply chain reliability."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/second-party-why.png"
        heading="The Value of Second Party Audits for Your Business"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default SecondPartyPage;
