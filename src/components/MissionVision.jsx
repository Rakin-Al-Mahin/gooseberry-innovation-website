import Image from "next/image";

const MissionVision = () => {
  return (
    <div className="relative w-full h-full bg-cover bg-center py-20 px-4 lg:px-16">
      {/* Background Image */}
      <Image
        src="/images/missionvision-bg.png"
        alt="Background"
        fill
        priority
        className="object-cover"
      />
      {/* Section Wrapper */}
      <div className="relative z-10 space-y-16">
        {/* Mission Section */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Side Content */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0552A7] mb-4">
              Our Mission
            </h2>
            <p className="text-black text-xl md:text-2xl">
              To empower businesses and individuals by delivering innovative
              consultancy solutions that enhance operational efficiency, drive
              continuous improvement, and achieve sustainable success.
            </p>
          </div>
          {/* Right Side GIF */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <Image
              src="/images/mv-animation-1.gif"
              alt="Mission GIF"
              width={300}
              height={300}
              unoptimized
              priority
              className="rotate-90 mt-10 lg:mt-0 ml-5 lg:ml-0"
            />
          </div>
        </div>

        {/* Vision Section */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Side GIF */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <div className="overflow-hidden">
              <Image
                src="/images/mv-animation-2.gif"
                alt="Vision GIF"
                width={300}
                height={300}
                unoptimized
                priority
                className="transform scale-150"
              />
            </div>
          </div>

          {/* Right Side Content */}
          <div className="lg:w-2/3 text-center lg:text-left">
            <h2 className="mt-6 md:mt-0 text-3xl md:text-4xl font-bold text-[#0552A7] mb-4">
              Our Vision
            </h2>
            <p className="text-black text-xl md:text-2xl">
              To be the most trusted and forward-thinking consultancy partner,
              recognized globally for transforming businesses into models of
              excellence, efficiency, and profitability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
