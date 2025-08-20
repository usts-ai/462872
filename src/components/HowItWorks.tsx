import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Créez votre projet',
      description: 'Décrivez votre besoin, votre budget et vos délais pour trouver les prestataires les plus adaptés.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      number: '02',
      title: 'Recevez des offres',
      description: 'Les prestataires qualifiés consultent votre projet et vous envoient leurs propositions détaillées.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      number: '03',
      title: 'Sélectionnez le meilleur',
      description: 'Comparez les offres, discutez avec les prestataires et choisissez celui qui vous convient le mieux.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      number: '04',
      title: 'Suivez votre projet',
      description: 'Restez informé de l'avancement de vos travaux et communiquez en temps réel avec votre prestataire.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    }
  ];

  return (
    <section id="comment-ca-marche" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-[#4A90E2]/20 text-[#4A90E2] rounded-full text-sm font-medium mb-3">
            Comment ça marche
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#355E3B] mb-4">
            Simplifiez vos projets de construction
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            En quelques étapes simples, trouvez le prestataire idéal et concrétisez vos projets rapidement et en toute confiance.
          </p>
        </motion.div>

        <div className="relative">
          {/* Ligne de connexion */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#D2B48C] to-[#4A90E2] transform -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="relative"
              >
                <motion.div 
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 h-full flex flex-col"
                  whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
                >
                  <div className="flex items-center mb-6">
                    <motion.div 
                      className="w-16 h-16 rounded-full bg-gradient-to-r from-[#D2B48C] to-[#4A90E2] text-white flex items-center justify-center text-xl font-bold shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {step.number}
                    </motion.div>
                    <div className="h-1 flex-grow ml-4 bg-gradient-to-r from-[#D2B48C] to-[#4A90E2] rounded-full md:hidden" />
                  </div>

                  <div className="mb-6 text-[#4A90E2]">
                    {step.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-[#355E3B]">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 flex-grow">
                    {step.description}
                  </p>
                </motion.div>

                {/* Points de connexion (visible uniquement sur desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <motion.div 
                      className="w-8 h-8 bg-white rounded-full border-4 border-[#4A90E2] shadow-lg"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            Démarrer un projet maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
