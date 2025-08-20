import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-800 text-white w-full">
      {/* Top Call-to-Action */}
      <div className="text-center py-8 px-4 md:py-12 md:px-6">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">
          Join Us Today And Let Us Help You To Grow Your Business.
        </h2>
        <button className="bg-white text-blue-800 font-semibold px-4 py-2 md:px-6 md:py-2 rounded-full hover:bg-gray-200 transition">
          Get Started →
        </button>
      </div>

      {/* Main Footer Section */}
      <div className="bg-white text-gray-800 rounded-t-lg max-w-7xl mx-auto p-6 md:p-12 shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="https://www.girirajflexipack.com/wp-content/uploads/2024/12/cropped-WhatsApp-Image-2024-12-02-at-11.27.05.png"
                alt="Cargon Logo"
                className="w-20 h-auto"
              />
            </div>
            <p className="text-sm mb-4 md:mb-6">
              Our global reach, combined with local expertise, ensures that your
              goods are transported safely, on time.
            </p>
            <div className="flex space-x-3">
              {[Instagram, Facebook, Linkedin, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="bg-gray-200 text-blue-600 p-2 rounded-full hover:bg-blue-100"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-3 md:mb-4">Quick Links</h4>
            <ul className="space-y-1 md:space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-600">Home</a></li>
              <li><a href="/services" className="hover:text-blue-600">Service</a></li>
              <li><a href="/aboutus" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Latest News</a></li>
              <li><a href="/contactus" className="hover:text-blue-600">Contact Us</a></li>
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h4 className="font-bold mb-3 md:mb-4">Other Links</h4>
            <ul className="space-y-1 md:space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">Maintenance</a></li>
              <li><a href="#" className="hover:text-blue-600">Our Team</a></li>
              <li><a href="#" className="hover:text-blue-600">Reviews & Awards</a></li>
              <li><a href="#" className="hover:text-blue-600">Personal</a></li>
              <li><a href="#" className="hover:text-blue-600">Certifications</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-3 md:mb-4">Newsletter</h4>
            <p className="text-sm mb-3 md:mb-4">
              Subscribe & receive our latest news & articles
            </p>
            <input
              type="email"
              placeholder="Email Address.."
              className="w-full px-4 py-2 rounded-full bg-gray-100 text-sm mb-3 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-full font-semibold">
              Subscribe Now →
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-6 md:mt-8 pt-4 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm text-gray-500">
          <p className="text-center md:text-left">
            ©2024 Giriraj Flexipack. All Rights Reserved
          </p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-blue-600">Terms & Conditions</a>
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
