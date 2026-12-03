import React from "react";
import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#254f1a] text-white">

      {/* Hero Section */}
      <section className="text-center px-6 pt-12 pb-12">

        <p className="contact-text text-pink-300 font-bold text-lg mb-4">
          CONTACT US
        </p>

        <h1 className="text-yellow-300 text-5xl font-bold">
          Get in Touch
        </h1>

        <p className="text-gray-200 text-lg mt-5 max-w-2xl mx-auto">
          Have a question, suggestion, or feedback about BitTree?
          We'd love to hear from you. Feel free to reach out!
        </p>

      </section>

      {/* Contact Details */}
      <section className="px-6 pb-24">

        <div className="max-w-3xl mx-auto bg-[#eff0ec] text-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl">

          <h2 className="text-3xl font-bold text-center mb-8">
            Contact Information
          </h2>

          <div className="flex flex-col items-center gap-5">

            {/* Email */}
            <div className="w-full bg-white rounded-2xl p-6 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">📧</div>

              <h3 className="text-xl font-bold mb-2">
                Email
              </h3>

              <a
                href="mailto:jadhavsankul448@gmail.com"
                className="text-green-700 font-semibold hover:text-green-900 transition-colors duration-300 break-all"
              >
                jadhavsankul448@gmail.com
              </a>

              <p className="text-gray-500 text-sm mt-2">
                Send us your questions or feedback.
              </p>
            </div>

            {/* Project */}
            <div className="w-full bg-white rounded-2xl p-6 text-center shadow-md hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-3">🔗</div>

              <h3 className="text-xl font-bold mb-2">
                About BitTree
              </h3>

              <p className="text-gray-600">
                BitTree helps you organize and share all your
                important links through one simple profile.
              </p>
            </div>

          </div>

          {/* Email Button */}
          <div className="text-center mt-9">
            <a
              href="mailto:jadhavsankul448@gmail.com?subject=Contact%20Bitlinks"
              className="inline-block bg-pink-300 text-gray-900 font-bold px-8 py-4 rounded-full hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              Send Us an Email
            </a>
          </div>

        </div>

      </section>

      {/* Bottom Section */}
      <section className="text-center pb-20 px-6">

        <h2 className="text-yellow-300 text-3xl font-bold">
          Let's Connect!
        </h2>

        <p className="text-gray-200 mt-4">
          Thank you for being a part of BitTree.
        </p>

        <Link
          href="/"
          className="inline-block mt-7 bg-pink-300 text-gray-900 font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300"
        >
          Back to Home
        </Link>

      </section>

      {/* Footer */}
      <footer className="border-t border-green-800 text-center py-6 text-gray-300">
        © 2026 BitTree. All rights reserved.
      </footer>

    </main>
  );
}