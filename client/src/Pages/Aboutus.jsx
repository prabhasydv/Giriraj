import React from 'react';
import HealthAwareness from './HealthAwareness';

const Aboutus = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-600 opacity-10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
             <span className="text-indigo-600">About us</span> 
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Giriraj Flexipack is a manufacturing and supplying pioneer of innovative and flexible packaging solutions across India.
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            We manufacture all types of high performance packaging materials to meet the needs of various industries while maintaining an unwavering commitment to quality and customer satisfaction. Our solutions protect and preserve products while minimizing environmental impact.
          </p>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Our <span className="text-indigo-600">Journey</span>
            </h2>
            <p className="text-lg text-gray-600">
              Giriraj Flexipack started with an aim to change the packaging industry, and has grown into a brand that speaks volumes about quality and innovation.
            </p>
            <p className="text-lg text-gray-600">
              The journey we have undertaken has been one of ever-expanding horizons, technological developments, and continuing efforts to provide sustainable packaging solutions that contribute to global sustainability goals.
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://www.girirajflexipack.com/wp-content/uploads/2024/10/Final-web-1024x614.webp" 
              alt="Giriraj Flexipack facility" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl leading-relaxed">
                To provide the best quality Flexible Packaging solutions that will protect & preserve products while having minimum impact on the environment. Built on integrity, innovation, and sustainability, we strive to exceed client expectations in an environmentally sound manner.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Core Values</h2>
              <ul className="space-y-4">
                {[
                  { icon: "♻️", title: "Sustainability", desc: "Eco-friendly solutions that reduce environmental impact" },
                  { icon: "✨", title: "Innovation", desc: "Continuous improvement through technological advancement" },
                  { icon: "🏆", title: "Quality", desc: "International standards in every product we manufacture" },
                  { icon: "🤝", title: "Integrity", desc: "Ethical business practices and transparency" },
                ].map((value, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-2xl mr-4">{value.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{value.title}</h3>
                      <p className="text-indigo-100">{value.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">What We <span className="text-indigo-600">Offer</span></h2>
          <p className="text-xl text-gray-600 mt-4">Comprehensive packaging solutions tailored to your needs</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "Custom Packaging Solutions", 
              desc: "Designed to client specifications using premium materials that protect products from water, oxygen, and light while increasing shelf life.",
              icon: "📦"
            },
            { 
              title: "Sustainable Alternatives", 
              desc: "Eco-friendly packaging solutions to minimize your carbon footprint and meet sustainability goals.",
              icon: "🌿"
            },
            { 
              title: "High-Performance Materials", 
              desc: "Advanced materials engineered for durability, product protection, and visual appeal.",
              icon: "🛡️"
            }
          ].map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose <span className="text-indigo-600">Giriraj Flexipack</span></h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Quality Assurance", 
                desc: "Extremely strict quality control processes ensuring products meet international standards.",
                icon: "🔍"
              },
              { 
                title: "Modern Machinery", 
                desc: "State-of-the-art technology delivering contemporary packaging solutions.",
                icon: "⚙️"
              },
              { 
                title: "Customer Support", 
                desc: "A passionate team providing tailored service and quick responses to all inquiries.",
                icon: "👥"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <HealthAwareness />


      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6">Connect With Us</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us showcase how our flexible packaging solutions can add value to your business.
          </p>
          <button className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition-colors duration-300">
            Contact Our Team
          </button>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;