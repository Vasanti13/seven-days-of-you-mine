import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import polaroid1 from '@/assets/polaroid-1.png';
import polaroid2 from '@/assets/forehead-kiss.jpeg';
import closeUp from '@/assets/close-up.jpeg';

const photos = [
  {
    src: polaroid1,
    caption: "Yaha se shuru hua tha tumhara downfall 😌",
    hiddenMessage: "Tu tab bhi gaya tha. Ab toh fully gaya hai 💘",
    rotate: -3,
  },
  {
    src: polaroid2,
    caption: "Exhibit B: Emotional damage in progress 🫠",
    hiddenMessage: "Tere saath har moment mera favourite hai 💌",
    rotate: 2,
  },
  {
    src: closeUp,
    caption: "Proof that you were already gone case 👀",
    hiddenMessage: "Itna close aake ab door jaane ka option nahi hai 💕",
    rotate: -1,
  },
];

const Day2 = () => {
  const [revealedMessages, setRevealedMessages] = useState<Set<number>>(new Set());

  const toggleMessage = (index: number) => {
    setRevealedMessages((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="scrapbook-page min-h-screen pb-20">
      <DayNavigation currentDay={2} title="Evidence of Your Obsession 👀" />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 2</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "Evidence of Your Obsession 👀"
          </h2>
          <p className="font-body text-muted-foreground mt-2 text-sm">
            Photos pe tap karo, hidden messages milenge 💌
          </p>
        </motion.div>

        {/* Polaroid Gallery */}
        <div className="space-y-8">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotate: photo.rotate * 2 }}
              animate={{ opacity: 1, y: 0, rotate: photo.rotate }}
              transition={{ delay: 0.3 + i * 0.2, type: 'spring', damping: 15 }}
              className="relative cursor-pointer"
              onClick={() => toggleMessage(i)}
            >
              <div className="polaroid-frame tape-effect mx-auto max-w-[300px]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-64 object-cover"
                />
                <p className="font-handwritten text-lg text-center mt-3 text-foreground/80 absolute bottom-3 left-0 right-0 px-3">
                  {photo.caption}
                </p>
              </div>

              {/* Hidden message reveal */}
              <AnimatePresence>
                {revealedMessages.has(i) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="mt-3 text-center"
                  >
                    <div className="speech-bubble inline-block">
                      <p className="text-primary font-handwritten text-xl">
                        {photo.hiddenMessage}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Day2;
