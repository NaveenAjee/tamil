import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NextButton = ({ onNext }) => {
  const [showParentGate, setShowParentGate] = useState(false);
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathProblem, setMathProblem] = useState({ a: 0, b: 0, answer: 0 });

  const generateMathProblem = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setMathProblem({ a, b, answer: a + b });
    setMathAnswer('');
  };

  const handleNextClick = () => {
    generateMathProblem();
    setShowParentGate(true);
  };

  const handleParentVerification = () => {
    if (parseInt(mathAnswer) === mathProblem.answer) {
      setShowParentGate(false);
      onNext();
    } else {
      // Wrong answer, generate new problem
      generateMathProblem();
      setMathAnswer('');
    }
  };

  const handleClose = () => {
    setShowParentGate(false);
    setMathAnswer('');
  };

  return (
    <>
      <motion.div
        className="fixed bottom-6 right-6 z-20"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.button
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNextClick}
          animate={{
            boxShadow: [
              '0 4px 20px rgba(168, 85, 247, 0.4)',
              '0 8px 30px rgba(168, 85, 247, 0.6)',
              '0 4px 20px rgba(168, 85, 247, 0.4)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Next Chapter →
        </motion.button>
      </motion.div>

      {/* Parent Gate Modal */}
      <AnimatePresence>
        {showParentGate && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Parent Verification
                </h2>
                <p className="text-gray-600 mb-6">
                  Please solve this simple math problem to continue:
                </p>
                
                <div className="text-3xl font-bold text-purple-600 mb-6">
                  {mathProblem.a} + {mathProblem.b} = ?
                </div>
                
                <input
                  type="number"
                  value={mathAnswer}
                  onChange={(e) => setMathAnswer(e.target.value)}
                  className="w-24 h-12 text-center text-2xl border-2 border-purple-300 rounded-lg mb-6 focus:border-purple-500 focus:outline-none"
                  placeholder="?"
                  autoFocus
                />
                
                <div className="flex gap-4 justify-center">
                  <motion.button
                    className="bg-gray-500 text-white px-6 py-3 rounded-full font-semibold"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClose}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    className="bg-purple-500 text-white px-6 py-3 rounded-full font-semibold"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleParentVerification}
                    disabled={!mathAnswer}
                  >
                    Continue
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NextButton;
