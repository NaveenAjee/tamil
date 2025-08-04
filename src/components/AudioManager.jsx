import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const AudioManager = ({ onAudioReady }) => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const backgroundMusicRef = useRef(null);
  const letterSoundRef = useRef(null);

  useEffect(() => {
    // Initialize audio context for better mobile support
    const initAudio = () => {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.volume = 0.3;
        backgroundMusicRef.current.loop = true;
      }
      if (letterSoundRef.current) {
        letterSoundRef.current.volume = 0.8;
      }
    };

    initAudio();
    
    // Pass audio functions to parent
    if (onAudioReady) {
      onAudioReady({
        playLetterSound: playLetterSound,
        toggleBackgroundMusic: toggleBackgroundMusic,
        toggleMute: toggleMute,
      });
    }
  }, [onAudioReady]);

  const playLetterSound = (audioFile) => {
    if (isMuted) return;
    
    // For now, we'll use speech synthesis as a fallback
    // In production, you would load actual audio files
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance();
      utterance.text = audioFile.replace('/audio/', '').replace('.mp3', '');
      utterance.lang = 'ta-IN'; // Tamil language
      utterance.rate = 0.7;
      utterance.pitch = 1.2;
      utterance.volume = isMuted ? 0 : 0.8;
      
      // Cancel any ongoing speech
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    }
  };

  const toggleBackgroundMusic = () => {
    if (!backgroundMusicRef.current) return;
    
    if (isMusicPlaying) {
      backgroundMusicRef.current.pause();
    } else {
      backgroundMusicRef.current.play().catch(e => {
        console.log('Audio play failed:', e);
      });
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const toggleMute = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    
    if (backgroundMusicRef.current) {
      backgroundMusicRef.current.muted = newMutedState;
    }
    
    if (newMutedState) {
      speechSynthesis.cancel();
    }
  };

  return (
    <div className="fixed top-4 left-4 z-50 flex gap-2">
      {/* Background Music Toggle */}
      <motion.button
        className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-xl"
        whileTap={{ scale: 0.9 }}
        onClick={toggleBackgroundMusic}
        title={isMusicPlaying ? "Pause Music" : "Play Music"}
      >
        {isMusicPlaying ? '⏸️' : '🎵'}
      </motion.button>

      {/* Mute Toggle */}
      <motion.button
        className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-xl"
        whileTap={{ scale: 0.9 }}
        onClick={toggleMute}
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? '🔇' : '🔊'}
      </motion.button>

      {/* Hidden audio elements */}
      <audio
        ref={backgroundMusicRef}
        preload="auto"
        muted={isMuted}
      >
        {/* In production, add actual background music file */}
        {/* <source src="/audio/background-music.mp3" type="audio/mpeg" /> */}
      </audio>
      
      <audio
        ref={letterSoundRef}
        preload="auto"
      />
    </div>
  );
};

export default AudioManager;
