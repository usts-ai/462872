import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();
  
  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    });
  }, [controls]);

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden">
      {/* Arrière-plan avec effet parallaxe */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="w-full h-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: 'easeOut' }}
        >
          <img
            src="https://images.pexels.com/photos/2138126/pexels-photo-2138126.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Chantier de construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#355E3B]/70 to-[#4A90E2]/40 mix-blend-multiply" />
        </motion.div>
      </div>

      {/* Contenu */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={controls}
            className="text-white"
          >
            <motion.span
              className="inline-block bg-[#4A90E2] text-white px-4 py-1 rounded-full text-sm font-medium mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              Plateforme d'intermédiation BTP
            </motion.span>
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-[#D2B48C]">Connectez-vous</span> aux meilleurs professionnels du BTP
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              BATIPROEXPRESS facilite la mise en relation entre clients et prestataires du secteur de la construction. Trouvez rapidement le professionnel idéal pour votre projet.
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white px-8 py-3 rounded-lg font-medium shadow-lg hover:shadow-xl transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Trouver un prestataire
              </motion.button>
              <motion.button
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-[#355E3B] transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Devenir prestataire
              </motion.button>
            </div>

            {/* Statistiques */}
            <motion.div 
              className="grid grid-cols-3 gap-4 mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {[
                { number: '10K+', text: 'Prestataires' },
                { number: '25K+', text: 'Projets' },
                { number: '98%', text: 'Satisfaction' }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <span className="block text-3xl font-bold text-[#D2B48C]">{stat.number}</span>
                  <span className="text-sm">{stat.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="bg-white p-6 rounded-lg shadow-xl">
              <h2 className="text-2xl font-bold mb-6 text-[#355E3B]">Recherche rapide</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type de prestation</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent">
                    <option value="">Sélectionner un type</option>
                    <option value="construction">Construction</option>
                    <option value="renovation">Rénovation</option>
                    <option value="plomberie">Plomberie</option>
                    <option value="electricite">Électricité</option>
                    <option value="maconnerie">Maçonnerie</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Localisation</label>
                  <input 
                    type="text" 
                    placeholder="Ville, code postal..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget estimé</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A90E2] focus:border-transparent">
                    <option value="">Sélectionner un budget</option>
                    <option value="1000">Moins de 1 000 €</option>
                    <option value="5000">1 000 € à 5 000 €</option>
                    <option value="10000">5 000 € à 10 000 €</option>
                    <option value="50000">10 000 € à 50 000 €</option>
                    <option value="100000">Plus de 50 000 €</option>
                  </select>
                </div>
              </div>
              
              <motion.button
                className="w-full bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white py-3 px-4 rounded-lg font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Rechercher des prestataires
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Vague de transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="w-full h-16 md:h-24"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.16,118.92,163.63,91.94,321.39,56.44Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
