import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import LetterCard from './components/LetterCard';
import NextButton from './components/NextButton';
import AudioManager from './components/AudioManager';
import { tamilVowels } from './data/tamilVowels';

function App() {
  const [audioFunctions, setAudioFunctions] = useState(null);
  const [selectedLetters, setSelectedLetters] = useState(new Set());

  const handleAudioReady = useCallback((functions) => {
    setAudioFunctions(functions);
  }, []);

  const handleLetterTap = useCallback((vowel) => {
    setSelectedLetters(prev => new Set([...prev, vowel.id]));
    
    // Add some haptic feedback for mobile devices
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  }, []);

  const playAudio = useCallback((audioFile) => {
    if (audioFunctions) {
      audioFunctions.playLetterSound(audioFile);
    }
  }, [audioFunctions]);

  const handleNext = useCallback(() => {
    // In a real app, this would navigate to the next chapter
    alert('Great job! Next chapter coming soon! 🎉');
  }, []);

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-baby-blue via-baby-pink to-baby-yellow no-select touch-manipulation">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Audio Manager */}
      <AudioManager onAudioReady={handleAudioReady} />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <Header />
        
        {/* Letters Grid */}
        <motion.div
          className="flex-1 px-4 pb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
              {tamilVowels.map((vowel, index) => (
                <motion.div
                  key={vowel.id}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                >
                  <LetterCard
                    vowel={vowel}
                    onLetterTap={handleLetterTap}
                    playAudio={playAudio}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Progress Indicator */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-white font-semibold">
                Progress: {selectedLetters.size}/{tamilVowels.length}
              </span>
              <div className="flex gap-1">
                {tamilVowels.map((vowel) => (
                  <motion.div
                    key={vowel.id}
                    className={`w-2 h-2 rounded-full ${
                      selectedLetters.has(vowel.id) 
                        ? 'bg-green-400' 
                        : 'bg-white/30'
                    }`}
                    animate={{
                      scale: selectedLetters.has(vowel.id) ? [1, 1.5, 1] : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Next Button */}
        <NextButton onNext={handleNext} />
      </div>
      
      {/* Celebration Effect */}
      {selectedLetters.size === tamilVowels.length && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, rotate: 0 }}
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 360],
                y: [0, -100],
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                ease: "easeOut",
              }}
            >
              {['🎉', '⭐', '🌟', '💫', '✨'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default App;
