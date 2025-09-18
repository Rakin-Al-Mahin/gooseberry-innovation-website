import React from "react";
import Hero from "@/components/ServicesHero";
import HeroBellow from "@/components/ServicesHeroBellow";
import WhyChoose from "@/components/ServicesWhyChoose";
import Workflow from "@/components/ServicesWorkflow";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillDevelopmentServices from "@/components/SkillDevelopmentServices";

const SkillPage = () => {
  const stepsData = [
    {
      image: "/assets/skill-workflow-vector-1.svg",
      imageTitle: "Assessment",
    },
    {
      image: "/assets/skill-workflow-vector-2.svg",
      imageTitle: "Planning",
    },
    {
      image: "/assets/skill-workflow-vector-3.svg",
      imageTitle: "Learning",
    },
    {
      image: "/assets/skill-workflow-vector-4.svg",
      imageTitle: "Application",
    },
  ];
  const reasons = [
    {
      icon: "/images/skill-icon-1.png",
      title: "Stay Relevant",
      description:
        "Adapt to industry changes and remain competitive in a rapidly evolving job market.",
    },
    {
      icon: "/images/skill-icon-2.png",
      title: "Boost Confidence",
      description:
        "Gain the expertise needed to tackle new challenges and excel in your role.",
    },
    {
      icon: "/images/skill-icon-3.png",
      title: "Optimize Impact",
      description:
        "Contribute effectively to team goals and drive innovation within your organization.",
    },
    {
      icon: "/images/skill-icon-4.png",
      title: "Drive Career Progression",
      description:
        "Unlock opportunities for promotions, leadership roles, and long-term success.",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero
        image="/images/skill-hero.png"
        title="Empower Your Career Through Skill Development"
        description="Professional Skill Development is the process of enhancing your skills, knowledge, and expertise to improve job performance and career prospects. It involves learning technical, soft, and managerial skills through methods like education, training, and self-study. This ongoing process ensures adaptability, competitiveness, and success in a rapidly changing workplace."
      />
      <HeroBellow
        image="/images/skill-rectangle.png"
        title="Why Professional Skill Development Matters"
        description="Skill development enhances your abilities, helping you excel in your current role or prepare for new opportunities. It's about staying competitive, adapting to change, and achieving your career goals"
      />
      <SkillDevelopmentServices
        heading={"The Path to Career Growth and Success"}
      />
      <Workflow
        title="Steps to Elevate Your Skills"
        description="Skill development begins with assessment, where strengths and improvement areas are identified through personalized evaluations. Next, a customized development plan is created to align with career aspirations and current job requirements. Learners then engage in structured courses or workshops to acquire essential skills, followed by practical application of the knowledge in real-world scenarios. Ongoing feedback and support ensure continuous growth and skill refinement."
        steps={stepsData}
        showArrows={false}
      />
      <WhyChoose
        image="/images/skill-why.png"
        heading="The Value of Business, Process & IT Consultancy"
        reasons={reasons}
        hoverBackground="/images/hover-background.png"
      />
      <Footer />
    </div>
  );
};

export default SkillPage;
