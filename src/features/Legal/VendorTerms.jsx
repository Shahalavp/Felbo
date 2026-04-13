import React from "react";

const VendorTerms = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 px-6 md:px-20 py-16">
      
      {/* Title */}
      <h1 className="text-white text-3xl md:text-4xl font-semibold text-center mb-12">
        Vendor Terms & Conditions
      </h1>

      <div className="max-w-3xl mx-auto space-y-10">

        {/* 1 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            1. Vendor Registration
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            By registering as a Vendor on Felbo, you agree to provide accurate
            information about your business, services, and pricing. Independent
            vendors are required to pay a one-time registration fee as specified
            during the onboarding process via Razorpay. Members of the Kerala
            Barbers Association may register for free upon verification of
            membership.
          </p>
        </div>

        {/* 2 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            2. Booking and Revenue Model
          </h2>

          <p className="text-sm md:text-base leading-relaxed text-gray-400 mb-3">
            Felbo operates on an advance booking model. For every booking made
            through the platform:
          </p>

          <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
            <li>
              The user pays an advance of ₹10 online, which is retained by the
              Platform (Felbo).
            </li>
            <li>
              The remaining balance of the service fee must be collected by the
              Vendor directly from the user at the shop.
            </li>
            <li>
              Vendors must honor the booked slots and prices listed on the
              platform.
            </li>
          </ul>
        </div>

        {/* 3 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            3. Association Partnership
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            For vendors affiliated with the Kerala Barbers Association, the
            Platform will pay a contribution of ₹2 per completed booking to the
            Association on a monthly basis. Vendors are responsible for
            maintaining their membership status to qualify for these benefits.
          </p>
        </div>

        {/* 4 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            4. Cancellation and No-Shows
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            Vendors must update the status of appointments in real-time. If a
            vendor is unable to fulfill an appointment, they must notify the user
            and the platform at least 1 hour in advance. Frequent cancellations
            or failure to honor bookings may lead to account suspension.
          </p>
        </div>

        {/* 5 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            5. Wallet System
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            The platform may provide a wallet system for incentive programs or
            penalty adjustments. Vendors agree to the terms of the wallet as
            specified in the Vendor App dashboard.
          </p>
        </div>

      </div>
    </div>
  );
};

export default VendorTerms;