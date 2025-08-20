import React, { useState } from 'react';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import { motion } from 'framer-motion';

const HealthAwareness = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-20 px-6">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white bg-opacity-5"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * 100 - 50],
              x: [0, Math.random() * 100 - 50],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content - Removed viewport once */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Don't let disease or ill health <span className="text-blue-300">sneak up</span> on you.
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-90 font-light">
              Get the latest and highly specific medical information from over 155,000 medically verified, compliant medical journals
            </p>
            <motion.button
              className="bg-white text-blue-900 hover:text-indigo-900 font-semibold py-4 px-10 rounded-full flex items-center gap-3 transition-all duration-300 group shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Try Health's Today</span>
              <motion.span
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <FaArrowRight className="transition-transform duration-300 group-hover:rotate-45" />
              </motion.span>
            </motion.button>
          </motion.div>

          {/* Video Container - Removed viewport once */}
          <motion.div 
            className="lg:w-1/2 w-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
              <div className="aspect-w-16 aspect-h-9 bg-black/20" style={{ height: '350px' }}>
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/C7R4nji3mw4?rel=0&modestbranding=1"
                  title="Health Awareness Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-2xl absolute inset-0 w-full h-full"
                />
              </div>
              
              {/* <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  opacity: isHovered ? 1 : 0.7,
                  scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-20 h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-sm">
                  <FaPlay className="text-blue-900 text-2xl ml-1" />
                </div>
              </motion.div> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HealthAwareness;