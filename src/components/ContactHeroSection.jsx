import Image from "next/image";

const ContactHeroSection = () => {
  return (
    <section className="relative w-full h-[50vh] lg:h-[calc(80vh-100px)] mt-[100px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/contact-hero-bg.png"
        alt="Contact Background"
        fill
        priority
        className="object-cover z-0"
      />

      {/* Content Overlay */}
      <div className="relative z-10 text-center mt-10 px-4 sm:px-6 md:px-8 max-w-screen-lg w-full">
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Reach Out to Transform Your Tomorrow
        </h1>

        <p className="text-white text-sm sm:text-base md:text-lg lg:text-2xl leading-relaxed mx-auto max-w-2xl mb-8">
          Whether you’re looking for advice, <br />
          collaboration, or guidance, we’d love to hear from you.
        </p>

        {/* GIF */}
        <div className="flex justify-center">
          <Image
            src="/images/contact-animation.gif"
            alt="Contact Animation"
            width={200}
            height={200}
            unoptimized
            className="object-contain scale-50 sm:scale-75 md:scale-100 lg:scale-110 transition-transform duration-300 ease-in-out max-w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactHeroSection;
