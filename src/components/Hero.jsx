import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";

const data = ["AI Automation", "Web Dev", "Marketing", "SEO"];

const Hero = () => {
  const words = ["Communication"]; // future me multiple bhi daal sakte ho
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setText(currentWord.substring(0, text.length + 1));

        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 1000); // pause after typing
        }
      } else {
        // Deleting
        setText(currentWord.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words]);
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
              <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent border-r-4 border-purple-700 pr-2 animate-pulse">
                {text}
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

      {/* WHY NEED LEAD GENERATION SECTION */}
      <section className="bg-white px-6 md:px-16 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Your Business Needs Lead Generation?
          </h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto rounded-full mb-6"></div>

          <p className="text-gray-600 leading-relaxed">
            In today’s competitive digital landscape, generating quality leads
            is the key to business growth. Just having a website is not enough —
            you need a powerful strategy to attract, engage, and convert the
            right audience. At VisionTalk Communication, we use proven methods
            like SEO, Paid Ads, Email Marketing, and Affiliate Networks to
            deliver high-quality leads that turn into real customers and
            revenue.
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
              High Quality Leads
            </h3>

            <p className="text-gray-500 text-sm">
              We generate verified, high-intent leads that are more likely to
              convert into real customers.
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

            <h3 className="font-bold text-xl mb-2">Multi-Channel Strategy</h3>

            <p className="text-purple-100 text-sm">
              We use SEO, Google Ads, Social Media, Email Marketing and
              Affiliate networks to maximize lead generation.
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
              Targeted Audience
            </h3>

            <p className="text-gray-500 text-sm">
              Reach the right audience at the right time using data-driven
              strategies for better conversions.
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
              Conversion Focused
            </h3>

            <p className="text-gray-500 text-sm">
              We optimize campaigns to convert leads into paying customers and
              drive measurable growth.
            </p>
          </div>
        </div>
      </section>

      <section className="relative px-6 md:px-16 py-20 bg-gradient-to-b from-white via-gray-50 to-gray-100 overflow-hidden">
        {/* BG BLUR */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-purple-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-52 h-52 bg-indigo-300/20 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto">
          {/* HEADING */}
          <h2
            data-aos="fade-up"
            className="text-3xl md:text-5xl font-extrabold text-center bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4"
          >
            Our Services
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-center text-gray-600 mb-12 max-w-2xl mx-auto"
          >
            Discover our wide range of professional services designed to
            simplify your life and secure your future.
          </p>

          {/* GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {[
              {
                title: "Affordable Care Act (ACA) Health Insurance",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTRCUt2TaLbdyVzGtoDToZZwcCwCFYDDI38A&s",
              },
              {
                title: "Auto Insurance",
                img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
              },
              {
                title: "Final Expense Insurance (FE)",
                img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
              },
              {
                title: "Flight Booking & Travel",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
              },
              {
                title: "Home Warranty",
                img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
              },
              {
                title: "Social Security Disability Insurance (SSDI)",
                img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6",
              },
              {
                title: "U-65 Health Insurance",
                img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b",
              },
            ].map((item, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 120}
                className="group relative bg-white/70 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-44 object-cover group-hover:scale-110 transition duration-700"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-0 p-5 text-white w-full">
                  <h3 className="text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>

                  {/* BUTTON */}
                  <button className="mt-3 flex items-center gap-2 text-sm font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Explore →
                  </button>
                </div>

                {/* BORDER GLOW */}
                <div className="absolute inset-0 border border-transparent group-hover:border-purple-400/40 rounded-2xl transition"></div>
              </div>
            ))}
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
              VisionTalk Communication is a performance-driven digital marketing
              and lead generation company helping businesses scale faster. We
              specialize in SEO, Paid Advertising, Email Marketing, Display Ads,
              and Affiliate Marketing to deliver high-quality leads and
              measurable business growth.
            </p>

            {/* TAGLINE */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-purple-600">
                🚀 VisionTalk Communication
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Driving Growth with High-Quality Leads, Smart Marketing & Real
                Results.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
