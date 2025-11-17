import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Énigmes géolocalisées',
      description:
        'Résolvez des énigmes passionnantes basées sur votre localisation exacte. Chaque quête vous emmène à la découverte de lieux emblématiques de la région PACA.',
      icon: '🗺️',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      color: 'from-[#40E0D0] to-[#00BFFF]',
    },
    {
      title: 'Défis photo/vidéo',
      description:
        'Capturez des moments uniques et partagez votre créativité à travers des défis photo et vidéo. Gagnez des points et montez dans le classement.',
      icon: '📸',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
      color: 'from-[#FFA500] to-[#FF6B6B]',
    },
    {
      title: 'Événements intégrés',
      description:
        "Participez à des événements exclusifs en lien avec vos quêtes. Réservez vos tickets directement depuis l'application et vivez des expériences inoubliables.",
      icon: '🎫',
      image: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?w=800&q=80',
      color: 'from-[#00BFFF] to-[#40E0D0]',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent">
              principales
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Une expérience immersive qui combine exploration, créativité et
            compétition amicale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                <div className="absolute top-4 right-4 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl shadow-lg">
                  {feature.icon}
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-6 text-[#40E0D0] font-semibold flex items-center gap-2 group-hover:text-[#00BFFF] transition-colors"
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
