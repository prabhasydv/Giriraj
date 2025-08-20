import { useRef } from "react";
import emailjs from "emailjs-com";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaUser,
  FaRegEnvelope,
  FaMobileAlt,
  FaRegEdit,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // from EmailJS dashboard
        "YOUR_TEMPLATE_ID", // from EmailJS dashboard
        form.current,
        "YOUR_PUBLIC_KEY" // from EmailJS dashboard
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          form.current.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          alert("Something went wrong ❌");
        }
      );
  };

  return (
    <section className="py-16 px-6 md:px-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-gray-900">Contact Us</h2>
        <p className="text-gray-500 mt-3">Have questions? We’re here to help you.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left - Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-xl shadow-sm">
            <FaMapMarkerAlt className="text-blue-600 text-xl" />
            <p className="text-gray-700">723 17th Street, Office 478, Mumbai, MH 81566</p>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-xl shadow-sm">
            <FaEnvelope className="text-blue-600 text-xl" />
            <p className="text-gray-700">kiritgoti007@gmail.com</p>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-xl shadow-sm">
            <FaPhone className="text-blue-600 text-xl" />
            <p className="text-gray-700">+91 846 954 7012</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition"><FaFacebookF /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition"><FaTwitter /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition"><FaLinkedinIn /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition"><FaInstagram /></a>
          </div>
        </div>

        {/* Right - Form */}
        <form ref={form} onSubmit={sendEmail} className="bg-gray-50 p-8 rounded-xl shadow-sm space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 focus-within:ring-blue-500">
              <FaUser className="text-gray-400" />
              <input type="text" name="user_name" placeholder="Name" required className="p-3 bg-transparent outline-none flex-1" />
            </div>
            <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 focus-within:ring-blue-500">
              <FaRegEnvelope className="text-gray-400" />
              <input type="email" name="user_email" placeholder="Email Address" required className="p-3 bg-transparent outline-none flex-1" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 focus-within:ring-blue-500">
              <FaMobileAlt className="text-gray-400" />
              <input type="text" name="user_phone" placeholder="Phone" required className="p-3 bg-transparent outline-none flex-1" />
            </div>
            <div className="flex items-center border rounded-lg px-3 bg-white focus-within:ring-2 focus-within:ring-blue-500">
              <FaRegEdit className="text-gray-400" />
              <input type="text" name="subject" placeholder="Subject" required className="p-3 bg-transparent outline-none flex-1" />
            </div>
          </div>
          <textarea name="message" placeholder="How can we help you? Feel free to get in touch!" required className="border p-4 rounded-lg w-full h-32 resize-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <label className="flex items-center gap-2 text-gray-600 text-sm">
            <input type="checkbox" className="accent-blue-600" required />
            I agree that my data is collected and stored
          </label>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition">
            Get In Touch
          </button>
        </form>
      </div>

      {/* Google Map */}
      <div className="mt-14 rounded-xl overflow-hidden shadow-md border border-gray-200">
        <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!..." width="100%" height="280" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
      </div>
    </section>
  );
}
