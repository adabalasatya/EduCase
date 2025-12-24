import React from "react";

const Account = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm flex flex-col overflow-hidden hover:shadow-2xl">

        {/* Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-gray-200">
          <h2 className="font-semibold text-lg sm:text-xl">
            Account Settings
          </h2>
        </div>

        {/* Content area fills height */}
        <div className="flex-1 bg-gray-50">
          {/* Profile */}
          <div className="px-4 py-4 sm:px-6 sm:py-5 flex gap-4 items-center">
            <div className="relative">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-0 bg-purple-600 text-white text-[10px] sm:text-xs px-1.5 py-1 rounded-full">
                📷
              </span>
            </div>

            <div>
              <h3 className="font-semibold text-base sm:text-lg">Marry Doe</h3>
              <p className="text-xs sm:text-sm text-gray-500">
                Marry@gmail.com
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="px-4 sm:px-6 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </div>
           {/* Bottom dashed line inside card */}
        <div className="border-t border-dashed border-gray-300" />
        </div>

        {/* Bottom dashed line inside card */}
        <div className="border-t border-dashed border-gray-300 mb-12" />
      </div>
    </div>
  );
};

export default Account;
