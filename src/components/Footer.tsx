import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'À propos',
      links: ['Notre histoire', 'Équipe', 'Partenaires', 'Carrières', 'Presse']
    },
    {
      title: 'Services',
      links: ['Rechercher des prestataires', 'Devenir prestataire', 'Projets', 'Garanties', 'Assurances']
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'FAQ', 'Contact', 'Signaler un problème', 'Politique de confidentialité']
    },
    {
      title: 'Légal',
      links: ['CGU', 'Mentions légales', 'Cookies', 'RGPD', 'Réclamations']
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-gradient-to-r from-[#355E3B] to-[#7D7D7D] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerLinks.map((column, idx) => (
            <motion.div
              key={idx}
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h4 className="font-bold text-xl mb-4 text-[#D2B48C]">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link, index) => (
                  <motion.li key={index} variants={item}>
                    <a 
                      href="#" 
                      className="text-gray-200 hover:text-[#D2B48C] transition-colors duration-300 flex items-center"
                    >
                      <motion.span 
                        className="w-0 h-0.5 bg-[#D2B48C] mr-0 inline-block transition-all"
                        whileHover={{ width: "1rem", marginRight: "0.5rem" }}
                      />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="border-t border-gray-600 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="mb-4 md:mb-0">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#D2B48C] to-[#4A90E2] mr-2">BATIPROEXPRESS</span>
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-8 h-8 bg-[#4A90E2] rounded-full flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </motion.div>
            </div>
            <p className="mt-2 text-sm text-gray-300">© 2025 BATIPROEXPRESS. Tous droits réservés.</p>
          </div>

          <div className="flex flex-col md:items-end">
            <div className="flex space-x-4 mb-2">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="bg-gray-700 hover:bg-[#4A90E2] p-2 rounded-full transition-colors duration-300"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 text-white"
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d={
                        social === 'facebook' ? "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" :
                        social === 'twitter' ? "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" :
                        social === 'instagram' ? "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2z" :
                        "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z"
                      }
                    />
                  </svg>
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-gray-300">Conçu avec passion en France</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
