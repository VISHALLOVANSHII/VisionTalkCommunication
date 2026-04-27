import React from "react";

const About = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')] bg-cover bg-center py-24 text-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10">
          <p className="text-gray-300 text-sm">Home &gt; About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
            About VisionTalk Communication
          </h1>
        </div>
      </section>

      {/* SECTION 1 */}
      <section className="py-16 px-4 md:px-10 bg-white">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* TEXT */}
          <div>
            <span className="bg-purple-100 text-purple-600 px-3 py-1 text-sm rounded">
              About Our Company
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              We Help Businesses Grow Digitally 🚀
            </h2>

            <p className="text-gray-500 mt-4">
              VisionTalk Communication is a full-service digital marketing
              agency dedicated to helping businesses grow online. We specialize
              in Web Development, SEO, Email Marketing, Display Ads, and
              Affiliate Marketing. Our team focuses on delivering real results,
              increasing visibility, and generating high-quality leads for our
              clients.
            </p>

            <a
              href="/services"
              className="mt-6 inline-block bg-purple-600 text-white px-6 py-3 rounded-lg"
            >
              View Our Services
            </a>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              className="rounded-xl"
              alt="Team Work"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-purple-600 p-4 rounded-full text-white text-xl cursor-pointer">
                ▶
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-purple-50 text-center px-4 md:px-10">
        <span className="bg-purple-200 text-purple-700 px-3 py-1 text-sm rounded">
          Our Values
        </span>

        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          What Makes Us Different
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            {
              title: "Growth Focus",
              desc: "We focus on real business growth through data-driven marketing strategies.",
            },
            {
              title: "Professional Team",
              desc: "Our experienced team ensures high-quality services and client satisfaction.",
            },
            {
              title: "Strong Partnership",
              desc: "We believe in long-term relationships and client success.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-xl ${
                i === 1 ? "bg-purple-600 text-white" : "bg-white text-gray-700"
              }`}
            >
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm mt-2">{item.desc}</p>
              <button className="mt-4 text-sm">Read More →</button>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 px-4 md:px-10 bg-white">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-purple-100 text-purple-600 px-3 py-1 text-sm rounded">
              Our Mission
            </span>

            <h2 className="text-3xl font-bold mt-4">
              Helping Businesses Succeed Online
            </h2>

            <p className="text-gray-500 mt-4">
              Our mission is to provide innovative digital marketing solutions
              that help businesses achieve online success. We aim to increase
              brand visibility, generate leads, and maximize ROI using modern
              strategies.
            </p>

            <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg">
              Work With Us
            </button>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">
              How We Grow Your Business
            </h3>

            <ul className="space-y-2 text-gray-600">
              <li>✔ Custom Digital Strategy</li>
              <li>✔ SEO & Paid Marketing</li>
              <li>✔ Continuous Growth Optimization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="py-16 px-4 md:px-10 bg-purple-50">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
            className="rounded-xl"
            alt="Vision"
          />

          <div>
            <span className="bg-purple-200 text-purple-700 px-3 py-1 text-sm rounded">
              Our Vision
            </span>

            <h2 className="text-3xl font-bold mt-4">
              To Become a Leading Digital Marketing Partner
            </h2>

            <p className="text-gray-500 mt-4">
              Our vision is to become a trusted digital partner for businesses
              worldwide by delivering innovative, result-driven, and scalable
              marketing solutions.
            </p>

            <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg">
              Get Started
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
