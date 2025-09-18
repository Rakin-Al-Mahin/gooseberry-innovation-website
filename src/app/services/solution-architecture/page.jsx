import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SolutionArchServices from "@/components/SolutionArchServices";

const SolutionPage = () => {
  const stepsData = [
    {
      image: "/assets/solution-workflow-vector-1.svg",
      imageTitle: "Requirement Gathering",
    },
    {
      image: "/assets/solution-workflow-vector-2.svg",
      imageTitle: "Architectural Design",
    },
    {
      image: "/assets/solution-workflow-vector-3.svg",
      imageTitle: "Technology Selection",
    },
    {
      image: "/assets/solution-workflow-vector-4.svg",
      imageTitle: "Validation & Implementation Support",
    },
  ];
  const reasons = [
    {
      icon: "/images/solution-icon-1.png",
      title: "Reduces Risks",
      description:
        "Minimize costly errors and rework. Plan ahead to avoid pitfalls during development.",
    },
    {
      icon: "/images/solution-icon-2.png",
      title: "Optimizes Efficiency",
      description:
        "Streamline workflows for better results. Ensure smooth collaboration between system components.",
    },
    {
      icon: "/images/solution-icon-3.png",
      title: "Communication",
      description:
        "Aligns teams around a shared vision. Bridges the gap between technical and business stakeholders.",
    },
    {
      icon: "/images/solution-icon-4.png",
      title: "Scalability",
      description:
        "Prepare for future growth with confidence. Design systems that evolve with your business needs.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/solution-hero.png"
        title="Crafting the Blueprint for Seamless Software Solutions"
        description="Solution Architecture is the strategic design of a software system to ensure all components,like databases, user interfaces, and networks, work together seamlessly to meet your business needs."
      />
      <HeroBellow
        image="/images/solution-rectangle.png"
        title="Strategic Software System Design"
        description="Solution Architecture is the strategic design of a software system to ensure all components, like databases, user interfaces, and networks, work together seamlessly to meet your business needs.."
      />
      <SolutionArchServices
        heading={"What Does Solution Architecture Offer?"}
      />
      <Workflow
        title="How We Create Tailored Solution Architectures"
        description="The solution architecture process involves five key steps. First, we focus on requirement gathering by understanding your business needs, challenges, objectives, and constraints. Next, we design the architectural blueprint, creating diagrams to illustrate system components and their interactions. Then, we select the best tools and platforms, recommending technologies suited to your current needs and future scalability. Validation and testing follow, ensuring performance, security, and scalability through thorough assessments and optimizations. Finally, we provide implementation support, working closely with your development team to ensure a seamless execution."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/solution-why.png"
        heading="Why Solution Architecture Matters"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default SolutionPage;
