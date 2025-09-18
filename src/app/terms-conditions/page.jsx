import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsConditions = () => {
  return (
    <>
      <Navbar />
      <div className="bg-white min-h-screen mt-[100px]">
        <div className="relative text-black">
          <div className="relative w-full h-56">
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="text-center max-w-4xl">
                <h1
                  className="text-3xl md:text-5xl font-bold text-black mt-8"
                  style={{
                    textShadow: "0 2px 4px rgba(128, 128, 128, 0.8)",
                  }}
                >
                  Terms and Conditions
                </h1>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-white pb-8 px-4">
          <h2 className="max-w-7xl mx-auto text-left text-xl md:text-2xl font-bold text-black mb-2">
            Last Updated: 01-01-2025
          </h2>
        </div>

        <div className="pb-8 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Section 1 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                By using this website, you acknowledge that you have read,
                understood, and agree to these Terms and Conditions. If you do
                not agree, please discontinue your use of the site.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                2. Use of the Website
              </h2>
              <ul className="text-xl ml-12 list-disc list-outside text-gray-800 space-y-2">
                <li>
                  <strong>Eligibility:</strong> You must be at least 18 years
                  old or have parental/guardian consent to use this website.
                </li>
                <li>
                  <strong>Permitted Use:</strong> You agree to use the website
                  for lawful purposes only and not engage in any activity that
                  disrupts its functionality or violates applicable laws.
                </li>
                <li>
                  <strong>Prohibited Use:</strong> You may not copy, distribute,
                  or exploit any content from this website without prior written
                  permission from Gooseberry Innovation.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                3. Intellectual Property
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                All content on this website, including text, images, logos, and
                graphics, is the property of Gooseberry Innovation or its
                licensors and is protected by copyright and trademark laws.
                Unauthorized use is strictly prohibited.
              </p>
            </div>
            {/* Section 4 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                4. Third-Party Links
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                This website may contain links to third-party websites.
                Gooseberry Innovation is not responsible for the content,
                policies, or practices of these external sites. Visiting these
                links is at your own risk.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                5. Limitation of Liability
              </h2>
              <p className="text-xl ml-6 md:ml-7 font-semibold text-gray-800 mb-4">
                To the fullest extent permitted by law:
              </p>
              <ul className="text-xl ml-12 list-disc list-outside text-gray-800 space-y-2">
                <li>
                  Gooseberry Innovation is not liable for any damages resulting
                  from the use or inability to use this website, including but
                  not limited to direct, indirect, incidental, or consequential
                  damages.
                </li>
                <li>
                  We do not guarantee the website will be free from errors,
                  interruptions, or harmful components.
                </li>
              </ul>
            </div>

            {/* Section 6 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                6. Privacy Policy
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                Your use of this website is also governed by our Privacy Policy,
                which outlines how we collect, use, and protect your personal
                information. Please review it here.
              </p>
            </div>

            {/* Section 7 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                7. Changes to Terms
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                We reserve the right to update or modify these Terms and
                Conditions at any time without prior notice. Continued use of
                the website after changes are posted constitutes acceptance of
                the updated terms.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                8. Indemnification
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                You agree to indemnify and hold harmless Gooseberry Innovation
                and its affiliates from any claims, damages, or expenses arising
                from your misuse of the website or violation of these terms.
              </p>
            </div>

            {/* Section 9 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                9. Governing Law
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                These Terms and Conditions are governed by and construed in
                accordance with the laws of [Insert Jurisdiction], and you agree
                to submit to the exclusive jurisdiction of its courts.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-black mb-4">
                10. Termination
              </h2>
              <p className="text-xl ml-6 md:ml-7 text-gray-800 mb-4">
                We reserve the right to terminate or restrict your access to the
                website without notice if we determine you have violated these
                Terms and Conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermsConditions;
