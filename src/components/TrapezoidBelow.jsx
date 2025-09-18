import Image from "next/image";
import React from "react";

const TrapezoidBelow = ({ image, text }) => {
  return (
    <div className="order-1 xl:order-2 relative flex  items-center justify-center lg:w-1/2 w-full overflow-hidden py-6 md:py-10">
      {/* Trapezoid Background */}
      <div className="absolute inset-0">
        <Image
          src={"/assets/trapizoid-below.svg"}
          fill
          alt="Trapezoid"
          className="w-full h-auto" // Ensures the image scales properly
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center  md:flex-row md:gap-6 ml-10 md:ml-0">
        {/* Text Section */}
        <h2 className="font-inriaSerif font-bold text-center text-sm md:text-xl text-black max-w-[170px] order-2 xl:order-1">
          {text}
        </h2>

        {/* Image Section */}
        <div className="relative w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24 order-1 md:order-2">
          <Image
            src={image}
            alt="image"
            width={100}
            height={100}
            className="rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default TrapezoidBelow;
