import React from "react";
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-[#254f1a] text-white">

      {/* Hero Section */}
      <section className="min-h-[80vh] grid grid-cols-1 md:grid-cols-2 items-center px-[10vw] py-20 gap-10">

        <div className="flex flex-col gap-5">
          <p className="text-animate text-pink-300 font-bold text-lg">
            ABOUT BitTree
          </p>

          <h1 className="text-yellow-300 font-bold text-5xl md:text-6xl leading-tight">
            Everything you are.
            <br />
            All in one link.
          </h1>

          <p className="text-gray-200 text-lg leading-relaxed">
            BitTree makes it easy to bring all your important links
            together in one place. Share your social media profiles,
            portfolio, websites, and other online content using just
            one simple link.
          </p>

          <Link
            href="/"
            className="bg-pink-300 text-gray-900 font-bold rounded-full px-7 py-4 w-fit hover:scale-105 transition-transform duration-300"
          >
            Create Your BitTree
          </Link>
        </div>

        <div className="flex justify-center items-center">
          <img
            src="/home.png"
            alt="BitTree platform"
            className="w-full max-w-lg object-contain"
          />
        </div>

      </section>

      {/* Features Section */}
      <section className="bg-[#eff0ec] text-gray-900 py-20 px-[10vw]">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Everything in One Place
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Make sharing your online presence simple and easy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="text-4xl mb-5">🔗</div>
            <h3 className="font-bold text-2xl mb-3">
              One Simple Link
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Keep all your social media profiles, websites, and
              important links together in one place.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="text-4xl mb-5">⚡</div>
            <h3 className="font-bold text-2xl mb-3">
              Easy to Create
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Add your username, profile picture, description,
              and multiple links to create your personal page.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
            <div className="text-4xl mb-5">🌍</div> 
            <h3 className="font-bold text-2xl mb-3">
              Share Anywhere
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Share your personal BitTree with friends, followers,
              and audiences across different platforms.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-[10vw]">

        <h2 className="text-yellow-300 text-4xl font-bold text-center mb-14">
          How BitTree Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

          <div>
            <div className="text-pink-300 text-5xl font-bold mb-4">
              01
            </div>
            <h3 className="text-2xl font-bold mb-3">
              Choose Your Handle
            </h3>
            <p className="text-gray-200">
              Pick a unique username for your personal BitTree page.
            </p>
          </div>

          <div>
            <div className="text-pink-300 text-5xl font-bold mb-4">
              02
            </div>
            <h3 className="text-2xl font-bold mb-3">
              Add Your Links
            </h3>
            <p className="text-gray-200">
              Add multiple URLs, link titles, a profile picture,
              and a short description.
            </p>
          </div>

          <div>
            <div className="text-pink-300 text-5xl font-bold mb-4">
              03
            </div>
            <h3 className="text-2xl font-bold mb-3">
              Share Your Page
            </h3>
            <p className="text-gray-200">
              Share your personal URL and let everyone access
              all your links in one place.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#eff0ec] text-gray-900 text-center py-20 px-6">

        <h2 className="text-4xl font-bold">
          Your Links. Your Identity.
        </h2>

        <p className="text-gray-600 text-lg mt-5">
          Start bringing everything together with BitTree.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 bg-pink-300 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform duration-300"
        >
          Get Started
        </Link>

      </section>

      {/* Footer */}
      <footer className="text-center py-7 text-gray-300">
        © 2026 BitTree. All rights reserved.
      </footer>

    </main>
  );
}