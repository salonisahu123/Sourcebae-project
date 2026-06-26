import React from "react";
import { Eye } from "lucide-react";

const Login = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-r from-green-100 via-yellow-100 to-pink-100">

      {/* Card */}
      <div className="bg-white w-[420px] p-8 rounded-2xl shadow-xl">

        {/* Logo */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-semibold">Sourcebae</h1>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
        <p className="text-gray-500 text-sm mb-6">
          Elevate your career with top-tier opportunities!
        </p>

        {/* Email */}
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          placeholder="Enter Your Email"
          className="w-full mt-1 mb-4 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Password */}
        <label className="text-sm font-medium">Password</label>
        <div className="relative mt-1 mb-2">
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          />
          <Eye
            size={18}
            className="absolute right-3 top-2.5 text-gray-400 cursor-pointer"
          />
        </div>

        {/* Forgot */}
        <div className="text-right mb-4">
          <span className="text-sm text-purple-600 cursor-pointer">
            Forgot Password?
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-[#140A2A] text-white py-2 rounded-lg mb-4 hover:opacity-90">
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center gap-2 mb-4">
          <hr className="flex-1" />
          <span className="text-sm text-gray-400">Or continue with</span>
          <hr className="flex-1" />
        </div>

        {/* Social Buttons */}
        <div className="flex gap-3 mb-4">
          <button className="flex-1 border py-2 rounded-lg text-sm">
            Google
          </button>
          <button className="flex-1 border py-2 rounded-lg text-sm">
            Linkedin
          </button>
        </div>

        {/* Signup */}
        <p className="text-center text-sm">
          Want to create account?{" "}
          <span className="text-purple-600 cursor-pointer">Signup</span>
        </p>

      </div>
    </div>
  );
};

export default Login;