import React from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sophie Martin',
      role: 'Passagère',
      rating: 5,
      comment:
        'RideMatch a transformé mes déplacements quotidiens. Service rapide, chauffeurs professionnels et toujours à l\'heure !',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80',
    },
    {
      name: 'Thomas Dubois',
      role: 'Chauffeur',
      rating: 5,
      comment:
        'Une plateforme intuitive qui me permet de gérer mes courses efficacement. Les passagers sont respectueux et les paiements sont instantanés.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
    },
    {
      name: 'Marie Leclerc',
      role: 'Passagère',
      rating: 5,
      comment:
        'Je recommande vivement RideMatch ! L\'application est facile à utiliser et je me sens en sécurité à chaque trajet.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
    },
    {
      name: 'Pierre Bernard',
      role: 'Chauffeur',
      rating: 5,
      comment:
        'Excellente expérience avec RideMatch. Le système de notation est équitable et la communauté est vraiment sympa.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80',
    },
  ];

  return (
    <section
      id="temoignages"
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
            Ce que disent nos{' '}
            <span className="bg-gradient-to-r from-[#C62828] to-[#FF6F00] bg-clip-text text-transparent">
              utilisateurs
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Rejoignez des milliers d'utilisateurs satisfaits
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-[#1a1a1a] to-black rounded-2xl p-8 border border-white/10 hover:border-[#C62828]/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#C62828]"
                />
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-white/60">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-white/80 leading-relaxed italic">
                "{testimonial.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
