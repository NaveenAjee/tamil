import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.div
      className="relative z-10 text-center py-6 px-4"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.h1
        className="font-tamil font-black text-3xl md:text-4xl lg:text-5xl text-white drop-shadow-lg"
        animate={{
          textShadow: [
            '2px 2px 4px rgba(0,0,0,0.3)',
            '2px 2px 8px rgba(255,182,193,0.5)',
            '2px 2px 4px rgba(0,0,0,0.3)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Chapter 1: Tamil Vowels
      </motion.h1>
      
      <motion.div
        className="font-tamil text-lg md:text-xl text-white/90 mt-2 drop-shadow-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        உயிர் எழுத்துக்கள்
      </motion.div>

      {/* Decorative elements */}
      <div className="flex justify-center items-center mt-4 gap-4">
        <motion.div
          className="text-2xl"
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🌟
        </motion.div>
        
        <motion.div
          className="w-16 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="text-2xl"
          animate={{
            rotate: [0, -10, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          🌟
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Header;
