import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  // ✅ Typewriter State
  const fullText = "Communication";
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  // ✅ Typewriter Logic (Infinite)
  useEffect(() => {
    let speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));

        if (text === fullText) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(fullText.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting]);

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')] bg-cover bg-center py-24 text-center">
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 px-4" data-aos="fade-up">
          <p className="text-gray-300 text-sm">Home &gt; About Us</p>

          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 leading-tight">
            About VisionTalk <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-700 bg-clip-text text-transparent border-r-4 border-purple-500 pr-2 animate-pulse">
              {text}
            </span>
          </h1>
        </div>
      </section>

      {/* SECTION 1 */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* TEXT */}
          <div data-aos="fade-right">
            <span className="bg-purple-100 text-purple-600 px-3 py-1 text-sm rounded">
              About Our Company
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Driving High-Quality Leads & Digital Growth 🚀
            </h2>

            <p className="text-gray-500 mt-4">
              VisionTalk Communication is a performance-driven digital marketing
              and lead generation company helping businesses scale faster.
            </p>

            <a
              href="/services"
              className="mt-6 inline-block bg-purple-600 text-white px-6 py-3 rounded-lg"
            >
              View Our Services
            </a>
          </div>

          {/* IMAGE */}
          <div data-aos="zoom-in">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              className="rounded-xl w-full max-w-full"
              alt="Team Work"
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-purple-50 text-center px-4">
        <div className="max-w-7xl mx-auto">
          <span className="bg-purple-200 text-purple-700 px-3 py-1 text-sm rounded">
            Our Strength
          </span>

          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            data-aos="fade-up"
          >
            Why Clients Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              "Lead Generation Experts",
              "Result-Driven Strategy",
              "Trusted by Clients",
            ].map((title, i) => (
              <div
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 150}
                className={`p-6 rounded-xl ${
                  i === 1
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-700 shadow-md"
                }`}
              >
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-sm mt-2">
                  We deliver measurable results with strong digital strategies.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right">
            <span className="bg-purple-100 text-purple-600 px-3 py-1 text-sm rounded">
              Our Mission
            </span>

            <h2 className="text-3xl font-bold mt-4">
              Helping Businesses Generate Leads & Scale
            </h2>

            <p className="text-gray-500 mt-4">
              We focus on delivering high-quality leads and maximizing ROI.
            </p>
          </div>

          <div data-aos="fade-left">
            <ul className="space-y-2 text-gray-600">
              <li>✔ Lead Funnels</li>
              <li>✔ SEO & Ads</li>
              <li>✔ Growth Optimization</li>
            </ul>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="py-16 px-4 bg-purple-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            data-aos="zoom-in"
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
            className="rounded-xl w-full max-w-full"
            alt="Vision"
          />

          <div data-aos="fade-left">
            <span className="bg-purple-200 text-purple-700 px-3 py-1 text-sm rounded">
              Our Vision
            </span>

            <h2 className="text-3xl font-bold mt-4">
              To Become a Leading Lead Generation Partner
            </h2>

            <p className="text-gray-500 mt-4">
              We aim to deliver scalable and performance-driven solutions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
