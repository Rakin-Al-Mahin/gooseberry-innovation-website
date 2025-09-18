import React from "react";
import Parallelogram from "./Parallelogram";
import Trapezoid from "./Trapezoid";

const ServiceProcessContainer = ({ url, text, description }) => {
  return (
    <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 items-center justify-start h-auto container mx-auto px-10">
      <Trapezoid image={url} text={text} />
      <Parallelogram text={description} />
    </div>
  );
};

export default ServiceProcessContainer;
