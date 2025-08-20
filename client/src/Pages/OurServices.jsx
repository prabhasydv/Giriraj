import React from 'react';

export const OurServices = () => {
  const services = [
    {
      title: "Design Services",
      description: "Our creative team delivers stunning visual solutions tailored to your brand identity. From logos to complete brand systems, we craft designs that communicate your message effectively.",
      features: [
        "Logo & Brand Identity",
        "Print & Digital Design",
        "UI/UX Design",
        "Packaging Design",
        "Marketing Materials"
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Printing Solutions",
      description: "High-quality printing services with attention to detail. We use premium materials and cutting-edge technology to bring your designs to life on various mediums.",
      features: [
        "Offset & Digital Printing",
        "Large Format Printing",
        "Business Cards & Stationery",
        "Brochures & Catalogs",
        "Premium Finishing Options"
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
      ),
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Quality Assurance",
      description: "Our rigorous quality control process ensures every product meets the highest standards before reaching your hands. We stand behind the excellence of our work.",
      features: [
        "Material Inspection",
        "Color Accuracy Checks",
        "Pre-Press Proofing",
        "Final Product Review",
        "Customer Satisfaction Guarantee"
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our <span className="text-indigo-600">Services</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We deliver exceptional solutions tailored to your needs with creativity, precision, and unmatched quality.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className={`p-6 ${service.color} flex justify-center`}>
              {service.icon}
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h2>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`mt-6 px-6 py-2 rounded-lg font-medium ${service.color.replace('100', '500').replace('text-', 'bg-')} text-white hover:opacity-90 transition-opacity`}>
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Process Section */}
      <div className="max-w-7xl mx-auto mt-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our <span className="text-indigo-600">Process</span></h2>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 transform -translate-y-1/2"></div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consultation", desc: "Understanding your needs and objectives" },
              { step: "2", title: "Design", desc: "Creating concepts and visual solutions" },
              { step: "3", title: "Production", desc: "Executing with precision and care" },
              { step: "4", title: "Delivery", desc: "Ensuring complete satisfaction" }
            ].map((item, index) => (
              <div key={index} className="relative bg-white p-6 rounded-lg shadow-md text-center z-10">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto mt-20 bg-indigo-600 rounded-xl p-8 md:p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to elevate your project?</h2>
        <p className="text-xl mb-8 opacity-90">
          Let's discuss how we can bring your vision to life with our comprehensive services.
        </p>
        <button className="bg-white text-indigo-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300">
          Get a Free Quote
        </button>
      </div>
    </div>
  );
};