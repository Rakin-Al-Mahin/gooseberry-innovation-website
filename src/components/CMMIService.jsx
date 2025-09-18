import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const CMMIService = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full overflow-hidden">
        <ServiceProcessContainer
          url={"/images/assessments.png"}
          text={"Expert-Led Assessments"}
          description={
            "Identify and address gaps in your processes. Comprehensive evaluations tailored to your organization's needs."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/customized-solution.png"}
          text={"Customizable Frameworks"}
          description={
            "Solutions designed to fit your unique business goals. Adaptable methodologies for efficient implementation."
          }
        />
        <ServiceProcessContainer
          url={"/images/certification-readiness.png"}
          text={"Certification Readiness"}
          description={
            "Streamlined guidance to achieve international standards. Simplify the path to successful audits and certifications."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/end-support.png"}
          text={"End-to-End Support"}
          description={
            "Guidance at every stage of the implementation journey. From initial assessments to ongoing performance monitoring."
          }
        />
      </div>
    </div>
  );
};

export default CMMIService;
