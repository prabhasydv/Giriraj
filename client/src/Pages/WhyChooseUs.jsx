import React from 'react';
import { 
  FiMonitor, FiLayers, FiHeadphones, FiTrendingUp,
  FiTarget, FiDollarSign, FiShield, FiZap 
} from 'react-icons/fi';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FiMonitor className="w-8 h-8" />,
      title: "Modern Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. JustFreeSlide.com"
    },
    {
      icon: <FiLayers className="w-8 h-8" />,
      title: "Creative Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. JustFreeSlide.com"
    },
    {
      icon: <FiHeadphones className="w-8 h-8" />,
      title: "24X7 User Support",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. JustFreeSlide.com"
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: "Business Growth",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. JustFreeSlide.com"
    }
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">Why Choose Us</h1>
        <p className="text-lg text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis, tempora?
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-8"></div>

      {/* Mobile Slider (visible only on small screens) */}
      <div className="md:hidden">
        <Slider {...sliderSettings}>
          {features.map((feature, index) => (
            <div key={index} className="px-2">
              <FeatureCard 
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Desktop Grid (hidden on mobile) */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <FeatureCard 
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 my-8"></div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full mx-2">
      <div className="text-indigo-600 mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-xl text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default WhyChooseUs;