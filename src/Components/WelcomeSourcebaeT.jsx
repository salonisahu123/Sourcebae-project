import React from "react";

const WelcomeSourcebaeT = () => {
  return (
    <section className="w-full bg-gray-50 flex  py-10 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto p-10 rounded-3xl bg-white shadow-gray-100 text-gray-700 inset-shadow-sm inset-shadow-indigo-500 absolute top-96 left-98 leading-relaxed">

        {/* Intro */}
        <p className="mb-6">
          Welcome to{" "}
          <span className="font-semibold text-[#120A2C]">Sourcebae</span>, a managed marketplace for hiring engineers on a contract basis, operated by{" "}
          <span className="font-semibold">Shethink Private Limited</span>.
        </p>

        <p className="mb-6">
          By using{" "}
          <span className="font-semibold">(www.sourcebae.com)</span>, you agree to be bound by these{" "}
          <span className="font-semibold">Terms and Conditions</span>.
        </p>

        <p className="mb-8">
          These Terms form a legally binding agreement between you and Sourcebae.
        </p>

        {/* Section 1 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          1. Acceptance of Terms
        </h2>
        <p className="mb-4">
          By accessing or using the Platform, you agree to these Terms and confirm that you are at least 18 years old.
        </p>
        <p className="text-red-500 font-medium mb-6">
          By continuing to use the Platform, you consent to provide your Personal Data for recruitment purposes.
        </p>

        {/* Section 2 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          2. Use and Processing of Personal Data
        </h2>

        <p className="mb-3">We collect the following data:</p>

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>
            <span className="font-semibold">Candidates:</span> Name, contact info, resume, skills, interview data
          </li>
          <li>
            <span className="font-semibold">Clients:</span> Company details and hiring requirements
          </li>
          <li>
            <span className="font-semibold">Vendors:</span> Business and service-related data
          </li>
        </ul>

        <p className="mb-4">
          Data is processed under applicable laws like the Digital Personal Data Protection Act, 2023.
        </p>

        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Shared only for recruitment purposes</li>
          <li>Stored securely and used as required</li>
          <li>Retained for up to 12 months unless required otherwise</li>
        </ul>

        {/* Section 3 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          3. User Obligations
        </h2>

        <h3 className="font-semibold mt-4 mb-1">Accuracy</h3>
        <p className="mb-3">Provide correct and updated information.</p>

        <h3 className="font-semibold mt-4 mb-1">Lawful Use</h3>
        <p className="mb-3">Use platform only for legal purposes.</p>

        <h3 className="font-semibold mt-4 mb-1">Prohibited Conduct</h3>
        <ul className="list-disc pl-6 space-y-1 mb-4">
          <li>Illegal or harmful content</li>
          <li>Violation of rights</li>
          <li>Breaking laws or regulations</li>
        </ul>

        <h3 className="font-semibold mt-4 mb-1">Security</h3>
        <p className="mb-3">Do not attempt unauthorized access.</p>

        {/* Section 4 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          4. Intellectual Property
        </h2>
        <p className="mb-4">
          All platform content belongs to Sourcebae. Unauthorized use is prohibited.
        </p>

        {/* Section 5 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          5. Limitation of Liability
        </h2>
        <p className="mb-6">
          Sourcebae is not liable for damages, loss of data, or failure to secure employment.
        </p>

        {/* Section 6 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          6. Indemnity
        </h2>
        <p className="mb-6">
          You agree to indemnify Sourcebae against any claims arising from misuse of the platform.
        </p>

        {/* Section 7 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          7. Termination
        </h2>
        <p className="mb-6">
          We may suspend or terminate access if Terms are violated.
        </p>

        {/* Section 8 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          8. Data Security
        </h2>
        <p className="mb-6">
          We use security measures but cannot guarantee 100% protection.
        </p>

        {/* Section 9 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          9. Governing Law
        </h2>
        <p className="mb-6">
          Governed by Indian law. Jurisdiction: Indore, Madhya Pradesh.
        </p>

        {/* Section 10 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          10. Modifications
        </h2>
        <p className="mb-6">
          Terms may change anytime. Continued use means acceptance.
        </p>

        {/* Section 11 */}
        <h2 className="text-xl font-bold text-[#120A2C] mb-2">
          11. Grievance Redressal
        </h2>
        <p className="mb-2">
          <span className="font-semibold">Officer:</span> Shubham Kumar
        </p>
        <p className="mb-2">
          <span className="font-semibold">Email:</span> shubham@sourcebae.com
        </p>

        {/* Section 12 */}
        <h2 className="text-xl font-bold text-[#120A2C] mt-6 mb-2">
          12. Contact Us
        </h2>
        <p>
          <span className="font-semibold">Email:</span> connect@sourcebae.com
        </p>

      </div>
    </section>
  );
};

export default WelcomeSourcebaeT;