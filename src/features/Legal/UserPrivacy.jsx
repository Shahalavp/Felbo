import React from "react";

const UserPrivacy = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 px-6 md:px-20 py-16">
      
      {/* Title */}
      <h1 className="text-white text-3xl md:text-4xl font-semibold text-center mb-12">
        Privacy Policy
      </h1>

      <div className="max-w-3xl mx-auto space-y-10">

        {/* 1 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            1. Data We Collect
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            We collect information that you provide when creating an account,
            such as your name, phone number, and location. With your permission,
            we also collect your device's current location to provide
            proximity-based services. We also collect payment information through
            our third-party provider, Razorpay, when you pay the booking advance.
          </p>
        </div>

        {/* 2 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            2. How We Use Data
          </h2>

          <p className="text-sm md:text-base leading-relaxed text-gray-400 mb-3">
            We use your data to:
          </p>

          <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
            <li>Facilitate the booking of your grooming appointments.</li>
            <li>Provide customer support and resolve any issues.</li>
            <li>Improve our app's performance and personalize your experience.</li>
            <li>Send you updates about your appointments.</li>
            <li>
              Help you find nearby shops and services based on your current
              location.
            </li>
          </ul>
        </div>

        {/* 3 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            3. Data Sharing
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            We share your name and phone number with the vendor you have booked
            an appointment with to ensure they can identify you. We do not sell
            your personal data to third parties.
          </p>
        </div>

        {/* 4 */}
        <div>
          <h2 className="text-white text-xl md:text-2xl font-semibold mb-3">
            4. Security
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">
            We implement industry-standard security measures to protect your
            data. Your payment information is handled securely by Razorpay and
            never stored on our servers.
          </p>
        </div>

      </div>
    </div>
  );
};

export default UserPrivacy;