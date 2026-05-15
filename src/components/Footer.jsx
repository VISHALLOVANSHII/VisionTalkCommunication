import React from "react";
import logo from "/src/images/logo.png";
import { Link } from "react-router-dom";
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
              <Link to="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/facebook.svg"
                  className="w-5 h-5"
                />
              </Link>
              <Link to="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/twitter.svg"
                  className="w-5 h-5"
                />
              </Link>
              <Link to="#" className="text-gray-400 hover:text-white">
                <img
                  src="https://landinggo.com/assets/img/stock/login/linkedin.svg"
                  className="w-5 h-5"
                />
              </Link>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              <li>
                <Link to="" className="text-gray-300 hover:text-white text-sm">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="" className="text-gray-300 hover:text-white text-sm">
                  Search Engine Optimization (SEO)
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Email Marketing
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Display Advertising
                </Link>
              </li>
              <li>
                <Link to="" className="text-gray-300 hover:text-white text-sm">
                  Affiliate Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-white text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-white text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="" className="text-gray-300 hover:text-white text-sm">
                  Terms & Conditions
                </Link>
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
              <p>📧info@visiontalkcommunication.com</p>

              <p>📞 +91 7225062177</p>
              <p>📞 +91 9795798728</p>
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
            <Link to="" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
