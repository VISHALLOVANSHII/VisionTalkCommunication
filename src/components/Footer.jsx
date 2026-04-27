import React from "react";
import logo from "/src/images/logo.png";
const Footer = () => {
  return (
    <section className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* COMPANY INFO */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">VisionTalk Communication</h2>

            <p className="text-gray-300 text-sm leading-relaxed">
              We help businesses grow through Web Development, SEO, Email
              Marketing, Display Ads & Affiliate Marketing — all under one roof.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/facebook.svg"
                  className="w-5 h-5"
                />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/twitter.svg"
                  className="w-5 h-5"
                />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/linkedin.svg"
                  className="w-5 h-5"
                />
              </a>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Web Development
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Search Engine Optimization (SEO)
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Email Marketing
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Display Advertising
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Affiliate Marketing
                </a>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white text-sm">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <img
              src={logo} // 👈 yaha apna logo path dalo
              alt="VisionTalk Communication"
              className="h-12 mb-4"
            />

            {/* <p className="text-gray-300 text-sm leading-relaxed">
              VisionTalk Communication is your trusted digital partner helping
              businesses grow through Web Development, SEO, Email Marketing,
              Display Ads & Affiliate Marketing.
            </p> */}

            {/* Optional Contact Info */}
            <div className="mt-4 text-sm text-gray-400">
              <p>📧 info@visiontalk.com</p>
              <p>📞 +91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 VisionTalk Communication.com || All rights reserved.
          </p>

          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
