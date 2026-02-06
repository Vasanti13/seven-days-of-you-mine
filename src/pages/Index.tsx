import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingHearts from '@/components/FloatingHearts';
import heroImage from '@/assets/hero-couple.png';

const Index = () => {
  const navigate = useNavigate();
  const [tapCount, setTapCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnter = () => {
    navigate('/day1');
  };

  const handleHeartTap = () => {
    const newCount = tapCount + 1;
    setTapCount(newCount);
    if (newCount >= 5) {
      navigate('/forever');
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image with slow zoom */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-slow-zoom origin-center">
          <img
            src={heroImage}
            alt="Us"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Dark overlay */}
        <div className="absolute inset-0 hero-overlay" />
        {/* Vignette */}
        <div className="absolute inset-0 vignette" />
      </div>

      {/* Floating Hearts */}
      <FloatingHearts count={12} />

      {/* Secret heart tap target */}
      <motion.button
        className="fixed top-6 right-6 z-30 text-2xl opacity-60 hover:opacity-100 transition-opacity"
        whileTap={{ scale: 1.3 }}
        onClick={handleHeartTap}
        aria-label="Secret heart"
      >
        💗
      </motion.button>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-6"
        >
          <motion.h1
            className="text-5xl sm:text-7xl font-handwritten text-white glow-text leading-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            Piyush Lobesss
            <br />
            Vasantiiiii
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-white/80 font-body max-w-sm mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Welcome to your 7 din ka emotional audit 👀💘
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <button
              onClick={handleEnter}
              className="scrapbook-btn text-2xl mt-6 animate-heartbeat"
            >
              Enter at your own risk 😌
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom hint */}
        <motion.p
          className="absolute bottom-8 text-white/40 text-sm font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          ~ 7 din ka emotional investigation shuru hone wala hai ~
        </motion.p>
      </div>
    </div>
  );
};

export default Index;
