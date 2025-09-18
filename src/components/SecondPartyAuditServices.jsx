import React from "react";
import ServiceProcessContainer from "./ServiceProcessContainer";
import ServiceProcessBelowContainer from "./ServiceProcessBelowContainer";

const SecondPartyAuditServices = ({ heading }) => {
  return (
    <div className="p-4 flex flex-col items-center justify-center gap-20 w-full">
      <h2 className="font-inriaSerif font-bold text-3xl text-center pt-[100px]">
        {heading}
      </h2>

      <div className="flex flex-col gap-20 h-auto w-full">
        <ServiceProcessContainer
          url={"/images/supplier-evaluation.png"}
          text={"Supplier Evaluation"}
          description={
            "Assess suppliers to ensure they meet quality and safety standards"
          }
        />
        <ServiceProcessBelowContainer
          url={"/images/risk-management.png"}
          text={"Risk Management"}
          description={"Identify and mitigate potential supply chain risks."}
        />
        <ServiceProcessContainer
          url={"/images/contract-compliance.png"}
          text={"Contract Compliance"}
          description={"Verify adherence to contractual obligations."}
        />
      </div>
    </div>
  );
};

export default SecondPartyAuditServices;
