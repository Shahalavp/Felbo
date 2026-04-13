import React from "react";

const VendorPrivacy = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 px-6 md:px-20 py-16">
      
      {/* Title */}
      <h1 className="text-white text-3xl md:text-4xl font-semibold text-center mb-12">
        Vendor Privacy Policy
      </h1>

      <div className="max-w-3xl mx-auto space-y-10">

        {/* 1 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            1. Data Collection
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            We collect business-related information including shop names, owner
            contact details, location data, service menus, and pricing.
            Financial information related to registration fee payments is
            processed securely via Razorpay.
          </p>
        </div>

        {/* 2 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            2. Data Usage
          </h2>

          <p className="text-sm md:text-base leading-relaxed text-gray-400 mb-3">
            Your business data is used to:
          </p>

          <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
            <li>Display your shop to potential customers on the Felbo App.</li>
            <li>Manage appointments and booking schedules.</li>
            <li>Calculate association payouts and platform analytics.</li>
            <li>
              Facilitate communication between the platform, association, and
              vendors.
            </li>
          </ul>
        </div>

        {/* 3 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            3. Association Reporting
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            If you are a member of the Kerala Barbers Association, we share
            booking counts and completion data with the Association to
            facilitate their ₹2/booking payout from the platform. Individual
            customer identities are not shared with the Association.
          </p>
        </div>

        {/* 4 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            4. Service Location
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            We use your shop’s geocoordinates to allow users to find you based on
            proximity. This location data is public on the platform.
          </p>
        </div>

      </div>
    </div>
  );
};

export default VendorPrivacy;