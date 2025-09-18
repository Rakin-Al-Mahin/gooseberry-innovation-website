import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProcessAuditServices from "@/components/ProcessAuditServices";

const ProcessPage = () => {
  const stepsData = [
    {
      image: "/assets/process-workflow-vector-1.svg",
      imageTitle: "Engagement",
    },
    {
      image: "/assets/process-workflow-vector-2.svg",
      imageTitle: "Customized Approach",
    },
    {
      image: "/assets/process-workflow-vector-3.svg",
      imageTitle: "Continuous Improvement",
    },
  ];
  const reasons = [
    {
      icon: "/images/process-icon-1.png",
      title: "Compliance",
      description:
        "Stay aligned with standards. Meet regulatory requirements effortlessly and safeguard your business reputation.",
    },
    {
      icon: "/images/process-icon-2.png",
      title: "Efficiency",
      description:
        "Optimize operations. Reduce waste, save costs, and streamline workflows for better productivity.",
    },
    {
      icon: "/images/process-icon-3.png",
      title: "Risk Management",
      description:
        "Proactively address challenges. Identify vulnerabilities and mitigate risks to avoid disruptions and losses.",
    },
    {
      icon: "/images/process-icon-4.png",
      title: "Quality Improvement",
      description:
        "Enhance deliverables. Refine processes to provide superior products and services, boosting customer satisfaction.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/process-hero.png"
        title="Optimizing Processes, Ensuring Compliance"
        description="Process Audit Support Services help organizations evaluate and optimize their operational processes to ensure they meet industry standards, regulatory requirements, and internal quality benchmarks. These services provide expert guidance throughout the auditing process to identify inefficiencies, ensure compliance, and enhance overall performance."
      />
      <HeroBellow
        image="/images/process-rectangle.png"
        title="Effortless Compliance with Process Audits"
        description="Streamline your operations and ensure regulatory compliance with our expert Process Audit Support Services."
      />
      <ProcessAuditServices
        heading={"Our Comprehensive Process Audit Approach"}
      />
      <Workflow
        title="How Do Process Audit Support Services Operate?"
        description="Engagement involves collaborating with our experts to understand your organization’s unique needs and goals. With a customized approach, we design audits tailored specifically to your industry, operational size, and objectives, ensuring optimal relevance and effectiveness. Through continuous improvement, we conduct regular audits to maintain compliance, enhance efficiency, and help your business adapt and thrive in a competitive landscape."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/process-why.png"
        heading="Why Choose Process Audit Support Services?"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default ProcessPage;
