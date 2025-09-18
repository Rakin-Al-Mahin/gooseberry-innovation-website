import React from "react";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";
import ServiceProcessContainer from "./ServiceProcessContainer";

const ConsultancyService = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/business-consultancy.png"}
          text={"Business Consultancy"}
          description={
            "Enhance strategy, structure, and management to drive growth and profitability."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/process-consultancy.png"}
          text={"Process Consultancy"}
          description={
            "Streamline workflows, improve efficiency, and adopt best practices for success."
          }
        />
        <ServiceProcessContainer
          url={"/images/it-consultancy.png"}
          text={"IT Consultancy"}
          description={
            "Leverage cutting-edge technology to transform and secure your IT infrastructure."
          }
        />
      </div>
    </div>
  );
};

export default ConsultancyService;
