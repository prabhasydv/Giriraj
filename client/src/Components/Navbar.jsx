import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ContactUs from "../Pages/ContactUs";
import { X } from "lucide-react";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/aboutus" },
  { name: "Service", path: "/services" },
  { name: "Exhibition", path: "/exhibitions" },
  { name: "Blog", path: "/blogs" },
  { name: "Projects", path: "/projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const mobileMenuRef = useRef(null);

  // Sticky navbar shadow effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`sticky top-0 z-20 bg-white border-t-2 ${
          isScrolled
            ? "w-full left-0 shadow-md"
            : "rounded-full shadow-lg max-w-7xl mx-auto mt-4"
        } px-6 py-3 transition-all duration-300 flex items-center justify-between`}
      >
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src="https://www.girirajflexipack.com/wp-content/uploads/2024/12/cropped-WhatsApp-Image-2024-12-02-at-11.27.05.png"
            alt="Logo"
            className="h-14 w-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 text-gray-600 font-medium text-lg">
          {menuItems.map(({ name, path }) => (
            <li key={name}>
              <Link to={path} className="hover:text-blue-600 cursor-pointer">
                {name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Contact Button */}
        <button
          onClick={() => setShowForm(true)}
          className="hidden md:inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors duration-300"
        >
          Contact Us →
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex items-center justify-center w-12 h-12 rounded-lg border border-gray-400 text-gray-700 hover:bg-gray-100 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <div className="flex flex-col justify-between w-6 h-6">
              <span className="block h-0.5 bg-gray-700 rounded"></span>
              <span className="block h-0.5 bg-gray-700 rounded"></span>
              <span className="block h-0.5 bg-gray-700 rounded"></span>
            </div>
          )}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            ref={mobileMenuRef}
            className="absolute top-20 left-0 w-full bg-white shadow-lg rounded-lg p-5 md:hidden"
          >
            <ul className="space-y-5 text-gray-600 font-medium text-lg">
              {menuItems.map(({ name, path }) => (
                <li key={name}>
                  <Link
                    to={path}
                    className="block hover:text-blue-600 cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                    {name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setShowForm(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full w-full"
                >
                  Contact Us →
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* ContactUs modal */}
      {showForm && <ContactUs closeModal={() => setShowForm(false)} />}
    </>
  );
}
