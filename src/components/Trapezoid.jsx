import Image from "next/image";
import React from "react";

const Trapezoid = ({ image, text }) => {
  return (
    <div className="relative flex items-center justify-center lg:w-1/2 w-full overflow-hidden py-4 md:py-6">
      {/* Trapezoid Background */}
      <div className="absolute inset-0">
        <Image
          src={"/assets/trapizoid.svg"}
          fill
          alt="Trapezoid"
          className="w-full h-auto" // Ensures the image resizes properly
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:gap-4">
        {/* Image Section */}
        <div className="relative w-10 h-10 sm:w-16 sm:h-16 md:w-24 md:h-24">
          <Image
            src={image}
            alt="image"
            layout="responsive"
            width={100}
            height={100}
          />
        </div>
        {/* Text Section */}
        <h2 className="font-inriaSerif font-bold text-sm md:text-xl text-black text-center max-w-[170px]">
          {text}
        </h2>
      </div>
    </div>
  );
};

export default Trapezoid;
