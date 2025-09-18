import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RiskManagementServices from "@/components/RiskManagementServices";

const RiskPage = () => {
  const stepsData = [
    {
      image: "/assets/risk-workflow-vector-1.svg",
      imageTitle: "Consultation",
    },
    {
      image: "/assets/risk-workflow-vector-2.svg",
      imageTitle: "Analysis",
    },
    {
      image: "/assets/risk-workflow-vector-3.svg",
      imageTitle: "Implementation",
    },
    {
      image: "/assets/risk-workflow-vector-4.svg",
      imageTitle: "Training",
    },
  ];
  const reasons = [
    {
      icon: "/images/risk-icon-1.png",
      title: "Protection",
      description:
        "Guard against disruptions and losses. Ensure stability and continuity even in challenging times.",
    },
    {
      icon: "/images/risk-icon-2.png",
      title: "Compliance",
      description:
        "Stay aligned with regulations. Avoid penalties and protect your reputation by meeting industry standards.",
    },
    {
      icon: "/images/risk-icon-3.png",
      title: "Resilience",
      description:
        "Recover quickly from adverse events. Minimize downtime and long-term impact with strong recovery plans.",
    },
    {
      icon: "/images/risk-icon-4.png",
      title: "Better Decisions",
      description:
        "Strategic growth with risk insights. Make informed choices to enhance operations and seize opportunities.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/risk-hero.png"
        title="Secure Your Future: Master Risk with Confidence"
        description="Risk Management Consultancy is a service that helps organizations identify, assess, and mitigate risks that could impact their business operations, finances, reputation, or growth. This proactive approach equips businesses with strategies to handle uncertainties and maintain resilience in a rapidly changing environment."
      />
      <HeroBellow
        image="/images/risk-rectangle.png"
        title="Expert Risk Management Solutions"
        description="Risk Management Consultancy equips businesses to identify, assess, and mitigate risks, ensuring operational stability, financial security, and regulatory compliance in a competitive market."
      />
      <RiskManagementServices
        heading={"The Building Blocks of Effective Risk Management"}
      />
      <Workflow
        title="How Our Risk Management Consultancy Works"
        description="Consultation involves understanding your unique risk profile, collaborating to define objectives, and identifying critical areas of concern. Through analysis, risks are evaluated with precision using advanced tools to assess vulnerabilities and their potential impact. Implementation focuses on seamlessly integrating strategies aligned with your business objectives to mitigate risks. Finally, training empowers your team by building awareness and skills to effectively recognize and respond to risks, fostering resilience."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/risk-why.png"
        heading="The Value of Effective Risk Management"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default RiskPage;
