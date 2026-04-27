import React from "react";
import { motion } from "framer-motion";

const data = ["AI Automation", "Web Dev", "Marketing", "SEO"];

const Hero = () => {
  return (
    <>
      {/* HERO SECTION - Purple Theme */}
      <section className="relative min-h-screen flex items-center px-4  sm:px-6 md:px-10 py-20 bg-gradient-to-br from-white via-purple-50/20 to-white overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-purple-600/5 blur-[150px] top-[-200px] left-[-200px] rounded-full"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-400/5 blur-[120px] bottom-[-100px] right-[-100px] rounded-full"></div>

        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 bg-purple-100 rounded-full text-purple-700 text-sm font-semibold mb-6">
              🚀 Trusted Digital Partner Since 2021
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              VisionTalk <br />
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Communication
              </span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl mt-6 max-w-lg leading-relaxed">
              We help businesses grow through{" "}
              <span className="font-semibold text-purple-700">
                Web Development, Email Marketing, SEO, Display Ads & Affiliate
                Marketing
              </span>{" "}
              — all under one roof.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-purple-600 hover:bg-purple-700 px-7 py-3.5 rounded-xl text-white font-semibold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105">
                Start Your Project →
              </button>
              <a
                href="/affiliate-categories"
                className="inline-block border-2 border-purple-300 hover:border-purple-500 px-7 py-3.5 rounded-xl text-purple-700 font-semibold transition-all duration-300 hover:bg-purple-50 hover:shadow-md"
              >
                Explore Our Affiliate Categories →
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-purple-100 to-white rounded-2xl shadow-2xl overflow-hidden border border-purple-100">
              <img
                src="https://impact.com/wp-content/uploads/2025/09/Creator-referrral-affiliate.webp"
                alt="Digital Marketing Agency"
                className="w-full bg-purple-700 h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 hidden md:block border border-purple-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  ✓
                </div>
                <div>
                  <p className="font-bold text-gray-800">4.9/5 Rating</p>
                  <p className="text-xs text-gray-500">Based on 120+ reviews</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY NEED SEO SECTION */}
      <section className="bg-white px-6 md:px-16 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Your Business Needs Digital Marketing?
          </h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto rounded-full mb-6"></div>

          <p className="text-gray-600 leading-relaxed">
            In today’s competitive digital world, having a website alone is not
            enough. You need the right digital marketing strategy to reach your
            audience, build trust, and generate consistent growth. At VisionTalk
            Communication, we combine Web Development, SEO, Email Marketing,
            Display Ads, and Affiliate Marketing to help your business increase
            visibility, attract the right customers, and maximize conversions.
          </p>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="px-6 md:px-16 py-10 bg-purple-50/30">
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* BOX 1 */}
          <div className="bg-white shadow-lg shadow-purple-100 p-6 rounded-xl hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <h3 className="font-bold text-xl mb-2 text-gray-800">
              Why SEO Matters
            </h3>

            <p className="text-gray-500 text-sm">
              SEO helps your website appear on top of search results, increasing
              visibility, trust, and customer engagement.
            </p>
          </div>

          {/* BOX 2 */}
          <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg shadow-purple-200">
            <div className="w-12 h-12 bg-purple-500/30 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <h3 className="font-bold text-xl mb-2">Better Search Ranking</h3>

            <p className="text-purple-100 text-sm">
              We optimize your website to rank higher on Google so your
              customers can easily find your business.
            </p>
          </div>

          {/* BOX 3 */}
          <div className="bg-white shadow-lg shadow-purple-100 p-6 rounded-xl hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0"
                />
              </svg>
            </div>

            <h3 className="font-bold text-xl mb-2 text-gray-800">
              Target Right Audience
            </h3>

            <p className="text-gray-500 text-sm">
              Reach the right customers at the right time with data-driven SEO
              and marketing strategies.
            </p>
          </div>

          {/* BOX 4 */}
          <div className="bg-white shadow-lg shadow-purple-100 p-6 rounded-xl hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04"
                />
              </svg>
            </div>

            <h3 className="font-bold text-xl mb-2 text-gray-800">
              Proven Strategy
            </h3>

            <p className="text-gray-500 text-sm">
              Our expert team uses modern SEO techniques to deliver long-term
              growth and measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
          {/* IMAGE */}
          <div className="md:w-1/2">
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl overflow-hidden shadow-xl">
              <div className="aspect-video">
                <img
                  src="https://cdn5.godcstatic.com/solutions/images/meeting-matchmaking-platform/Pre-Event.png"
                  className="w-full h-full object-cover opacity-90"
                  alt="About"
                />
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Us
              <span className="block text-purple-600 text-2xl md:text-3xl mt-2">
                Trusted Digital Partner Since 2021
              </span>
            </h2>

            <div className="w-16 h-1 bg-purple-600 rounded-full mb-6"></div>

            <p className="text-gray-600 text-lg leading-relaxed">
              VisionTalk Communication is a full-service digital marketing
              agency helping businesses grow online. We specialize in Web
              Development, SEO, Email Marketing, Display Advertising, and
              Affiliate Marketing — all under one roof. Our mission is to
              deliver high-quality digital solutions that drive real results and
              long-term success for our clients.
            </p>

            {/* TAGLINE */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-purple-600">
                🚀 VisionTalk Communication
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                We help businesses grow through Web Development, Email
                Marketing, SEO, Display Ads & Affiliate Marketing — all under
                one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES SECTION */}

      {/* WHAT WE DO SECTION */}
    </>
  );
};

export default Hero;
