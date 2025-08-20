import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sophie Durand',
      role: 'Propriétaire d\'appartement',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
      content: 'J\'ai trouvé un excellent plombier pour rénover ma salle de bain en moins de 24h. La qualité du travail était impeccable et le prix tout à fait raisonnable. BATIPROEXPRESS a révolutionné ma façon de trouver des professionnels !',
      rating: 5,
    },
    {
      id: 2,
      name: 'Thomas Martin',
      role: 'Gérant de restaurant',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
      content: 'Pour l\'aménagement de mon restaurant, j\'avais besoin de plusieurs corps de métiers. Grâce à la plateforme, j\'ai pu coordonner tous les travaux facilement. Un gain de temps considérable et un résultat qui dépasse mes attentes.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Claire Lefevre',
      role: 'Architecte d\'intérieur',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
      content: 'En tant que professionnelle, je recommande BATIPROEXPRESS à mes clients. La plateforme permet de trouver rapidement des artisans fiables pour concrétiser nos projets. La messagerie intégrée facilite grandement la communication.',
      rating: 4,
    },
    {
      id: 4,
      name: 'Lucas Bernard',
      role: 'Propriétaire de maison',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600',
      content: 'La rénovation complète de notre maison semblait un défi insurmontable jusqu\'à ce que nous découvrions BATIPROEXPRESS. Le suivi du projet et les garanties offertes nous ont rassurés tout au long des travaux.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Emma Petit',
      role: 'Gérante de boutique',
      image: 'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=600',
      content: 'Après un dégât des eaux, j\'avais besoin d\'une intervention rapide. En quelques clics, j\'ai trouvé un artisan disponible le jour même. Un service client au top qui m\'a accompagnée pendant toute la durée des réparations.',
      rating: 5,
    },
  ];

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
  };

  // Variante pour l'animation du fond
  const backgroundVariants = {
    initial: { scale: 1.2, opacity: 0.3 },
    animate: { scale: 1, opacity: 1, transition: { duration: 0.8 } },
  };

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ));
  };

  return (
    <section id="temoignages" className="py-16 bg-gradient-to-br from-[#355E3B]/5 to-[#4A90E2]/5 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-[#D2B48C]/20 text-[#355E3B] rounded-full text-sm font-medium mb-3">
            Témoignages clients
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#355E3B] mb-4">
            Ce que nos utilisateurs disent
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Découvrez comment BATIPROEXPRESS a aidé nos clients à concrétiser leurs projets de construction et de rénovation.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Arrière-plan décoratif */}
          <motion.div
            className="absolute inset-0 -z-10"
            initial="initial"
            animate="animate"
            variants={backgroundVariants}
          >
            <div className="absolute top-10 left-10 w-64 h-64 bg-[#4A90E2]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#D2B48C]/10 rounded-full blur-3xl" />
          </motion.div>

          {/* Carousel des témoignages */}
          <div className="relative h-[480px] md:h-[400px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute w-full h-full"
              >
                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/3 flex flex-col items-center">
                      <div className="relative">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-[#4A90E2]">
                          <img
                            src={testimonials[active].image}
                            alt={testimonials[active].name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <motion.div
                          className="absolute -bottom-2 -right-2 bg-[#D2B48C] rounded-full p-2"
                          animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                      </div>

                      <div className="text-center mt-4">
                        <h3 className="text-xl font-bold text-[#355E3B]">{testimonials[active].name}</h3>
                        <p className="text-gray-500">{testimonials[active].role}</p>
                        <div className="flex justify-center mt-2">
                          {renderStars(testimonials[active].rating)}
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-2/3">
                      <div className="relative">
                        <svg
                          className="absolute -top-10 -left-10 h-16 w-16 text-[#4A90E2]/20"
                          fill="currentColor"
                          viewBox="0 0 32 32"
                        >
                          <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>
                        <motion.p 
                          className="text-lg text-gray-700 italic leading-relaxed"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          {testimonials[active].content}
                        </motion.p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-8 gap-4">
            <motion.button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#355E3B] hover:bg-[#4A90E2] hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > active ? 1 : -1);
                    setActive(index);
                  }}
                  className={`w-3 h-3 rounded-full ${
                    index === active ? 'bg-[#4A90E2]' : 'bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
            <motion.button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#355E3B] hover:bg-[#4A90E2] hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
