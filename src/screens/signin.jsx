import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const handleLogin = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    // ✅ Show success
    setSuccess(true);

    // ✅ Smooth redirect
    setTimeout(() => {
      navigate("/account");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">

        {/* Success Message */}
        {success && (
          <div className="mb-3 sm:mb-4 text-green-600 bg-green-50 p-2.5 sm:p-3 rounded-lg text-xs sm:text-sm font-medium animate-fadeIn">
            ✅ Login successful! Redirecting to your account...
          </div>
        )}

        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 leading-snug">
          Sign in to your <br /> PopX account
        </h1>

        <p className="text-gray-500 text-xs sm:text-sm mb-5 sm:mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div className="mb-5 sm:mb-6">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            disabled={!isFormValid || success}
            className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition
              ${
                isFormValid && !success
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "bg-gray-300 text-white cursor-not-allowed"
              }`}
          >
            {success ? "Logging in..." : "Login"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Signin;
