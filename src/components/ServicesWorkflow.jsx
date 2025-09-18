import Image from "next/image";

const ServicesWorkflow = ({ title, description, steps, showArrows }) => {
  return (
    <div className="max-w-full mx-auto px-4 py-12 bg-[#E7F3FF]">
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 px-10 gap-10 md:gap-20 mb-12">
        <h2 className="text-3xl font-bold text-center md:col-span-1">
          {title}
        </h2>
        <p className="md:col-span-2 text-center font-semibold md:text-left text-gray-700">
          {description}
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:px-6 justify-between items-center">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex items-center mt-16 md:mt-0 space-x-6 md:space-x-10" //here
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="w-[150px] h-[150px] mb-4 flex items-center justify-center"
                style={{ minWidth: "150px", minHeight: "150px" }}
              >
                <Image
                  src={step.image}
                  alt={step.imageTitle}
                  width={150}
                  height={150}
                  className="object-contain"
                />
              </div>

              <h3 className="mt-10 text-2xl font-semibold text-gray-800">
                {step.imageTitle}
              </h3>
            </div>

            {/* Arrow */}
            {showArrows && index < steps.length - 1 && (
              <div className="flex items-center">
                <Image
                  src="/images/arrow.png"
                  alt="arrow"
                  width={80}
                  height={0}
                  className="object-contain"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesWorkflow;
