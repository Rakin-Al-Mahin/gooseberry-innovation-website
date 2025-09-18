import Image from "next/image";

const HeroSection = () => {
  return (
    // h-[calc(100vh-100px)] because Navbar height is 100px
    <div className="relative w-full h-[50vh] lg:h-[calc(100vh-100px)] mt-[100px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Hero Background"
          fill
          quality={100}
          priority
          className="object-cover"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center pt-12 h-full text-center text-black px-4">
        {/* Title */}
        <h1 className="text-2xl lg:text-3xl font-semibold">
          Empowering Excellence: <br /> Driving{" "}
          <span className="text-[#0056B3]">Success</span>,{" "}
          <span className="text-[#0056B3]">Efficiency</span>, and{" "}
          <span className="text-[#0056B3]">Growth</span> for <br /> Businesses
          and Individuals
        </h1>

        {/* GIF */}
        <div className="mt-0 absolute top-[60%] md:top-[72%] lg:top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/images/hero-spinner.gif"
            alt="Hero Animation"
            width={678}
            height={482}
            unoptimized
            priority
            className="scale-90 md:scale-75"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
