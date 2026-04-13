import React from "react";

const UserTerms = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 px-6 md:px-20 py-16">
      
      {/* Title */}
      <h1 className="text-white text-3xl md:text-4xl font-semibold text-center mb-12">
        Terms & Conditions
      </h1>

      <div className="max-w-3xl mx-auto space-y-10">

        {/* Section 1 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            1. Introduction
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            Welcome to Felbo! These Terms and Conditions govern your use of the
            Felbo mobile application and website. By using our services, you
            agree to comply with these terms.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            2. Booking and Payments
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400 mb-3">
            Felbo allows you to book grooming and beauty salon appointments at
            your preferred time. To confirm a booking:
          </p>

          <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
            <li>
              An advance payment of ₹10 is required online via the Felbo App.
            </li>
            <li>
              This advance payment is non-refundable if you cancel the
              appointment or fail to show up.
            </li>
            <li>
              The remaining balance must be paid directly to the vendor
              (salon/barbershop) at the time of service.
            </li>
          </ul>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            3. Cancellations
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            You can cancel your appointment through the app. However, please note
            that the ₹10 advance payment is retained by Felbo to manage the
            booking platform and compensate for the reserved slot.
          </p>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            4. User Responsibilities
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            Users are expected to arrive on time for their appointments. Failure
            to do so may result in the loss of the booked slot and the advance
            payment.
          </p>
        </div>

      </div>
    </div>
  );
};

export default UserTerms;