'use client';

import { motion } from 'framer-motion';

const GalleryItem = ({ title, category, index }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative overflow-hidden rounded-lg h-64 cursor-pointer group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600"></div>
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white text-xl font-bold">{title}</h3>
        <p className="text-blue-200 text-sm">{category}</p>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  const items = [
    { title: 'Canvas Lover', category: 'Photography' },
    { title: 'Wavy Road', category: 'Adventure' },
    { title: 'Golden Leaves', category: 'Photography' },
    { title: 'Minimal Notions', category: 'Design' },
    { title: 'Bright Winks', category: 'Design' },
    { title: 'Innovative Day', category: 'Photography' },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            कार्यक्रम की कुछ <span className="text-blue-600">झलकियां</span>
          </h2>
          <p className="text-gray-600">हमारे कार्यक्रमों से</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <GalleryItem key={index} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

