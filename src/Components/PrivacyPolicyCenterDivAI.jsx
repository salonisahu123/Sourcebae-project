import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const PrivacyPolicyCenterDivAI = () => {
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
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <section className="w-full py-10 px-4 md:px-8 lg:px-16">
        
        {/* ✅ IMPORTANT: ref added here */}
        <div
          ref={cardRef}
          className="max-w-6xl mx-auto p-10 rounded-3xl bg-white shadow-lg text-gray-700 leading-relaxed"
        >
          {/* Content same rahega */}
          
          <p className="mb-6">
            Sourcebae (“Sourcebae”, “we”, “our”, or “us”) is a recruitment and staffing platform operated by{" "}
            <span className="font-semibold">Shethink Private Limited</span>.
          </p>

          {/* baaki pura content same */}
          
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyCenterDivAI;