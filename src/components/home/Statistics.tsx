'use client';

import { motion } from 'framer-motion';

const StatCard = ({ number, label, icon, color }: any) => {
  const colorClasses = {
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    pink: 'bg-pink-100 text-pink-600',
    cyan: 'bg-cyan-100 text-cyan-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-lg shadow-md border-b-4 border-blue-600 p-8 text-center"
    >
      <div className={`${colorClasses[color as keyof typeof colorClasses]} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{number}</h3>
      <p className="text-gray-600 font-medium">{label}</p>
    </motion.div>
  );
};

const Statistics = () => {
  const stats = [
    { number: '609', label: 'कुल सदस्य', icon: '👥', color: 'yellow' },
    { number: '1890+', label: 'समस्याएं हल की गई', icon: '❤️', color: 'green' },
    { number: '250K', label: 'पूर्ण कार्यक्रम', icon: '💧', color: 'pink' },
    { number: '786+', label: 'पुरस्कार विजेता', icon: '🌙', color: 'cyan' },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;

