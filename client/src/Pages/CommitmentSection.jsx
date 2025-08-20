import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function CommitmentSection() {
  return (
    <section className="py-5 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left side - Images */}
        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            "https://www.girirajflexipack.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-24-at-4.13.50-PM-767x1024.jpeg",
            "https://www.girirajflexipack.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-24-at-4.13.46-PM-742x1024.jpeg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjnnOTtme78NmxNtbzhC9--8lfdStRcWFeWyhy2rOX__bzxUbxqAbW1xeL6hSyErR7M90&usqp=CAU",
            "https://5.imimg.com/data5/SELLER/Default/2023/3/292762614/RD/PV/AL/42047815/digital-pouch-printing-without-cylinder-pouch-printing-500x500.png",
          ].map((src, index) => (
            <motion.img
              key={index}
              src={src}
              alt={`Logistics ${index + 1}`}
              className="rounded-xl object-cover w-full h-full shadow-md hover:scale-105 transition-transform duration-300"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.div>

        {/* Right side - Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            Why We Are
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-snug">
            Our Commitment: Reliable And Efficient Logistics
          </h2>
          <p className="text-gray-600 mt-4">
            With years of industry experience and a commitment to innovation, we have
            become leaders in providing comprehensive, reliable, and efficient logistics
            solutions. Our dedicated team of experts works tirelessly to ensure.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            {[
              "Experts in Logistics Management",
              "Leaders in Global Logistics",
              "Transforming Transport & Logistics",
              "Driving Logistics Success",
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <CheckCircle className="text-blue-500" size={20} />
                <span className="font-semibold">{item}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-gray-50 border-l-4 border-blue-500 mt-6 p-4 rounded-md shadow-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600">
              We are driving success and creating opportunities for growth. Discover
              difference with a logistics partner that is truly invested in your success.
            </p>
          </motion.div>

          <motion.button
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Transpires
            <span className="text-xl">➜</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
