import React from 'react';
import { motion } from 'framer-motion';

const PopularProviders: React.FC = () => {
  const providers = [
    {
      id: 1,
      name: 'Martin Construction',
      specialty: 'Construction générale',
      image: 'https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 127,
      verified: true,
    },
    {
      id: 2,
      name: 'Leroy Rénovation',
      specialty: 'Rénovation intérieure',
      image: 'https://images.pexels.com/photos/8961145/pexels-photo-8961145.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 93,
      verified: true,
    },
    {
      id: 3,
      name: 'Électricité Dupont',
      specialty: 'Installation électrique',
      image: 'https://images.pexels.com/photos/8961145/pexels-photo-8961145.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.7,
      reviews: 82,
      verified: true,
    },
    {
      id: 4,
      name: 'Plomberie Bernard',
      specialty: 'Plomberie et chauffage',
      image: 'https://images.pexels.com/photos/8092462/pexels-photo-8092462.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 104,
      verified: true,
    },
    {
      id: 5,
      name: 'Maçonnerie Simon',
      specialty: 'Maçonnerie',
      image: 'https://images.pexels.com/photos/8088449/pexels-photo-8088449.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.6,
      reviews: 76,
      verified: true,
    },
    {
      id: 6,
      name: 'Peinture & Déco',
      specialty: 'Peinture et décoration',
      image: 'https://images.pexels.com/photos/8092463/pexels-photo-8092463.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 91,
      verified: true,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const;

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  } as const;

  return (
    <section id="prestataires" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-[#4A90E2]/20 text-[#4A90E2] rounded-full text-sm font-medium mb-3">
            Prestataires populaires
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#355E3B] mb-4">
            Découvrez nos meilleurs professionnels
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            BATIPROEXPRESS sélectionne rigoureusement les meilleurs professionnels du bâtiment pour garantir la qualité de vos projets.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {providers.map((provider) => (
            <motion.div
              key={provider.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              variants={item}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                {provider.verified && (
                  <div className="absolute top-4 right-4 bg-[#4A90E2] text-white text-xs font-medium px-2 py-1 rounded-full flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Vérifié
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-[#355E3B]">{provider.name}</h3>
                  <div className="flex items-center">
                    <span className="text-[#D2B48C] font-bold">{provider.rating}</span>
                    <svg
                      className="w-5 h-5 text-yellow-400 ml-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>

                <p className="text-gray-500 mb-4">{provider.specialty}</p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{provider.reviews} avis</span>

                  <motion.button
                    className="text-[#4A90E2] font-medium flex items-center"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    Voir le profil
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 ml-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les prestataires
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularProviders;
