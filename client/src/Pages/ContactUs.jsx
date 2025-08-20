// src/Pages/ContactUs.jsx
import React, { useRef, useState, useEffect } from "react";
import { X, Send } from "lucide-react";

const ContactUs = ({ closeModal }) => {
  const overlayRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeModal]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center px-4 py-10"
      onClick={closeModal}
    >
      <div
        className="relative bg-white rounded-3xl flex flex-col md:flex-row w-full max-w-5xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full w-9 h-9 flex items-center justify-center shadow-md"
        >
          <X size={20} />
        </button>

        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-gray-50">
          <h2 className="text-4xl font-bold mb-2 text-gray-800">
            Get in <span className="text-blue-600">Touch</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Have questions or feedback? Fill out the form and our team will get
            back to you shortly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Name *"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email *"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Phone number *"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <select
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">How did you find us?</option>
              <option>Google</option>
              <option>Friend</option>
              <option>Social Media</option>
            </select>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your Message *"
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              <Send size={18} /> SEND
            </button>
          </form>

          {/* Contact Info in Single Line */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm whitespace-nowrap">
            <div>📞 <span className="text-blue-600">03 5432 1234</span></div>
            <div>📠 <span className="text-blue-600">03 5432 1234</span></div>
            <div>
              ✉️{" "}
              <a href="mailto:info@maicc.com.au" className="text-blue-600">
                info@maicc.com.au
              </a>
            </div>
          </div>
        </div>

        {/* Right Side - Shorter Map */}
        <div className="w-full md:w-1/2 p-4 flex items-center">
          <iframe
            title="Map"
            src="https://maps.google.com/maps?q=Kebon%20Kacang&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-64 rounded-xl border border-gray-300"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
