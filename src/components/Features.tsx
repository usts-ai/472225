import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🚗',
      title: 'Réservation instantanée',
      description:
        'Réservez votre trajet en quelques secondes. Trouvez un chauffeur disponible près de chez vous.',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    },
    {
      icon: '📍',
      title: 'Géolocalisation en temps réel',
      description:
        'Suivez votre trajet en direct sur une carte interactive. Restez informé de chaque étape.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      icon: '💳',
      title: 'Paiement sécurisé',
      description:
        'Paiement intégré et sécurisé. Payez facilement par carte bancaire ou portefeuille numérique.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    },
    {
      icon: '⭐',
      title: 'Système de notation',
      description:
        'Notez et commentez vos trajets. Aidez la communauté à maintenir un service de qualité.',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
    },
    {
      icon: '🔔',
      title: 'Notifications en temps réel',
      description:
        'Recevez des notifications instantanées pour chaque étape de votre trajet.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    },
    {
      icon: '👥',
      title: 'Communauté de confiance',
      description:
        'Rejoignez une communauté de chauffeurs et passagers vérifiés pour des trajets en toute sécurité.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-32 bg-gradient-to-b from-black to-[#0a0a0a]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#C62828] to-[#FF6F00] bg-clip-text text-transparent">
              innovantes
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Découvrez toutes les fonctionnalités qui font de RideMatch la
            solution de transport idéale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-[#1a1a1a] to-black rounded-2xl overflow-hidden border border-white/10 hover:border-[#C62828]/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute top-4 left-4 text-4xl">{feature.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#C62828]/0 to-[#C62828]/0 group-hover:from-[#C62828]/10 group-hover:to-transparent transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
