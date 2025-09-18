import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const SkillDevelopmentServices = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/stay-competitive.png"}
          text={"Stay Competitive"}
          description={"Adapt to industry trends and new technologies."}
        />
        <ServiceProcessBelowContainer
          url={"/images/increase-efficiency.png"}
          text={"Increase Efficiency"}
          description={"Learn tools and techniques to work smarter."}
        />
        <ServiceProcessContainer
          url={"/images/advance-career.png"}
          text={"Advance Your Carrer"}
          description={"Prepare for leadership roles and new challenges."}
        />
      </div>
    </div>
  );
};

export default SkillDevelopmentServices;
