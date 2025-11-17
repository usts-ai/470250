import React from 'react';
import { motion } from 'framer-motion';

const Cities: React.FC = () => {
  const cities = [
    {
      name: 'Marseille',
      description: 'La cité phocéenne et ses calanques légendaires',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      quests: 12,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Aix-en-Provence',
      description: "L'élégance provençale et ses fontaines",
      image: 'https://images.unsplash.com/photo-1590736969955-71c91a0e724a?w=800&q=80',
      quests: 8,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Toulon',
      description: 'Le port militaire et la rade magnifique',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      quests: 10,
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Avignon',
      description: 'La cité des papes et son palais historique',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
      quests: 9,
      color: 'from-green-500 to-teal-500',
    },
    {
      name: 'Nice',
      description: "La capitale de la Côte d'Azur et sa promenade",
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      quests: 11,
      color: 'from-cyan-500 to-blue-500',
    },
  ];

  return (
    <section
      id="villes"
      className="py-20 sm:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0]/5 to-[#00BFFF]/5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Explorez les{' '}
            <span className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent">
              villes
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Cinq destinations emblématiques de la région PACA vous attendent
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${city.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {city.name}
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base">
                    {city.description}
                  </p>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                  <span className="text-gray-900 font-bold text-sm">
                    {city.quests} quêtes
                  </span>
                </div>
              </div>
              <div className="p-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 bg-gradient-to-r ${city.color} text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow`}
                >
                  Découvrir les quêtes
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cities;
