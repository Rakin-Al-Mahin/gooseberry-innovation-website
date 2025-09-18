import Image from "next/image";

const AboutBody = () => {
  return (
    <section className="w-full px-8 sm:px-8 lg:px-16 py-16">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center mb-16 md:mb-2">
        <div className="md:w-1/2 w-full text-center md:text-left mb-8 md:mb-0 mr-0 md:mr-8">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-lg lg:text-2xl leading-relaxed text-justify">
            We are a team of experienced consultants, strategists, and
            innovators who believe in the power of continuous improvement. Our
            expertise lies in operational excellence, process efficiency, and
            customer success. Whether you’re a growing startup or an established
            organization, we tailor our solutions to help you achieve your full
            potential.
          </p>
        </div>

        <div className="md:w-1/2 w-full flex justify-center">
          <Image
            src="/images/about-image-1.png"
            alt="Innovative Solutions"
            width={664}
            height={355}
            className="rounded-lg object-cover"
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col-reverse md:flex-row items-center">
        <div className="relative md:w-1/2 w-full flex justify-center mb-8 md:mb-0 mr-0 md:mr-8">
          <Image
            src="/images/about-image-2.png"
            alt="Empowered Solutions"
            width={664}
            height={355}
            className="rounded-lg object-cover"
          />
          {/* Centered GIF */}
          {/* <div className="absolute inset-0 flex items-center justify-center scale-50 md:scale-100 mr-8 md:mr-16"> */}
          <div className="absolute top-1/2 left-[45%] transform -translate-x-1/2 -translate-y-1/2">
            <Image
              src="/images/about-light.gif"
              alt="Center Animation"
              width={255}
              height={255}
              unoptimized
              className="object-contain"
            />
          </div>
        </div>

        <div className="md:w-1/2 w-full text-center md:text-left">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Our Approach</h2>
          <ul className="ml-7 list-disc list-outside space-y-3 text-lg lg:text-2xl text-justify leading-relaxed">
            <li>
              Collaborative Partnership: We work hand-in-hand with you to
              understand your challenges and goals.
            </li>
            <li>
              Data-Driven Insights: Leveraging analytics and market trends, we
              design solutions that deliver measurable results.
            </li>
            <li>
              Sustainable Growth: Our solutions are not just about solving
              immediate problems but building long-term success.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutBody;
