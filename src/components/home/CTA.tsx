'use client';

import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section
      className="py-16 md:py-24 bg-cover bg-center relative"
      style={{
        backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.7), rgba(37, 99, 235, 0.7))',
      }}
    >
      <div className="absolute inset-0 bg-blue-600 opacity-50"></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white"
        >
          <h3 className="text-sm font-bold mb-3 text-blue-100 uppercase">
            भारतीय वैश्य समाज नागपुर
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            भारतीय वैश्य समाज नागपुर का हिस्सा बनें और हमारे साथ अपने समाज को और सशक्त बनाएं।
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-blue-100">
            ताज़ा जानकारियाँ, समृद्ध परंपराएँ और सामुदायिक समर्थन पाने के लिए हमारा ऐप अभी
            डाउनलोड करें। जुड़ें और समाज के साथ कदम से कदम मिलाएँ!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-400 text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition-colors"
          >
            अभी डाउनलोड करें
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

