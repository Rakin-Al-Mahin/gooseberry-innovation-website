import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const RiskManagementServices = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/risk-identification.png"}
          text={"Risk Identification"}
          description={
            "Sopt potential challenges early. Identify vulnerabilities across financial, operational, and strategic domain."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/risk-assessment.png"}
          text={"Risk Assessment"}
          description={
            "Understand the impact and likelihood. Prioritize risks based on their potential effects on your business."
          }
        />
        <ServiceProcessContainer
          url={"/images/risk-mitigation.png"}
          text={"Risk Mitigation"}
          description={
            "Proactive strategies to minimize exposure. Develop tailored plans to reduce, transfer, or eliminate risks."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/risk-monitoring.png"}
          text={"Risk Monitoring"}
          description={
            "Stay ahead of evolving threats. Continuously oversee and adapt strategies as circumstances change."
          }
        />
        <ServiceProcessContainer
          url={"/images/risk-reporting.png"}
          text={"Risk Reporting"}
          description={
            "Empower decision-making with insights. Provide actionable reports to keep leadership informed and accountable."
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/maintenance-support.png"}
          text={"Maintenance & Support"}
          description={
            "Provide ongoing support and updates to keep your solution running smoothly."
          }
        />
      </div>
    </div>
  );
};

export default RiskManagementServices;
