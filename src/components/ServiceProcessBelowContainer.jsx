import React from "react";
import Parallelogram from "./Parallelogram";
import TrapezoidBelow from "./TrapezoidBelow";

const ServiceProcessBelowContainer = ({ url, text, description }) => {
  return (
    <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 md:container mx-auto px-10 items-center justify-end h-auto order">
      <Parallelogram style={"order-2"} text={description} />
      <TrapezoidBelow image={url} text={text} />
    </div>
  );
};

export default ServiceProcessBelowContainer;
