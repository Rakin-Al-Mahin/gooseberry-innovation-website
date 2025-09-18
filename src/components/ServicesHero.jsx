import React from "react";
import Image from "next/image";

const ServicesHero = ({ image, title, description }) => {
  return (
    <section className="relative flex flex-col lg:flex-row items-center bg-[#171310] pt-[100px]">
      <div className="w-full lg:w-2/3">
        <Image
          src={image}
          alt={title}
          width={1400}
          height={626}
          className="object-cover"
        />
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-16 mt-6 mb-6 lg:mt-0">
        <div className="text-center py-8 lg:py-0">
          <h1 className="text-4xl font-bold text-white text-center">{title}</h1>
          <p className="text-lg text-white mt-12 text-justify">{description}</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
