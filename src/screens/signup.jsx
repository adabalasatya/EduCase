import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isFormValid =
    formData.fullName &&
    formData.phone &&
    formData.email &&
    formData.password;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    // ✅ Simulate account creation
    setSuccess(true);

    // ✅ Redirect after smooth delay
    setTimeout(() => {
      navigate("/signin");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md  p-6 bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-3 sm:mb-4 text-green-600 bg-green-50 p-2.5 sm:p-3 rounded-lg text-xs sm:text-sm font-medium animate-fadeIn">
            🎉 Account created successfully! Redirecting to Sign in...
          </div>
        )}

        <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 leading-snug">
          Create your <br /> PopX account
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Full Name*
            </label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              type="text"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Phone */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Phone number*
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel"
              placeholder="9876543210"
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Email */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Email address*
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="email@example.com"
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Password*
            </label>
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              type="password"
              placeholder="********"
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Company */}
          <div className="mb-3 sm:mb-4">
            <label className="text-xs sm:text-sm text-purple-600 font-medium">
              Company name
            </label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              type="text"
              placeholder="Company"
              className="w-full mt-1 px-3 py-2 sm:py-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Agency */}
          <div className="mb-6 sm:mb-8">
            <p className="text-sm font-medium mb-2">
              Are you an Agency?*
            </p>
            <div className="flex flex-col xs:flex-row gap-3 xs:gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={formData.agency === "yes"}
                  onChange={handleChange}
                  className="h-4 w-4"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={formData.agency === "no"}
                  onChange={handleChange}
                  className="h-4 w-4"
                />
                No
              </label>
            </div>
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
            {success ? "Creating..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
