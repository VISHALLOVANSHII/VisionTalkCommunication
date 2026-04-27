import React from "react";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      icon: "💻",
      description:
        "Custom responsive websites, e-commerce platforms, and web applications built with modern tech stacks.",
      features: ["React/Next.js", "Fast Loading", "Mobile First"],
    },
    {
      title: "Email Marketing",
      icon: "📧",
      description:
        "Targeted email campaigns, automation workflows, and newsletter strategies that drive conversions.",
      features: ["High Open Rates", "A/B Testing", "Analytics"],
    },
    {
      title: "SEO Optimization",
      icon: "🔍",
      description:
        "Data-driven SEO strategies to improve rankings, increase organic traffic, and grow visibility.",
      features: ["Keyword Research", "Technical SEO", "Link Building"],
    },
    {
      title: "Display Ads",
      icon: "📢",
      description:
        "Strategic display advertising across premium networks to reach your ideal audience.",
      features: ["Retargeting", "Banner Design", "Ad Network Access"],
    },
    {
      title: "Affiliate Offers",
      icon: "🤝",
      description:
        "Grow revenue through high-converting affiliate programs and partnership networks.",
      features: [
        "Commission Tracking",
        "Partner Management",
        "Payout Solutions",
      ],
    },
  ];

  const benefits = [
    { stat: "150+", label: "Projects Delivered" },
    { stat: "98%", label: "Client Retention" },
    { stat: "24/7", label: "Support Available" },
    { stat: "50+", label: "Active Affiliates" },
  ];

  return (
    <>
      <div className="bg-white font-sans antialiased">
        {/* HERO SECTION */}
        <section className="relative bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')] bg-cover bg-center py-24 text-center">
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="relative z-10">
            <p className="text-gray-300 text-sm">Home &gt; Our Services</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
              Our Services
            </h1>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="bg-purple-600 py-12 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {benefits.map((item, idx) => (
                <div key={idx} className="text-white">
                  <div className="text-3xl md:text-4xl font-bold">
                    {item.stat}
                  </div>
                  <div className="text-purple-200 text-sm mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY BUSINESS NEED THESE SERVICES */}
        <section className="py-16 md:py-20 px-4 bg-white">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-block px-4 py-1.5 bg-purple-100 rounded-full text-purple-700 text-sm font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Your Business Needs These Services?
            </h2>
            <div className="w-20 h-1 bg-purple-600 mx-auto rounded-full mb-8"></div>
            <p className="text-gray-600 text-lg leading-relaxed text-left md:text-center">
              In today's competitive digital landscape, having a strong online
              presence isn't optional — it's essential.
              <span className="font-semibold text-purple-700">
                {" "}
                Web development
              </span>{" "}
              gives you credibility,
              <span className="font-semibold text-purple-700"> SEO</span> brings
              organic traffic,
              <span className="font-semibold text-purple-700">
                {" "}
                email marketing
              </span>{" "}
              nurtures leads,
              <span className="font-semibold text-purple-700">
                {" "}
                display ads
              </span>{" "}
              build brand awareness, and
              <span className="font-semibold text-purple-700">
                {" "}
                affiliate offers
              </span>{" "}
              drive revenue without upfront costs. We combine all five to create
              a complete growth ecosystem for your business.
            </p>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="py-16 md:py-20 px-4 bg-purple-50/30">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                What Service We Offer
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                End-to-end digital solutions tailored to your business goals —
                from development to lead generation.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100 group hover:-translate-y-1"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, fIdx) => (
                      <span
                        key={fIdx}
                        className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section className="py-16 md:py-20 px-4 bg-white">
          <div className="container mx-auto max-w-5xl">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* IMAGE */}
              <div className="md:w-1/2">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://accelario.com/wp-content/themes/accelario/assets/img/bg-expert.png"
                    alt="about"
                    className="w-full h-full object-cover aspect-square"
                  />
                </div>
              </div>

              {/* CONTENT */}
              <div className="md:w-1/2">
                <div className="inline-block px-4 py-1.5 bg-purple-100 rounded-full text-purple-700 text-sm font-semibold mb-4">
                  About Us
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  We Are The Best Digital Marketing Partner
                </h2>

                <div className="w-16 h-1 bg-purple-600 rounded-full mb-6"></div>

                <p className="text-gray-600 leading-relaxed mb-4">
                  At{" "}
                  <span className="font-semibold text-purple-700">
                    VisionTalk Communication
                  </span>
                  , we don't just offer services — we build long-term
                  partnerships.
                </p>

                <p className="text-gray-600 leading-relaxed">
                  Whether you need a high-converting website, a lead-generating
                  email campaign, or a full-scale affiliate program, we've got
                  you covered.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEO POSITION / TARGET MARKET / BEST STRATEGY SECTION */}
        <section className="py-16 px-4 bg-purple-50/30">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md text-center group hover:shadow-lg transition">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-colors">
                  <svg
                    className="w-7 h-7 text-purple-600 group-hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Search Position
                </h3>
                <p className="text-gray-500 text-sm">
                  We help you dominate SERPs with white-hat SEO strategies that
                  Google loves.
                </p>
              </div>

              <div className="bg-purple-600 p-6 rounded-xl shadow-md text-center group hover:bg-purple-700 transition">
                <div className="w-14 h-14 bg-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Target Market
                </h3>
                <p className="text-purple-100 text-sm">
                  We identify and reach your ideal customers through data-driven
                  audience targeting.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md text-center group hover:shadow-lg transition">
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-colors">
                  <svg
                    className="w-7 h-7 text-purple-600 group-hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Best Strategy
                </h3>
                <p className="text-gray-500 text-sm">
                  Custom growth plans combining all 5 services for maximum ROI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-16 md:py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-800">
          <div className="container mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Grow Your Business?
            </h2>
            <p className="text-purple-100 max-w-2xl mx-auto mb-8">
              Join 150+ businesses that trust VisionTalk Communication for their
              digital growth.
            </p>
            <button className="bg-white text-purple-700 hover:bg-purple-50 px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all duration-300 hover:scale-105">
              Get Free Consultation →
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;
