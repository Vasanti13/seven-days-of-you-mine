import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingHearts from '@/components/FloatingHearts';
import polaroid2 from '@/assets/polaroid-2.png';

const Forever = () => {
  const navigate = useNavigate();

  return (
    <div className="scrapbook-page min-h-screen relative flex flex-col items-center justify-center px-6 text-center">
      <FloatingHearts count={20} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring' }}
        className="relative z-20 space-y-8 max-w-sm mx-auto"
      >
        {/* Secret photo */}
        <motion.div
          initial={{ opacity: 0, rotate: -5 }}
          animate={{ opacity: 1, rotate: 3 }}
          transition={{ delay: 0.5 }}
          className="polaroid-frame mx-auto max-w-[200px]"
        >
          <img src={polaroid2} alt="Secret memory" className="w-full h-48 object-cover" />
          <p className="font-handwritten text-sm text-center mt-2 text-foreground/70 absolute bottom-3 left-0 right-0">
            humara secret page 🤫
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="font-handwritten text-4xl text-primary glow-text"
        >
          Secret mil gaya! 🔓
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="bg-card/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-primary/20"
        >
          <p className="font-body text-foreground text-lg leading-relaxed">
            Plot twist… 🎬
          </p>
          <p className="font-handwritten text-2xl text-primary mt-4">
            Tum sirf Valentine nahi ho.<br />
            Tum mera favorite chapter ho. 📖💘
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="font-body text-muted-foreground text-sm"
        >
          ~ yeh page isliye exist karta hai kyunki tum curious ho. bilkul jaise jab tum mere liye fall hue the. ~
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          onClick={() => navigate('/')}
          className="scrapbook-btn text-lg"
        >
          Wapas shuru se 💌
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Forever;
