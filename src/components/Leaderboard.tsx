import React from 'react';
import { motion } from 'framer-motion';

const Leaderboard: React.FC = () => {
  const leaders = [
    { rank: 1, name: 'Sophie M.', score: 28450, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', badge: '🥇' },
    { rank: 2, name: 'Thomas L.', score: 26780, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', badge: '🥈' },
    { rank: 3, name: 'Emma D.', score: 25120, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', badge: '🥉' },
    { rank: 4, name: 'Lucas B.', score: 23890, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', badge: '' },
    { rank: 5, name: 'Chloé R.', score: 22560, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80', badge: '' },
    { rank: 6, name: 'Antoine P.', score: 21230, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80', badge: '' },
    { rank: 7, name: 'Léa M.', score: 19980, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80', badge: '' },
    { rank: 8, name: 'Maxime C.', score: 18650, avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&q=80', badge: '' },
  ];

  const rewards = [
    { title: 'Badge Explorateur', icon: '🏆', description: 'Débloqué après 5 quêtes' },
    { title: 'Badge Photographe', icon: '📷', description: 'Débloqué après 10 défis photo' },
    { title: 'Badge Champion', icon: '👑', description: 'Top 10 du classement' },
    { title: 'Badge Voyageur', icon: '✈️', description: 'Visité toutes les villes' },
  ];

  return (
    <section
      id="classement"
      className="py-20 sm:py-32 bg-gradient-to-b from-white via-gray-50 to-white"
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
            Classement &{' '}
            <span className="bg-gradient-to-r from-[#FFA500] to-[#FF6B6B] bg-clip-text text-transparent">
              Récompenses
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Compétitionnez avec d'autres aventuriers et débloquez des récompenses exclusives
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="text-4xl">🏅</span>
              Top Aventuriers
            </h3>
            <div className="space-y-4">
              {leaders.map((leader, index) => (
                <motion.div
                  key={leader.rank}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                    leader.rank <= 3
                      ? 'bg-gradient-to-r from-[#FFA500]/10 to-[#FF6B6B]/10 border-2 border-[#FFA500]/30'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] text-white font-bold text-lg">
                    {leader.rank}
                  </div>
                  <img
                    src={leader.avatar}
                    alt={leader.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">
                        {leader.name}
                      </span>
                      {leader.badge && (
                        <span className="text-2xl">{leader.badge}</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600">
                      {leader.score.toLocaleString()} points
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Rang</div>
                    <div className="font-bold text-[#40E0D0]">#{leader.rank}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-6 sm:p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="text-4xl">🎁</span>
              Récompenses disponibles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rewards.map((reward, index) => (
                <motion.div
                  key={reward.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="bg-gradient-to-br from-[#40E0D0]/10 to-[#00BFFF]/10 rounded-xl p-6 border-2 border-[#40E0D0]/20 hover:border-[#40E0D0]/40 transition-all cursor-pointer"
                >
                  <div className="text-5xl mb-3">{reward.icon}</div>
                  <h4 className="font-bold text-gray-900 mb-2">{reward.title}</h4>
                  <p className="text-sm text-gray-600">{reward.description}</p>
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-6 py-4 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow"
            >
              Voir toutes les récompenses
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] rounded-2xl p-8 sm:p-12 text-white shadow-2xl">
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Prêt à relever le défi ?
            </h3>
            <p className="text-lg sm:text-xl mb-8 opacity-90">
              Rejoignez des milliers d'aventuriers et commencez votre quête dès
              aujourd'hui
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#00BFFF] rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Créer mon compte gratuitement
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leaderboard;
