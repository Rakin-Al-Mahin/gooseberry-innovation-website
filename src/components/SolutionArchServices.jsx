import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const SolutionArchServices = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/defines-structure.png"}
          text={"Define Structure"}
          description={
            "Strategic planning of components. Ensures seamless interaction between databases, user interfaces, and backend services."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/align-goals.png"}
          text={"Aligns with Goals"}
          description={
            "Tailored to your business goals. Aligns technical design with organizational objectives for maximum efficiency."
          }
        />
        <ServiceProcessContainer
          url={"/images/optimize-performance.png"}
          text={"Optimizes Performance"}
          description={
            "Identifies the best tools and practices to maximize efficiency and scalabilty."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/code-review.png"}
          text={"Guides Development"}
          description={
            "A clear roadmap for success. Provides detailed blueprints to simplify development and integration processes."
          }
        />
      </div>
    </div>
  );
};

export default SolutionArchServices;
