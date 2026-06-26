import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const TermsConditionsCenterDiv = () => {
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
      <section className="w-full bg-white ">
        
        <div
          ref={cardRef}
          className="max-w-6xl mx-auto p-10 rounded-3xl bg-white shadow-gray-100 text-gray-700 inset-shadow-sm inset-shadow-indigo-500 leading-relaxed"
        >
          {/* Intro */}
          <p className="mb-6">
            These Terms govern your use of the Homans platform operated by{" "}
            <span className="font-semibold">Shethink Private Limited</span>.
          </p>

          <p className="mb-6">
            By accessing or using Homans, you agree to these Terms.
          </p>

          <p className="mb-8">
            <strong>Address:</strong> Plot No. 108, Dhanare Complex, Scheme Number 78,
            Vijay Nagar, Indore, Madhya Pradesh 452010
          </p>

          {/* Section 1 */}
          <h2 className="text-xl font-bold text-[#120A2C] mb-2">
            1. Use of the Platform
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Use only for lawful hiring and assessment purposes</li>
            <li>Provide accurate information</li>
            <li>Access may be suspended for harmful use</li>
          </ul>

          {/* Section 2 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            2. Accounts
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Keep account details secure</li>
            <li>Report unauthorized access</li>
            <li>We are not responsible for misuse</li>
          </ul>

          {/* Section 3 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            3. Candidate Assessments
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Ensure candidate consent before submission</li>
            <li>Reports are based on provided data</li>
            <li>No guarantee of hiring outcomes</li>
          </ul>

          {/* Section 4 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            4. Acceptable Use
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>No false or misleading data</li>
            <li>No security bypass attempts</li>
            <li>No unauthorized copying or resale</li>
            <li>Follow all applicable laws</li>
          </ul>

          {/* Section 5 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            5. Intellectual Property
          </h2>
          <p>
            All content and technology belong to Shethink Private Limited. You
            may not reuse without permission.
          </p>

          {/* Section 6 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            6. Service Availability
          </h2>
          <p>
            We do not guarantee uninterrupted service. Maintenance or downtime
            may occur.
          </p>

          {/* Section 7 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            7. Fees and Payments
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Applicable fees must be paid</li>
            <li>Payments are non-refundable unless stated</li>
          </ul>

          {/* Section 8 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            8. Limitation of Liability
          </h2>
          <p className="mb-2">Homans is provided “as available”.</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Not responsible for incorrect data</li>
            <li>Not responsible for hiring decisions</li>
            <li>Not responsible for technical failures</li>
          </ul>
          <p className="mt-2">
            Liability is limited to the amount paid for services.
          </p>

          {/* Section 9 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            9. Termination
          </h2>
          <p>
            We may suspend access if terms are violated. You can stop using the
            platform anytime.
          </p>

          {/* Section 10 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            10. Changes to Terms
          </h2>
          <p>
            Terms may be updated. Continued use means acceptance of updates.
          </p>

          {/* Section 11 */}
          <h2 className="text-xl font-bold text-[#120A2C] mt-8 mb-2">
            11. Contact
          </h2>
          <p>
            <strong>Shethink Private Limited</strong>
          </p>
          <p>
            Plot No. 108, Dhanare Complex, Scheme Number 78, Vijay Nagar,
            Indore, Madhya Pradesh 452010
          </p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:support@homans.ai"
              className="text-blue-500 hover:underline"
            >
              support@homans.ai
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default TermsConditionsCenterDiv;