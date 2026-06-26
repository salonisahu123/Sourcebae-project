
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const PrivacyPolicyCenterTwo = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div className="min-h-screen flex justify-center">
      <section className="w-full bg-white py-10 px-4 md:px-8 lg:px-16">
        <div
          ref={cardRef}
          className="max-w-6xl mx-auto p-10 rounded-3xl bg-white shadow-lg text-gray-700 leading-relaxed"
        >
          {/* Intro */}
          <p className="mb-6">
            Homans is operated by <span className="font-semibold">Shethink Private Limited</span>.
          </p>

          <p className="mb-6">
            This Policy explains how we collect and use information when you use our website, platform and AI-based hiring services.
          </p>

          {/* Section 1 */}
          <h2 className="text-xl font-bold text-[#120A2C] mb-2">
            1. Information We Collect
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name, email, phone number and company details</li>
            <li>Candidate resumes, interview recordings, assessment responses</li>
            <li>Usage info such as IP address, device details and activity</li>
            <li>Communication records</li>
          </ul>

          {/* Section 2 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            2. How We Use Information
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Run hiring and assessment platform</li>
            <li>Process evaluations and share with clients</li>
            <li>Improve performance and security</li>
            <li>Provide support and communication</li>
            <li>Legal compliance</li>
          </ul>
          <p className="mt-2 font-semibold">We do not sell personal information.</p>

          {/* Section 3 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            3. Sharing of Information
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>With clients for assessments</li>
            <li>Trusted service providers</li>
            <li>Legal authorities when required</li>
          </ul>

          {/* Section 4 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            4. Data Security
          </h2>
          <p>
            We use reasonable security measures, but no system is completely secure.
          </p>

          {/* Section 5 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            5. Data Retention
          </h2>
          <p>
            Data is retained only as long as necessary for hiring processes or legal obligations.
          </p>

          {/* Section 6 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            6. Your Choices
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access your data</li>
            <li>Correct information</li>
            <li>Request deletion</li>
          </ul>
          <p className="mt-2">
            Contact: <span className="text-blue-500">support@homans.ai</span>
          </p>

          {/* Section 7 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            7. Cookies
          </h2>
          <p>
            Cookies are used to improve functionality. You can disable them in browser settings.
          </p>

          {/* Section 8 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            8. External Links
          </h2>
          <p>
            We are not responsible for third-party privacy practices.
          </p>

          {/* Section 9 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            9. Changes to Policy
          </h2>
          <p>
            This Privacy Policy may be updated periodically.
          </p>

          {/* Section 10 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            10. Contact Us
          </h2>
          <p>
            Shethink Private Limited<br />
            Plot No. 108, Dhanare Complex, Scheme 78, Vijay Nagar, Indore, MP 452010<br />
            Email: support@homans.ai
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyCenterTwo;
