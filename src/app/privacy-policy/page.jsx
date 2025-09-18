import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Image from "next/image";

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen mt-[100px]">
        <div className="relative text-[#515151]">
          <div className="relative w-full h-96">
            <Image
              src="/images/privacy-hero.png"
              alt="Privacy Policy Hero"
              layout="fill"
              objectFit="cover"
              priority
            />
          </div>

          <div className="absolute w-full md:w-1/3 inset-0 md:inset-16 flex items-center justify-center md:justify-start px-4">
            <div className="text-center md:text-left">
              <p className="mt-4 text-xl md:text-2xl text-center leading-relaxed font-bold">
                At Gooseberry Innovation, a sub-domain of iCrew Technologies,
                your privacy is of utmost importance to us. This Privacy Policy
                outlines how we collect, use, and protect your personal
                information when you visit our website and engage with our
                services.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center bg-white py-8 px-4">
          <h2 className="max-w-7xl mx-auto text-left text-xl md:text-2xl font-bold text-black mb-2">
            Last Updated: 01-01-2025
          </h2>
        </div>

        <div className="pb-8 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Section 1 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                1. Information We Collect
              </h2>
              <p className="text-xl ml-6 md:ml-7 font-semibold text-gray-800 mb-4">
                We may collect the following types of information:
              </p>
              <ul className="text-xl ml-12 list-disc list-outside text-gray-800 space-y-2">
                <li>
                  <strong>Personal Information:</strong> Name, email address,
                  phone number, and other contact details when you fill out
                  forms or contact us.
                </li>
                <li>
                  <strong>Technical Information:</strong> IP address, browser
                  type, operating system, and other data collected through
                  cookies and analytics tools.
                </li>
                <li>
                  <strong>Usage Data:</strong> Information about how you use our
                  website, including pages viewed and time spent on our site.
                </li>
              </ul>
            </div>
            {/* Section 2 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                2. How We Use Your Information
              </h2>
              <p className="text-xl ml-6 md:ml-7 font-semibold text-gray-800 mb-4">
                We use the information we collect to:
              </p>
              <ul className="text-xl ml-12 list-disc list-outside text-gray-800 space-y-2">
                <li>Respond to inquiries and provide support.</li>
                <li>Deliver services and solutions tailored to your needs.</li>
                <li>Improve our website and enhance the user experience.</li>
                <li>Send promotional content or updates, with your consent.</li>
                <li>Comply with legal obligations or resolve disputes.</li>
              </ul>
            </div>
            {/* Section 3 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                3. Cookies and Tracking Technologies
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                Our website uses cookies to improve functionality and gather
                insights about user behavior. You can manage your cookie
                preferences through your browser settings.
              </p>
            </div>
            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                4. Data Security
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                We employ industry-standard security measures to protect your
                information from unauthorized access, disclosure, or misuse.
                However, no online platform is 100% secure, and we cannot
                guarantee absolute security.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                5. Your Rights
              </h2>
              <p className="text-xl ml-6 md:ml-7 font-semibold text-gray-800 mb-4">
                You have the right to:
              </p>
              <ul className="text-xl ml-12 list-disc list-outside text-gray-800 space-y-2">
                <li>Access the personal information we hold about you.</li>
                <li>Request corrections to your personal data.</li>
                <li>Opt-out of receiving promotional communications.</li>
                <li>
                  Request the deletion of your data, subject to legal
                  requirements.
                </li>
              </ul>
            </div>

            {/* Section 6 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                6. Third-Party Links
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                Our website may include links to third-party sites. We are not
                responsible for the privacy practices of these external websites
                and recommend reviewing their privacy policies.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
