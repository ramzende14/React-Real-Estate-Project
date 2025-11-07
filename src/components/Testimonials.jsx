import React, { useEffect, useState } from "react";
import { assets, testimonialsData } from "../assets/assets/assets";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Go to next testimonial
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  // ✅ Go to previous testimonial
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  // ✅ Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="container mx-auto py-10 px-6 md:px-20 lg:px-32 w-full overflow-hidden"
      id="Testimonials"
    >
      {/* Title Section */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Testimonials
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Real Stories from Those Who Found Home with Us
      </p>

      {/* Slider Buttons */}
      <div className="flex justify-end items-center mb-6">
        <button
          onClick={prevTestimonial}
          className="p-3 bg-gray-200 rounded mr-2 hover:bg-gray-300 transition"
          aria-label="Previous"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={nextTestimonial}
          className="p-3 bg-gray-200 rounded hover:bg-gray-300 transition"
          aria-label="Next"
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* Testimonial Slider */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="min-w-full flex justify-center px-6"
            >
              <div className="max-w-[340px] border shadow-lg rounded-2xl px-8 py-12 text-center bg-white">
                <img
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-blue-200"
                  src={testimonial.image}
                  alt={testimonial.alt}
                />
                <h2 className="text-xl text-gray-700 font-medium">
                  {testimonial.name}
                </h2>
                <p className="text-gray-500 mb-4 text-sm">{testimonial.title}</p>

                <div className="flex justify-center gap-1 text-red-500 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, starIdx) => (
                    <img key={starIdx} src={assets.star_icon} alt="star" />
                  ))}
                </div>

                <p className="text-gray-600 italic leading-relaxed">
                  “{testimonial.text}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔵 Dot Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonialsData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-blue-500" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
