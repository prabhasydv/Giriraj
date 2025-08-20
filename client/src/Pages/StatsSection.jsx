import { useEffect, useRef, useState } from 'react';

export default function StatsSection() {
  const stats = [
    { value: 16, suffix: "y", label: "Experience" },
    { value: 250, suffix: "+", label: "Merchant Partners" },
    { value: 18, suffix: "+", label: "Years Experience" },
    { value: 1020, suffix: "+", label: "Worldwide Clients" },
  ];

  const logos = [
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/14.jpg",
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/15.jpg",
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/1-2.jpg",
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/7-1.jpg",
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/18-1.jpg",
    "https://www.girirajflexipack.com/wp-content/uploads/2024/11/6.jpg",
  ];

  const [countedValues, setCountedValues] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            stats.forEach((stat, index) => {
              const duration = 2000; // 2 seconds
              const startTime = Date.now();
              const startValue = 0;
              const endValue = stat.value;
              
              const animate = () => {
                const now = Date.now();
                const progress = Math.min((now - startTime) / duration, 1);
                const currentValue = Math.floor(progress * (endValue - startValue) + startValue);
                
                setCountedValues(prev => {
                  const newValues = [...prev];
                  newValues[index] = currentValue;
                  return newValues;
                });
                
                if (progress < 1) {
                  requestAnimationFrame(animate);
                }
              };
              
              animate();
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-10 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-indigo-300"
            
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Stats */}
        <div className="backdrop-blur-xl bg-white/60 shadow-xl rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-8 py-12 px-6 md:px-8 lg:px-12 transform transition-all hover:scale-[1.01] duration-500">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="relative inline-block">
                <h3 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {countedValues[index]}
                  <span className="text-indigo-400">{stat.suffix}</span>
                </h3>
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-purple-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </div>
              <p className="text-gray-600 mt-3 text-lg font-medium uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="relative my-16">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-white text-gray-500 text-sm font-medium rounded-full border border-gray-200">
              TRUSTED BY INDUSTRY LEADERS
            </span>
          </div>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 px-4">
          {logos.map((logo, index) => (
            <div 
              key={index} 
              className="relative group transition-all duration-300 hover:scale-110"
            >
              <img
                src={logo}
                alt="Partner Logo"
                className="h-8 md:h-10 opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}