import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import Confetti from '@/components/Confetti';

interface FallingHeart {
  id: number;
  x: number;
  emoji: string;
}

const Day5 = () => {
  const [phase, setPhase] = useState<'intro' | 'catch' | 'proposal' | 'accepted'>('intro');
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [noPosition, setNoPosition] = useState({ x: 50, y: 50 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [gameTime, setGameTime] = useState(15);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const heartIdRef = useRef(0);

  const startCatchGame = useCallback(() => {
    setPhase('catch');
    setScore(0);
    setGameTime(15);

    intervalRef.current = setInterval(() => {
      const newHeart: FallingHeart = {
        id: heartIdRef.current++,
        x: Math.random() * 80 + 10,
        emoji: ['💗', '💕', '❤️', '💖', '💘'][Math.floor(Math.random() * 5)],
      };
      setHearts((prev) => [...prev.slice(-8), newHeart]);
    }, 800);
  }, []);

  useEffect(() => {
    if (phase === 'catch') {
      const timer = setInterval(() => {
        setGameTime((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            if (intervalRef.current) clearInterval(intervalRef.current);
            setPhase('proposal');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => {
        clearInterval(timer);
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [phase]);

  const catchHeart = (id: number) => {
    setScore((prev) => prev + 1);
    setHearts((prev) => prev.filter((h) => h.id !== id));
  };

  const moveNoButton = () => {
    setNoPosition({
      x: Math.random() * 70 + 10,
      y: Math.random() * 40 + 30,
    });
  };

  const handleYes = () => {
    setShowConfetti(true);
    setPhase('accepted');
  };

  return (
    <div className="scrapbook-page min-h-screen pb-20 relative">
      <DayNavigation currentDay={5} title="Heart Attack Simulator 💘" />
      <Confetti trigger={showConfetti} />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 5</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "Heart Attack Simulator" 💘
          </h2>
        </motion.div>

        {/* Phase: Intro */}
        {phase === 'intro' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <p className="font-body text-foreground text-lg">
              Jitne hearts pakadoge, utna pyaar prove hoga 😌
            </p>
            <motion.div className="text-6xl animate-heartbeat">
              💗
            </motion.div>
            <button onClick={startCatchGame} className="scrapbook-btn">
              Shuru karo! 🎯
            </button>
          </motion.div>
        )}

        {/* Phase: Catch Hearts Game */}
        {phase === 'catch' && (
          <div className="relative">
            <div className="flex justify-between items-center mb-4">
              <div className="day-badge">Score: {score} 💗</div>
              <div className="day-badge">⏰ {gameTime}s</div>
            </div>

            <div className="relative bg-card/50 rounded-2xl h-[400px] border border-border overflow-hidden">
              <AnimatePresence>
                {hearts.map((heart) => (
                  <motion.button
                    key={heart.id}
                    initial={{ y: -50, x: `${heart.x}%`, opacity: 1 }}
                    animate={{ y: 380, opacity: 0.3 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 3, ease: 'linear' }}
                    className="absolute text-3xl cursor-pointer active:scale-150 transition-transform z-10"
                    style={{ left: `${heart.x}%` }}
                    onClick={() => catchHeart(heart.id)}
                    whileTap={{ scale: 1.5 }}
                  >
                    {heart.emoji}
                  </motion.button>
                ))}
              </AnimatePresence>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p className="font-handwritten text-6xl text-muted/30">{score}</p>
              </div>
            </div>
          </div>
        )}

        {/* Phase: Proposal */}
        {phase === 'proposal' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="text-center space-y-6"
          >
            <p className="font-body text-foreground">
              Tumne <span className="text-primary font-bold">{score}</span> hearts pakde!
              {score > 5 ? " Impressive yaar! 🔥" : " Koshish toh ki 😌"}
            </p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', bounce: 0.5 }}
              className="text-7xl"
            >
              💍
            </motion.div>

            <h3 className="font-handwritten text-3xl text-primary">
              Will you be my Valentine? 💘
            </h3>

            <div className="relative h-32">
              <motion.button
                onClick={handleYes}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="scrapbook-btn text-2xl"
              >
                Yes 💖
              </motion.button>

              <motion.button
                className="absolute font-handwritten text-lg text-muted-foreground bg-muted px-6 py-3 rounded-full border border-border"
                style={{
                  left: `${noPosition.x}%`,
                  top: `${noPosition.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                whileHover={{ scale: 0.8 }}
              >
                No 🤡
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Phase: Accepted */}
        {phase === 'accepted' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center space-y-6"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-8xl"
            >
              💗
            </motion.div>

            <h3 className="font-handwritten text-4xl text-primary glow-text">
              Pata tha mujhe! 😌
            </h3>

            <p className="font-body text-foreground text-lg">
              Dekha? Tumhara choice kabhi option nahi tha. 💅
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="bg-card rounded-xl p-6 shadow-lg border border-primary/30"
            >
              <p className="font-handwritten text-xl text-primary">
                "Ab tum mere saath phase ho. No refunds. No exchanges. 
                Bas unconditional emotional damage forever." 💌
              </p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Day5;
