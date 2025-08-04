import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-baby-blue via-baby-pink to-baby-yellow opacity-80" />
      
      {/* Animated Sun */}
      <motion.div
        className="absolute top-8 right-8 w-16 h-16 bg-yellow-400 rounded-full shadow-lg"
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* Sun rays */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-6 bg-yellow-300 rounded-full"
            style={{
              top: '-12px',
              left: '50%',
              transformOrigin: '50% 44px',
              transform: `rotate(${i * 45}deg) translateX(-50%)`,
            }}
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Floating Clouds */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`cloud-${i}`}
          className="absolute"
          style={{
            top: `${20 + i * 15}%`,
            left: `-10%`,
          }}
          animate={{
            x: ['0vw', '110vw'],
          }}
          transition={{
            duration: 15 + i * 5,
            repeat: Infinity,
            ease: "linear",
            delay: i * 3,
          }}
        >
          <div className="flex items-center">
            <div className="w-8 h-8 bg-white rounded-full opacity-80" />
            <div className="w-12 h-12 bg-white rounded-full opacity-80 -ml-4" />
            <div className="w-10 h-10 bg-white rounded-full opacity-80 -ml-6" />
            <div className="w-6 h-6 bg-white rounded-full opacity-80 -ml-3" />
          </div>
        </motion.div>
      ))}

      {/* Floating Butterflies */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`butterfly-${i}`}
          className="absolute"
          style={{
            top: `${30 + i * 20}%`,
            left: `${10 + i * 30}%`,
          }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -30, 20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
        >
          <div className="text-2xl">🦋</div>
        </motion.div>
      ))}

      {/* Floating Hearts */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-baby-pink text-xl opacity-60"
          style={{
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          💖
        </motion.div>
      ))}

      {/* Floating Stars */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute text-yellow-300 text-lg opacity-70"
          style={{
            top: `${Math.random() * 70 + 15}%`,
            left: `${Math.random() * 70 + 15}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.7,
          }}
        >
          ⭐
        </motion.div>
      ))}
    </div>
  );
};

export default AnimatedBackground;
