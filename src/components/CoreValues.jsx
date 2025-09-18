import Image from "next/image";

const CoreValues = () => {
  return (
    <div className="relative w-full h-full bg-cover bg-center py-10 lg:py-20 px-10 lg:px-52">
      {/* Background Image */}
      <Image
        src="/images/corevalues-bg.png"
        alt="Background"
        fill
        priority
        className="bg-white opacity-40 object-cover"
      />
      {/* Section Wrapper */}
      <div className="relative z-10">
        <div className="text-left">
          <h2 className="mt-6 md:mt-0 text-3xl md:text-4xl text-center font-bold text-[#0552A7] mb-10">
            Core Values
          </h2>
          <ul className="list-decimal list-outside text-black space-y-3 text-xl md:text-3xl font-semibold">
            <li>
              Innovation: Embracing creativity and new ideas to deliver
              tailored, cutting-edge solutions.
            </li>
            <li>
              Integrity: Building trust through transparency, accountability,
              and ethical practices.
            </li>
            <li>
              Excellence: Striving for the highest standards in every service
              and solution we provide.
            </li>
            <li>
              Collaboration: Partnering closely with clients to achieve shared
              success.
            </li>
            <li>
              Continuous Improvement: Driving ongoing growth and learning for
              ourselves and our clients.
            </li>
            <li>
              Customer-Centricity: Prioritizing client success and satisfaction
              in all we do.
            </li>
          </ul>
        </div>
      </div>
      {/* Background Overlay */}
      {/* <div className="absolute inset-0 bg-white opacity-50"></div> */}
    </div>
  );
};

export default CoreValues;
