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
    <div className="bg-white font-sans antialiased overflow-x-hidden">
      {/* HERO */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')] bg-cover bg-center py-16 md:py-24 text-center px-4">
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-gray-300 text-sm">Home &gt; Our Services</p>
          <h1 className="text-3xl md:text-5xl font-bold text-white mt-2">
            Our Services
          </h1>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {benefits.map((item, idx) => (
              <div key={idx} className="text-white">
                <div className="text-2xl md:text-4xl font-bold">
                  {item.stat}
                </div>
                <div className="text-purple-200 text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 bg-purple-100 rounded-full text-purple-700 text-sm font-semibold mb-4">
            Why Choose Us
          </div>

          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Your Business Needs These Services?
          </h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto rounded-full mb-8"></div>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            We combine web development, SEO, email marketing, display ads and
            affiliate strategies to build a complete growth system that
            generates leads and revenue.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-12 md:py-20 px-4 bg-purple-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
              What Service We Offer
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-purple-100 group hover:-translate-y-1"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition">
                  {service.icon}
                </div>

                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm mb-4">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.features.map((f, i) => (
                    <span
                      key={i}
                      className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <img
                src="https://accelario.com/wp-content/themes/accelario/assets/img/bg-expert.png"
                className="rounded-2xl shadow-xl w-full h-auto"
                alt="about"
              />
            </div>

            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
                We Are The Best Digital Marketing Partner
              </h2>

              <p className="text-gray-600">
                We help businesses generate leads, increase conversions, and
                scale using smart digital strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 bg-gradient-to-r from-purple-600 to-purple-800 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Grow Your Business?
        </h2>

        <button className="bg-white text-purple-700 px-6 py-3 rounded-xl font-bold hover:scale-105 transition">
          Get Free Consultation →
        </button>
      </section>
    </div>
  );
};

export default Services;
