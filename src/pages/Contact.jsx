import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* HEADER */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')] bg-cover bg-center py-24 text-center">
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10">
          <p className="text-gray-300 text-sm">Home &gt; Contact Us</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Contact Us
          </h1>
        </div>
      </section>

      {/* CONTACT + FORM */}
      <section className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-8 -mt-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT */}
          <div>
            <p className="text-purple-600 text-sm font-semibold mb-2">
              Contact Us
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Don’t Hesitate To Contact Our Team Member
            </h2>

            <p className="text-gray-500 text-sm mb-4">
              We are available 24/7 to help you with your queries.
            </p>

            <p className="text-gray-700 text-sm mb-2">
              info@visiontalkcommunication.com
            </p>

            <p className="text-gray-500 text-sm mb-2">
              Vikram Venue, Behind Sayaji Hotel, Indore (M.P.)
            </p>

            <p className="text-purple-600 font-semibold text-sm">
              +91 9795798728
            </p>

            {/* Direction Button */}
            <a
              href="https://www.google.com/maps?q=22.7536,75.8932"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-purple-600 text-white px-5 py-2 rounded text-sm hover:bg-purple-700"
            >
              Get Directions
            </a>
          </div>

          {/* RIGHT FORM */}
          <form className="space-y-4">
            <h3 className="font-semibold text-gray-700">Send Us Message</h3>

            <div className="grid grid-cols-2 gap-4">
              <input
                className="border p-2 rounded text-sm outline-none focus:border-purple-500"
                placeholder="Full Name"
              />

              <input
                className="border p-2 rounded text-sm outline-none focus:border-purple-500"
                placeholder="Phone"
              />
            </div>

            <input
              className="w-full border p-2 rounded text-sm outline-none focus:border-purple-500"
              placeholder="Your Email"
            />

            <textarea
              className="w-full border p-2 rounded text-sm h-24 outline-none focus:border-purple-500"
              placeholder="Comment"
            ></textarea>

            <button className="bg-purple-600 text-white px-6 py-2 rounded text-sm hover:bg-purple-700">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <section className="mt-10">
        <iframe
          src="https://www.google.com/maps?q=22.7539,75.8935&hl=en&z=18&output=embed"
          className="w-full h-[400px] border-0"
          loading="lazy"
          title="Vikram Venue Indore Map"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
