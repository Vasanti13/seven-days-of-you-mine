import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DayNavigation from '@/components/DayNavigation';
import comicPhoto from '@/assets/comic-photo.png';

const dramaticMoments = [
  {
    title: "The Great Food Theft of 2025 🍕",
    description: "Tumne literally last bite le liya. LAST BITE. Aur smile de diya.",
    roast: "Criminal behaviour. Bilkul criminal. 😤",
    emoji: "😤",
  },
  {
    title: "The 'I'm Fine' Incident 💅",
    description: "Tum: 'Kya hua?' Main: 'Kuch nahi.' *proceeds to write 47-paragraph essay*",
    roast: "Communication meri love language hai. Aur weapon bhi. 💅",
    emoji: "🙄",
  },
  {
    title: "The Reply Speed Drama ⏰",
    description: "Tumne 23 minute mein reply kiya. Maine 12 mein tumhari eulogy likh di thi.",
    roast: "Time precious hai. Especially mera. 💀",
    emoji: "💀",
  },
];

const Day3 = () => {
  const [selectedMoment, setSelectedMoment] = useState<number | null>(null);

  return (
    <div className="scrapbook-page min-h-screen pb-20">
      <DayNavigation currentDay={3} title="Humare Dramatic Episodes 🎭" />

      <div className="pt-16 px-5 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 mt-4"
        >
          <h1 className="text-4xl sm:text-5xl font-handwritten text-primary mb-2">Day 3</h1>
          <h2 className="text-2xl sm:text-3xl font-handwritten text-foreground">
            "Humare Dramatic Episodes 🎭"
          </h2>
        </motion.div>

        {/* Comic Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="comic-frame mx-auto max-w-[280px] mb-8 overflow-hidden relative"
        >
          <img src={comicPhoto} alt="Hum dramatic log" className="w-full h-72 object-cover" />
          <div className="absolute top-3 right-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring', bounce: 0.5 }}
              className="speech-bubble text-sm"
            >
              "Tum overreact kar rahi ho."
              <br />
              "Main? OVERREACT?? Excuse me???" 😤
            </motion.div>
          </div>
        </motion.div>

        {/* Dramatic Moments Cards */}
        <div className="space-y-4">
          {dramaticMoments.map((moment, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.2 }}
              onClick={() => setSelectedMoment(selectedMoment === i ? null : i)}
              className="bg-card rounded-xl p-5 shadow-md border border-border cursor-pointer hover:shadow-lg transition-shadow"
              style={{ transform: `rotate(${i % 2 === 0 ? -1 : 1}deg)` }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{moment.emoji}</span>
                <h3 className="font-handwritten text-xl text-primary">{moment.title}</h3>
              </div>
              <p className="font-body text-foreground text-sm">{moment.description}</p>

              <AnimatePresence>
                {selectedMoment === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="font-handwritten text-lg text-primary mt-3 pt-3 border-t border-border">
                      {moment.roast}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center font-handwritten text-xl text-muted-foreground mt-8"
        >
          Hum dramatic hain. Par saath mein dramatic hain. 💅✨
        </motion.p>
      </div>
    </div>
  );
};

export default Day3;
