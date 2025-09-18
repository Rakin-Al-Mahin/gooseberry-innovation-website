import React from "react";
import Image from "next/image";

const ServicesHeroBellow = ({ image, title, description }) => {
  return (
    <section className="relative flex flex-col lg:flex-row items-center bg-white md:pt-[60px]">
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-16 mt-6 lg:mt-0">
        <div className="text-center py-8 lg:py-0">
          <h1 className="text-4xl font-bold text-black text-center">{title}</h1>
          <p className="text-lg text-black mt-6 text-justify">{description}</p>
        </div>
      </div>
      <div className="w-full lg:w-1/2">
        <Image
          src={image}
          alt={title}
          width={640}
          height={353}
          className="object-cover mx-auto justify-center"
        />
      </div>
    </section>
  );
};

export default ServicesHeroBellow;
