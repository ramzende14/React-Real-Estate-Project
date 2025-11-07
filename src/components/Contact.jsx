import React, { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields before submitting!");
      setResult("");
      return;
    }

    // Send data to Web3Forms API
    const form = new FormData();
    form.append("access_key", "2b7c5d56-229f-42ea-a04f-b0331df0d494");
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("message", formData.message);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: form,
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message Sent Successfully!");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setResult(""), 4000);
    } else {
      setResult("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="text-center py-20 px-6 md:px-20 lg:px-32 bg-gray-50"
      id="Contact"
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          With Us
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Ready to Make a Move? Let’s Build Your Future Together
      </p>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg text-left"
      >
        {/* Name */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Your Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@email.com"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows="4"
            className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Send Message
        </button>

        {/* Result Message */}
        {result && (
          <p
            className={`text-center mt-4 font-medium ${
              result.includes("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {result}
          </p>
        )}
      </form>

      {/* Contact Info */}
      
    </div>
  );
};

export default Contact;