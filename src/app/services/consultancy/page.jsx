import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultancyService from "@/components/ConsultancyService";

const ConsultancyPage = () => {
  const stepsData = [
    {
      image: "/assets/consultancy-workflow-vector-1.svg",
      imageTitle: "Discovery",
    },
    {
      image: "/assets/consultancy-workflow-vector-2.svg",
      imageTitle: "Analysis",
    },
    {
      image: "/assets/consultancy-workflow-vector-3.svg",
      imageTitle: "Recommendations",
    },
    {
      image: "/assets/consultancy-workflow-vector-4.svg",
      imageTitle: "Implementation",
    },
  ];
  const reasons = [
    {
      icon: "/images/consultancy-icon-1.png",
      title: "Expertise",
      description:
        "Leverage decades of experience to navigate complex challenges with confidence.",
    },
    {
      icon: "/images/consultancy-icon-2.png",
      title: "Objectivity",
      description:
        "Gain an unbiased perspective to uncover untapped opportunities and innovative solutions.",
    },
    {
      icon: "/images/consultancy-icon-3.png",
      title: "Efficiency",
      description:
        "Optimize processes and implement strategies that deliver faster, high-impact results.",
    },
    {
      icon: "/images/consultancy-icon-4.png",
      title: "Competitive Edge",
      description:
        "Stay ahead in a dynamic market by embracing change, technology, and efficiency for continued growth.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/consultancy-hero.png"
        title="Empowering Businesses with Strategy, Process, and Technology"
        description="At the heart of every successful organization is a blend of smart strategy, efficient processes, and cutting-edge technology. Our consultancy services are designed to empower your business by addressing challenges, optimizing operations, and driving growth. Whether you're refining your strategy, streamlining workflows, or embracing digital transformation, our tailored guidance ensures you unlock your full potential and stay ahead in a competitive world. Let us help you turn challenges into opportunities and goals into achievements."
      />
      <HeroBellow
        image="/images/consultancy-rectangle.png"
        title="Your Partner in Business Growth and Innovation"
        description="We help businesses improve operations, optimize workflows, and leverage technology to achieve sustainable growth."
      />
      <ConsultancyService heading={"What Makes Our BPO Stand Out?"} />
      <Workflow
        title="Our Proven Approach to Transform Your Business"
        description="We begin with Discovery, collaborating closely with your team to understand your business challenges, objectives, and vision. Next, we conduct a thorough Analysis of your current systems, processes, and organizational structures to identify gaps and opportunities. Based on these insights, we provide Recommendations in the form of actionable strategies and roadmaps tailored to your unique needs. Finally, we focus on Implementation, ensuring the seamless integration of changes while offering ongoing support to achieve sustained success and measurable outcomes."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/consultancy-why.png"
        heading="The Value of Business, Process & IT Consultancy"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default ConsultancyPage;
