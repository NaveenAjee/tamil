import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LetterCard = ({ vowel, onLetterTap, playAudio }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [showWord, setShowWord] = useState(false);

  const handleTap = () => {
    setIsPressed(true);
    setShowWord(true);
    onLetterTap(vowel);
    playAudio(vowel.audioFile);
    
    // Reset animations after delay
    setTimeout(() => {
      setIsPressed(false);
      setTimeout(() => setShowWord(false), 2000);
    }, 300);
  };

  return (
    <motion.div
      className="relative w-full aspect-square touch-manipulation"
      whileTap={{ scale: 0.95 }}
      onTap={handleTap}
      onClick={handleTap}
    >
      <motion.div
        className="w-full h-full rounded-3xl shadow-lg cursor-pointer relative overflow-hidden"
        style={{ backgroundColor: vowel.bgColor }}
        animate={{
          scale: isPressed ? 1.1 : 1,
          boxShadow: isPressed 
            ? `0 0 30px ${vowel.color}40` 
            : `0 4px 20px ${vowel.color}20`,
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 17,
        }}
      >
        {/* Letter Display */}
        <div className="flex items-center justify-center h-full">
          <motion.div
            className="text-center"
            animate={{
              y: isPressed ? -10 : 0,
              rotate: isPressed ? [0, -5, 5, 0] : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
          >
            <motion.div
              className="font-tamil font-black text-6xl md:text-7xl lg:text-8xl mb-2"
              style={{ color: vowel.color }}
              animate={{
                scale: isPressed ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
              }}
            >
              {vowel.letter}
            </motion.div>
            
            {/* Romanized text */}
            <motion.div
              className="text-lg font-semibold opacity-70"
              style={{ color: vowel.color }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.2 }}
            >
              {vowel.romanized}
            </motion.div>
          </motion.div>
        </div>

        {/* Sparkle Effect */}
        <AnimatePresence>
          {isPressed && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: vowel.color,
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [1, 1, 0],
                    x: [0, (Math.random() - 0.5) * 100],
                    y: [0, (Math.random() - 0.5) * 100],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl"
          style={{
            background: `radial-gradient(circle, ${vowel.color}20 0%, transparent 70%)`,
          }}
          animate={{
            opacity: isPressed ? 0.8 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Word Pop-up */}
      <AnimatePresence>
        {showWord && (
          <motion.div
            className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-10"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: -20 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
          >
            <div
              className="px-4 py-2 rounded-2xl shadow-lg text-white font-tamil font-bold text-lg whitespace-nowrap"
              style={{ backgroundColor: vowel.color }}
            >
              {vowel.word}
              <div className="text-xs opacity-90 font-normal">
                {vowel.wordMeaning}
              </div>
              {/* Speech bubble tail */}
              <div
                className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0"
                style={{
                  borderLeft: '8px solid transparent',
                  borderRight: '8px solid transparent',
                  borderTop: `8px solid ${vowel.color}`,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LetterCard;
