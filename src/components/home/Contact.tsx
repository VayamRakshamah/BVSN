'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    // API call will go here
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">संपर्क में रहें</h2>
            <p className="text-gray-600 text-lg mb-8">
              अगर आप वैश्य समाज से हैं और एक ऐसे समुदाय का हिस्सा बनना चाहते हैं जहाँ आपकी क्षमताओं को उचित मंच मिले, तो हमसे जुड़ें।
            </p>

            {/* Address */}
            <div className="mb-6">
              <div className="flex items-start space-x-4">
                <span className="text-2xl">📍</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">पता</h4>
                  <p className="text-gray-600">गांधी नगर नागपुर</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-6">
              <div className="flex items-start space-x-4">
                <span className="text-2xl">📞</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">फोन</h4>
                  <a href="tel:+919028477013" className="text-blue-600 hover:text-blue-700">
                    (+91) 9028477013
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="flex items-start space-x-4">
                <span className="text-2xl">📧</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">ईमेल</h4>
                  <a href="mailto:vaishyasamaj4u@gmail.com" className="text-blue-600 hover:text-blue-700">
                    vaishyasamaj4u@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-2">नाम</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="आपका नाम"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">ईमेल</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="आपकी ईमेल"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">फोन</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="आपका फोन नंबर"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">संदेश</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                placeholder="आपका संदेश"
                required
              ></textarea>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              भेजें
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

