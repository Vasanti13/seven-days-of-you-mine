import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import Confetti from '@/components/Confetti';
import upsideDown from '@/assets/upside-down.jpeg';

const fullMessage = `Hi Valentine… yes, again.
Don't act surprised. I plan to greet you like this every day until you officially upgrade me to "forever."

Emotionally attached? Yes.
Slightly dramatic? Also yes.
Still yours? Unfortunately for you… absolutely. 😌💌`;

const Day7 = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [typewriterDone, setTypewriterDone] = useState(false);
  const [showProposal, setShowProposal] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullMessage.length) {
        setDisplayedText(fullMessage.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTypewriterDone(true);
        setTimeout(() => setShowProposal(true), 1500);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const handleAccept = () => {
    setShowConfetti(true);
    setAccepted(true);
  };

  return (
    <div className="scrapbook-page min-h-screen pb-20 relative">
      <DayNavigation currentDay={7} title="The Final Page 💌" />
      <Confetti trigger={showConfetti} />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 7</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "The Final Page" 💌
          </h2>
        </motion.div>

        {/* Decorative photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto w-20 h-20 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg mb-8"
        >
          <img src={upsideDown} alt="Us" className="w-full h-full object-cover" />
        </motion.div>

        {/* Typewriter Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-xl p-6 shadow-lg border border-border mb-8 min-h-[200px]"
        >
          <p className="font-body text-foreground text-base leading-relaxed whitespace-pre-line">
            {displayedText}
            {!typewriterDone && <span className="typewriter-cursor" />}
          </p>
        </motion.div>

        {/* Proposal */}
        <AnimatePresence>
          {showProposal && !accepted && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="text-center space-y-6"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-6xl"
              >
                💗
              </motion.div>

              <h3 className="font-handwritten text-3xl text-primary">
                Ab seriously batao…<br />
                Will you be my Valentine again? 💘
              </h3>

              <div className="flex gap-4 justify-center">
                <motion.button
                  onClick={handleAccept}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="scrapbook-btn text-xl"
                >
                  Yes 💖
                </motion.button>
                <motion.button
                  onClick={handleAccept}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="scrapbook-btn text-xl"
                >
                  Also Yes 😌
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Accepted Final */}
        <AnimatePresence>
          {accepted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="text-center space-y-6"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-7xl"
              >
                📖✨
              </motion.div>

              <motion.h3
                className="font-handwritten text-4xl text-primary glow-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Correct answer. Expected from you. 😌
              </motion.h3>

              <motion.p
                className="font-body text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                ~ investigation khatam. forever shuru. ~
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="text-4xl"
              >
                💌
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Day7;
