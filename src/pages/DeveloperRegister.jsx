import React from "react";

const DeveloperRegister = () => {
  return (
    <div
      className="pb-40 bg-[url('/Signup-hero-bg.e8fbc942.png')] bg-cover">
      {/* Back Button */}
      <div className="flex justify-end max-w-[1280px] mx-auto px-6 md:px-10 pt-12 items-center gap-5 cursor-pointer">
        <a href="/" className="flex gap-2">
        <div className="w-6 h-6 bg-gray-300 rounded-md flex items-center justify-center">
          ←
        </div>
        <span className="text-[#120A2C] font-medium text-sm md:text-lg">
          Back to homepage
        </span>
        </a>
      </div>

      {/* Main Container */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 max-w-[1280px] mx-auto px-6 md:px-12 mt-10">
        
        {/* Left Section */}
        <div className="w-full lg:w-1/2">
          <img
            src="https://amzn-sourcebae-prod.s3.ap-south-1.amazonaws.com/production/Assets/Sourcebae-logo.svg"
            alt="logo"
            className="w-32"
          />

          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-4 text-[#120A2C] leading-tight">
            Start your developer journey with Sourcebae
          </h1>

          <p className="text-base md:text-lg mb-6 text-[#120A2C]">
            One profile. Endless job opportunities.
          </p>

          {/* Features */}
          <div className="space-y-4">
            {[
              {
                title: "Access top opportunities",
                desc: "Get matched with vetted startups and global companies looking for skilled developers like you.",
                icon: "/Planet.svg"
              },
              {
                title: "Apply once, get discovered everywhere",
                desc: "Build a single profile and unlock multiple job opportunities without endless applications.",
                icon:"/Layers.svg"
              },
              {
                title: "Work on your terms",
                desc: "Choose from remote, hybrid, or on-site roles that fit your lifestyle and preferences.",
                 icon: "/Shield Check.svg"
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-3 items-start">
                <div className="w-6 h-6 shrink-0">
                     {/* ✅ Icon */}
                    <img
                    src={item.icon}
                    alt="icon"
                    className="w-8 h-8 object-contain"
                    />
                </div>
                <div>
                  <p className="font-semibold text-xl tracking-tight text-[#120A2C]">
                    {item.title}
                  </p>
                  <p className="text-[16px] text-[#120A2C]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section (Form) */}
        <div className="w-full lg:w-1/2 bg-white p-6 md:p-8 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-2">
            Signup and get hired
          </h2>
          <p className="text-gray-600 mb-4">
            Join our developer community
          </p>

          {/* Social Buttons */}
          <div className="flex flex-col gap-3 mb-4">
            <button className="flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50">
              <img
                src="https://amzn-sourcebae-prod.s3.amazonaws.com/production/assets/image/png/1733838269335-Google.png"
                alt="google"
                className="w-4"
              />
              Sign up with Google
            </button>

            <button className="flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50">
              <img
                src="https://amzn-sourcebae-prod.s3.amazonaws.com/production/assets/image/png/1733838374627-LinkedIn_icon%201.png"
                alt="linkedin"
                className="w-4"
              />
              Sign up with Linkedin
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-grow border-t"></div>
            <span className="mx-3 text-sm text-gray-400">OR</span>
            <div className="flex-grow border-t"></div>
          </div>

          {/* Form */}
          <form className="space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-pink-400 to-purple-600 hover:opacity-90"
            >
              Get OTP
            </button>
          </form>

          {/* Login */}
          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <span className="text-purple-600 cursor-pointer">
              Log in
            </span>
          </p>

          {/* Terms */}
          <p className="text-xs text-center mt-4 text-gray-500">
            By creating an account, you agree to our{" "}
            <span className="text-purple-600">
              Terms and conditions
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeveloperRegister;