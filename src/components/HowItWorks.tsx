import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Inscrivez-vous',
      description:
        'Créez votre compte en quelques minutes. Choisissez votre profil : passager ou chauffeur.',
      icon: '📱',
    },
    {
      number: '2',
      title: 'Demandez un trajet',
      description:
        'Indiquez votre point de départ et votre destination. Le système trouve le chauffeur idéal.',
      icon: '🗺️',
    },
    {
      number: '3',
      title: 'Confirmez votre course',
      description:
        'Recevez les détails du trajet et confirmez votre réservation en un clic.',
      icon: '✅',
    },
    {
      number: '4',
      title: 'Voyagez en toute sécurité',
      description:
        'Suivez votre trajet en temps réel et communiquez avec votre chauffeur.',
      icon: '🚀',
    },
    {
      number: '5',
      title: 'Payez et évaluez',
      description:
        'Paiement automatique et sécurisé. Partagez votre expérience avec la communauté.',
      icon: '💬',
    },
  ];

  return (
    <section
      id="comment-ca-marche"
      className="py-20 sm:py-32 bg-gradient-to-b from-[#0a0a0a] to-black relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Comment ça{' '}
            <span className="bg-gradient-to-r from-[#C62828] to-[#FF6F00] bg-clip-text text-transparent">
              marche
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Un processus simple et intuitif pour vos trajets quotidiens
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#C62828] to-[#0D47A1] transform -translate-x-1/2" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      className="bg-gradient-to-br from-[#C62828] to-[#0D47A1] rounded-2xl p-8 border border-white/10 shadow-2xl"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                          {step.icon}
                        </div>
                        <div className="text-6xl font-bold text-white/20">
                          {step.number}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  <div className="hidden md:block w-12 h-12 bg-[#C62828] rounded-full border-4 border-black relative z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
