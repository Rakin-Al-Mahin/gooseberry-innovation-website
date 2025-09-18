import Image from "next/image";

const AboutHero = () => {
  return (
    <section className="relative w-full h-[60vh] lg:h-[calc(100vh-100px)] mt-[100px]">
      <div>
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/about-hero-bg.png"
            alt="Background"
            fill
            priority
            className="object-cover md:object-center object-left"
          />
        </div>

        {/* Content Overlay */}
        <div className="relative top-0 lg:top-10 left-0 w-full h-full flex px-4 lg:px-16">
          <div className="md:w-1/2 text-white px-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-center mt-10 lg:mt-5 mb-10">
              Empowering Businesses, <br /> Transforming Visions into <br />{" "}
              Reality
            </h1>
            <p className="text-lg lg:text-xl text-justify mb-10">
              At Gooseberry Innovation, a sub-domain of iCrew Technologies, we
              are dedicated to providing cutting-edge consultancy solutions that
              drive excellence and efficiency. With a passion for innovation and
              a commitment to success, we partner with corporations,
              organizations, and individuals to create lasting impact and
              sustainable growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
