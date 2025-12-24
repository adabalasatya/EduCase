import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-8">
      {/* Card Container */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">
        
        {/* Logo/Illustration Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 bg-gradient-to-br from-purple-50 to-purple-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
            {/* Logo SVG/Image would go here */}
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-purple-600">E</div>
              <div className="text-xs sm:text-sm text-purple-400 mt-1">Educase</div>
            </div>
          </div>
          
          {/* Animated decoration dots */}
          <div className="flex gap-2 mb-2">
            <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>

        {/* Content Section */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Welcome to <span className="text-purple-600">PopX</span>
          </h1>
          
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed px-2">
           Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          </p>
          
        </div>

        {/* Buttons Section */}
        <div className="flex flex-col gap-4">
          <Link to="/signup" className="block w-full">
            <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3.5 sm:py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-800 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg hover:shadow-xl text-sm sm:text-base flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
              Create Account
            </button>
          </Link>

          <Link to="/signin" className="block w-full">
            <button className="w-full bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 py-3.5 sm:py-4 rounded-xl font-semibold hover:from-purple-100 hover:to-purple-200 transition-all duration-300 border border-purple-200 hover:border-purple-300 text-sm sm:text-base flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
              </svg>
              Already Registered? Login
            </button>
          </Link>
        </div>

        {/* Footer note for small screens */}
        <div className="mt-6 sm:mt-8 text-center">
          <p className="text-xs text-gray-400">
            By continuing, you agree to our{" "}
            <a href="#" className="text-purple-500 hover:text-purple-600 underline">Terms</a>{" "}
            and{" "}
            <a href="#" className="text-purple-500 hover:text-purple-600 underline">Privacy Policy</a>
          </p>
          
          {/* Mobile-only helper text */}
          <p className="sm:hidden text-xs text-gray-400 mt-4">
            👋 Tap any button to get started
          </p>
        </div>
      </div>
      
      {/* Background decoration for larger screens */}
      <div className="hidden lg:block fixed top-0 left-0 w-64 h-64 bg-purple-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30"></div>
      <div className="hidden lg:block fixed bottom-0 right-0 w-96 h-96 bg-purple-50 rounded-full translate-x-1/3 translate-y-1/3 opacity-30"></div>
    </div>
  );
};

export default Home;    