import React from "react";

const categories = [
  {
    title: "Credit Score Improvement",
    img: "https://kissht-strapi-cms-s3-images-bucket.s3.ap-south-1.amazonaws.com/Credit_Score_Range_adc450299c.jpg",
  },
  {
    title: "Debt Relief",
    img: "https://img.icons8.com/color/96/money-bag.png",
  },
  {
    title: "Personal Loan",
    img: "https://img.icons8.com/color/96/loan.png",
  },
  {
    title: "Health Insurance",
    img: "https://img.icons8.com/color/96/health-book.png",
  },
  {
    title: "Life Insurance",
    img: "https://bhartiaxa.com/sites/default/files/2022-01/19.png",
  },
  {
    title: "Weight Loss",
    img: "https://img.icons8.com/color/96/scale.png",
  },
  {
    title: "Online Banking",
    img: "https://www.opploans.com/wp-content/uploads/online-banking.jpg",
  },
  {
    title: "Pet Insurance",
    img: "https://img.icons8.com/color/96/dog.png",
  },
];

const AffiliateCategories = () => {
  return (
    <section className="bg-gray-100 mt-16 py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Affiliate Categories
        </h2>

        <p className="text-gray-600 mb-10">
          We promote high-converting USA affiliate offers across multiple
          industries.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center justify-center text-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-16 h-16 object-contain mb-4"
              />

              <h3 className="text-sm font-semibold text-gray-800">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AffiliateCategories;
