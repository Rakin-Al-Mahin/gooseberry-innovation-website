import Image from "next/image";

const ServicesWhyChoose = ({ image, heading, reasons, hoverBackground }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-center text-3xl font-bold mb-12">{heading}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-6 items-stretch">
        <div className="col-span-1 flex justify-center mb-6 lg:mb-0">
          <Image
            src={image}
            alt="Main Image"
            width={286}
            height={647}
            className="object-cover"
          />
        </div>

        <div className="col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center justify-start bg-[#EDEDED] hover:bg-cover hover:bg-center transition-all duration-500 p-6"
              style={{
                backgroundImage: `url(${hoverBackground})`,
                height: "calc(647px / 2)",
              }}
            >
              <div className="absolute inset-0 bg-[#EDEDED] hover:bg-transparent  transition-all duration-500 text-black ">
                <div className="relative px-10 py-8 z-10 text-left">
                  <Image
                    src={reason.icon}
                    alt={`${reason.title} Icon`}
                    width={70}
                    height={70}
                    className="mb-4"
                  />
                  <h3 className="text-2xl font-bold mb-2 transition-colors duration-500 ">
                    {reason.title}
                  </h3>
                  <p className="font-semibold transition-colors duration-500">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesWhyChoose;
