import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const ProcessAuditServices = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/planning-audit.png"}
          text={"Planning the Audit"}
          description={
            "Define the foundation for success. Establish the scope, objectives, and criteria to ensure a detailed and effective process review."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/conduct-audit.png"}
          text={"Conducting the Audit"}
          description={
            "Evalute with precision. Collect data, assess current processes, and identify gaps to uncover improvement opportunities."
          }
        />
        <ServiceProcessContainer
          url={"/images/reporting-findings.png"}
          text={"Reporting Findings"}
          description={
            "Actionable insights for improvement. Deliver clear documentation of strengths, weaknesses, and tailored recommendations to drive success."
          }
        />
      </div>
    </div>
  );
};

export default ProcessAuditServices;
